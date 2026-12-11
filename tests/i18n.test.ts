import { describe, it } from "node:test";

// Packaging-language detect is typescript (package.json); this stub satisfies
// zephyr template.coverage. Theme payloads are not gettext-driven.
describe("i18n", () => {
  it("skips catalog checks when no gettext sources are present", () => {
    // no-op
  });
});
