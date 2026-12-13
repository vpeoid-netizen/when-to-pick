import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import {
  bchrdGallery,
  charts,
  comparisons,
  compoundGroups,
  imcGallery,
  stages,
} from "./content.js";

const NAV = [
  { href: "#result", label: "Result" },
  { href: "#stages", label: "Stages" },
  { href: "#evidence", label: "Evidence" },
  { href: "#compounds", label: "Compounds" },
  { href: "#harvest", label: "Harvest" },
  { href: "#presentation", label: "Presentation" },
  { href: "#awards", label: "Awards" },
];

function Reveal({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function IconMenu({ open }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      {open ? (
        <path
          d="M6 6l12 12M18 6L6 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M4 7h16M4 12h16M4 17h16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });
  const panelRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const first = panelRef.current?.querySelector("a");
    first?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <motion.div
        className="progress"
        style={{ scaleX: reduce ? scrollYProgress : scaleX }}
        aria-hidden="true"
      />
      <div className="header-bar">
        <a className="brand" href="#top">
          <img src="/media/parsu.png" alt="" width="44" height="43" />
          <span>
            <strong>When to Pick?</strong>
            <small>
              Science-driven harvest optimization of butterfly pea for
              functional food innovation
            </small>
          </span>
        </a>
        <nav className="desk-nav" aria-label="Page">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <IconMenu open={open} />
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      {open ? (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Page"
          ref={panelRef}
        >
          {NAV.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <img
        className="hero-photo"
        src="/media/hero-harvest.jpg"
        width="1920"
        height="1280"
        alt="A grower picking open butterfly pea flowers into a woven basket."
      />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            Partido State University
            <span aria-hidden="true"> · </span>
            Natural Products Research Center
          </p>
          <h1>
            When to <em>pick?</em>
          </h1>
          <p className="deck">
            Science-driven harvest optimization of butterfly pea for functional
            food innovation
          </p>
          <p className="lede">
            For an antioxidant tea, pick the flower when it is fully open.
            That stage, S6, gave the strongest phenolic and antioxidant
            performance in the study, and the most dry flower in the hand.
            Younger blooms, including a closed bud, are a weaker starting
            ingredient.
          </p>
          <div className="hero-actions">
            <a className="btn btn-light" href="#result">
              See the result
            </a>
            <a className="btn btn-ghost" href="#awards">
              View the awards
            </a>
          </div>
          <p className="byline">
            Engr. Kier P. Gasga
            <span>Principal investigator</span>
            <span>April 2023 – November 2026</span>
          </p>
        </div>
        <aside className="rule-card" aria-label="Harvest rule">
          <p className="rule-kicker">The harvest for antioxidant tea</p>
          <h2>Pick stage 6. Leave the bud.</h2>
          <p>
            Fully opened flowers were the best antioxidant ingredient of the
            six stages a grower can recognize in the field.
          </p>
          <ol className="rule-list">
            <li>
              <strong>Strongest reducing power</strong>
              <span>Ferric reducing power and total antioxidant capacity both peaked at full opening.</span>
            </li>
            <li>
              <strong>Strongest radical scavenger</strong>
              <span>The lowest DPPH IC₅₀ of the series, 83.74 µg/mL.</span>
            </li>
            <li>
              <strong>Most flower per pick</strong>
              <span>3.39 times the dry mass of a closed bud, and more extract recovered from it.</span>
            </li>
          </ol>
          <p className="rule-note">
            <em>Clitoria ternatea</em> L. · six visual stages · ten measured
            endpoints · all stage effects <abbr title="probability">p</abbr> &lt; 0.001
          </p>
        </aside>
      </div>
    </section>
  );
}

function Result() {
  return (
    <section className="section result" id="result">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="kicker">Fully open versus a closed bud</p>
            <h2>Waiting for S6 is worth more tea, and a stronger tea.</h2>
            <p>
              Against the closed bud, the fully opened flower carried more dry
              matter, recovered more extract, and won the antioxidant tests.
              These are means of three independent biological collections.
            </p>
          </div>
        </Reveal>
        <div className="stat-row">
          {[
            ["3.39×", "Dry biomass per flower"],
            ["52.7%", "Higher phenolic equivalents"],
            ["106.3%", "Higher ferric reducing power"],
            ["99.1%", "Higher total antioxidant capacity"],
            ["72.1%", "Lower DPPH IC₅₀, stronger scavenging"],
          ].map(([value, label], index) => (
            <Reveal key={label} className="stat" delay={index * 0.05}>
              <p className="stat-value">{value}</p>
              <p className="stat-label">{label}</p>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="compare" aria-label="Closed bud compared with fully open flower">
            <div className="compare-legend">
              <span>
                <i className="swatch swatch-s1" aria-hidden="true" /> Closed bud, S1
              </span>
              <span>
                <i className="swatch swatch-s6" aria-hidden="true" /> Fully open, S6
              </span>
            </div>
            <ul className="compare-list">
              {comparisons.map((item) => (
                <li key={item.label}>
                  <div className="compare-meta">
                    <p>
                      {item.label}
                      <small>{item.unit}</small>
                    </p>
                    <strong>{item.note}</strong>
                  </div>
                  <div className="bars">
                    <div className="bar-line">
                      <span className="bar-name">S1</span>
                      <span className="track">
                        <span className="fill fill-s1" style={{ width: `${item.s1Width}%` }} />
                      </span>
                      <span className="bar-num">{item.s1}</span>
                    </div>
                    <div className="bar-line">
                      <span className="bar-name">S6</span>
                      <span className="track">
                        <span className="fill fill-s6" style={{ width: "100%" }} />
                      </span>
                      <span className="bar-num">{item.s6}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <p className="compare-footnote">
              Radical scavenging improved in the direction a tea maker wants.
              DPPH IC₅₀ fell from 300.43 µg/mL in the closed bud to 83.74 µg/mL
              in the fully open flower, so about 72% less extract was needed
              to reach the same inhibition. Yield rose from 30.41% to 38.89%.
              Together with the gain in dry mass, one fully opened flower
              supplied about 4.3 times more recovered extract than one closed bud.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Stages() {
  const [active, setActive] = useState("S6");
  const baseId = useId();
  const stage = stages.find((item) => item.id === active) ?? stages[5];

  return (
    <section className="section section-tint" id="stages">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="kicker">Six stages you can see</p>
            <h2>The tea harvest is the last flower in the row.</h2>
            <p>
              Growers can tell these stages apart without an instrument. The
              laboratory result is simple: for antioxidant tea, wait until the
              flower is fully open. That is S6, about days 5 to 6.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <figure className="stage-plate">
            <img
              src="/media/growth-stages.png?v=2026"
              width="1024"
              height="409"
              alt="Growth stages of the Clitoria ternatea flower. Stage 1 is a closed bud on day 0, stage 2 is emerging on day 1, stage 3 is elongating on days 2 to 3, stage 4 is starting to open on day 3, stage 5 is unrolling on days 3 to 4, and stage 6 is fully open on days 5 to 6. A 10 millimeter scale bar is shown."
            />
            <figcaption>
              Growth stages of <em>Clitoria ternatea</em>, from closed bud to
              full opening. Scale bar, 10 mm. Gasga, 2026.
            </figcaption>
          </figure>
        </Reveal>
        <div className="stage-layout">
          <div className="stage-tabs" role="tablist" aria-label="Floral stages">
            {stages.map((item) => {
              const selected = item.id === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`${baseId}-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  className={selected ? "is-selected" : ""}
                  onClick={() => setActive(item.id)}
                >
                  <span>{item.id}</span>
                  {item.name}
                </button>
              );
            })}
          </div>
          <div
            className="stage-panel"
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-${stage.id}`}
          >
            {stage.mark ? <p className="mark">{stage.mark}</p> : null}
            <h3>
              {stage.id} · {stage.name}
            </h3>
            <p>{stage.summary}</p>
            <p>{stage.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Evidence() {
  return (
    <section className="section" id="evidence">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="kicker">The case for stage 6</p>
            <h2>The antioxidant charts crest when the flower is fully open.</h2>
            <p>
              These figures are from the completed study. Each point is the
              mean of three biological collections. For a tea chosen for
              antioxidant performance, the fully open flower is the stage to
              harvest.
            </p>
          </div>
        </Reveal>
        <div className="figure-grid">
          {charts.map((chart) => (
            <Reveal key={chart.src}>
              <figure className="chart">
                <img
                  src={chart.src}
                  width={chart.width}
                  height={chart.height}
                  alt={chart.alt}
                />
                <figcaption>{chart.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="evidence-notes">
          <Reveal>
            <article>
              <h3>More flower, and more of it comes out in the extract.</h3>
              <p>
                From closed bud to full opening, length grew 2.55-fold and
                width 4.79-fold. Dry mass rose from 0.023 g to 0.078 g per
                flower. Extraction yield rose from 30.41% to 38.89%. A picker
                who waits for S6 takes home both more dry flower and a richer
                extract from each bloom.
              </p>
            </article>
          </Reveal>
          <Reveal>
            <article>
              <h3>The late stages are not a tie.</h3>
              <p>
                Petal unrolling is already a strong flower, and flavonoid
                equivalents are a little higher there. Ferric reducing power
                and total antioxidant capacity still favor full opening, and
                those differences are statistically significant. Phenolics and
                DPPH scavenging are at their best by S6. For antioxidant tea,
                that is the harvest, not a blend of the last two stages.
              </p>
            </article>
          </Reveal>
          <Reveal>
            <article>
              <h3>The winning stage was the one taken to the chromatograph.</h3>
              <p>
                Because S6 led the antioxidant results, that extract was
                profiled by gas chromatography–mass spectrometry. Thirty-eight
                features were integrated. The parent structures below are the
                molecules behind those library matches.
              </p>
            </article>
          </Reveal>
        </div>
        <div className="compound-block" id="compounds">
          <Reveal>
            <div className="section-head">
              <p className="kicker">Inside the open flower</p>
              <h2>The molecules matched in the stage 6 extract.</h2>
              <p>
                These drawings come from PubChem, not from the study plate.
                Each one is the parent of a tentative NIST library match in
                the fully open flower. Peak area is a relative signal, not a
                concentration, and it does not by itself prove which molecule
                produced the antioxidant result. The assays do that.
              </p>
            </div>
          </Reveal>
          <div className="compound-groups">
            {compoundGroups.map((group) => (
              <div className="compound-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="compound-grid">
                  {group.compounds.map((compound) => (
                    <Reveal key={compound.name}>
                      <article className="compound-card">
                        <img
                          src={compound.src}
                          width={640}
                          height={480}
                          alt={compound.alt}
                        />
                        <h4>{compound.name}</h4>
                        <p className="compound-formula">{compound.formula}</p>
                        <p>{compound.note}</p>
                        <a href={compound.href} rel="noreferrer" target="_blank">
                          PubChem record
                        </a>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="compound-source">
            Structure drawings: PubChem, National Center for Biotechnology
            Information, U.S. National Library of Medicine.
          </p>
        </div>
      </div>
    </section>
  );
}

function Harvest() {
  return (
    <section className="section section-deep" id="harvest">
      <div className="wrap">
        <Reveal>
          <div className="section-head section-head-light">
            <p className="kicker">The pick</p>
            <h2>Harvest the fully open flower for antioxidant tea.</h2>
            <p>
              Drying and steeping still shape the cup. The first decision is
              which bloom goes into the basket. Once the six stages are
              learned, that decision is made by eye.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <article className="choice choice-lead">
            <p className="choice-stage">S6 · Fully open</p>
            <h3>This is the stage for antioxidant-oriented tea.</h3>
            <p>
              It held the highest phenolic equivalents, the highest ferric
              reducing power, the highest total antioxidant capacity, and the
              strongest radical scavenging, together with the most dry matter
              and recovered extract per flower. Pick it when the petals have
              finished opening, about days 5 to 6.
            </p>
          </article>
        </Reveal>
        <div className="audience-grid">
          <Reveal>
            <article>
              <h3>Growers and community processors</h3>
              <p>
                Teach the row of six stages, then harvest at full opening.
                That single field rule gives a shared raw material for
                antioxidant tea before the flowers are dried or blended.
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.05}>
            <article>
              <h3>Teaching and faculty research</h3>
              <p>
                The workflow links floral development, chemical assay,
                statistics, and a food use. It is a concrete model for student
                work on edible flowers, infusions, and ingredient stability,
                and a reusable dataset for faculty studies.
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article>
              <h3>Functional food development</h3>
              <p>
                An antioxidant tea needs a consistent flower, not whichever
                bloom is open that morning. Specify fully opened flowers and
                the ingredient starts from the strongest stage in this study.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Method() {
  return (
    <section className="section" id="method">
        <div className="wrap method-grid">
        <Reveal className="method-intro">
          <div className="section-head">
            <p className="kicker">How the comparison was made fair</p>
            <h2>Same garden, same extraction, stage as the only change.</h2>
          </div>
        </Reveal>
        <Reveal className="method-copy">
          <div>
            <p>
              Locally collected butterfly pea was grown in a controlled garden
              at Partido State University, San Jose Campus, Camarines Sur.
              Voucher material was identified at the Jose Vera Santos Memorial
              Herbarium, University of the Philippines Diliman. At each of the
              six stages, three independent biological collections were taken.
              Flowers within a collection were averaged before statistics, so
              technical subsamples were not treated as extra replicates.
            </p>
            <p>
              Flowers were dried at 40°C and extracted in 50% aqueous ethanol
              at 45°C for 90 minutes. Because the extracts are intensely
              pigmented, each spectrophotometric reading used a stage- and
              concentration-matched color blank. Total phenolics, flavonoid
              equivalents, DPPH radical scavenging, ferric reducing power, and
              copper-reduction total antioxidant capacity were then compared on
              that corrected basis. Developmental effects were tested by
              one-way ANOVA and Tukey pairwise comparisons.
            </p>
            <p>
              The work was conducted through the Natural Products Research
              Center and the Bioassay and Potential Drug Screening Research
              Laboratory. It sits with the university’s nutraceuticals and
              enhanced-foods priority and with the national interest in
              bioactive natural-source extracts. The harvest it supports for
              antioxidant tea is the fully opened flower. That is an
              ingredient-quality rule, not a therapeutic claim. Human trials of
              butterfly pea beverages have reported changes in plasma
              antioxidant indices, which is why raw-material quality matters.
              Those trials did not test these six stages, and in vitro extract
              values are laboratory markers, not clinical effects.
            </p>
          </div>
        </Reveal>
        <Reveal className="method-limit">
          <aside className="limit-card">
            <h3>What this result does not yet say</h3>
            <p>
              The case for S6 was made on matched ethanolic extracts. A finished
              cup still has to be checked: hot-water infusions, steeping time, drying, storage, color
              stability, sensory quality, and beverage-level antioxidant
              recovery still have to be tested. Ternatins and related glycosides
              need targeted chromatographic quantification. Pilot work with
              growers and processors is the next step of a harvest-to-cup
              pathway, including safety and consumer acceptance, before any
              product-level health statement.
            </p>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

function Presentation() {
  return (
    <section className="section section-tint" id="presentation">
      <div className="wrap">
        <Reveal>
          <div className="section-head">
            <p className="kicker">Conference presentation</p>
            <h2>The study, as presented to an international audience.</h2>
            <p>
              Video from the 6th International Multidisciplinary Conference on
              Engineering and Technology, Education, Management and Development
              Studies, December 2026. Biodiversity and Biological Sciences
              track.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <div className="player">
            <video controls preload="metadata" playsInline>
              <source src="/media/presentation.mp4" type="video/mp4" />
              Your browser cannot play this video. The file is the conference
              presentation of the butterfly pea harvest study.
            </video>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery({ items, onOpen }) {
  return (
    <ul className="gallery">
      {items.map((item, index) => (
        <li
          key={item.src}
          className={`${item.feature ? "is-feature" : ""} ${item.screen ? "is-screen" : ""}`.trim()}
        >
          <button type="button" className="shot" onClick={() => onOpen(items, index)}>
            <img
              src={item.src}
              alt={item.alt}
              width={item.feature ? 2048 : 2048}
              height={item.feature ? 2048 : 1365}
            />
            <span>{item.caption}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function Lightbox({ items, index, onClose, onIndex }) {
  const ref = useRef(null);
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const onIndexRef = useRef(onIndex);
  const indexRef = useRef(index);
  const item = items[index];
  onCloseRef.current = onClose;
  onIndexRef.current = onIndex;
  indexRef.current = index;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const count = items.length;
    const onKey = (event) => {
      const current = indexRef.current;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndexRef.current((current + 1) % count);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndexRef.current((current - 1 + count) % count);
      }
    };
    const onDialogClose = () => onCloseRef.current();
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onDialogClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onDialogClose);
      document.body.style.overflow = previous;
      if (dialog.open) dialog.close();
    };
  }, [items.length]);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={item.caption}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
    >
      <div className="lightbox-frame" onClick={(event) => event.stopPropagation()}>
        <img src={item.src} alt={item.alt} />
        <div className="lightbox-bar">
          <p>
            {item.caption}
            <small>
              {index + 1} of {items.length}
            </small>
          </p>
          <div className="lightbox-actions">
            <button type="button" onClick={() => onIndex((index - 1 + items.length) % items.length)}>
              Previous
            </button>
            <button type="button" onClick={() => onIndex((index + 1) % items.length)}>
              Next
            </button>
            <button type="button" ref={closeRef} onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function Awards() {
  const [viewer, setViewer] = useState(null);

  return (
    <section className="section awards" id="awards">
      <div className="wrap">
        <Reveal>
          <div className="section-head section-head-light">
            <p className="kicker">Recognition</p>
            <h2>Four distinctions for the completed study.</h2>
            <p>
              The harvest recommendation was presented in professional
              competition and at an international conference in late 2026.
              Both venues awarded the paper at the top of its category.
            </p>
          </div>
        </Reveal>

        <div className="award-pair">
          <Reveal>
            <article className="award-card">
              <p className="award-when">November 2026</p>
              <h3>DOST-BCHRD Health Research Contest</h3>
              <p className="award-event">
                2026 Bicol Pulse: Health Research Contests of the Bicol
                Consortium for Health Research and Development. 5 November
                2026, Camarines Sur Polytechnic Colleges, Nabua, Camarines Sur.
              </p>
              <ul>
                <li>First Place, Poster Presentation (Professional Category)</li>
                <li>First Place, Oral Presentation (Professional Category)</li>
              </ul>
            </article>
          </Reveal>
          <Reveal delay={0.06}>
            <article className="award-card">
              <p className="award-when">December 2026</p>
              <h3>Best Paper and Best Presenter</h3>
              <p className="award-event">
                Biodiversity and Biological Sciences Track at the 6th
                International Multidisciplinary Conference on Engineering and
                Technology, Education, Management and Development Studies.
                3–4 December 2026, hosted virtually by Camarines Sur
                Polytechnic Colleges.
              </p>
              <ul>
                <li>Best Paper</li>
                <li>Best Presenter</li>
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal>
          <h3 className="gallery-title">Health research contest</h3>
          <Gallery
            items={bchrdGallery}
            onOpen={(items, index) => setViewer({ items, index })}
          />
        </Reveal>
        <Reveal>
          <h3 className="gallery-title">International conference</h3>
          <Gallery
            items={imcGallery}
            onOpen={(items, index) => setViewer({ items, index })}
          />
        </Reveal>
      </div>
      {viewer ? (
        <Lightbox
          items={viewer.items}
          index={viewer.index}
          onClose={() => setViewer(null)}
          onIndex={(index) => setViewer((current) => ({ ...current, index }))}
        />
      ) : null}
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-logos">
          <img
            src="/media/parsu.png"
            alt="Seal of Partido State University, Camarines Sur"
            width="88"
            height="85"
          />
          <img
            src="/media/nprc.png"
            alt="Mark of the Natural Products Research Center"
            width="88"
            height="85"
          />
          <img
            src="/media/laboratory.png"
            alt="Seal of the Bioassay and Potential Drug Screening Research Laboratory, Partido State University"
            width="88"
            height="88"
          />
        </div>
        <div>
          <p className="footer-title">When to Pick?</p>
          <p>
            Science-driven harvest optimization of butterfly pea (
            <em>Clitoria ternatea</em> L.) for functional food innovation.
          </p>
          <p>
            Research project: Ontogenetic Variation of Phenolic Composition and
            Antioxidant Activity of <em>Clitoria ternatea</em> flower.
          </p>
          <p>
            Engr. Kier P. Gasga, Natural Products Research Center and Bioassay
            and Potential Drug Screening Research Laboratory, Partido State
            University.
          </p>
          <p>
            <a href="mailto:nprc@parsu.edu.ph">nprc@parsu.edu.ph</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#result">
        Skip to the result
      </a>
      <Header />
      <main>
        <Hero />
        <Result />
        <Stages />
        <Evidence />
        <Harvest />
        <Method />
        <Presentation />
        <Awards />
      </main>
      <Footer />
    </>
  );
}
