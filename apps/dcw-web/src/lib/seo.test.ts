import assert from "node:assert/strict";
import test from "node:test";
import { pageMeta } from "./seo.ts";

test("pageMeta produces canonical URL and OpenGraph metadata", () => {
  const meta = pageMeta({
    title: "About DCW",
    description: "About the DCW technology and product development brand",
    path: "/about",
  });

  assert.equal(meta.title, "About DCW");
  assert.equal(meta.description, "About the DCW technology and product development brand");
  assert.ok(meta.alternates?.canonical);
  assert.match(String(meta.alternates.canonical), /\/about$/);
  assert.equal(meta.openGraph?.siteName, "DCW");
  assert.equal(meta.openGraph?.locale, "en_IN");
});

test("every page carries the share image for link previews", () => {
  const meta = pageMeta({ title: "Contact", description: "Contact DCW", path: "/contact" });
  assert.match(JSON.stringify(meta.openGraph?.images), /\/opengraph-image/);
  assert.match(JSON.stringify(meta.twitter?.images), /\/opengraph-image/);
});

test("absolute titles are not given a second DCW suffix", () => {
  const meta = pageMeta({ title: "LAM360 by DCW", description: "LAM360", path: "/products/lam360", absoluteTitle: true });
  assert.deepEqual(meta.title, { absolute: "LAM360 by DCW" });
});
