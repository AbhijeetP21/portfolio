'use client';

import Image from 'next/image';
import { useToast } from '@/contexts/ToastContext';
import { Profiles, email, resume } from './Profiles';
import { Icon } from './ui/Icon';

export function Contact() {
  const { displayToast } = useToast();
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      displayToast('Email copied to clipboard');
    } catch {
      displayToast('Copy unavailable. Select the email address to copy it.');
    }
  }

  return (
    <footer id="contact">
      <div className="frame">
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <p>
          I’m open to AI, machine learning, and full-stack engineering roles. I usually reply within 24
          hours.
        </p>
        <div className="address">
          <a href={'mailto:' + email}>{email}</a>
          <button aria-label="Copy email" title="Copy email" onClick={copyEmail}>
            <Icon name="copy" size={18} />
          </button>
        </div>
        <nav aria-label="Footer">
          <Profiles />
          <a href={resume} target="_blank" rel="noopener">
            Résumé <Icon name="download" size={15} />
          </a>
          <a href="#main-content">
            Back to top <Icon name="arrow-right" className="-rotate-90" size={16} />
          </a>
        </nav>
        <small>© {new Date().getFullYear()} Abhijeet Sandip Pachpute · United States</small>
      </div>
      <Image src="/lake.webp" alt="" width={2172} height={724} unoptimized className="landscape" />
    </footer>
  );
}
