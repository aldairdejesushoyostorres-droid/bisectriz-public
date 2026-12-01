import { createContext, useContext } from 'react';

// status: 'anonymous'    no account here (everything works, on the device)
//         'loading'      a session exists, still reading it
//         'needsAge'     signed in, 13+ not confirmed: nothing reaches the cloud yet
//         'ready'        signed in and syncing
//         'unavailable'  signed in, but the profile could not be read (offline)
// pendingLink: { email } when a link brought a session this browser did not ask for.
export const ANONYMOUS = { status: 'anonymous', user: null, profile: null, sync: { status: 'idle' }, linkError: null, pendingLink: null, signedIn: false };

export const AccountContext = createContext(ANONYMOUS);

export const useAccount = () => useContext(AccountContext);
