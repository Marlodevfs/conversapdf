import { handleRoot } from '../lib/root-redirect';

export const onRequestGet = ({ request }: { request: Request }) => handleRoot(request);
// HEAD answers like GET (the static index.html would otherwise reply 200).
export const onRequestHead = onRequestGet;
