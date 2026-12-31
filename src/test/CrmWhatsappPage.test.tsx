import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CrmWhatsappPage from "@/pages/CrmWhatsappPage";
import { crmContacts, meta, seals, steps, symptoms } from "@/components/product/crmWhatsapp";
import { products } from "@/components/home/content";
import { whatsappUrl } from "@/components/home/contact";

describe("CrmWhatsappPage", () => {
  it("não publica marcação interna do copy deck nem função que o CRM não tem", () => {
    const { container } = render(<CrmWhatsappPage />);
    expect(document.title).toBe(meta.title);
    expect(container.textContent).not.toMatch(/VALIDAR|SUGESTÃO|confirmar/);
    expect(container.querySelector("main")!.textContent).not.toMatch(/\bIA\b|inteligência artificial|chat do site|e-mail/);
  });

  it("cada botão abre o WhatsApp com a sua mensagem", () => {
    const { container } = render(<CrmWhatsappPage />);
    const hrefs = [...container.querySelectorAll('main a[href*="wa.me"]')].map((a) => a.getAttribute("href"));
    expect([...new Set(hrefs)].sort()).toEqual(Object.values(crmContacts).map((c) => whatsappUrl(c.message)).sort());
  });

  it("links internos existem na página e os da barra voltam para a home", () => {
    const { container } = render(<CrmWhatsappPage />);
    container.querySelectorAll('a[href^="#"]').forEach((a) => expect(container.querySelector(a.getAttribute("href")!)).not.toBeNull());
    expect(container.querySelector('nav a[href="/#inicio"]')).not.toBeNull();
    expect(products.map((p) => p.href)).toContain("/crm-whatsapp");
  });
});

describe("copy da página", () => {
  it("traz os sintomas, os quatro passos e os selos", () => {
    const { container } = render(<CrmWhatsappPage />);
    [...symptoms, ...steps].forEach((x) => expect(container.textContent).toContain(x.desc));
    seals.forEach((x) => expect(container.textContent).toContain(x));
  });
});

describe("demonstração do CRM", () => {
  it("mostra a conversa do momento escolhido", () => {
    render(<CrmWhatsappPage />);
    expect(screen.queryByText(/Segue a proposta/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /08:12/ }));
    expect(screen.getAllByText(/Segue a proposta/).length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: /08:12/ })).toHaveAttribute("aria-pressed", "true");
  });
});
