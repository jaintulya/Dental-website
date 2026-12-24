import { test } from "node:test";
import assert from "node:assert/strict";
import { stay, day, rent, salon, quote, fits, money } from "../studio/math.ts";
import { config, draft, slugs } from "../studio/registry.ts";
const visit = (a, b, g = 2) => stay(a, b, g, 2, 4500, "2027-02-01");
test("nightly fee added once", () =>
  assert.deepEqual(visit("2027-02-01", "2027-02-03"), {
    error: "",
    total: 9600,
    nights: 2,
  }));
test("reject malformed or reversed dates, maximum stay and capacity", () => {
  for (const args of [
    ["", ""],
    ["2027-02-02", "2027-02-01"],
    ["2027-02-02", "2027-02-02"],
    ["2027-02-30", "2027-03-05"],
    ["2027-02-02", "2027-08-01"],
    ["2027-02-02", "2027-02-03", 3],
    ["2027-02-02", "2027-02-03", 0],
  ])
    assert(visit(...args).error);
  assert.equal(day(1, new Date(2028, 1, 28)), "2028-02-29");
});
test("move-in and recurring", () =>
  assert.deepEqual(rent(12000, 5000), { due: 17000, monthly: 12000 }));
test("salon time and price, detailing line items", () => {
  assert.deepEqual(salon(1400, 45, true), { price: 1900, duration: 60 });
  assert.equal(quote(900, 1000, [500, 800]), 3200);
});
test("locality, budget, bedrooms", () => {
  const h = { area: "Baner", beds: 2, price: 7600000 };
  assert(fits(h, "Baner", 7600000, 2));
  assert(!fits(h, "Baner", 3000000, 0));
  assert(!fits(h, "Baner", 7600000, 3));
  assert(!fits(h, "Aundh", 8000000, 2));
  assert.equal(money(7600000), "₹76,00,000");
});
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
