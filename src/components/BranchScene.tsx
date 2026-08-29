import type { Branch } from "@/lib/branches";
import styles from "./BranchScene.module.css";

/* Placeholder recipe from the template, §05 — a costed stand-in so pages
   can be built before the art exists, not the target. Four layers in an
   overflow-hidden box; only the five stops change per branch, the
   polygons stay. Carries data-scene so the real PNG drops in by
   find-and-replace rather than by re-reading layout. */

export default function BranchScene({
  branch,
  slot = "branch-card",
}: {
  branch: Branch;
  slot?: string;
}) {
  const s = branch.scene;

  return (
    <div
      className={styles.scene}
      data-scene={`${slot}/${branch.slug}`}
      aria-hidden="true"
      style={
        {
          "--sky": s.sky,
          "--sky-low": s.skyLow,
          "--range": s.range,
          "--mid": s.mid,
          "--ground": s.ground,
          "--floor": s.floor,
          "--sun": s.sun,
        } as React.CSSProperties
      }
    >
      <div className={styles.sun} />
      <div className={styles.range} />
      <div className={styles.mass} />
      <div className={styles.dither} />
      <div className={styles.floor} />
    </div>
  );
}
