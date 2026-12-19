// Design sketch only. Add backend dependencies and type-check separately before use.
import { defineBackend } from "@aws-amplify/backend";
import { auth } from "./auth/resource";
import { data } from "./data/resource";
defineBackend({ auth, data });
