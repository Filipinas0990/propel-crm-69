import Navbar from "@/components/Navbar";
import KelmorLogo from "@/components/KelmorLogo";

const sections = [
  {
    title: "Aceitação dos Termos",
    content: (
      <>
        <p>
          Ao acessar ou utilizar qualquer serviço da <strong>Kelmor Digital</strong> — incluindo a
          plataforma Kelmor CRM, Kelmor IA, Kelmor Chat, Kelmor Sites e Sistema de atendimento — você concorda
          com os presentes Termos de Uso em sua totalidade.
        </p>
        <p>
          Caso não concorde com qualquer disposição destes termos, pedimos que não utilize nossos
          serviços. O uso continuado após alterações nos termos implica aceitação das novas condições.
        </p>
      </>
    ),
  },
  {
    title: "Descrição do Serviço",
    content: (
      <>
        <p>
          A Kelmor oferece um conjunto de ferramentas de gestão, automação e comunicação voltadas para
          corretores, imobiliárias e empresas que desejam organizar seus processos comerciais e
          crescer com método.
        </p>
        <p>
          Reservamo-nos o direito de modificar, suspender ou descontinuar funcionalidades a qualquer
          momento, com aviso prévio sempre que possível, sem que isso gere direito a indenização.
        </p>
      </>
    ),
  },
  {
    title: "Cadastro e Responsabilidades do Usuário",
    content: (
      <>
        <p>Para utilizar a plataforma, você se compromete a:</p>
        <ul>
          <li>Fornecer informações verdadeiras, precisas e atualizadas no momento do cadastro.</li>
          <li>Manter a confidencialidade de suas credenciais de acesso (login e senha).</li>
          <li>Notificar imediatamente a Kelmor em caso de uso não autorizado da sua conta.</li>
          <li>
            Ser o único responsável por todas as atividades realizadas com suas credenciais.
          </li>
        </ul>
        <p>
          Contas criadas com informações falsas ou utilizadas de forma fraudulenta poderão ser
          canceladas sem aviso prévio.
        </p>
      </>
    ),
  },
  {
    title: "Uso Permitido e Proibido",
    content: (
      <>
        <p>Você pode utilizar a Kelmor para fins legítimos e em conformidade com a legislação vigente.</p>
        <p>É expressamente proibido:</p>
        <ul>
          <li>Usar a plataforma para enviar spam, mensagens não solicitadas ou conteúdo ilegal.</li>
          <li>Tentar acessar, modificar ou danificar sistemas, servidores ou redes da Kelmor.</li>
          <li>Realizar engenharia reversa, descompilar ou copiar qualquer parte do software.</li>
          <li>Revender, sublicenciar ou transferir acesso à plataforma para terceiros sem autorização.</li>
          <li>Utilizar os serviços para práticas que violem direitos de terceiros ou a legislação brasileira.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Propriedade Intelectual",
    content: (
      <>
        <p>
          Todo o conteúdo da plataforma — incluindo marca, logotipo, software, design, textos,
          imagens e funcionalidades — é de propriedade exclusiva da Kelmor Digital e está protegido
          pela legislação de propriedade intelectual brasileira.
        </p>
        <p>
          Ao utilizar nossos serviços, você não adquire qualquer direito de propriedade sobre o
          software ou conteúdos da plataforma. É concedida apenas uma licença limitada, não exclusiva
          e intransferível para uso pessoal ou empresarial conforme contratado.
        </p>
      </>
    ),
  },
  {
    title: "Pagamento e Planos",
    content: (
      <>
        <p>
          Os planos pagos têm suas condições descritas no momento da contratação. Ao assinar um plano,
          você autoriza a cobrança recorrente conforme a periodicidade escolhida (mensal ou anual).
        </p>
        <ul>
          <li>Cancelamentos devem ser solicitados com pelo menos 5 dias de antecedência do vencimento.</li>
          <li>Não realizamos reembolsos proporcionais por períodos não utilizados, salvo disposição contrária em lei.</li>
          <li>A Kelmor reserva-se o direito de reajustar preços com aviso prévio de 30 dias.</li>
        </ul>
      </>
    ),
  },
  {
    title: "Limitação de Responsabilidade",
    content: (
      <>
        <p>
          A Kelmor não se responsabiliza por danos indiretos, incidentais ou consequenciais
          decorrentes do uso ou da impossibilidade de uso da plataforma, incluindo perda de dados,
          lucros cessantes ou interrupção de negócios.
        </p>
        <p>
          Nos esforçamos para garantir alta disponibilidade (uptime), mas não garantimos que o serviço
          será ininterrupto ou livre de erros. Manutenções programadas serão comunicadas com antecedência.
        </p>
      </>
    ),
  },
  {
    title: "Cancelamento e Rescisão",
    content: (
      <>
        <p>
          Você pode cancelar sua conta a qualquer momento pelo painel da plataforma ou por e-mail.
          A Kelmor pode encerrar ou suspender contas que violem estes termos, sem prejuízo de outras
          medidas legais cabíveis.
        </p>
        <p>
          Após o cancelamento, seus dados serão retidos pelo prazo legal exigido e, em seguida,
          excluídos conforme nossa{" "}
          <a href="/privacidade" style={{ color: "#1452B0", fontWeight: 600 }}>
            Política de Privacidade
          </a>
          .
        </p>
      </>
    ),
  },
  {
    title: "Alterações nestes Termos",
    content: (
      <>
        <p>
          Podemos atualizar estes Termos de Uso periodicamente. Notificaremos você por e-mail ou via
          aviso na plataforma quando houver alterações relevantes. A data da última atualização é
          sempre indicada no topo desta página.
        </p>
        <p>
          O uso continuado dos serviços após a publicação das alterações constitui aceitação das
          novas condições.
        </p>
      </>
    ),
  },
  {
    title: "Legislação e Foro",
    content: (
      <>
        <p>
          Estes Termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro
          da comarca de Goiânia — GO como competente para dirimir quaisquer controvérsias decorrentes
          deste instrumento, com renúncia expressa a qualquer outro, por mais privilegiado que seja.
        </p>
      </>
    ),
  },
  {
    title: "Contato",
    content: (
      <>
        <p>Dúvidas sobre estes Termos? Fale com a gente:</p>
        <div
          style={{
            background: "#f0f5ff",
            border: "1px solid rgba(20,82,176,0.15)",
            borderRadius: 14,
            padding: "1.25rem 1.5rem",
            marginTop: "1rem",
          }}
        >
          <p style={{ margin: 0, fontWeight: 700, color: "#05091a", marginBottom: 8 }}>
            Kelmor Digital
          </p>
          <p style={{ margin: "4px 0", color: "#444" }}>
            E-mail:{" "}
            <a
              href="mailto:kelmordigital@gmail.com"
              style={{ color: "#1452B0", fontWeight: 600 }}
            >
              kelmordigital@gmail.com
            </a>
          </p>
          <p style={{ margin: "4px 0", color: "#888", fontSize: 13 }}>Brasil 🇧🇷</p>
        </div>
      </>
    ),
  },
];

const TermosPage = () => (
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
            Termos de Uso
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
            Estes Termos de Uso regem a relação entre a <strong style={{ color: "#05091a" }}>Kelmor Digital</strong> e
            seus usuários. Leia com atenção antes de utilizar qualquer serviço da plataforma.
          </p>

          <div style={{ borderTop: "1px solid #eee", marginBottom: "2rem" }} />

          {/* Sections */}
          {sections.map((section, i) => (
            <section key={i}>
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
                {section.title}
              </h2>
              <div
                style={{
                  color: "#555",
                  lineHeight: 1.8,
                  fontSize: 15,
                  paddingLeft: 42,
                }}
                className="termos-body"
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
            style={{ color: "#1452B0", fontWeight: 600, fontSize: 14, textDecoration: "none" }}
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
            <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>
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
            <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "rgba(255,255,255,0.4)" }}>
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
      .termos-body p { margin: 0 0 0.75rem; }
      .termos-body ul { margin: 0 0 0.75rem; padding-left: 1.25rem; }
      .termos-body li { margin-bottom: 0.4rem; }
      .termos-body strong { color: #111; }
    `}</style>
  </div>
);

export default TermosPage;
