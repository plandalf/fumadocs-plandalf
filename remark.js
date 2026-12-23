// Preserve the source filename through server rendering.
export default function sourceLocation() {
  return (tree, file) => {
    function visit(node) {
      if (
        /^mdxJsx/.test(node.type) &&
        ["BuyButton", "InlineCheckout", "DeadlineTimer"].includes(node.name)
      )
        node.attributes.push({
          type: "mdxJsxAttribute",
          name: "sourceFile",
          value: file.path?.split("/").slice(-2).join("/") || "page.mdx",
        });
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}
