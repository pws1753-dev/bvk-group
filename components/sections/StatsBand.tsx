import type { HomeStat } from "@/lib/wordpress/home";
import { Award, Globe2, Layers, Ruler } from "lucide-react";
import styles from "./StatsBand.module.css";

const icons = [Award, Globe2, Layers, Ruler];

/**
 * Credibility metrics, immediately under the hero — the PO lists these as a
 * required homepage element. Values are authored on the Home page in ACF.
 */
export default function StatsBand({ stats }: { stats: HomeStat[] }) {
  if (!stats.length) return null;

  return (
    <section aria-label="Company at a glance" className="border-y border-ink-line bg-ink-raised">
      <div className="shell">
        <dl className={styles.grid}>
          {stats.map((stat, index) => {
            const Icon = icons[index] ?? Award;
            return (
              <div key={stat.label} className={styles.stat}>
                <dt className={styles.label}>{stat.label}</dt>
                <dd className={styles.value}>
                  <Icon aria-hidden className={styles.icon} />
                  <span className="font-display">{stat.number}</span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
