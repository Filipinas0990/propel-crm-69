import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HomePage from "./pages/HomePage.tsx";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import Metrics from "@/pages/metrics.tsx";
import Admin from "@/pages/admin.tsx";
import GestaoPage from "@/pages/GestaoPage.tsx";
import IaPage from "@/pages/IaPage.tsx";
import ChatPage from "@/pages/ChatPage.tsx";
import SitesPage from "@/pages/SitesPage.tsx";
import WhatsappPage from "@/pages/WhatsappPage.tsx";
import PrivacidadePage from "@/pages/PrivacidadePage.tsx";
import TermosPage from "@/pages/TermosPage.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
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
      </BrowserRouter>

    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
