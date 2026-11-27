import assert from "node:assert/strict";
import { test } from "node:test";
import { deriveId } from "./id.ts";

test("derives listing ids from npm names", () => {
  assert.equal(deriveId("@omercnet/remio-dracula"), "dracula");
  assert.equal(deriveId("remio-defer"), "defer");
  assert.equal(deriveId("@alhassanaraouf/remio-base2tone-theme"), "base2tone-theme");
  assert.equal(deriveId("@sayrio/remio-plugin"), "sayrio");
  assert.equal(deriveId("@acme/review-remio-plugin"), "review");
  assert.equal(deriveId("remio"), "remio");
});
