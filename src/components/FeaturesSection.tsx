import { Activity, Bell, Calendar, Filter, Lock, Plug, Smartphone, Users } from "lucide-react";

const features = [
  { icon: Activity,    title: "Pipeline em tempo real",     desc: "Veja cada lead na etapa exata, do primeiro contato ao fechamento." },
  { icon: Bell,        title: "Lembretes inteligentes",     desc: "Nunca esqueça um follow-up — o sistema lembra por você." },
  { icon: Calendar,    title: "Agenda integrada",           desc: "Reuniões e visitas sincronizadas com Google Calendar." },
  { icon: Filter,      title: "Qualificação automática",    desc: "A IA separa leads prontos para comprar dos curiosos antes de você gastar tempo." },
  { icon: Users,       title: "Equipe e permissões",        desc: "Trabalhe sozinho ou com seu time, cada um com seu acesso." },
  { icon: Smartphone,  title: "Funciona no celular",        desc: "Aplicativo rápido para responder e fechar em qualquer lugar." },
  { icon: Plug,        title: "Integra com tudo",           desc: "WhatsApp, e-mail, portais e ferramentas — sem trabalho duplicado." },
  { icon: Lock,        title: "Dados protegidos",           desc: "Infraestrutura em nuvem brasileira, em conformidade com a LGPD." },
];

const FeaturesSection = () => (
  <section id="funcionalidades" className="relative py-24 md:py-32 bg-[#fafaf7]">
    <div className="mx-auto max-w-7xl px-6">
      <div className="max-w-2xl mb-16">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1452B0] mb-3">Funcionalidades</p>
        <h2 className="font-display font-bold text-4xl md:text-5xl text-[#05091a] tracking-tight">
          Construído pra resolver problema real.
        </h2>
        <p className="mt-4 text-lg text-[#2d3142]/70">
          Cada recurso nasceu ouvindo quem já cansou de ferramenta que promete e não entrega.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f) => {
          const Icon = f.icon;
          return (
            <div
              key={f.title}
              className="p-6 rounded-2xl bg-white border border-[#05091a]/6 hover:border-[#1452B0]/30 hover:-translate-y-1 transition-all"
              style={{ boxShadow: "0 1px 2px rgba(5,9,26,0.04)" }}
            >
              <span
                className="grid place-items-center w-10 h-10 rounded-lg mb-5"
                style={{ background: "linear-gradient(135deg, rgba(20,82,176,0.12), rgba(59,130,246,0.06))" }}
              >
                <Icon className="w-5 h-5 text-[#1452B0]" strokeWidth={2} />
              </span>
              <h3 className="font-semibold text-[#05091a] mb-2">{f.title}</h3>
              <p className="text-sm text-[#2d3142]/70 leading-relaxed">{f.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
