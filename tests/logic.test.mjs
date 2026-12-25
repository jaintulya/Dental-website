import { test } from "node:test";
import assert from "node:assert/strict";
import { config, draft, slugs } from "../studio/registry.ts";
test("portfolio size", () => assert.equal(slugs.length, 13));
test("missing contacts and invalid destinations", () => {
  assert.equal(draft("gym", config()).wa, "");
  assert.deepEqual(
    config(
      "",
      "+9&x",
      "x@x.com?bcc=",
      "https://instagram.com.bad.test/user",
      "javascript:alert(1)",
    ),
    config(),
  );
});
test("encoded draft round trip for all businesses", () => {
  const c = config(
    "Example",
    "919999999999",
    "a+b@example.org",
    "https://www.instagram.com/example/",
    "https://example.org",
  );
  for (const id of slugs) {
    const { message, wa } = draft(id, c);
    const url = new URL(wa);
    assert.equal(url.origin, "https://wa.me");
    assert.equal(url.searchParams.get("text"), message);
    assert(message.endsWith("https://example.org/" + id));
  }
  assert.match(draft("hostel-pg", c).wa, /%26/);
  assert.match(draft("gym", c).wa, /%E2%80%99/);
});
