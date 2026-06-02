import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import WhatsappPage from "@/pages/WhatsappPage";

vi.mock("@/lib/supabaseClient", () => ({
  supabase: {
    from: () => ({ insert: vi.fn().mockResolvedValue({ error: null }) }),
  },
}));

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

  it("opens modal when hero CTA is clicked", () => {
    render(<WhatsappPage />);
    const ctaBtns = screen.getAllByRole("button", { name: /agendar demonstração/i });
    fireEvent.click(ctaBtns[0]);
    expect(screen.getByText(/preencha seus dados/i)).toBeInTheDocument();
  });

  it("modal step 1 advances on valid input", async () => {
    render(<WhatsappPage />);
    fireEvent.click(screen.getAllByRole("button", { name: /agendar demonstração/i })[0]);
    fireEvent.change(screen.getByPlaceholderText(/ex: joão/i), { target: { value: "João", name: "nome" } });
    fireEvent.change(screen.getByPlaceholderText(/\(11\)/i), { target: { value: "11999999999", name: "whatsapp" } });
    fireEvent.click(screen.getByRole("button", { name: /continuar/i }));
    await waitFor(() => expect(screen.getByPlaceholderText(/seuemail/i)).toBeInTheDocument());
  });
});
