import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { LanguageProvider } from '../../i18n';
import { loadProgress, saveProgress } from '../../practice/storage';
import { emptyProgress, recordAttempt } from '../../practice/progress';
import { AccountProvider } from '../AccountProvider';
import AccountPage from '../AccountPage';
import LinkPrompt from '../LinkPrompt';

const USER = { id: 'u1', email: 'ana@example.com' };
const CONFIRMED = { display_name: null, age_confirmed_at: '2026-11-07T00:00:00Z' };

function fakeClient({ profile = CONFIRMED, session = null } = {}) {
  let notify = () => {};
  const client = {
    profile,
    onAuthChange: vi.fn((cb) => {
      notify = cb;
      cb('INITIAL_SESSION', session);
    }),
    signIn: () => notify('SIGNED_IN', { user: USER }),
    signInWithGoogle: vi.fn(async () => {}),
    sendMagicLink: vi.fn(async () => {}),
    peekUser: vi.fn(async () => USER),
    acceptSession: vi.fn(async () => notify('SIGNED_IN', { user: USER })),
    signOut: vi.fn(async () => notify('SIGNED_OUT', null)),
    deleteMyAccount: vi.fn(async () => notify('SIGNED_OUT', null)),
    confirmAge: vi.fn(async () => {
      client.profile = { ...client.profile, age_confirmed_at: 'now' };
    }),
    getProfile: vi.fn(async () => client.profile),
    renameProfile: vi.fn(async (_id, display_name) => {
      client.profile = { ...client.profile, display_name };
      return client.profile;
    }),
    pullProgress: vi.fn(async () => []),
    pushProgress: vi.fn(async () => true),
  };
  return client;
}

function renderPage(client) {
  const loadClient = vi.fn(async () => client);
  render(
    <LanguageProvider>
      <AccountProvider loadClient={loadClient}>
        <MemoryRouter><LinkPrompt /><AccountPage /></MemoryRouter>
      </AccountProvider>
    </LanguageProvider>,
  );
  return { loadClient };
}

const signedIn = async (client) => {
  localStorage.setItem('sb-abc-auth-token', '{}');
  client.onAuthChange.mockImplementation((cb) => cb('INITIAL_SESSION', { user: USER }));
  renderPage(client);
};

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem('bisectriz-lang', 'es');
  window.history.replaceState(null, '', '/');
});

describe('signed out', () => {
  it('does not load the client until someone starts to sign in', async () => {
    const { loadClient } = renderPage(fakeClient());
    expect(screen.getByRole('heading', { name: 'Guarda tu progreso' })).toBeInTheDocument();
    expect(loadClient).not.toHaveBeenCalled();
  });

  it('asks for the 13+ box before anything leaves the page', async () => {
    const client = fakeClient();
    renderPage(client);
    await userEvent.click(screen.getByRole('button', { name: 'Continuar con Google' }));
    expect(screen.getByRole('alert')).toHaveTextContent('13 años o más');
    expect(screen.getByRole('checkbox')).toHaveFocus();
    expect(client.signInWithGoogle).not.toHaveBeenCalled();
  });

  it('sends the link and says where', async () => {
    const client = fakeClient();
    renderPage(client);
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.type(screen.getByLabelText('O entra con tu correo'), ' ana@example.com ');
    await userEvent.click(screen.getByRole('button', { name: 'Enviarme el enlace' }));
    expect(await screen.findByRole('heading', { name: 'Revisa tu correo' })).toBeInTheDocument();
    expect(screen.getByText(/ana@example.com/)).toBeInTheDocument();
    expect(client.sendMagicLink).toHaveBeenCalledWith('ana@example.com', expect.stringMatching(/\/cuenta$/));
  });

  it('says so when too many links were asked for', async () => {
    const client = fakeClient();
    client.sendMagicLink.mockRejectedValue(Object.assign(new Error('rate'), { status: 429 }));
    renderPage(client);
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.type(screen.getByLabelText('O entra con tu correo'), 'ana@example.com');
    await userEvent.click(screen.getByRole('button', { name: 'Enviarme el enlace' }));
    expect(await screen.findByText(/Ya pediste varios enlaces/)).toBeInTheDocument();
  });

  it('asks for age confirmation on the new account before syncing', async () => {
    const client = fakeClient({ profile: { display_name: null, age_confirmed_at: null } });
    renderPage(client);
    await userEvent.click(screen.getByRole('checkbox'));
    await userEvent.click(screen.getByRole('button', { name: 'Continuar con Google' }));
    client.signIn();
    await userEvent.click(await screen.findByRole('button', { name: 'Tengo 13 años o más' }));
    expect(await screen.findByRole('heading', { name: 'Tu cuenta' })).toBeInTheDocument();
    expect(client.confirmAge).toHaveBeenCalledTimes(1);
  });
});

describe('a session that arrives in a link', () => {
  const LINK = '/cuenta#access_token=at&refresh_token=rt&expires_in=3600&token_type=bearer';

  it('from a link this browser did not ask for: nothing happens until the person accepts', async () => {
    saveProgress('sat', recordAttempt(emptyProgress(), { questionId: 'q1', correct: true }));
    window.history.replaceState(null, '', LINK);
    const client = fakeClient();
    renderPage(client);
    expect(await screen.findByText(/ana@example\.com/)).toBeInTheDocument();
    expect(window.location.hash).toBe('');
    expect(client.peekUser).toHaveBeenCalledWith('at');
    expect(client.acceptSession).not.toHaveBeenCalled();
    expect(client.pushProgress).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Entrar' }));
    await waitFor(() => expect(client.pushProgress).toHaveBeenCalledWith(USER.id, 'sat', expect.anything(), null));
    expect(client.acceptSession).toHaveBeenCalledWith({ refreshToken: 'rt', user: USER });
  });

  it('cancelling leaves the device as it was', async () => {
    saveProgress('sat', recordAttempt(emptyProgress(), { questionId: 'q1', correct: true }));
    window.history.replaceState(null, '', LINK);
    const client = fakeClient();
    renderPage(client);
    await userEvent.click(await screen.findByRole('button', { name: 'Cancelar' }));
    expect(screen.queryByText(/ana@example\.com/)).not.toBeInTheDocument();
    expect(client.acceptSession).not.toHaveBeenCalled();
    expect(loadProgress('sat').answers.q1).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Guarda tu progreso' })).toBeInTheDocument();
  });

  it('a signed-in student is not replaced by the link', async () => {
    window.history.replaceState(null, '', LINK);
    const client = fakeClient();
    await signedIn(client);
    await screen.findByRole('button', { name: 'Entrar' });
    expect(client.acceptSession).not.toHaveBeenCalled();
    await screen.findByRole('heading', { name: 'Tu cuenta' });
    expect(screen.getByText(USER.email, { exact: true })).toBeInTheDocument();
  });

  it('a recent sign-in request still requires account confirmation', async () => {
    localStorage.setItem('account-v1:started', String(Date.now()));
    window.history.replaceState(null, '', LINK);
    const client = fakeClient();
    renderPage(client);
    await screen.findByRole('button', { name: 'Entrar' });
    expect(client.acceptSession).not.toHaveBeenCalled();
    expect(client.pullProgress).not.toHaveBeenCalled();
  });

  it('a request older than ten minutes does not count', async () => {
    localStorage.setItem('account-v1:started', String(Date.now() - 11 * 60 * 1000));
    window.history.replaceState(null, '', LINK);
    const client = fakeClient();
    renderPage(client);
    expect(await screen.findByText(/ana@example\.com/)).toBeInTheDocument();
    expect(client.acceptSession).not.toHaveBeenCalled();
  });

  it('a link with a bad token says so', async () => {
    window.history.replaceState(null, '', LINK);
    const client = fakeClient();
    client.peekUser.mockRejectedValue(new Error('bad jwt'));
    renderPage(client);
    await waitFor(() => expect(screen.queryByRole('heading', { name: 'Guarda tu progreso' })).toBeInTheDocument());
    expect(client.acceptSession).not.toHaveBeenCalled();
  });
});

describe('without a confirmed age', () => {
  const unconfirmed = { display_name: null, age_confirmed_at: null };

  it('asks, and nothing reaches the cloud before the answer', async () => {
    const client = fakeClient({ profile: unconfirmed });
    await signedIn(client);
    await screen.findByRole('heading', { name: 'Confirma tu edad' });
    expect(client.pullProgress).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Tengo 13 años o más' }));
    expect(await screen.findByRole('heading', { name: 'Tu cuenta' })).toBeInTheDocument();
    expect(client.confirmAge).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(client.pullProgress).toHaveBeenCalled());
  });

  it('under 13: deletes the account and keeps the practice on the device', async () => {
    saveProgress('sat', recordAttempt(emptyProgress(), { questionId: 'q1', correct: true }));
    const client = fakeClient({ profile: unconfirmed });
    await signedIn(client);
    await userEvent.click(await screen.findByRole('button', { name: 'Tengo menos de 13' }));
    expect(await screen.findByRole('heading', { name: 'Guarda tu progreso' })).toBeInTheDocument();
    expect(client.deleteMyAccount).toHaveBeenCalledTimes(1);
    expect(loadProgress('sat').answers.q1).toBeTruthy();
  });
});

describe('signed in', () => {
  it('shows the email and that the progress is saved', async () => {
    await signedIn(fakeClient());
    expect(await screen.findByText('ana@example.com')).toBeInTheDocument();
    expect(await screen.findByText(/guardado en la nube/)).toBeInTheDocument();
  });

  it('saves the optional name', async () => {
    const client = fakeClient();
    await signedIn(client);
    await userEvent.type(await screen.findByLabelText('Tu nombre (opcional)'), 'Ana');
    await userEvent.click(screen.getByRole('button', { name: 'Guardar el nombre' }));
    expect(await screen.findByText('Guardado.')).toBeInTheDocument();
    expect(client.renameProfile).toHaveBeenCalledWith('u1', 'Ana');
  });

  it('signing out erases the progress from the device', async () => {
    saveProgress('sat', recordAttempt(emptyProgress(), { questionId: 'q1', correct: true }));
    const client = fakeClient();
    await signedIn(client);
    await screen.findByText(/guardado en la nube/);
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }));
    expect(await screen.findByRole('heading', { name: 'Guarda tu progreso' })).toBeInTheDocument();
    expect(client.pushProgress).toHaveBeenCalled();
    expect(loadProgress('sat').answers.q1).toBeUndefined();
  });

  it('does not confirm a normal sign-out or erase local work with a newer cloud document', async () => {
    saveProgress('sat', recordAttempt(emptyProgress(), { questionId: 'q1', correct: true }));
    const client = fakeClient();
    client.pullProgress.mockResolvedValue([{ module: 'sat', data: { v: 2 } }]);
    await signedIn(client);
    expect(await screen.findByText(/Actualiza Bisectriz/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }));
    expect(await screen.findByText('Hay progreso sin guardar')).toBeInTheDocument();
    expect(client.signOut).not.toHaveBeenCalled();
    expect(client.pushProgress).not.toHaveBeenCalled();
    expect(loadProgress('sat').answers.q1).toBeTruthy();
  });

  it('warns before signing out with unsaved work, and keeps it unless told', async () => {
    saveProgress('sat', recordAttempt(emptyProgress(), { questionId: 'q1', correct: true }));
    const client = fakeClient();
    client.pullProgress.mockRejectedValue(new TypeError('Failed to fetch'));
    await signedIn(client);
    await userEvent.click(await screen.findByRole('button', { name: 'Cerrar sesión' }));
    expect(await screen.findByText('Hay progreso sin guardar')).toBeInTheDocument();
    expect(client.signOut).not.toHaveBeenCalled();
    expect(loadProgress('sat').answers.q1).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión de todos modos' }));
    await waitFor(() => expect(client.signOut).toHaveBeenCalled());
  });

  it('offline, the session goes first and the error comes after: the device is still cleared', async () => {
    saveProgress('sat', recordAttempt(emptyProgress(), { questionId: 'q1', correct: true }));
    const client = fakeClient();
    client.pullProgress.mockRejectedValue(new TypeError('Failed to fetch'));
    client.signOut.mockImplementation(async () => {
      localStorage.removeItem('sb-abc-auth-token');
      throw new TypeError('Failed to fetch');
    });
    await signedIn(client);
    await userEvent.click(await screen.findByRole('button', { name: 'Cerrar sesión' }));
    await userEvent.click(await screen.findByRole('button', { name: 'Cerrar sesión de todos modos' }));
    expect(await screen.findByRole('heading', { name: 'Guarda tu progreso' })).toBeInTheDocument();
    expect(loadProgress('sat').answers.q1).toBeUndefined();
  });

  it('if the session stayed, signing out fails and the progress stays', async () => {
    saveProgress('sat', recordAttempt(emptyProgress(), { questionId: 'q1', correct: true }));
    const client = fakeClient();
    client.signOut.mockRejectedValue(new Error('session'));
    await signedIn(client);
    await userEvent.click(await screen.findByRole('button', { name: 'Cerrar sesión' }));
    await waitFor(() => expect(client.signOut).toHaveBeenCalled());
    expect(await screen.findByRole('button', { name: 'Cerrar sesión' })).toBeInTheDocument();
    expect(loadProgress('sat').answers.q1).toBeTruthy();
  });

  it('deleting the account asks twice and clears the device', async () => {
    saveProgress('sat', recordAttempt(emptyProgress(), { questionId: 'q1', correct: true }));
    const client = fakeClient();
    await signedIn(client);
    await userEvent.click(await screen.findByRole('button', { name: 'Borrar mi cuenta' }));
    expect(client.deleteMyAccount).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Sí, borrar todo' }));
    expect(await screen.findByRole('heading', { name: 'Guarda tu progreso' })).toBeInTheDocument();
    expect(client.deleteMyAccount).toHaveBeenCalledTimes(1);
    expect(loadProgress('sat').answers.q1).toBeUndefined();
  });
});
