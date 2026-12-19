// Future opt-in sync only. Check eligible monthly active users and email delivery
// allowances before enabling. The public demo must remain signed out.
import { defineAuth } from "@aws-amplify/backend";
export const auth = defineAuth({ loginWith: { email: true } });
