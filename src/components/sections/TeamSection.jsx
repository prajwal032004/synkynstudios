import { team } from '@/data/team';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { TeamCard } from './TeamCard';
import styles from './TeamSection.module.css';

/**
 * "Who directs" — the senior team. Heading + lede, then a 3-up grid of
 * tilt-reactive cards (one TeamCard per member).
 */
export function TeamSection() {
  return (
    <section id="about" className={`section ${styles.wrap}`}>
      <div className="reveal">
        <Eyebrow>Who directs</Eyebrow>
        <h2 className={styles.h2}>The people behind the frame.</h2>
        <p className={styles.lede}>
          A small, senior team — the taste, the references, and the final call
          stay human. Meet the people who direct every shot.
        </p>
      </div>

      <div className={styles.grid}>
        {team.map((member) => (
          <TeamCard key={member.name} member={member} />
        ))}
      </div>
    </section>
  );
}
