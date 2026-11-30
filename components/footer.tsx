import Link from "next/link";
import { ArrowUp, ArrowUpRight, FileDown, Globe, Mail, Phone } from "lucide-react";
import { contactMethods } from "@/data/contact";
import { profile } from "@/data/profile";

function LinkedInIcon({ size, strokeWidth }: { size: number; strokeWidth: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v2a6 6 0 0 1 2-2Z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const contactIcons = {
  email: Mail,
  phone: Phone,
  linkedin: LinkedInIcon,
  website: Globe,
  dribbble: Globe,
};

export function Footer() {
  return (
    <footer id="contact" className="contact-section">
      <div className="container">
        <div className="contact-top">
          <span className="eyebrow">
            <span className="status-dot" /> GOOD THINGS START WITH A
            CONVERSATION
          </span>
        </div>
        <div className="contact-main">
          <h2>
            A complex challenge?
            <br />
            <span>Let’s talk.</span>
          </h2>
          <a
            className="contact-arrow"
            href="https://github.com/DurgaYasas"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Durga Yasas on GitHub (opens in a new tab)"
          >
            <ArrowUpRight strokeWidth={1.1} />
          </a>
        </div>
        <div className="contact-links">
          <p>Thoughtful products start with thoughtful conversations.</p>
        </div>
        <div className="contact-details">
          <ul className="contact-methods" aria-label="Contact details">
            {contactMethods.map((method) => {
              const Icon = contactIcons[method.icon];
              return (
                <li key={method.id}>
                  <a
                    className="contact-card"
                    href={method.href}
                    target={method.external ? "_blank" : undefined}
                    rel={method.external ? "noopener noreferrer" : undefined}
                  >
                    <span className="contact-card-icon" aria-hidden="true">
                      <Icon size={24} strokeWidth={1.8} />
                    </span>
                    <span className="contact-card-copy">
                      <span className="contact-card-label">{method.label}</span>
                      <span className="contact-card-value">{method.value}</span>
                      {method.external && <span className="sr-only">(opens in a new tab)</span>}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          {profile.resumeUrl ? (
            <a href={profile.resumeUrl} className="contact-resume" download>
              <FileDown size={20} aria-hidden="true" />
              Download Resume
            </a>
          ) : (
            <>
              <button type="button" className="contact-resume" disabled aria-describedby="contact-resume-status">
                <FileDown size={20} aria-hidden="true" />
                Download Resume
              </button>
              <p id="contact-resume-status" className="sr-only">Resume coming soon</p>
            </>
          )}
        </div>
        <div className="footer-bottom">
          <Link href="/" className="footer-name">
            Durga Yasas<span>Senior Product Designer</span>
          </Link>
          <span>© {new Date().getFullYear()} Durga Yasas</span>
          <a href="#top" className="back-top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
