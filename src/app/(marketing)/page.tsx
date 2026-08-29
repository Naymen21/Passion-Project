import Link from "next/link";
import HeroVideo from "@/components/HeroVideo";
import BranchScene from "@/components/BranchScene";
import { BRANCHES } from "@/lib/branches";
import styles from "./landing.module.css";

/* Landing. Your one sentence, a picture of the track map, one real
   shipped quest, one button.

   Departure from the template's hero, and the reason for it: the spec
   calls for a headline and sub composited over the scene. This scene is
   a film that already paints its own headline, its own sub and its own
   button, so a second set on top would collide with the first. The
   painted copy does that job, and the live controls sit on the ground
   band the film fades into. Everything else on the page is the spec. */

const TIERS = ["I", "II", "III", "IV", "V"] as const;

/* Three at a time on the landing page; /tracks carries all eight. */
const FEATURED = ["sensors", "software", "civic"];

const CHIPS = [
  { colour: "var(--green)", label: "8 branches" },
  { colour: "var(--gold)", label: "5 tiers each" },
  { colour: "var(--lime)", label: "Always free" },
];

/* The tree map figure — one row per branch, five tiers across.
   States: mastered, open, locked, hidden. Size carries the meaning. */
const TREE: { slug: string; states: string[]; xp: string }[] = [
  {
    slug: "sensors",
    states: ["mastered", "mastered", "open", "locked", "hidden"],
    xp: "4,050 XP",
  },
  {
    slug: "software",
    states: ["mastered", "open", "locked", "locked", "hidden"],
    xp: "2,310 XP",
  },
  {
    slug: "civic",
    states: ["mastered", "mastered", "mastered", "open", "hidden"],
    xp: "6,480 XP",
  },
];

export default function LandingPage() {
  const bySlug = (slug: string) => BRANCHES.find((b) => b.slug === slug)!;

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className={styles.hero} aria-labelledby="hero-heading">
        <h1 id="hero-heading" className={styles.srOnly}>
          Curiora — start your next adventure. Explore, learn, grow, together.
        </h1>

        <HeroVideo />

        {/* The ground the scene fades onto. Starts at the film's own
            bottom colour and walks down to the page. */}
        <div className={styles.ground}>
          <div className={`shell ${styles.groundInner}`}>
            <p className={styles.promise}>
              Learn a skill by building something your street actually uses.
            </p>

            <div className={styles.actions}>
              <Link href="/signup" className="btn btn--green btn--hero">
                Start your first quest
              </Link>
              <Link href="/showcase" className="btn btn--ghost btn--hero">
                See a finished quest
              </Link>
            </div>

            <ul className={styles.chips}>
              {CHIPS.map((chip) => (
                <li key={chip.label} className="chip">
                  <span
                    className="chip__square"
                    style={{ background: chip.colour }}
                    aria-hidden="true"
                  />
                  <span className="chip__text">{chip.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Branches ---------- */}
      <section className={styles.band}>
        <div className="shell">
          <div className={styles.head}>
            <div className={styles.headMain}>
              <p className="eyebrow">Eight branches · five tiers each</p>
              <h2 className="sectionHead__title">Pick where you start</h2>
            </div>
            <p className="sectionHead__aside">
              A node opens when the tier below it holds two mastered nodes.
            </p>
          </div>

          <ul className={styles.branchGrid}>
            {FEATURED.map((slug) => {
              const branch = bySlug(slug);
              return (
                <li key={branch.slug}>
                  <Link
                    href={`/tracks/${branch.slug}`}
                    className={styles.branchCard}
                    style={{ "--hue": branch.hue } as React.CSSProperties}
                  >
                    <BranchScene branch={branch} />
                    <div className={styles.branchBody}>
                      <div className={styles.branchLabel}>
                        <span className="eyebrow" style={{ color: branch.hue }}>
                          Branch
                        </span>
                        <span
                          className="pill"
                          style={{
                            background: `${branch.hue}26`,
                            border: `1px solid ${branch.hue}66`,
                            color: branch.hue,
                          }}
                        >
                          Tier I–V
                        </span>
                      </div>
                      <h3 className={styles.branchTitle}>{branch.name}</h3>
                      <p className={styles.branchDesc}>{branch.description}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className={styles.more}>
            <Link href="/tracks" className={styles.moreLink}>
              All eight branches →
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- Tree map figure ---------- */}
      <section className={styles.band}>
        <div className="shell">
          <div className={styles.head}>
            <div className={styles.headMain}>
              <p className="eyebrow">The map</p>
              <h2 className="sectionHead__title">
                You can see the whole climb from the start
              </h2>
            </div>
            <p className="sectionHead__aside">
              Nothing is hidden except what you have not reached. Locked is the
              smallest state; open is the largest.
            </p>
          </div>

          <figure className={styles.tree}>
            <div className={styles.treeHead} aria-hidden="true">
              <span />
              {TIERS.map((tier) => (
                <span key={tier} className={styles.tier}>
                  {tier}
                </span>
              ))}
            </div>

            {TREE.map((row) => {
              const branch = bySlug(row.slug);
              return (
                <div
                  key={row.slug}
                  className={styles.treeRow}
                  style={{ "--hue": branch.hue } as React.CSSProperties}
                >
                  <div className={styles.treeLabel}>
                    <span className={styles.treeName}>{branch.name}</span>
                    <span className={styles.treeXp}>{row.xp}</span>
                  </div>

                  {row.states.map((state, i) => (
                    <div key={i} className={styles.cell}>
                      {i > 0 && (
                        <span
                          className={[
                            styles.connector,
                            styles.connectorIn,
                            state === "mastered" || state === "open"
                              ? styles.earned
                              : "",
                          ].join(" ")}
                        />
                      )}
                      {i < TIERS.length - 1 && (
                        <span
                          className={[
                            styles.connector,
                            styles.connectorOut,
                            row.states[i + 1] === "mastered"
                              ? styles.earned
                              : "",
                          ].join(" ")}
                        />
                      )}
                      <span
                        className={`${styles.node} ${styles[state]}`}
                        aria-hidden="true"
                      >
                        {state === "hidden" ? "?" : ""}
                      </span>
                    </div>
                  ))}
                </div>
              );
            })}

            <figcaption className={styles.treeCaption}>
              Three of the eight branches, as they look part-way through.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Showcase card ----------
          TODO — Session 56 produces the first genuinely finished quest.
          Replace this anatomy example with it: real title, real
          beneficiary line, real gold impact figure, real maker handle.
          Nothing here is presented as something that has happened. */}
      <section className={styles.band}>
        <div className="shell">
          <div className={styles.head}>
            <div className={styles.headMain}>
              <p className="eyebrow">What you leave with</p>
              <h2 className="sectionHead__title">
                Every quest ends in evidence
              </h2>
            </div>
            <p className="sectionHead__aside">
              A build log with dates and photographs, a named beneficiary, and
              the reviewers who signed it.
            </p>
          </div>

          <article className={styles.showcase}>
            <div className={styles.showcaseScene}>
              <BranchScene branch={bySlug("civic")} slot="quest-card" />
            </div>
            <div className={styles.showcaseBody}>
              <span
                className="pill"
                style={{
                  background: "#F472B626",
                  border: "1px solid #F472B666",
                  color: "#F472B6",
                }}
              >
                Civic &amp; Policy · Tier III
              </span>
              <h3 className={styles.showcaseTitle}>
                A shade and shelter map of every stop on one bus route
              </h3>
              <p className="prose">
                Walk the route, photograph each stop, record whether it has
                shade at midday, and publish a map the people who wait there
                can actually read. The quest is finished when someone who waits
                at one of those stops has used it.
              </p>
              <dl className={styles.impact}>
                <div>
                  <dt className={styles.impactLabel}>Impact figure</dt>
                  <dd className={styles.impactValue}>Filed by the maker</dd>
                </div>
                <div>
                  <dt className={styles.impactLabel}>Signed by</dt>
                  <dd className={styles.impactValue}>Three reviewers</dd>
                </div>
              </dl>
            </div>
          </article>
        </div>
      </section>

      {/* ---------- Emphasis band ---------- */}
      <section className={styles.bandLast}>
        <div className="shell">
          <div className={styles.emphasis}>
            <h2 className={styles.claim}>
              The proof is the thing you handed over.
            </h2>
            <p className={styles.claimSub}>
              Not a certificate and not a score — a public record of work, with
              the photographs, the dates, and the name of the person who is
              using it now.
            </p>
            <div className={styles.actions}>
              <Link href="/signup" className="btn btn--gold">
                Take quest 01
              </Link>
              <Link href="/for-educators" className="btn btn--slate">
                For schools
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
