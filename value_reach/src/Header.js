import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Building2,
  ChevronDown,
  Code2,
  FileText,
  GitBranch,
  HelpCircle,
  Layers,
  Menu,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import ChannelBrandLogo, { channelBrands } from './ChannelBranding';
import ContactModal from './ContactModal';

const LOGO_IMAGE = '/logo-transparent.png';

const navMenus = [
  {
    key: 'solutions',
    label: 'Solutions',
    columns: [
      {
        heading: 'Messaging Channels',
        items: [
          { label: 'Bulk SMS', desc: 'Login codes and alerts', to: '/sms-api', brandKey: 'sms' },
          { label: 'WhatsApp Business', desc: 'Order updates and support', to: '/whatsapp-business-api', brandKey: 'whatsapp' },
          { label: 'RCS Messaging', desc: 'Messages with photos and buttons', to: '/rcs-messaging', brandKey: 'rcs' },
        ],
      },
      {
        heading: 'Voice, Email & AI',
        items: [
          { label: 'Bulk Email', desc: 'Newsletters and offers', to: '/email-api', brandKey: 'email' },
          { label: 'Voice Calls', desc: 'Automated calls and reminders', to: '/voice-api', brandKey: 'voice' },
          { label: 'Chatbot', desc: 'Answer questions and collect enquiries', to: '/sigmo', brandKey: 'chatbot' },
        ],
      },
    ],
    footer: { label: 'Compare all 5 channels', to: '/channels' },
  },
  {
    key: 'platform',
    label: 'Platform',
    columns: [
      {
        heading: 'Platform Features',
        items: [
          { label: 'Messaging Platform', desc: 'Manage business messaging', to: '/platform', Icon: Layers },
          { label: 'Automated Follow-ups', desc: 'Try another channel if delivery fails', to: '/automation', Icon: GitBranch },
          { label: 'Delivery Reports', desc: 'Check which messages arrived', to: '/observability', Icon: Activity },
        ],
      },
      {
        heading: 'Industries',
        items: [
          { label: 'Industry Solutions', desc: 'Real estate, fintech and more', to: '/industries', Icon: Building2 },
          { label: 'Enterprise Use Cases', desc: 'Examples by channel', to: '/use-cases', Icon: ShieldCheck },
        ],
      },
    ],
    footer: { label: 'Explore the platform', to: '/platform' },
  },
  {
    key: 'developers',
    label: 'Developers',
    columns: [
      {
        heading: 'Build & Integrate',
        items: [
          { label: 'API Documentation', desc: 'v2 REST endpoints & webhooks', to: '/developers', Icon: Terminal },
          { label: 'API integration', desc: 'Build a sample SMS request', to: '/api-integration', Icon: Code2 },
        ],
      },
    ],
    footer: { label: 'Request Sandbox API Key', to: '/contact' },
  },
  {
    key: 'resources',
    label: 'Resources',
    columns: [
      {
        heading: 'Learn & Support',
        items: [
          { label: 'Messaging guides', desc: 'Sales, service and collections', to: '/blog', Icon: BookOpen },
          { label: 'Help centre', desc: 'Pricing, setup and delivery', to: '/faq', Icon: HelpCircle },
          { label: 'About ValueReach', desc: 'Our business and services', to: '/about-us', Icon: FileText },
        ],
      },
    ],
    footer: { label: 'See what’s new', to: '/whats-new' },
  },
];

function Header() {
  const [showContact, setShowContact] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const closeTimerRef = useRef(null);
  const headerRef = useRef(null);
  const hoveredMenu = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setActiveMenu(null);
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    hoveredMenu.current = null;
  }, [location]);

  useEffect(() => {
    if (!menuOpen && !activeMenu) return;
    const dismiss = (event) => {
      if (event.type === 'keydown') {
        if (event.key !== 'Escape') return;
        headerRef.current?.querySelector(menuOpen ? '.vr-mobile-toggle' : '.open .vr-nav-trigger')?.focus();
      } else if (headerRef.current?.contains(event.target)) return;
      setActiveMenu(null);
      setMenuOpen(false);
    };
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [activeMenu, menuOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openMenu = (key) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMenu(key);
  };

  const closeMenuSoon = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
      closeTimerRef.current = null;
    }, 180);
  };

  const renderMenu = (menu) => {
    const isOpen = activeMenu === menu.key;
    const current = menu.columns.some(col => col.items.some(item => item.to === location.pathname));
    const isWide = menu.columns.length > 1;

    return (
      <div
        key={menu.key}
        className={`vr-nav-item ${isOpen ? 'open' : ''} ${current ? 'current' : ''}`}
        onPointerEnter={(event) => {
          if (event.pointerType !== 'mouse' || menuOpen) return;
          hoveredMenu.current = menu.key;
          openMenu(menu.key);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse' && !menuOpen) closeMenuSoon();
        }}
      >
        <button
          type="button"
          className="vr-nav-trigger"
          aria-controls={`nav-${menu.key}`}
          aria-expanded={isOpen}
          onClick={() => {
            openMenu(isOpen && hoveredMenu.current !== menu.key ? null : menu.key);
            hoveredMenu.current = null;
          }}
        >
          <span>{menu.label}</span>
          <ChevronDown size={14} className="vr-nav-caret" aria-hidden="true" />
        </button>

        <div className={`vr-dropdown-panel ${isWide ? 'wide' : 'compact'}`} id={`nav-${menu.key}`}>
          <div className={`vr-dropdown-cols ${isWide ? 'two-col' : 'one-col'}`}>
            {menu.columns.map((col) => (
              <div key={col.heading} className="vr-dropdown-col">
                <div className="vr-dropdown-heading">{col.heading}</div>
                {col.items.map(({ label, desc, to, Icon, brandKey }) => (
                  <Link
                    key={label}
                    to={to}
                    className="vr-dropdown-link"
                    onClick={() => setActiveMenu(null)}
                  >
                    <span
                      className="vr-dropdown-icon"
                      style={brandKey ? { background: channelBrands[brandKey]?.bg } : undefined}
                    >
                      {brandKey ? (
                        <ChannelBrandLogo brandKey={brandKey} size={18} />
                      ) : (
                        <Icon size={16} strokeWidth={2} aria-hidden="true" />
                      )}
                    </span>
                    <span className="vr-dropdown-text">
                      <strong>{label}</strong>
                      <small>{desc}</small>
                    </span>
                  </Link>
                ))}
              </div>
            ))}
          </div>

          {menu.footer && (
            <Link
              to={menu.footer.to}
              className="vr-dropdown-footer"
              onClick={() => setActiveMenu(null)}
            >
              <span>{menu.footer.label}</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <header ref={headerRef} className={`vr-header ${isScrolled ? 'scrolled' : ''} ${menuOpen ? 'mobile-open' : ''}`}>
        <div className="vr-header-inner">
          <Link to="/" className="vr-logo" aria-label="Value Reach home">
            <img src={LOGO_IMAGE} alt="Value Reach" className="vr-logo-img" />
          </Link>

          <nav id="main-navigation" className={`vr-nav-desktop ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
            {navMenus.map(renderMenu)}
            <NavLink to="/pricing" className="vr-nav-link">Pricing</NavLink>
            <NavLink to="/whats-new" className="vr-nav-link">What&apos;s New</NavLink>
            <Link to="/contact" className="vr-btn-primary vr-mobile-contact">Talk to an expert</Link>
          </nav>

          <div className="vr-header-actions">
            <button className="vr-btn-primary" style={{ padding: '10px 18px', fontSize: 14 }} onClick={() => { setMenuOpen(false); openMenu(null); setShowContact(true); }}>
              <span>Talk to an expert</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="vr-mobile-toggle"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => {
                openMenu(null);
                hoveredMenu.current = null;
                setMenuOpen((prev) => !prev);
              }}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
      {showContact && <ContactModal onClose={() => setShowContact(false)} />}
    </>
  );
}

export default Header;
