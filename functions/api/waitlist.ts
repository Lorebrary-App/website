// Cloudflare Pages Function: POST /api/waitlist → Brevo double opt-in. Logic in lib/api.ts.
import { type Env, handleWaitlist } from "../../lib/api";

export const onRequestPost = ({
  request,
  env,
}: {
  request: Request;
  env: Env;
}) => handleWaitlist(request, env);
