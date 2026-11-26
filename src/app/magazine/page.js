import Image from "next/image";
import styles from "./MagazinePage.module.css";

export const metadata = {
  title: "The Rational Choice | McMaster Economics Society",
  description:
    "The Rational Choice, the McMaster Economics Society's student magazine. Read Issue 2: Economic Horizons and past issues.",
};

/* =========================================================
   ISSUES — newest first. To add a new issue:
   1. Put the PDF and a cover image in public/magazine/
   2. Add a new entry at the TOP of this list
   The first issue is featured; the rest go to "Past Issues".
   ========================================================= */
const issues = [
  {
    number: 2,
    title: "Economic Horizons",
    year: "2026",
    cover: "/magazine/issue-2-cover.jpg",
    pdf: "/magazine/TRC-Issue-2-Economic-Horizons.pdf",
    summary:
      "Issue 2 looks ahead at the forces shaping our economic future, from AI and the job market to housing, prediction markets and a cashless world. It also features an interview with Brandon Sellers, VP of Marketing at Gridwise, on building a career outside the traditional path.",
  },
  {
    number: 1,
    title: "Tariffs and International Trade",
    year: "2025",
    cover: "/magazine/issue-1-cover.jpg",
    pdf: "/magazine/TRC-Issue-1.pdf",
  },
];

const INSTAGRAM = "https://www.instagram.com/macrationalchoice/";

/* ========================================================= */

const issueName = (issue) =>
  issue.title ? `Issue ${issue.number}: ${issue.title}` : `Issue ${issue.number}`;

export default function MagazinePage() {
  const [latest, ...past] = issues;

  return (
    <div className={styles.page}>
      {/* ---------- Header ---------- */}
      <header className={styles.header}>
        <Image
          src="/trc-magazine-logo.png"
          alt="The Rational Choice magazine logo"
          className={styles.logo}
          width={400}
          height={400}
          priority
        />
        <h1 className={styles.pageTitle}>The Rational Choice</h1>
        <p className={styles.subtitle}>MES Student Magazine</p>
        <div className={styles.divider} />
      </header>

      {/* ---------- Latest issue ---------- */}
      <section className={styles.latest}>
        <a
          href={latest.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.coverLink}
          aria-label={`Read ${issueName(latest)}`}
        >
          <Image
            src={latest.cover}
            alt={`Cover of The Rational Choice ${issueName(latest)}`}
            width={720}
            height={932}
            className={styles.cover}
            priority
          />
        </a>

        <div className={styles.latestInfo}>
          <span className={styles.badge}>Latest Issue · {latest.year}</span>
          <h2 className={styles.issueTitle}>
            <span className={styles.issueNumber}>Issue {latest.number}</span>
            {latest.title}
          </h2>

          {latest.summary && (
            <p className={styles.summary}>{latest.summary}</p>
          )}

          <div className={styles.buttons}>
            <a
              href={latest.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryButton}
            >
              Read Issue {latest.number}
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </a>
            <a href={latest.pdf} download className={styles.secondaryButton}>
              Download PDF
            </a>
          </div>

        </div>
      </section>

      {/* ---------- Past issues ---------- */}
      {past.length > 0 && (
        <section className={styles.archive}>
          <h2 className={styles.archiveTitle}>Past Issues</h2>
          <div className={styles.archiveGrid}>
            {past.map((issue) => (
              <a
                key={issue.number}
                href={issue.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.archiveCard}
              >
                <Image
                  src={issue.cover}
                  alt={`Cover of The Rational Choice ${issueName(issue)}`}
                  width={720}
                  height={932}
                  className={styles.archiveCover}
                />
                <span className={styles.archiveName}>{issueName(issue)}</span>
                <span className={styles.archiveYear}>{issue.year}</span>
              </a>
            ))}
          </div>
        </section>
      )}

      <p className={styles.follow}>
        Follow the magazine on Instagram:{" "}
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          @macrationalchoice
        </a>
      </p>
    </div>
  );
}
