import assert from "node:assert/strict";
import { test } from "node:test";
import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "@/lib/site") return { url: new URL("../site.ts", import.meta.url).href, shortCircuit: true };
    return nextResolve(specifier, context);
  },
});
const { readJson, repairText, stripListBullets } = await import("./encoding.ts");

test("repairs mixed WordPress entities and broken punctuation", () => {
  assert.equal(
    repairText("Children&#226;€™s Privacy â€“ third party&acirc;&euro;&trade;s policy"),
    "Children’s Privacy – third party’s policy",
  );
  assert.equal(repairText("Before Ã¢â‚¬â„¢ after"), "Before ’ after");
  assert.equal(repairText("Heading â€"), "Heading ");
  assert.equal(repairText("Cost &pound;10 &amp; fa&ccedil;ade"), "Cost &pound;10 &amp; fa&ccedil;ade");
});

test("removes hand-typed list markers without dropping ordinary bullets", () => {
  assert.equal(
    stripListBullets('<ul><li>&bull; &#226;€&#162; Detail</li></ul><p>One &#226;€&#162; Two</p>'),
    "<ul><li>Detail</li></ul><p>One • Two</p>",
  );
});

test("repairs JSON Unicode escapes after parsing", async () => {
  const response = new Response('{"page":{"seo":"BVK \\u00e2\\u20ac\\u201c Mesh","items":["Third party&#xE2;€™s"]}}');
  assert.deepEqual(await readJson(response), {
    page: { seo: "BVK – Mesh", items: ["Third party’s"] },
  });
});
