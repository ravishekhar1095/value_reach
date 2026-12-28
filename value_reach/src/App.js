import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import './App.css';
import './redesign.css';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import Header from './Header';
import Footer from './Footer';
import { Blog, About, UseCases, Integration, Questions } from './Resources';
import './Suite.css';
import Updates from './Updates';
import HomePage from './CommunicationHome';
import BusinessSms from './BusinessSms';
import { WhatsAppPage, RcsPage, VoicePage, EmailPage } from './ChannelExperiences';
import PlatformPage from './PlatformPage';
import ChannelsPage from './ChannelsPage';
import AutomationPage from './AutomationPage';
import IndustriesPage from './IndustriesPage';
import ObservabilityPage from './ObservabilityPage';
import ContactPage from './ContactPage';
import DevelopersPage from './DevelopersPage';
import PricingPage from './PricingPage';
import LegalHubPage from './LegalHubPage';
import PrivacyPolicyPage from './PrivacyPolicyPage';
import CookiePolicyPage from './CookiePolicyPage';
import TermsPage from './TermsPage';
import AcceptableUsePage from './AcceptableUsePage';
import CompliancePage from './CompliancePage';
import ChatbotPage from './ChatbotPage';

function PageScroll() {
  const { pathname, hash } = useLocation();
  const navigation = useNavigationType();
  React.useLayoutEffect(() => {
    if (navigation !== 'POP' && !hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, navigation]);
  return null;
}

function App() {
  const theme = createTheme({
    palette: {
      primary: { main: '#0b5cff' },
      secondary: { main: '#ff6b35' },
      background: { default: '#f5f7fa' },
    },
    typography: {
      fontFamily: "'Manrope', 'Space Grotesk', sans-serif",
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="page">
          <PageScroll />
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/whatsapp-business-api" element={<WhatsAppPage />} />
              <Route path="/sms-api" element={<BusinessSms />} />
              <Route path="/rcs-messaging" element={<RcsPage />} />
              <Route path="/email-api" element={<EmailPage />} />
              <Route path="/voice-api" element={<VoicePage />} />
              <Route path="/chatbot" element={<ChatbotPage />} />
              <Route path="/sigmo" element={<ChatbotPage />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/about-us" element={<About />} />
              <Route path="/use-cases" element={<UseCases />} />
              <Route path="/api-integration" element={<Integration />} />
              <Route path="/faq" element={<Questions />} />
              <Route path="/whats-new" element={<Updates />} />
              <Route path="/platform" element={<PlatformPage />} />
              <Route path="/channels" element={<ChannelsPage />} />
              <Route path="/automation" element={<AutomationPage />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/observability" element={<ObservabilityPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/developers" element={<DevelopersPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/legal" element={<LegalHubPage />} />
              <Route path="/legal/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/legal/cookie-policy" element={<CookiePolicyPage />} />
              <Route path="/legal/terms" element={<TermsPage />} />
              <Route path="/legal/acceptable-use" element={<AcceptableUsePage />} />
              <Route path="/legal/compliance" element={<CompliancePage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
