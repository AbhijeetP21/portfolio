import { experiences } from '@/data/experience';
import Image from 'next/image';
import { Icon } from './ui/Icon';
import { Profiles, resume } from './Profiles';

export function Hero() {
  return (
    <section className="summit" id="about">
      <Image src="/ridge.webp" alt="" width={1881} height={836} priority unoptimized className="landscape" />
      <div className="frame">
        <p className="role">{experiences[0].title} at {experiences[0].company}</p>
        <h1>
          Abhijeet
          <br />
          Pachpute<span>.</span>
        </h1>
        <p className="intro">
          I build AI agents, retrieval systems, and the backend services that keep them running in
          production.
        </p>
        <div className="actions">
          <a href="#work" className="action primary interactive-button">
            View work <Icon name="arrow-right" size={17} />
          </a>
          <a href={resume} target="_blank" rel="noopener" className="action interactive-button">
            Résumé <Icon name="download" size={16} />
          </a>
        </div>
        <Profiles compact />
      </div>
    </section>
  );
}
