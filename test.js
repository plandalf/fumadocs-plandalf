import test from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { plandalf } from "./index.js";
import { connect } from "./client.js";
import source from "./remark.js";
test("configuration and hostile MDX", () => {
  for (const host of [
    "x.com",
    "plandalf.dev",
    "x.plandalf.dev/",
    "-x.plandalf.dev",
    'a.plandalf.dev"',
  ])
    assert.throws(() => plandalf({ host }), /plandalf.js/);
  const { BuyButton, InlineCheckout, DeadlineTimer, SiteScript } = plandalf({
    mode: "test",
  });
  assert.equal(SiteScript(), null);
  assert.ok(plandalf({ loadOnEveryPage: true }).SiteScript());
  const node = { type: "mdxJsxFlowElement", name: "BuyButton", attributes: [] };
  source()(node, { path: "app/buy/page.mdx" });
  for (const props of [
    {},
    { slug: "https://x/" },
    { slug: "<x>" },
    { slug: "s", timer: '"bad' },
    { slug: "s", align: "bad" },
  ])
    assert.throws(
      () => BuyButton({ ...props, sourceFile: node.attributes[0].value }),
      /buy\/page.mdx/,
    );
  assert.throws(() => DeadlineTimer({ slug: "https://example.com/s" }));
  const html = render(
    h(BuyButton, {
      slug: "https://example.com/shop/x?y=z",
      className: '"bad',
      label: "<bad>",
      timer: "sale",
    }),
  );
  assert.match(
    html,
    /present="x".*mode="test".*apply-promo="sale".*&lt;bad&gt;/,
  );
  assert.match(html, /&quot;bad/);
  assert.match(
    render(h(InlineCheckout, { slug: "ok", mode: "live" })),
    /mount="ok".*mode="live"/,
  );
  assert.equal(
    render(h(DeadlineTimer, { slug: "sale", frame: "bar" })),
    '<div data-plandalf-promo="sale" data-plandalf-frame="bar"></div>',
  );
});
test("one async script across routes and cleanup on detach", async () => {
  const scripts = [];
  let count = 0;
  const doc = {
    querySelector: () => scripts[0],
    createElement: () => ({}),
    head: { appendChild: (s) => scripts.push(s) },
    defaultView: {
      plandalf: {
        from: () => ({
          unmount() {
            count++;
          },
        }),
      },
    },
  };
  connect(doc, "src", { isConnected: true })();
  connect(doc, "src", { isConnected: false })();
  await Promise.resolve();
  assert.deepEqual(scripts, [{ async: true, src: "src" }]);
  assert.equal(count, 1);
});
