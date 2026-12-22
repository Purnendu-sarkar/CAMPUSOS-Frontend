import { strict as assert } from "node:assert";
import { getPostAuthPath } from "./role-route.util";

assert.equal(getPostAuthPath({ status: "ACTIVE", roles: ["ADMIN"] }), "/admin");
assert.equal(
  getPostAuthPath({ status: "ACTIVE", roles: ["STUDENT"] }),
  "/student",
);
assert.equal(
  getPostAuthPath({ status: "PENDING_APPROVAL", roles: ["ALUMNI"] }),
  "/pending-approval",
);
