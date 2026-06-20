'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/lib/constants';
import { useNavScroll } from '@/hooks/useNavScroll';
import { ArrowIcon } from '@/components/ui/Icons';
import styles from './Navbar.module.css';

/**
 * Fixed top navigation. Hides on scroll-down, shrinks on scroll-up, and exposes
 * its logo node (via `navLogoRef`) as the FLIP landing target for the loader's
 * logo hand-off. `loaderDone` keeps the bar pinned until the intro finishes.
 *
 * @param {object} props
 * @param {React.RefObject<HTMLImageElement>} props.navLogoRef
 * @param {boolean} props.loaderDone
 */
export function Navbar({ navLogoRef, loaderDone }) {
  const navRef = useRef(null);
  const pathname = usePathname();
  useNavScroll(navRef, loaderDone);

  const getHref = (hash) => {
    return pathname === '/' ? hash : `/${hash}`;
  };

  return (
    <nav ref={navRef} className={styles.nav}>
      <Link className={styles.logo} href={pathname === '/' ? '#top' : '/'} aria-label="SynKyn Studios home">
        <Image
          ref={navLogoRef}
          src="/logo.png"
          alt="SynKyn Studios"
          width={120}
          height={39}
          priority
        />
      </Link>

      <div className={styles.links}>
        {NAV_LINKS.map((link) => (
          <Link key={link.href} href={getHref(link.href)}>
            {link.label}
          </Link>
        ))}
        <Link className={styles.cta} href={getHref('#contact')}>
          Start a project
          <ArrowIcon />
        </Link>
      </div>
    </nav>
  );
}
