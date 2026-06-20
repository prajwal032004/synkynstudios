'use client';

import Image from 'next/image';
import { useTeamTilt } from '@/hooks/useTeamTilt';
import styles from './TeamSection.module.css';

/**
 * Single team card. Owns its own tilt hook instance so each card tracks the
 * cursor independently. The photo defaults to the studio logo plate (see
 * team data) until a real portrait is supplied.
 *
 * @param {{ member: { tag:string, role:string, name:string, sub:string, photo:string, alt:string } }} props
 */
export function TeamCard({ member }) {
  const { cardRef, glareRef, slateRef } = useTeamTilt();

  return (
    <article className={`${styles.card} reveal`} ref={cardRef}>
      <div className={styles.photo}>
        <Image
          src={member.photo}
          alt={member.alt}
          width={420}
          height={525}
          className={styles.img}
        />
        <span className={styles.glare} ref={glareRef} aria-hidden="true" />
        <span className={styles.tag}>{member.tag}</span>
      </div>

      <div className={styles.slate} ref={slateRef}>
        <span className={styles.role}>{member.role}</span>
        <h3 className={styles.name}>{member.name}</h3>
        <span className={styles.sub}>{member.sub}</span>
      </div>
    </article>
  );
}
