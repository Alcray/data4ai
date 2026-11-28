"use client";

import { lazy, Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { AiMarketMoments } from "./AiMarketMoments";
import { KarginBenchPage } from "./KarginBenchPage";
import { Lecture2DataLabs } from "./Lecture2DataLabs";
import { ReadingClubPage } from "./ReadingClubPage";
import { ReleaseCadenceChartMount } from "./ReleaseCadenceChart";
import { curriculumHtml } from "./generated/curriculum";
import { introductionHtml } from "./generated/introduction";
import { lecture1Html } from "./generated/lecture-1";
import { lecture2Html } from "./generated/lecture-2";
import { lecture3Html } from "./generated/lecture-3";
import { lecture4Html } from "./generated/lecture-4";
import { lecture5Html } from "./generated/lecture-5";
import { lecture6Html } from "./generated/lecture-6";
import { lecture8Html } from "./generated/lecture-8";
import { lecture11Html } from "./generated/lecture-11";
import { lecture10Html } from "./generated/lecture-10";
import { lecture9Html } from "./generated/lecture-9";
import { lecture7Html } from "./generated/lecture-7";
import { lecturePassageBlocks, parseSlidePosition, readSlidePosition, returnSlideParam, returnSlidePosition, setReturnSlidePosition, slidePositionHash } from "./lecture-navigation";

const Lecture1Presentation = lazy(() => import("./Lecture1Presentation"));
const Lecture2Presentation = lazy(() => import("./Lecture2Presentation"));
const Lecture3Presentation = lazy(() => import("./Lecture3Presentation"));
const FutureLecturePresentation = lazy(() => import("./FutureLecturePresentation"));
const lecture4Name = "Lecture 4: Document extraction, quality filtering, and corpus auditing";
const lecture5Name = "Lecture 5: Corpus integrity—deduplication, contamination, and privacy";
const lecture6Name = "Lecture 6: Tokenization and sequence construction";
const lecture8Name = "Lecture 7.5: Robot learning and vision-language-action models";
const lecture11Name = "Lecture 10: Preference alignment";
const lecture10Name = "Lecture 9: CPT and SFT";
const lecture9Name = "Lecture 8: Evaluation from perplexity to real tasks";
const lecture7Name = "Lecture 7: Data mixtures, multilingual exposure, and scaling";

const navigation = [
  "Home",
  "Lectures",
  "Reading Club (NLP)",
  "Capstone project",
] as const;

const lecturePages = [
  { name: "Introduction", html: introductionHtml },
  { name: "Lecture 1: Model lifecycle", html: lecture1Html },
  { name: "Lecture 2: Data and capabilities", html: lecture2Html },
  { name: "Lecture 3: Corpus design, acquisition, and provenance", html: lecture3Html },
  { name: lecture4Name, html: lecture4Html },
  { name: lecture5Name, html: lecture5Html },
  { name: lecture6Name, html: lecture6Html },
  { name: lecture7Name, html: lecture7Html },
  { name: lecture8Name, html: lecture8Html },
  { name: lecture9Name, html: lecture9Html },
  { name: lecture10Name, html: lecture10Html },
  { name: lecture11Name, html: lecture11Html },
] as const;

const lecturePhases = [
  {
    name: "Foundations",
    range: "01–02",
    families: [{ name: null, lectures: lecturePages.slice(1, 3) }],
  },
  {
    name: "Pretraining",
    range: "03–07",
    families: [
      { name: "Corpus engineering", lectures: lecturePages.slice(3, 6) },
      { name: "Pretraining at scale", lectures: lecturePages.slice(6, 8) },
    ],
  },
  { name: "Robotics", range: "07.5", families: [{ name: null, lectures: lecturePages.slice(8, 9) }] },
  { name: "Post-training", range: "08–10", families: [{ name: "Evaluation and adaptation", lectures: lecturePages.slice(9, 12) }] },
] as const;

type LectureName = (typeof lecturePages)[number]["name"];
type PageName = (typeof navigation)[number] | LectureName;
const lectures = lecturePages.map((lecture) => lecture.name);

function lecture1PresentationRequested() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return params.get("lecture") === "1" && params.get("mode") === "presentation";
}

function lecture2PresentationRequested() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return params.get("lecture") === "2" && params.get("mode") === "presentation";
}

function lecture3PresentationRequested() {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  return params.get("lecture") === "3" && params.get("mode") === "presentation";
}

function AiMarketMomentsMount({ rootRef }: { rootRef: RefObject<HTMLElement | null> }) {
  const [target, setTarget] = useState<Element | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setTarget(rootRef.current?.querySelector("[data-ai-market-moments]") ?? null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [rootRef]);

  return target ? createPortal(<AiMarketMoments />, target) : null;
}

export default function Home() {
  const startsInLecture1Presentation = lecture1PresentationRequested();
  const startsInLecture2Presentation = lecture2PresentationRequested();
  const startsInLecture3Presentation = lecture3PresentationRequested();
  const requestedFutureLecture = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("lecture") : null;
  const startsInLecture4 = requestedFutureLecture === "10" || requestedFutureLecture === "9" || requestedFutureLecture === "9.1" || requestedFutureLecture === "8" || requestedFutureLecture === "7.5" || requestedFutureLecture === "4" || requestedFutureLecture === "5" || requestedFutureLecture === "6" || requestedFutureLecture === "7";
  const [lecture4Presenting, setLecture4Presenting] = useState(
    startsInLecture4 && new URLSearchParams(window.location.search).get("mode") === "presentation",
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [lecturesOpen, setLecturesOpen] = useState(true);
  const [active, setActive] = useState<PageName>(
    startsInLecture1Presentation
      ? "Lecture 1: Model lifecycle"
      : startsInLecture2Presentation
        ? "Lecture 2: Data and capabilities"
        : startsInLecture3Presentation
          ? "Lecture 3: Corpus design, acquisition, and provenance"
        : startsInLecture4 ? (requestedFutureLecture === "10" ? lecture11Name : (requestedFutureLecture === "9" || requestedFutureLecture === "9.1") ? lecture10Name : requestedFutureLecture === "8" ? lecture9Name : requestedFutureLecture === "7.5" ? lecture8Name : requestedFutureLecture === "7" ? lecture7Name : requestedFutureLecture === "6" ? lecture6Name : requestedFutureLecture === "5" ? lecture5Name : lecture4Name) : "Home",
  );
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [lecture1Presenting, setLecture1Presenting] = useState(
    startsInLecture1Presentation,
  );
  const [lecture2Presenting, setLecture2Presenting] = useState(
    startsInLecture2Presentation,
  );
  const [lecture3Presenting, setLecture3Presenting] = useState(
    startsInLecture3Presentation,
  );
  const lecture1Ref = useRef<HTMLElement>(null);
  const lecture2Ref = useRef<HTMLElement>(null);
  const lecture4Ref = useRef<HTMLElement>(null);
  const activeLecture = lecturePages.find((lecture) => lecture.name === active);
  const activeIsLecture4 = active === lecture4Name;
  const activeIsFutureLecture = active === lecture11Name || active === lecture10Name || active === lecture9Name || activeIsLecture4 || active === lecture5Name || active === lecture6Name || active === lecture7Name || active === lecture8Name;
  const activeFutureLectureNumber = active === lecture11Name ? 11 : active === lecture10Name ? 10 : active === lecture9Name ? 9 : active === lecture8Name ? 8 : active === lecture7Name ? 7 : active === lecture6Name ? 6 : active === lecture5Name ? 5 : 4;

  useEffect(() => {
    if ((!activeIsLecture4 && active !== lecture10Name && active !== lecture11Name) || lecture4Presenting) return;
    let cancelled = false;
    let frame = 0;
    let highlighted: HTMLElement[] = [];
    function clearHighlight() {
      highlighted.forEach(block => block.classList.remove("slide-text-highlight"));
      highlighted = [];
    }
    function highlightPassage() {
      window.cancelAnimationFrame(frame);
      void document.fonts.ready.then(() => {
        if (cancelled) return;
        frame = window.requestAnimationFrame(() => {
          if (cancelled) return;
          clearHighlight();
          let anchor: string;
          try {
            anchor = decodeURIComponent(window.location.hash.slice(1));
          } catch {
            return;
          }
          const root = lecture4Ref.current;
          const target = document.getElementById(anchor);
          if (!root || !target || !root.contains(target)) return;
          highlighted = lecturePassageBlocks(root, target);
          highlighted.forEach(block => block.classList.add("slide-text-highlight"));
          highlighted[0]?.scrollIntoView({ block: "start" });
        });
      });
    }
    highlightPassage();
    window.addEventListener("hashchange", highlightPassage);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", highlightPassage);
      clearHighlight();
    };
  }, [activeIsLecture4, active, lecture4Presenting]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return [...navigation, ...lectures].filter((item) =>
      item.toLowerCase().includes(normalized),
    );
  }, [query]);

  function choosePage(item: PageName) {
    setLecture4Presenting(false);
    setLecture2Presentation(false);
    setLecture3Presentation(false);
    setLecture1Presentation(false);
    if (item === lecture11Name || item === lecture10Name || item === lecture9Name || item === lecture8Name || item === lecture4Name || item === lecture5Name || item === lecture6Name || item === lecture7Name || activeIsFutureLecture) {
      const url = new URL(window.location.href);
      url.hash = "";
      url.searchParams.delete(returnSlideParam);
      if (item === lecture11Name || item === lecture10Name || item === lecture9Name || item === lecture8Name || item === lecture4Name || item === lecture5Name || item === lecture6Name || item === lecture7Name) url.searchParams.set("lecture", item === lecture11Name ? "10" : item === lecture10Name ? "9" : item === lecture9Name ? "8" : item === lecture8Name ? "7.5" : item === lecture7Name ? "7" : item === lecture6Name ? "6" : item === lecture5Name ? "5" : "4");
      else url.searchParams.delete("lecture");
      window.history.replaceState({}, "", url);
    }
    setActive(item);
    if (lectures.includes(item as LectureName)) {
      setLecturesOpen(true);
    }
    setQuery("");
    setSearchOpen(false);
    setMenuOpen(false);
  }

  function setLecture1Presentation(presenting: boolean) {
    setLecture1Presenting(presenting);
    const url = new URL(window.location.href);
    if (presenting) {
      url.searchParams.set("lecture", "1");
      url.searchParams.set("mode", "presentation");
    } else {
      url.searchParams.delete("lecture");
      url.searchParams.delete("mode");
    }
    window.history.replaceState({}, "", url);
  }

  function setLecture2Presentation(presenting: boolean) {
    setLecture2Presenting(presenting);
    const url = new URL(window.location.href);
    if (presenting) {
      url.searchParams.set("lecture", "2");
      url.searchParams.set("mode", "presentation");
    } else {
      url.searchParams.delete("lecture");
      url.searchParams.delete("mode");
    }
    window.history.replaceState({}, "", url);
  }

  function setLecture3Presentation(presenting: boolean) {
    setLecture3Presenting(presenting);
    const url = new URL(window.location.href);
    if (presenting) {
      url.searchParams.set("lecture", "3");
      url.searchParams.set("mode", "presentation");
    } else {
      url.searchParams.delete("lecture");
      url.searchParams.delete("mode");
    }
    window.history.replaceState({}, "", url);
  }

  function setLecture4Presentation(presenting: boolean) {
    setLecture4Presenting(presenting);
    const url = new URL(window.location.href);
    url.searchParams.set("lecture", String(activeFutureLectureNumber === 11 ? 10 : activeFutureLectureNumber === 10 ? 9 : activeFutureLectureNumber === 9 ? 8 : activeFutureLectureNumber === 8 ? 7.5 : activeFutureLectureNumber));
    if (presenting) {
      url.searchParams.set("mode", "presentation");
      const position = returnSlidePosition(url) ?? readSlidePosition(activeFutureLectureNumber);
      url.hash = position ? slidePositionHash(position) : "";
      url.searchParams.delete(returnSlideParam);
    } else {
      url.searchParams.delete("mode");
      const position = readSlidePosition(activeFutureLectureNumber) ?? parseSlidePosition(url.hash);
      if (position) setReturnSlidePosition(url, position);
      url.hash = "";
    }
    window.history.replaceState({}, "", url);
  }

  return (
    <div className="course-shell">
      <aside className="side-bar">
        <header className="site-header">
          <button className="site-title" onClick={() => choosePage("Home")}>
            Data for AI
          </button>
          <button
            className="site-button"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="menu-icon" aria-hidden="true" />
          </button>
        </header>

        <nav
          aria-label="Main"
          className={`site-nav${menuOpen ? " nav-open" : ""}`}
        >
          <ul className="nav-list">
            {navigation.map((item) => (
              <li className="nav-list-item" key={item}>
                {item === "Lectures" && (
                  <button
                    className={`nav-list-expander${lecturesOpen ? " expanded" : ""}`}
                    type="button"
                    aria-label={lecturesOpen ? "Collapse lectures" : "Expand lectures"}
                    aria-expanded={lecturesOpen}
                    onClick={() => setLecturesOpen((open) => !open)}
                  />
                )}
                <button
                  className={`nav-list-link${active === item ? " active" : ""}`}
                  type="button"
                  onClick={() => choosePage(item)}
                >
                  {item}
                </button>
                {item === "Lectures" && lecturesOpen && (
                  <ul className="nav-list nav-list-nested lecture-nav">
                    <li className="nav-list-item lecture-introduction">
                      <button
                        className={`nav-list-link${active === lecturePages[0].name ? " active" : ""}`}
                        type="button"
                        onClick={() => choosePage(lecturePages[0].name)}
                      >
                        {lecturePages[0].name}
                      </button>
                    </li>
                    {lecturePhases.map((phase, phaseIndex) => {
                      const phaseLabelId = `lecture-phase-${phaseIndex}`;
                      const phaseIsActive = phase.families.some((family) =>
                        family.lectures.some((lecture) => lecture.name === active),
                      );

                      return (
                        <li
                          className={`lecture-phase${phaseIsActive ? " active" : ""}`}
                          key={phase.name}
                        >
                          <div className="lecture-phase-heading">
                            <span id={phaseLabelId}>{phase.name}</span>
                            <small>{phase.range}</small>
                          </div>
                          <ul
                            aria-labelledby={phaseLabelId}
                            className="nav-list lecture-phase-list"
                          >
                            {phase.families.map((family, familyIndex) => {
                              const familyIsActive = family.lectures.some(
                                (lecture) => lecture.name === active,
                              );

                              if (family.name === null) {
                                return (
                                  <li
                                    className={`lecture-phase-direct${familyIsActive ? " active" : ""}`}
                                    key={`${phase.name}-lectures`}
                                  >
                                    <ul className="nav-list">
                                      {family.lectures.map((lecture) => (
                                        <li className="nav-list-item" key={lecture.name}>
                                          <button
                                            className={`nav-list-link${active === lecture.name ? " active" : ""}`}
                                            type="button"
                                            onClick={() => choosePage(lecture.name)}
                                          >
                                            {lecture.name}
                                          </button>
                                        </li>
                                      ))}
                                    </ul>
                                  </li>
                                );
                              }

                              const familyLabelId = `lecture-family-${phaseIndex}-${familyIndex}`;

                              return (
                                <li
                                  className={`lecture-family${familyIsActive ? " active" : ""}`}
                                  key={family.name}
                                >
                                  <span
                                    className="lecture-family-marker"
                                    id={familyLabelId}
                                  >
                                    <span>{family.name}</span>
                                  </span>
                                  <ul
                                    aria-labelledby={familyLabelId}
                                    className="nav-list lecture-family-list"
                                  >
                                    {family.lectures.map((lecture) => (
                                      <li className="nav-list-item" key={lecture.name}>
                                        <button
                                          className={`nav-list-link${active === lecture.name ? " active" : ""}`}
                                          type="button"
                                          onClick={() => choosePage(lecture.name)}
                                        >
                                          {lecture.name}
                                        </button>
                                      </li>
                                    ))}
                                  </ul>
                                </li>
                              );
                            })}
                          </ul>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <footer className="site-footer">
          This site uses{" "}
          <a href="https://github.com/just-the-docs/just-the-docs">
            Just the Docs
          </a>
          , a documentation theme for Jekyll.
        </footer>
      </aside>

      <main className="main" id="top">
        <header className={`main-header${menuOpen ? " nav-open" : ""}`}>
          <div className="search">
            <div className="search-input-wrap">
              <input
                className="search-input"
                type="search"
                placeholder="Search Data for AI"
                aria-label="Search Data for AI"
                autoComplete="off"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setSearchOpen(false);
                    event.currentTarget.blur();
                  }
                }}
              />
              <span className="search-label" aria-hidden="true">
                <span className="search-icon" />
              </span>
            </div>

            {searchOpen && query.trim() && (
              <div className="search-results" role="listbox" aria-label="Search results">
                {results.length > 0 ? (
                  results.map((item) => (
                    <button
                      key={item}
                      type="button"
                      role="option"
                      aria-selected={active === item}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => choosePage(item)}
                    >
                      {item}
                    </button>
                  ))
                ) : (
                  <p>No results found</p>
                )}
              </div>
            )}
          </div>
        </header>

        <div className="main-content-wrap" aria-label={`${active} content`}>
          {active === "Home" ? (
            <article className="main-content lecture-content">
              <h1>Data for AI</h1>
              <p>
                Data for AI is a graduate course that will be taught at
                Russian-Armenian University in Fall 2026.
              </p>
              <p>
                The course examines how modern large language models are
                trained, what data they use, and how that data is collected,
                curated, and evaluated. By the end of the course, students
                should be prepared to contribute across the LLM training
                lifecycle, including pretraining, post-training, and
                reinforcement learning.
              </p>
            </article>
          ) : active === "Lectures" ? (
            <article
              className="main-content lecture-content"
              dangerouslySetInnerHTML={{ __html: curriculumHtml }}
            />
          ) : active === "Lecture 1: Model lifecycle" ? (
            lecture1Presenting ? (
              <Suspense fallback={null}>
                <Lecture1Presentation
                  onExit={() => setLecture1Presentation(false)}
                  presentationRootRef={lecture1Ref}
                />
              </Suspense>
            ) : (
              <>
                <div className="lecture-present-launch">
                  <button type="button" onClick={() => setLecture1Presentation(true)}>
                    Present lecture
                  </button>
                </div>
                <article
                  className="main-content lecture-content"
                  dangerouslySetInnerHTML={{ __html: lecture1Html }}
                  ref={lecture1Ref}
                />
                <AiMarketMomentsMount rootRef={lecture1Ref} />
                <ReleaseCadenceChartMount rootRef={lecture1Ref} />
              </>
            )
          ) : active === "Lecture 2: Data and capabilities" ? (
            lecture2Presenting ? (
              <Suspense fallback={null}>
                <Lecture2Presentation onExit={() => setLecture2Presentation(false)} />
              </Suspense>
            ) : (
              <>
                <div className="lecture-present-launch">
                  <button type="button" onClick={() => setLecture2Presentation(true)}>
                    Present lecture
                  </button>
                </div>
                <article
                  className="main-content lecture-content"
                  dangerouslySetInnerHTML={{ __html: lecture2Html }}
                  ref={lecture2Ref}
                />
                <Lecture2DataLabs rootRef={lecture2Ref} />
              </>
            )
          ) : active === "Lecture 3: Corpus design, acquisition, and provenance" ? (
            lecture3Presenting ? (
              <Suspense fallback={null}>
                <Lecture3Presentation onExit={() => setLecture3Presentation(false)} />
              </Suspense>
            ) : (
              <>
                <div className="lecture-present-launch">
                  <button type="button" onClick={() => setLecture3Presentation(true)}>
                    Present lecture
                  </button>
                </div>
                <article
                  className="main-content lecture-content"
                  dangerouslySetInnerHTML={{ __html: lecture3Html }}
                />
              </>
            )
          ) : activeIsFutureLecture ? (
            lecture4Presenting ? (
              <Suspense fallback={null}>
                <FutureLecturePresentation lectureNumber={activeFutureLectureNumber} onExit={() => setLecture4Presentation(false)} />
              </Suspense>
            ) : (
              <>
                <div className="lecture-present-launch" style={activeFutureLectureNumber === 7 ? { height: "auto", marginBottom: "1rem" } : undefined}>
                  <button type="button" onClick={() => setLecture4Presentation(true)}>
                    {typeof window !== "undefined" && returnSlidePosition(new URL(window.location.href))
                      ? "Back to slides" : "Present lecture"}
                  </button>
                </div>
                <article
                  className="main-content lecture-content draft-lecture-content"
                  dangerouslySetInnerHTML={{ __html: activeLecture?.html ?? lecture4Html }}
                  ref={lecture4Ref}
                />
              </>
            )
          ) : active === "Reading Club (NLP)" ? (
            <ReadingClubPage />
          ) : active === "Capstone project" ? (
            <KarginBenchPage />
          ) : activeLecture ? (
            <article
              className="main-content lecture-content"
              dangerouslySetInnerHTML={{ __html: activeLecture.html }}
            />
          ) : (
            <div className="main-content" aria-hidden="true" />
          )}
        </div>

        {searchOpen && query.trim() && (
          <button
            className="search-overlay"
            aria-label="Close search"
            type="button"
            onClick={() => setSearchOpen(false)}
          />
        )}
      </main>
    </div>
  );
}
