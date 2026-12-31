import Navbar from "@/components/Navbar";
import KelmorLogo from "@/components/KelmorLogo";

const sections = [
  {
    id: "dados-coletados",
    title: "1. Dados que coletamos",
    content: (
      <>
        <p>
          Ao utilizar nossos serviços, formulários de contato ou ao agendar uma demonstração, podemos
          coletar as seguintes categorias de informações:
        </p>
        <ul>
          <li><strong>Dados de identificação:</strong> nome completo e cargo ou função.</li>
          <li><strong>Dados de contato:</strong> endereço de e-mail, número de WhatsApp/telefone.</li>
          <li><strong>Dados da empresa:</strong> nome da imobiliária ou empresa, segmento de atuação.</li>
          <li>
            <strong>Dados de navegação:</strong> endereço IP, tipo de navegador, páginas visitadas,
            tempo de sessão e origem do acesso (coletados automaticamente via cookies e ferramentas
            de análise).
          </li>
          <li>
            <strong>Dados de uso da plataforma:</strong> ações realizadas dentro do sistema Kelmor,
            registros de acesso e preferências de configuração.
          </li>
        </ul>
        <p>
          A coleta é feita apenas para as finalidades descritas nesta política e sempre que
          possível mediante o seu consentimento explícito.
        </p>
      </>
    ),
  },
  {
    id: "uso-dos-dados",
    title: "2. Como utilizamos seus dados",
    content: (
      <>
        <p>Utilizamos as informações coletadas exclusivamente para as seguintes finalidades:</p>
        <ul>
          <li>Prestar, operar e melhorar continuamente os serviços e funcionalidades da plataforma Kelmor.</li>
          <li>Entrar em contato para confirmar demonstrações agendadas, responder dúvidas e oferecer suporte.</li>
          <li>Enviar comunicações relevantes sobre atualizações, novos recursos e conteúdos educativos — você pode cancelar o recebimento a qualquer momento.</li>
          <li>Analisar padrões de uso de forma agregada e anônima para aprimorar a experiência do produto.</li>
          <li>Cumprir obrigações legais e regulatórias aplicáveis à nossa atividade.</li>
        </ul>
        <p>
          Nunca utilizamos seus dados para finalidades incompatíveis com as listadas acima sem obter
          novo consentimento.
        </p>
      </>
    ),
  },
  {
    id: "compartilhamento",
    title: "3. Compartilhamento e venda de dados",
    content: (
      <>
        <p>
          <strong>A Kelmor não vende, aluga nem comercializa seus dados pessoais a terceiros, em hipótese alguma.</strong>
        </p>
        <p>
          Podemos compartilhar informações com prestadores de serviço que atuam em nosso nome — como
          plataformas de hospedagem, ferramentas de análise e serviços de e-mail — sob contratos que
          os obrigam a manter a confidencialidade e a utilizar os dados apenas para as finalidades
          por nós determinadas.
        </p>
        <p>
          Fora dessas situações, seus dados somente serão compartilhados quando exigido por lei,
          ordem judicial ou autoridade competente.
        </p>
      </>
    ),
  },
  {
    id: "seus-direitos",
    title: "4. Seus direitos e exclusão de dados",
    content: (
      <>
        <p>
          Em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018), você tem
          direito a:
        </p>
        <ul>
          <li>Confirmar a existência de tratamento dos seus dados.</li>
          <li>Acessar as informações que mantemos sobre você.</li>
          <li>Corrigir dados incompletos, inexatos ou desatualizados.</li>
          <li>Solicitar a portabilidade dos seus dados para outro fornecedor.</li>
          <li>Revogar o consentimento concedido, a qualquer momento.</li>
          <li>Solicitar a exclusão ou anonimização dos seus dados pessoais.</li>
        </ul>
        <p>
          Para exercer qualquer um desses direitos, basta enviar um e-mail para{" "}
          <a href="mailto:kelmordigital@gmail.com" style={{ color: "#1452B0", fontWeight: 600 }}>
            kelmordigital@gmail.com
          </a>{" "}
          com o assunto <strong>"Proteção de Dados"</strong>. Atendemos sua solicitação em até
          15 dias úteis.
        </p>
      </>
    ),
  },
  {
    id: "contato",
    title: "5. Contato",
    content: (
      <>
        <p>
          Se tiver dúvidas sobre esta Política de Privacidade ou sobre o tratamento dos seus dados,
          entre em contato conosco:
        </p>
        <div
          style={{
            background: "#f0f5ff",
            border: "1px solid rgba(20,82,176,0.15)",
            borderRadius: 14,
            padding: "1.25rem 1.5rem",
            marginTop: "1rem",
          }}
        >
          <p style={{ margin: 0, fontWeight: 700, color: "#05091a", marginBottom: 8 }}>Kelmor Digital</p>
          <p style={{ margin: "4px 0", color: "#444" }}>
            E-mail:{" "}
            <a href="mailto:kelmordigital@gmail.com" style={{ color: "#1452B0", fontWeight: 600 }}>
              kelmordigital@gmail.com
            </a>
          </p>
          <p style={{ margin: "4px 0", color: "#444" }}>
            WhatsApp:{" "}
            <a
              href="https://wa.me/5564993307382"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#1452B0", fontWeight: 600 }}
            >
              Entre em contato pelo site
            </a>
          </p>
          <p style={{ margin: "4px 0", color: "#888", fontSize: 13 }}>Brasil 🇧🇷</p>
        </div>
      </>
    ),
  },
];

const PrivacidadePage = () => (
  <div className="min-h-screen" style={{ background: "#f8f8f8" }}>
    <Navbar />

    <main style={{ paddingTop: 100 }}>
      {/* Hero strip */}
      <div style={{ background: "#05091a", padding: "3.5rem 1.5rem 3rem" }}>
        <div className="mx-auto" style={{ maxWidth: 760 }}>
          <p
            style={{
              display: "inline-block",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#1452B0",
              background: "rgba(20,82,176,0.15)",
              borderRadius: 99,
              padding: "4px 14px",
              marginBottom: 16,
            }}
          >
            Legal
          </p>
          <h1
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.2,
              marginBottom: 12,
            }}
          >
            Política de Privacidade
          </h1>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>
            Última atualização: junho de 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: "3rem 1.5rem 5rem" }}>
        <div
          className="mx-auto"
          style={{
            maxWidth: 760,
            background: "#fff",
            borderRadius: 20,
            padding: "clamp(1.5rem, 4vw, 3rem)",
            boxShadow: "0 4px 32px rgba(5,9,26,0.06)",
            border: "1px solid rgba(5,9,26,0.06)",
          }}
        >
          {/* Intro */}
          <p style={{ color: "#555", lineHeight: 1.8, marginBottom: "2rem", fontSize: 15 }}>
            A <strong style={{ color: "#05091a" }}>Kelmor</strong> tem o compromisso de proteger a
            privacidade de seus clientes, leads e visitantes. Esta política explica de forma clara
            quais dados coletamos, como os utilizamos e quais são os seus direitos.
          </p>

          <div style={{ borderTop: "1px solid #eee", marginBottom: "2rem" }} />

          {/* Sections */}
          {sections.map((section, i) => (
            <section key={section.id} id={section.id}>
              <h2
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "#05091a",
                  marginBottom: "0.85rem",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    display: "inline-grid",
                    placeItems: "center",
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "rgba(20,82,176,0.1)",
                    color: "#1452B0",
                    fontSize: 13,
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </span>
                {section.title.replace(/^\d+\.\s/, "")}
              </h2>
              <div
                style={{
                  color: "#555",
                  lineHeight: 1.8,
                  fontSize: 15,
                  paddingLeft: 42,
                }}
                className="privacy-body"
              >
                {section.content}
              </div>
              {i < sections.length - 1 && (
                <div style={{ borderTop: "1px solid #f0f0f0", margin: "2rem 0" }} />
              )}
            </section>
          ))}
        </div>

        {/* Back link */}
        <div className="mx-auto text-center" style={{ maxWidth: 760, marginTop: "2rem" }}>
          <a
            href="/"
            style={{
              color: "#1452B0",
              fontWeight: 600,
              fontSize: 14,
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
            onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
          >
            ← Voltar para o início
          </a>
        </div>
      </div>
    </main>

    {/* Footer */}
    <footer className="relative py-16" style={{ background: "#05091a" }}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <KelmorLogo variant="light" size={20} />
            <p
              className="mt-4 text-sm leading-relaxed"
              style={{ color: "rgba(255,255,255,0.55)", maxWidth: 320 }}
            >
              Tecnologia para empresas que querem crescer com método, no seu ritmo.
            </p>
          </div>

          <div>
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-4"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Produtos
            </p>
            <ul className="space-y-2">
              {[
                { label: "kelmor Gestão", href: "/gestao" },
                { label: "kelmor IA", href: "/ia" },
                { label: "kelmor Chat", href: "/whatsapp" },
                { label: "kelmor Sites", href: "/sites" },
                { label: "Sistema de atendimento", href: "/speedchat" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm transition-colors"
                    style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-4"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Empresa
            </p>
            <ul className="space-y-2">
              {[
                { label: "FAQ", href: "/#faq" },
                { label: "Contato", href: "/#cta" },
                { label: "Privacidade", href: "/privacidade" },
                { label: "Termos", href: "/termos" },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm transition-colors"
                    style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
            © {new Date().getFullYear()} kelmor. Todos os direitos reservados.
          </p>
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
            Feito no Brasil 🇧🇷
          </p>
        </div>
      </div>
    </footer>

    <style>{`
      .privacy-body p { margin: 0 0 0.75rem; }
      .privacy-body ul { margin: 0 0 0.75rem; padding-left: 1.25rem; }
      .privacy-body li { margin-bottom: 0.4rem; }
      .privacy-body strong { color: #111; }
    `}</style>
  </div>
);

export default PrivacidadePage;
