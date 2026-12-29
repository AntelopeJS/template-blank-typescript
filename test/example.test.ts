import assert from "node:assert";
import { GetModuleInfo } from "@antelopejs/interface-core";

describe("antelopejs-module", () => {
  it("starts in the test runner", async () => {
    const info = await GetModuleInfo("antelopejs-module");
    assert.strictEqual(info.status, "active");
  });
});
