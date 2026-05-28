import Navbar from "@/components/Navbar";
import KelmorLogo from "@/components/KelmorLogo";

const WhatsappPage = () => (
  <div className="min-h-screen" style={{ background: "#0a0a0a" }}>
    <style>{`
      .ann-bar { background: #1452B0; padding: 9px 20px; text-align: center; position: fixed; top: 0; left: 0; right: 0; z-index: 51; }
      .ann-bar span { font-size: 12px; font-weight: 700; color: #fff; letter-spacing: 0.08em; text-transform: uppercase; }
      @media (max-width: 500px) { .ann-bar { display: none; } }
      .kelmor-footer-links a { color: rgba(255,255,255,0.35); text-decoration: none; font-size: 13px; }
    `}</style>
    <div className="ann-bar"><span>Assistente virtual no WhatsApp do corretor</span></div>
    <Navbar />

    <section style={{ padding: "200px 20px 120px", textAlign: "center" }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", background: "rgba(20,82,176,0.15)", border: "1px solid rgba(20,82,176,0.3)", borderRadius: 999, marginBottom: 32 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#93b4ef", letterSpacing: "0.07em" }}>IMOBILIÁRIO · EM BREVE</span>
      </div>
      <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", fontWeight: 900, color: "#fff", marginBottom: 20, lineHeight: 1.05 }}>
        Kelmor <span style={{ color: "#1452B0" }}>Chat</span>
      </h1>
      <p style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.7 }}>
        Assistente virtual que fica no WhatsApp do corretor. Responde leads, agenda visitas e mantém o contato aquecido — tudo dentro do número do próprio corretor.
      </p>
      <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "14px 32px", background: "rgba(255,255,255,0.07)", color: "#fff", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, textDecoration: "none", fontSize: 15, fontWeight: 600 }}>
        ← Voltar para o início
      </a>
    </section>

    <footer style={{ background: "#000", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "32px 24px", textAlign: "center" }}>
      <KelmorLogo variant="light" size={22} />
      <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", marginTop: 12 }}>© 2026 Kelmor. Todos os direitos reservados.</p>
    </footer>
  </div>
);

export default WhatsappPage;
