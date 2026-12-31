import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import HomePage from "@/pages/HomePage";
import { contacts, whatsappUrl } from "@/components/home/contact";
import { navItems, offers, products } from "@/components/home/content";

describe("HomePage", () => {
  it("não publica marcação interna do copy deck", () => {
    const { container } = render(<HomePage />);
    expect(container.textContent).not.toMatch(/VALIDAR|\[manter|\[novo|Kubernetes/);
  });

  it("todo link interno aponta para algo que existe na página", () => {
    const { container } = render(<HomePage />);
    const hrefs = [...container.querySelectorAll('a[href^="#"], a[href^="/#"]')].map((a) => a.getAttribute("href")!.replace(/^\/?#/, ""));
    const menu = navItems.flatMap((n) => [n.href, ...(n.links ?? []).map((l) => l.href)]).filter((h) => h?.startsWith("#"));
    [...hrefs, ...menu.map((h) => h!.slice(1)), ...navItems.flatMap((n) => n.sections)].forEach((id) => expect(container.querySelector(`[id="${id}"]`), id).not.toBeNull());
  });

  it("o menu tem Início, Empresa e Produtos, e Produtos abre a lista de páginas", () => {
    render(<HomePage />);
    const nav = screen.getByRole("navigation", { name: "Principal" });
    expect([...nav.children].map((c) => c.textContent)).toEqual(["Início", "Empresa", "Produtos"]);
    const button = screen.getByRole("button", { name: "Produtos" });
    fireEvent.click(button);
    expect([...nav.querySelectorAll("ul a")].map((a) => a.getAttribute("href"))).toEqual(products.map((p) => p.href));
    expect(document.getElementById("produtos")).toBeNull();
    fireEvent.keyDown(button, { key: "Escape" });
    expect(nav.querySelector("ul")).toBeNull();
  });

  it("o botão da oferta abre o WhatsApp da Kelmor com a mensagem dela", () => {
    render(<HomePage />);
    const volta = offers.find((o) => o.id === "volta")!;
    expect(screen.getByText(volta.cta).closest("a")).toHaveAttribute("href", whatsappUrl(contacts.volta.message));
  });

  it("monta o link do WhatsApp com a mensagem da origem", () => {
    const url = new URL(whatsappUrl(contacts.volta.message));
    expect(url.pathname).toBe("/5564993307382");
    expect(url.searchParams.get("text")).toBe(contacts.volta.message);
  });
});
