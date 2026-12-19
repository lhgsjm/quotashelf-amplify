// Budget reads, writes, storage and API requests separately before provisioning.
// After approval, generate outputs and use an authenticated client for personal items.
import { a, defineData, type ClientSchema } from "@aws-amplify/backend";
const schema = a.schema({
  Deadline: a
    .model({
      name: a.string().required(),
      allowance: a.string().required(),
      expiry: a.date().required(),
      cycle: a.enum(["none", "monthly", "yearly"]),
    })
    .authorization((allow) => [allow.owner()]),
});
export type Schema = ClientSchema<typeof schema>;
export const data = defineData({
  schema,
  authorizationModes: { defaultAuthorizationMode: "userPool" },
});
