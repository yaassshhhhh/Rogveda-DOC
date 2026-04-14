import React, { useState } from 'react';
import HospitalCard from './components/HospitalCard';
import CurrencyToggle from './components/CurrencyToggle';
import { hospitalsData, conversionRates } from './data/hospitals';

function App() {
  const [currency, setCurrency] = useState('USD');

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.headerTop}>
            <div style={styles.logo}>
              <div style={styles.logoIcon}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M16 2L4 8V15C4 22 9 27.5 16 30C23 27.5 28 22 28 15V8L16 2Z" fill="white" opacity="0.9"/>
                  <path d="M16 10V22M10 16H22" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <h1 style={styles.title}>ROGVEDA</h1>
                <p style={styles.tagline}>Trusted Medical Travel</p>
              </div>
            </div>
            <div style={styles.headerActions}>
              <CurrencyToggle 
                currency={currency}
                onCurrencyChange={setCurrency}
              />
              <button style={styles.helpButton}>
                <span>💬</span> Help
              </button>
            </div>
          </div>
        </div>
      </header>

      <div style={styles.searchBanner}>
        <div style={styles.container}>
          <div style={styles.breadcrumb}>
            <span style={styles.breadcrumbItem}>Home</span>
            <span style={styles.breadcrumbSeparator}>›</span>
            <span style={styles.breadcrumbItem}>Procedures</span>
            <span style={styles.breadcrumbSeparator}>›</span>
            <span style={styles.breadcrumbActive}>Total Knee Replacement</span>
          </div>
          <h2 style={styles.searchTitle}>Total Knee Replacement in Delhi</h2>
          <div style={styles.searchMeta}>
            <span style={styles.resultCount}>
              <span style={styles.resultNumber}>{hospitalsData.length}</span> Top-rated hospitals
            </span>
            <span style={styles.metaSeparator}>•</span>
            <span style={styles.metaItem}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              Verified Doctors
            </span>
            <span style={styles.metaSeparator}>•</span>
            <span style={styles.metaItem}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 2L4 8V15C4 20 8 23.5 16 26C24 23.5 28 20 28 15V8L16 2Z" transform="scale(0.75)"></path>
                <path d="M12 8v8M8 12h8" transform="scale(0.75) translate(5.3, 5.3)"></path>
              </svg>
              Transparent Pricing
            </span>
          </div>
        </div>
      </div>

      <main style={styles.main}>
        <div style={styles.container}>

          <div style={styles.grid}>
            {hospitalsData.map(hospital => (
              <HospitalCard 
                key={hospital.id}
                hospital={hospital}
                currency={currency}
                conversionRate={conversionRates[currency]}
              />
            ))}
          </div>

          <div style={styles.trustBanner}>
            <div style={styles.trustItem}>
              <div style={styles.trustIcon}>🏥</div>
              <div style={styles.trustText}>
                <div style={styles.trustTitle}>JCI Accredited</div>
                <div style={styles.trustDesc}>International Standards</div>
              </div>
            </div>
            <div style={styles.trustItem}>
              <div style={styles.trustIcon}>🛡️</div>
              <div style={styles.trustText}>
                <div style={styles.trustTitle}>Secure Booking</div>
                <div style={styles.trustDesc}>100% Safe & Protected</div>
              </div>
            </div>
            <div style={styles.trustItem}>
              <div style={styles.trustIcon}>⭐</div>
              <div style={styles.trustText}>
                <div style={styles.trustTitle}>5000+ Patients</div>
                <div style={styles.trustDesc}>Treated Successfully</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer style={styles.footer}>
        <div style={styles.container}>
          <div style={styles.footerContent}>
            <div style={styles.footerSection}>
              <div style={styles.footerLogo}>
                <div style={styles.footerLogoIcon}>
                  <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                    <path d="M16 2L4 8V15C4 22 9 27.5 16 30C23 27.5 28 22 28 15V8L16 2Z" fill="white" opacity="0.9"/>
                    <path d="M16 10V22M10 16H22" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <h3 style={styles.footerTitle}>ROGVEDA</h3>
              </div>
              <p style={styles.footerDesc}>Making medical travel simple, transparent, and accessible for everyone worldwide.</p>
              <div style={styles.socialLinks}>
                <a href="#" style={styles.socialLink} aria-label="Facebook">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" style={styles.socialLink} aria-label="Twitter">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" style={styles.socialLink} aria-label="LinkedIn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" style={styles.socialLink} aria-label="Instagram">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                  </svg>
                </a>
              </div>
            </div>
            <div style={styles.footerSection}>
              <h4 style={styles.footerHeading}>Quick Links</h4>
              <div style={styles.footerLinks}>
                <a href="#" style={styles.footerLink}>
                  <span style={styles.linkIcon}>›</span> About Us
                </a>
                <a href="#" style={styles.footerLink}>
                  <span style={styles.linkIcon}>›</span> How It Works
                </a>
                <a href="#" style={styles.footerLink}>
                  <span style={styles.linkIcon}>›</span> Procedures
                </a>
                <a href="#" style={styles.footerLink}>
                  <span style={styles.linkIcon}>›</span> Contact
                </a>
              </div>
            </div>
            <div style={styles.footerSection}>
              <h4 style={styles.footerHeading}>Support</h4>
              <div style={styles.footerLinks}>
                <a href="#" style={styles.footerLink}>
                  <span style={styles.linkIcon}>›</span> Help Center
                </a>
                <a href="#" style={styles.footerLink}>
                  <span style={styles.linkIcon}>›</span> Privacy Policy
                </a>
                <a href="#" style={styles.footerLink}>
                  <span style={styles.linkIcon}>›</span> Terms of Service
                </a>
                <a href="#" style={styles.footerLink}>
                  <span style={styles.linkIcon}>›</span> FAQs
                </a>
              </div>
            </div>
            <div style={styles.footerSection}>
              <h4 style={styles.footerHeading}>Contact Us</h4>
              <div style={styles.contactInfo}>
                <div style={styles.contactItem}>
                  <span style={styles.contactIcon}>📧</span>
                  <a href="mailto:info@rogveda.com" style={styles.contactLink}>info@rogveda.com</a>
                </div>
                <div style={styles.contactItem}>
                  <span style={styles.contactIcon}>📞</span>
                  <a href="tel:+1234567890" style={styles.contactLink}>+1 (234) 567-890</a>
                </div>
                <div style={styles.contactItem}>
                  <span style={styles.contactIcon}>📍</span>
                  <span style={styles.contactText}>Delhi, India</span>
                </div>
              </div>
            </div>
          </div>
          <div style={styles.footerBottom}>
            <p style={styles.copyright}>© 2026 Rogveda. All rights reserved.</p>
            <div style={styles.footerBottomLinks}>
              <a href="#" style={styles.footerBottomLink}>Privacy</a>
              <span style={styles.footerDivider}>•</span>
              <a href="#" style={styles.footerBottomLink}>Terms</a>
              <span style={styles.footerDivider}>•</span>
              <a href="#" style={styles.footerBottomLink}>Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#f8fafc',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    background: 'linear-gradient(135deg, #f5f5dc 0%, #faf8f0 100%)',
    color: '#333',
    padding: '16px',
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  headerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  headerTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoIcon: {
    width: '40px',
    height: '40px',
    backgroundColor: 'rgba(37, 99, 235, 0.1)',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(10px)',
    flexShrink: 0,
  },
  title: {
    fontSize: '20px',
    fontWeight: '700',
    marginBottom: '2px',
    letterSpacing: '0.5px',
    color: '#2563eb',
  },
  tagline: {
    fontSize: '11px',
    opacity: 0.7,
    fontWeight: '400',
    color: '#666',
  },
  headerActions: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  helpButton: {
    padding: '8px 12px',
    backgroundColor: 'rgba(37, 99, 235, 0.1)',
    border: '1px solid rgba(37, 99, 235, 0.2)',
    borderRadius: '8px',
    color: '#2563eb',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    backdropFilter: 'blur(10px)',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    whiteSpace: 'nowrap',
  },
  searchBanner: {
    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
    borderBottom: '1px solid #e5e7eb',
    padding: '32px 16px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
  },

  breadcrumb: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    marginBottom: '16px',
    fontSize: '12px',
    flexWrap: 'wrap',
  },
  breadcrumbItem: {
    color: '#9ca3af',
    transition: 'color 0.2s',
  },
  breadcrumbSeparator: {
    color: '#d1d5db',
    fontSize: '14px',
  },
  breadcrumbActive: {
    color: '#2563eb',
    fontWeight: '600',
  },
  searchTitle: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#111827',
    marginBottom: '20px',
    textAlign: 'center',
    letterSpacing: '-0.5px',
    lineHeight: '1.2',
    padding: '0 16px',
  },
  searchMeta: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    flexWrap: 'wrap',
    fontSize: '13px',
    padding: '0 8px',
  },
  resultCount: {
    color: '#374151',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    backgroundColor: '#eff6ff',
    borderRadius: '20px',
    border: '1px solid #dbeafe',
  },
  resultNumber: {
    color: '#2563eb',
    fontWeight: '800',
    fontSize: '16px',
  },
  metaSeparator: {
    color: '#d1d5db',
    fontSize: '6px',
    display: 'none',
  },
  metaItem: {
    color: '#6b7280',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    padding: '6px 12px',
    backgroundColor: '#f9fafb',
    borderRadius: '20px',
    border: '1px solid #e5e7eb',
    fontSize: '12px',
  },
  main: {
    flex: 1,
    padding: '24px 16px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  trustBanner: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
    gap: '20px',
    padding: '24px 20px',
    backgroundColor: '#fff',
    borderRadius: '16px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    marginTop: '24px',
  },
  trustItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexDirection: 'column',
    textAlign: 'center',
  },
  trustIcon: {
    fontSize: '28px',
    width: '48px',
    height: '48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#eff6ff',
    borderRadius: '12px',
    flexShrink: 0,
  },
  trustText: {
    flex: 1,
  },
  trustTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '4px',
  },
  trustDesc: {
    fontSize: '12px',
    color: '#6b7280',
  },
  footer: {
    background: 'linear-gradient(180deg, #111827 0%, #1f2937 100%)',
    color: '#fff',
    padding: '48px 16px 20px',
    marginTop: 'auto',
    borderTop: '1px solid #374151',
  },
  footerContent: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
    gap: '32px',
    marginBottom: '32px',
  },
  footerSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  footerLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '8px',
  },
  footerLogoIcon: {
    width: '40px',
    height: '40px',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(59, 130, 246, 0.2)',
  },
  footerTitle: {
    fontSize: '22px',
    fontWeight: '700',
    letterSpacing: '0.5px',
    background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  footerDesc: {
    fontSize: '14px',
    color: '#9ca3af',
    lineHeight: '1.7',
    maxWidth: '280px',
  },
  socialLinks: {
    display: 'flex',
    gap: '12px',
    marginTop: '8px',
  },
  socialLink: {
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: '8px',
    color: '#9ca3af',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    border: '1px solid rgba(59, 130, 246, 0.2)',
  },
  footerHeading: {
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '4px',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    color: '#f3f4f6',
  },
  footerLinks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  footerLink: {
    fontSize: '14px',
    color: '#9ca3af',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  linkIcon: {
    fontSize: '16px',
    color: '#3b82f6',
    transition: 'transform 0.2s ease',
  },
  contactInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '14px',
  },
  contactIcon: {
    fontSize: '18px',
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    borderRadius: '6px',
    flexShrink: 0,
  },
  contactLink: {
    color: '#9ca3af',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
  },
  contactText: {
    color: '#9ca3af',
  },
  footerBottom: {
    paddingTop: '24px',
    borderTop: '1px solid #374151',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '12px',
    textAlign: 'center',
  },
  copyright: {
    fontSize: '13px',
    color: '#6b7280',
    width: '100%',
  },
  footerBottomLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  footerBottomLink: {
    fontSize: '12px',
    color: '#9ca3af',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
  },
  footerDivider: {
    color: '#4b5563',
  },
};

// Media queries via window resize
if (typeof window !== 'undefined') {
  const updateStyles = () => {
    const width = window.innerWidth;
    
    if (width >= 768) {
      styles.searchTitle.fontSize = '36px';
      styles.title.fontSize = '24px';
      styles.logoIcon.width = '48px';
      styles.logoIcon.height = '48px';
      styles.searchBanner.padding = '48px 16px';
      styles.main.padding = '32px 16px';
      styles.metaSeparator.display = 'block';
      styles.trustItem.flexDirection = 'row';
      styles.trustItem.textAlign = 'left';
      styles.trustIcon.fontSize = '32px';
      styles.trustIcon.width = '56px';
      styles.trustIcon.height = '56px';
      styles.trustBanner.padding = '32px';
      styles.footer.padding = '64px 16px 24px';
      styles.footerContent.marginBottom = '48px';
      styles.footerBottom.paddingTop = '32px';
      styles.copyright.width = 'auto';
      styles.footerBottomLinks.width = 'auto';
    }
  };
  
  window.addEventListener('resize', updateStyles);
  updateStyles();
}

export default App;
