import { useLanguage } from '../i18n';
import { Button } from '../ui';
import { useAccount } from './accountContext';
import { GUTTER } from '../shell/layout';

// Show the verified email before attaching practice to the account.
export default function LinkPrompt() {
  const { t } = useLanguage();
  const { pendingLink, acceptLink, declineLink } = useAccount();
  if (!pendingLink) return null;
  return (
    <section role="alert" aria-labelledby="link-prompt" className="border-b border-line bg-surface">
      <div className={`${GUTTER} flex flex-col gap-3 py-4`}>
        <h2 id="link-prompt" className="font-ui text-base font-semibold text-ink">{t('account.linkTitle')}</h2>
        <p className="type-small m-0 break-words text-ink">{t('account.linkPromptBody', { email: pendingLink.email })}</p>
        <div className="flex flex-wrap gap-3">
          <Button onClick={acceptLink}>{t('account.linkAccept')}</Button>
          <Button variant="quiet" onClick={declineLink}>{t('account.linkCancel')}</Button>
        </div>
      </div>
    </section>
  );
}
