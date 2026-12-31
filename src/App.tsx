import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import HomePage from "./pages/HomePage.tsx";

// Só a home vai no pacote inicial. As outras páginas (admin com gráficos, landings, Supabase…)
// viram arquivos separados, baixados apenas quando alguém abre a rota.
const Index = lazy(() => import("./pages/Index.tsx"));
const ProductPage = lazy(() => import("./pages/ProductPage.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const Metrics = lazy(() => import("@/pages/metrics.tsx"));
const Admin = lazy(() => import("@/pages/admin.tsx"));
const GestaoPage = lazy(() => import("@/pages/GestaoPage.tsx"));
const IaPage = lazy(() => import("@/pages/IaPage.tsx"));
const ChatPage = lazy(() => import("@/pages/ChatPage.tsx"));
const SitesPage = lazy(() => import("@/pages/SitesPage.tsx"));
const WhatsappPage = lazy(() => import("@/pages/WhatsappPage.tsx"));
const PrivacidadePage = lazy(() => import("@/pages/PrivacidadePage.tsx"));
const TermosPage = lazy(() => import("@/pages/TermosPage.tsx"));

// Toaster/Tooltip/React Query do template saíram daqui: nenhuma página usa e eles pesavam no pacote inicial.
const App = () => (
  <BrowserRouter>
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* key: cada produto monta a página do zero */}
        <Route path="/crm" element={<ProductPage key="crm" slug="crm" />} />
        <Route path="/financas" element={<ProductPage key="financas" slug="financas" />} />
        <Route path="/financas-empresas" element={<ProductPage key="financas-empresas" slug="financas-empresas" />} />
        <Route path="/conciliador" element={<ProductPage key="conciliador" slug="conciliador" />} />
        <Route path="/imobiliarias" element={<Index />} />
        <Route path="/gestao" element={<GestaoPage />} />
        <Route path="/ia" element={<IaPage />} />
        <Route path="/speedchat" element={<ChatPage />} />
        <Route path="/whatsapp" element={<WhatsappPage />} />
        <Route path="/sites" element={<SitesPage />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/metrics" element={<Metrics />} />
        <Route path="/privacidade" element={<PrivacidadePage />} />
        <Route path="/termos" element={<TermosPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
