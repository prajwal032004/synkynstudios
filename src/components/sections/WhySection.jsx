import { whyPoints } from '@/data/reel';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { WhyIcon } from '@/components/ui/Icons';
import styles from './WhySection.module.css';

/**
 * "Why AI-native" — a two-column block: the thesis on the left, four
 * value points (each with an emphasised phrase) on the right.
 */
export function WhySection() {
  return (
    <section id="why" className={`section below-fold ${styles.wrap}`}>
      <div className={styles.grid}>
        <div className={`${styles.left} reveal`}>
          <Eyebrow>Why AI-native</Eyebrow>
          <h2 className={styles.h2}>Production economics, rewritten.</h2>
          <p className={styles.lede}>
            Generative pipelines don&apos;t replace craft — they relocate it.
            The taste, the references, the grade, the restraint: that&apos;s
            still human. What changes is what a small team can deliver, and how
            fast.
          </p>
        </div>

        <div className={styles.points}>
          {whyPoints.map((point) => (
            <div key={point.head[0]} className={`${styles.point} reveal`}>
              <span className={styles.icon}>
                <WhyIcon name={point.icon} />
              </span>
              <div>
                <h3 className={styles.h3}>
                  {point.head[0]}
                  <b>{point.head[1]}</b>
                </h3>
                <p className={styles.body}>{point.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
