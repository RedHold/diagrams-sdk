// CommonJS consumers must resolve the package through its exports map.
// Run: npm run build && npm test  (node --test).
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

test("require('@diagrams-so/sdk') resolves through package exports", () => {
  const sdk = require("@diagrams-so/sdk");
  assert.equal(typeof sdk.DiagramsClient, "function");
  assert.equal(typeof sdk.DiagramsAPIError, "function");
});
