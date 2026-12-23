import { createElement as h } from "react";
import { settings, element } from "./markup.js";
import { Widget } from "./client.js";
export function plandalf(options = {}, file = "plandalf.js") {
  const config = settings(options, file);
  function make(kind) {
    return ({ sourceFile = file, ...props }) => {
      const parts = element(kind, props, config, sourceFile);
      return h(Widget, { key: JSON.stringify(parts), src: config.src, parts });
    };
  }
  return {
    BuyButton: make("BuyButton"),
    InlineCheckout: make("InlineCheckout"),
    DeadlineTimer: make("DeadlineTimer"),
    SiteScript: () =>
      config.loadOnEveryPage ? h(Widget, { src: config.src }) : null,
  };
}
