import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import WhatsappPage from "@/pages/WhatsappPage";
import { siteMessages, whatsappUrl } from "@/components/home/contact";

vi.mock("@/components/Navbar", () => ({
  default: () => <nav data-testid="navbar">Navbar</nav>,
}));

vi.mock("@/components/KelmorLogo", () => ({
  default: () => <span>Logo</span>,
}));

describe("WhatsappPage", () => {
  it("renders headline", () => {
    render(<WhatsappPage />);
    expect(screen.getByText(/enquanto você dorme/i)).toBeInTheDocument();
  });

  it("CTA abre o WhatsApp direto, sem formulário", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<WhatsappPage />);
    fireEvent.click(screen.getAllByRole("button", { name: /agendar demonstração/i })[0]);
    expect(open).toHaveBeenCalledWith(whatsappUrl(siteMessages.chat), "_blank", "noopener,noreferrer");
    expect(screen.queryByText(/preencha seus dados/i)).toBeNull();
    open.mockRestore();
  });
});
