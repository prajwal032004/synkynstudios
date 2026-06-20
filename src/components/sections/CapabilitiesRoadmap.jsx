'use client';

import { capabilities } from '@/data/capabilities';
import { useRoadmap } from '@/hooks/useRoadmap';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { CapabilityIcon } from '@/components/ui/Icons';
import styles from './CapabilitiesRoadmap.module.css';

/**
 * "What we make" — the capabilities presented as a scroll-driven pipeline: a
 * lit SVG path draws as you scroll, a glowing dot rides it, and each capability
 * card lights up as the dot passes. useRoadmap owns all the geometry/scroll
 * maths; this component supplies the markup and refs. The roadmap container is
 * also the #pipeline anchor target for the nav.
 */
export function CapabilitiesRoadmap() {
  const { containerRef, pathBgRef, pathFillRef, dotRef } = useRoadmap();

  return (
    <section id="capabilities" className={`section below-fold ${styles.wrap}`}>
      <div className={`${styles.head} reveal`}>
        <Eyebrow>What we make</Eyebrow>
        <h2 className={styles.h2}>Generative tools. A filmmaker&apos;s eye.</h2>
        <p className={styles.lede}>
          SynKyn sits between the edit suite and the model. We direct AI image
          and video systems the way a cinematographer directs light — with
          intent, references, and a grade in mind from frame one.
        </p>
      </div>

      <div id="pipeline" className={styles.container} ref={containerRef}>
        <svg
          className={styles.svg}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path ref={pathBgRef} className={styles.pathBg} />
          <path ref={pathFillRef} className={styles.pathFill} />
        </svg>

        <div className={styles.dot} ref={dotRef} aria-hidden="true" />

        <div className={styles.nodes}>
          {capabilities.map((cap, i) => (
            <div
              key={cap.title}
              className={`cap-node ${styles.node} ${
                i % 2 === 0 ? styles.left : styles.right
              }`}
            >
              <article className={styles.card}>
                <span className={styles.icon}>
                  <CapabilityIcon name={cap.icon} />
                </span>
                <span className={styles.ratio}>{cap.ratio}</span>
                <h3 className={styles.h3}>{cap.title}</h3>
                <p className={styles.body}>{cap.body}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
