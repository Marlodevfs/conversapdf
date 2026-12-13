import { handleRoot } from '../lib/root-redirect';

export const onRequestGet = ({ request }: { request: Request }) => handleRoot(request);
