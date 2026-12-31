import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProductPage from "@/pages/ProductPage";
import { productPages, type ProductSlug } from "@/components/product/products";
import { products } from "@/components/home/content";
import { whatsappUrl } from "@/components/home/contact";

describe.each(Object.keys(productPages) as ProductSlug[])("ProductPage %s", (slug) => {
  it("tem título próprio e todo botão leva ao WhatsApp com a mensagem do produto", () => {
    const { container } = render(<ProductPage slug={slug} />);
    expect(document.title).toBe(productPages[slug].title);
    const links = [...container.querySelectorAll('header a[href*="wa.me"], main a[href*="wa.me"]')];
    expect(links.length).toBeGreaterThanOrEqual(3);
    links.forEach((a) => expect(a).toHaveAttribute("href", whatsappUrl(productPages[slug].message)));
    expect(container.querySelector("form, input")).toBeNull();
  });

  it("está listada no rodapé", () => {
    expect(products.map((p) => p.href)).toContain(`/${slug}`);
  });
});
