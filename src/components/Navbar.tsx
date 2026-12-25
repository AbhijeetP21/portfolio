'use client';

import Link from 'next/link';
import { useRef, useEffect, useState } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { Icon } from './ui/Icon';

const links = [
  ['Work', '#work'],
  ['Building', '#building'],
  ['Experience', '#experience'],
  ['Research', '#research'],
  ['Writing', '/writing'],
  ['Contact', '#contact'],
];

export function Navbar() {
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    // The trigger disappears when the full navigation fits, including after text resizing.
    const observer = new ResizeObserver(() => {
      if (!trigger.current?.offsetWidth) menu.current?.close();
    });
    if (trigger.current) observer.observe(trigger.current);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  const items = links.map(([label, href]) => (
    <Link key={href} href={href} onClick={() => menu.current?.close()}>
      {label}
      {href === '#contact' && <Icon name="arrow-up-right" size={16} />}
    </Link>
  ));
  return (
    <header className={scrolled ? 'mast pinned' : 'mast'}>
      <div className="frame">
        <a className="signature" href="#main-content" aria-label="ap. Abhijeet Pachpute, back to top">
          ap<span>.</span>
        </a>
        <nav aria-label="Main">{items}</nav>
        <ThemeToggle />
        <button
          ref={trigger}
          className="menu-trigger"
          aria-haspopup="dialog"
          aria-label="Open menu"
          onClick={() => menu.current?.showModal()}
        >
          <Icon name="menu" size={23} />
        </button>
      </div>
      <dialog
        ref={menu}
        aria-label="Site navigation"
        onClick={(e) => {
          if (e.target === e.currentTarget) menu.current?.close();
        }}
      >
        <nav aria-label="Mobile">
          <button aria-label="Close menu" onClick={() => menu.current?.close()}>
            <Icon name="close" size={24} />
          </button>
          {items}
        </nav>
      </dialog>
    </header>
  );
}
