import React, { useState } from 'react';

interface VisualCardItem {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

const LEFT_RECTANGULAR_CARDS: VisualCardItem[] = [
  {
    id: 'rect-1',
    title: 'Direct Inquiry',
    subtitle: 'Send us a quick message',
    imageSrc: '/assets/emmil.png',
    imageAlt: 'Emmil team member',
  },
  {
    id: 'rect-2',
    title: 'Instant Routing',
    subtitle: 'Connected to the right team',
    imageSrc: '/assets/jamali.jpg',
    imageAlt: 'Jamali team member',
  },
  {
    id: 'rect-3',
    title: '24/7 Availability',
    subtitle: 'Reach us from anywhere',
    imageSrc: '/assets/logo2.jpg',
    imageAlt: 'NextGen brand visual',
  },
  {
    id: 'rect-4',
    title: 'Fast Response',
    subtitle: 'Feedback straight to you',
    imageSrc: '/assets/next-gen-innovators-logo.jpg',
    imageAlt: 'NextGen Innovators logo',
  },
];

const CONTACT_HIGHLIGHTS: string[] = [
  'Direct support and project consultation',
  'Fast callbacks and dedicated team routing',
  'Real-time updates on your inquiry status',
];

const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'Email',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    id: 'phone',
    label: 'Phone',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    id: 'office',
    label: 'Office',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

export const Contact: React.FC = () => {
  const [activeChannel, setActiveChannel] = useState<string>('email');

  return (
    <section id="contact" className="contact-section">
      {/* Main Outer Card */}
      <div className="contact-outer-card">
        
        {/* Top Split Grid: Left Visual Showcase + Right Info Card */}
        <div className="contact-main-grid">
          
          {/* Left Panel: 4 Stacked Rectangular Picture Cards + Tall Vertical Picture */}
          <div className="contact-visual-panel">
            
            {/* Left Column: 4 Stacked Rectangular Cards with Pictures */}
            <div className="rectangular-stack">
              {LEFT_RECTANGULAR_CARDS.map((item, index) => (
                <React.Fragment key={item.id}>
                  <div className="rectangular-card">
                    <div className="rectangular-card-media">
                      <img src={item.imageSrc} alt={item.imageAlt} />
                    </div>
                    <div className="rectangular-card-text">
                      <h4>{item.title}</h4>
                      <p>{item.subtitle}</p>
                    </div>
                  </div>

                  {/* Connector between stacked rectangles */}
                  {index < LEFT_RECTANGULAR_CARDS.length - 1 && (
                    <div className="rectangular-connector" aria-hidden="true" />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Center/Right Column inside Visual Panel: Tall Picture Frame */}
            <div className="showcase-frame">
              <img src="/assets/kitchen1.jpg" alt="Contact preview showcase" />
            </div>

          </div>

          {/* Right Panel: Floating White Content Card */}
          <div className="contact-details-card">
            
            {/* Card Header */}
            <div className="contact-card-header">
              <div className="contact-header-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" x2="20" y1="9" y2="9" />
                  <line x1="4" x2="20" y1="15" y2="15" />
                  <line x1="10" x2="8" y1="3" y2="21" />
                  <line x1="16" x2="14" y1="3" y2="21" />
                </svg>
              </div>
              <h3>Get in touch with NextGen</h3>
            </div>

            {/* Description */}
            <p className="contact-description">
              Have a project in mind or need more details? Reach out through any
              of our channels and our team will get back to you promptly.
            </p>

            {/* Breadcrumb Flow Pills */}
            <div className="contact-flow-pills">
              <span className="pill">Your Idea</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
              <span className="pill pill-active">NextGen</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
              <span className="pill">Build</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
              <span className="pill">Launch</span>
            </div>

            <hr className="contact-divider" />

            {/* Checklist */}
            <ul className="contact-checklist">
              {CONTACT_HIGHLIGHTS.map((highlight) => (
                <li key={highlight}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

          </div>

        </div>

        {/* Bottom Channel Switcher Bar */}
        <div className="contact-channel-tabs">
          {CONTACT_CHANNELS.map((channel) => (
            <button
              key={channel.id}
              type="button"
              className={activeChannel === channel.id ? 'tab-btn active' : 'tab-btn'}
              onClick={() => setActiveChannel(channel.id)}
            >
              {channel.icon}
              <span>{channel.label}</span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Contact;
