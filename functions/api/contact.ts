// Cloudflare Pages Function: POST /api/contact → Brevo transactional e-mail to CONTACT_TO. Logic in lib/api.ts.
import { type Env, handleContact } from "../../lib/api";

export const onRequestPost = ({
  request,
  env,
}: {
  request: Request;
  env: Env;
}) => handleContact(request, env);
