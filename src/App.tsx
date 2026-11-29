import { useState, useEffect } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Services from "./pages/Services";
import Impressum from "./pages/Impressum";
import Privacy from "./pages/Privacy";
import Auth from "./pages/Auth";
import OAuthConsent from "./pages/OAuthConsent";
import NotFound from "./pages/NotFound";
import BandwerkDemo from "./demo/pages/BandwerkDemo";
import InstagramDemo from "./demo/pages/InstagramDemo";
import SteuerAssistentDemo from "./demo/pages/SteuerAssistentDemo";
import AiChatbot from "./pages/services/AiChatbot";
import Workshops from "./pages/services/Workshops";
import ProcessAudit from "./pages/services/ProcessAudit";
import Automation from "./pages/services/Automation";
import AiCompliance from "./pages/services/AiCompliance";
import { TenderAssistantRoute, TenderSearchRoute, SolutionRoute, LegacyTenderRedirect } from "./routes/LocalizedPages";
import InstagramPost from "./pages/InstagramPost";
import LoadingScreen from "./components/LoadingScreen";
import NewsletterPopup from "./components/NewsletterPopup";
import CookieBanner from "./components/CookieBanner";
import { Navigate } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import { HelmetProvider } from 'react-helmet-async';

const queryClient = new QueryClient();

const BlogRedirect = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language.startsWith('de') ? 'de' : 'en';
  return <Navigate to={`/${currentLang}/blog`} replace />;
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  const [showLoading, setShowLoading] = useState(() => {
    // Never delay auth / OAuth consent routes behind the intro animation.
    const path = window.location.pathname;
    if (path === '/auth' || path.startsWith('/.lovable/oauth')) return false;
    // Only show loading screen once per session
    const hasSeenLoading = sessionStorage.getItem('hasSeenLoading');
    return !hasSeenLoading;
  });

  const handleLoadingComplete = () => {
    sessionStorage.setItem('hasSeenLoading', 'true');
    setShowLoading(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <TooltipProvider>
          {showLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            {!showLoading && <NewsletterPopup />}
            <CookieBanner />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/blog" element={<BlogRedirect />} />
              <Route path="/:lang/blog" element={<Blog />} />
              <Route path="/:lang/blog/:slug" element={<BlogPost />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/ai-chatbot" element={<AiChatbot />} />
              <Route path="/services/ai-chatbot-team" element={<AiChatbot />} />
              <Route path="/services/workshops" element={<Workshops />} />
              <Route path="/services/process-audit" element={<ProcessAudit />} />
              <Route path="/services/automation" element={<Automation />} />
              <Route path="/services/ai-compliance" element={<AiCompliance />} />
              <Route path="/services/tender-assistant" element={<LegacyTenderRedirect />} />
              <Route path="/de/services/tender-assistant" element={<TenderAssistantRoute lang="de" />} />
              <Route path="/en/services/tender-assistant" element={<TenderAssistantRoute lang="en" />} />
              <Route path="/de/services/tender-search-assistant" element={<TenderSearchRoute lang="de" />} />
              <Route path="/en/services/tender-search-assistant" element={<TenderSearchRoute lang="en" />} />
              <Route path="/de/loesungen/:slug" element={<SolutionRoute lang="de" />} />
              <Route path="/en/solutions/:slug" element={<SolutionRoute lang="en" />} />
              <Route path="/impressum" element={<Impressum />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
              <Route path="/instagrampost" element={<InstagramPost />} />
              {/* ISOLATED DEMO ROUTES */}
              <Route path="/demo/bandwerk" element={<BandwerkDemo />} />
              <Route path="/demo/instagram" element={<InstagramDemo />} />
              <Route path="/demo/steuer-assistent" element={<SteuerAssistentDemo />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </HelmetProvider>
    </QueryClientProvider>
  );
};

export default App;
