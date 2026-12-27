import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./styles.css";
import {
    NAV,
    SLIDES_ACADEMIC,
    SLIDES_COMMUNITY,
    SLIDES_PRO,
    EDU,
    SERVE,
    WORK,
    CERTS,
    PROJECTS,
    SKILLS,
    ICONS,
    GOALS,
    TONES,
    METRICS,
    SCHOLAR,
    PUBS,
    RESEARCH,
    MOMENT_FEATURE,
    MOMENTS,
    ACADEMIC_PROJECTS,
} from "./data";
import dp from "./Assets/dp.webp";
import { FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { IoBookSharp } from "react-icons/io5";
import {
    FiExternalLink,
    FiFileText,
    FiPlayCircle,
    FiCode,
    FiGithub,
} from "react-icons/fi";

const LINK_ICONS = {
    pub: <FiExternalLink />,
    pdf: <FiFileText />,
    demo: <FiPlayCircle />,
    code: <FiCode />,
    github: <FiGithub />,
};

/* ---------- Small helpers ---------- */
const Chips = ({ items, cls }) => (
    <div className="chips">
        {items.map((x, i) => (
            <span key={i} className={cls}>
                {x}
            </span>
        ))}
    </div>
);
const delay = (n) => ({ "--d": `${n * 0.1}s` });

/* ---------- Coverflow slider ---------- */
function Coverflow({ slides }) {
    const n = slides.length,
        h = Math.floor(n / 2);
    const [i, setI] = useState(0);
    const [ci, setCi] = useState(0);
    const [capOn, setCapOn] = useState(true);
    const x0 = useRef(null);
    const timer = useRef(null);

    const go = (m) => {
        const next = (m + n) % n;
        setI(next);
        setCapOn(false);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => {
            setCi(next);
            setCapOn(true);
        }, 180);
    };
    useEffect(() => () => clearTimeout(timer.current), []);

    return (
        <div
            className="cf rv"
            tabIndex={0}
            aria-roledescription="carousel"
            onKeyDown={(e) => {
                if (e.key === "ArrowLeft") go(i - 1);
                if (e.key === "ArrowRight") go(i + 1);
            }}
            onPointerDown={(e) => {
                x0.current = e.clientX;
            }}
            onPointerUp={(e) => {
                if (
                    x0.current !== null &&
                    Math.abs(e.clientX - x0.current) > 50
                )
                    go(i + (e.clientX < x0.current ? 1 : -1));
                x0.current = null;
            }}
        >
            <div className="stg">
                {slides.map((s, k) => {
                    const o = ((k - i + n + h) % n) - h,
                        a = Math.abs(o);
                    return (
                        <figure
                            key={k}
                            className="cs"
                            aria-label={s.t}
                            onClick={() => go(k)}
                            style={{
                                transform: `translate(-50%,-50%) translateX(${
                                    o * 64
                                }%) scale(${1 - a * 0.17})`,
                                opacity:
                                    a === 0
                                        ? 1
                                        : a === 1
                                        ? 0.65
                                        : a === 2
                                        ? 0.3
                                        : 0,
                                filter: `blur(${a * 1.6}px)`,
                                zIndex: 10 - a,
                                pointerEvents: a > 2 ? "none" : "auto",
                            }}
                        >
                            {s.img ? (
                                <img src={s.img} alt={s.t} />
                            ) : (
                                <div
                                    className="ph"
                                    style={{ background: TONES[k % 4] }}
                                >
                                    Add image
                                </div>
                            )}
                        </figure>
                    );
                })}
                <button
                    className="ar p"
                    aria-label="Previous"
                    onClick={() => go(i - 1)}
                >
                    &#8249;
                </button>
                <button
                    className="ar n"
                    aria-label="Next"
                    onClick={() => go(i + 1)}
                >
                    &#8250;
                </button>
            </div>
            <div className="cap" style={{ opacity: capOn ? 1 : 0 }}>
                <h4>{slides[ci].t}</h4>
                <p>{slides[ci].d}</p>
            </div>
            <div className="dots">
                {slides.map((_, k) => (
                    <button
                        key={k}
                        className={k === i ? "on" : ""}
                        aria-label={`Slide ${k + 1}`}
                        onClick={() => go(k)}
                    />
                ))}
            </div>
        </div>
    );
}

/* ---------- Document thumbnails + lightbox ---------- */
const isPdf = (s) => /\.pdf($|\?)/i.test(s || "");

function Lightbox({ docs, start, onClose }) {
    const [k, setK] = useState(start);
    const d = docs[k];
    const step = (m) => setK((k + m + docs.length) % docs.length);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") step(-1);
            if (e.key === "ArrowRight") step(1);
        };
        addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    });

    return createPortal(
        <div
            className="lb"
            role="dialog"
            aria-modal="true"
            aria-label={d.l}
            onClick={onClose}
        >
            <div className="lbx" onClick={(e) => e.stopPropagation()}>
                <button className="lbc" aria-label="Close" onClick={onClose}>
                    &times;
                </button>
                {isPdf(d.src) ? (
                    <iframe src={d.src} title={d.l} />
                ) : (
                    <img src={d.src} alt={d.l} />
                )}
                <p>
                    {d.l}
                    {docs.length > 1 && ` (${k + 1}/${docs.length})`}
                </p>
                {docs.length > 1 && (
                    <>
                        <button
                            className="lbn p"
                            aria-label="Previous"
                            onClick={() => step(-1)}
                        >
                            &#8249;
                        </button>
                        <button
                            className="lbn n"
                            aria-label="Next"
                            onClick={() => step(1)}
                        >
                            &#8250;
                        </button>
                    </>
                )}
            </div>
        </div>,
        document.body
    );
}

function Docs({ docs }) {
    const [open, setOpen] = useState(null);
    return (
        <>
            <div className="docs">
                {docs.map((d, j) => (
                    <button
                        key={j}
                        className="doc"
                        aria-label={`View ${d.l}`}
                        onClick={() => d.src && setOpen(j)}
                    >
                        {d.src && !isPdf(d.src) && <img src={d.src} alt="" />}
                        <span>{d.l}</span>
                    </button>
                ))}
            </div>
            {open !== null && (
                <Lightbox
                    docs={docs}
                    start={open}
                    onClose={() => setOpen(null)}
                />
            )}
        </>
    );
}

/* ---------- Publication card ---------- */
function Pub({ p, n }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="card pub rv" style={delay(n)}>
            <div className="top">
                <span className={`tag ${p[0] === "Abstract" ? "c2" : "c2"}`}>
                    {p[0]}
                </span>
                <time>{p[1]}</time>
            </div>
            <h3 className="t">{p[2]}</h3>
            <p className="org">{p[3]}</p>
            <div className="plinks">
                {p[4].map(([l, href, ic], j) => (
                    <a
                        key={j}
                        className="lnk"
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {LINK_ICONS[ic]}
                        <span>{l}</span>
                    </a>
                ))}
            </div>

            <button
                className="abt"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
            >
                Read abstract <span>{open ? "−" : "+"}</span>
            </button>
            <div className={`abs${open ? " open" : ""}`}>
                <div>
                    <p>{p[5]}</p>
                </div>
            </div>
        </div>
    );
}

/* ---------- Moments ---------- */
const Ph = ({ k }) => (
    <span className="ph" style={{ background: TONES[k % 4] }}></span>
);

function Featured({ f }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="feat rv l">
            <button
                className="fr"
                aria-label={`View ${f.l}`}
                onClick={() => f.src && setOpen(true)}
            >
                {f.src ? <img src={f.src} alt={f.l} /> : <Ph k={0} />}
            </button>
            <div>
                <span className="eyebrow">{f.tag}</span>
                <h3>{f.t}</h3>
                <p>{f.d}</p>
            </div>
            {open && (
                <Lightbox
                    docs={[{ l: f.t, src: f.src }]}
                    start={0}
                    onClose={() => setOpen(false)}
                />
            )}
        </div>
    );
}

function MomentGroup({ g, n }) {
    const [open, setOpen] = useState(null);
    const docs = g.items.filter((m) => m.src);
    return (
        <div className="mgrp rv" style={delay(n)}>
            <h3 className="mh">{g.g}</h3>
            <div className="mgrid">
                {g.items.map((m, j) => (
                    <button
                        key={j}
                        className="mt"
                        aria-label={`View ${m.l}`}
                        onClick={() => m.src && setOpen(docs.indexOf(m))}
                    >
                        {m.src ? (
                            <img src={m.src} alt={m.l} loading="lazy" />
                        ) : (
                            <Ph k={j} />
                        )}
                        <em>{m.l}</em>
                    </button>
                ))}
            </div>
            {open !== null && (
                <Lightbox
                    docs={docs}
                    start={open}
                    onClose={() => setOpen(null)}
                />
            )}
        </div>
    );
}

/* ---------- Research experience list ---------- */
function ResearchList({ items }) {
    return (
        <div className="rl">
            {items.map((x, n) => (
                <article key={n} className="re rv" style={delay(n)}>
                    <time>{x[0]}</time>
                    <div>
                        <h3>{x[1]}</h3>
                        <p className="org">{x[2]}</p>
                        <p className="topic">{x[3][0]}</p>
                        {x[3].slice(1).map((s, j) => (
                            <p key={j} className="sup">
                                {s}
                            </p>
                        ))}
                        {x[4] && <Chips items={x[4]} cls="c1" />}
                    </div>
                </article>
            ))}
        </div>
    );
}

/* ---------- Timeline ---------- */
function Timeline({ items }) {
    return (
        <div className="tl">
            {items.map((x, n) => (
                <article
                    key={n}
                    className={`te rv ${n % 2 ? "r" : "l"}`}
                    style={delay(n)}
                >
                    <div className="card">
                        <div className="top">
                            <div>
                                <h3>{x[1]}</h3>
                                <p className="org">{x[2]}</p>
                            </div>
                            <time>{x[0]}</time>
                        </div>
                        <ul>
                            {x[3].map((b, j) => (
                                <li key={j}>{b}</li>
                            ))}
                        </ul>
                        {x[4] && <Chips items={x[4]} cls="c1" />}
                        {x[5] && <Docs docs={x[5]} />}
                    </div>
                </article>
            ))}
        </div>
    );
}

const Head = ({ eyebrow, children, sub }) => (
    <div className="head rv">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{children}</h2>
        {sub && <p>{sub}</p>}
    </div>
);

/* ---------- Hero ---------- */
function Hero() {
    const [hi, setHi] = useState("");
    const [nm, setNm] = useState("");
    const [typing, setTyping] = useState({ hi: false, nm: false });
    const pw = useRef(null);

    useEffect(() => {
        const a = "Hi, I'm",
            b = "Vikasitha Liyanage";
        if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
            setHi(a);
            setNm(b);
            return;
        }
        let id,
            t1,
            t2,
            dead = false;
        const type = (set, key, text, d) =>
            new Promise((res) => {
                let k = 0;
                setTyping((s) => ({ ...s, [key]: true }));
                id = setInterval(() => {
                    if (dead) return clearInterval(id);
                    set(text.slice(0, ++k));
                    if (k >= text.length) {
                        clearInterval(id);
                        res();
                    }
                }, d);
            });
        t1 = setTimeout(() => {
            type(setHi, "hi", a, 55)
                .then(() => {
                    setTyping((s) => ({ ...s, hi: false }));
                    return type(setNm, "nm", b, 85);
                })
                .then(() => {
                    t2 = setTimeout(
                        () => setTyping((s) => ({ ...s, nm: false })),
                        2500
                    );
                });
        }, 500);
        return () => {
            dead = true;
            clearInterval(id);
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, []);

    const tilt = (e) => {
        const r = pw.current.getBoundingClientRect(),
            x = (e.clientX - r.left) / r.width - 0.5,
            y = (e.clientY - r.top) / r.height - 0.5;
        pw.current.style.transform = `rotateY(${x * 16}deg) rotateX(${
            -y * 16
        }deg)`;
    };

    return (
        <header className="hero">
            <div className="wrap">
                <div className="in">
                    <span className="eyebrow">
                        Computer Science Researcher · Software Engineer
                    </span>
                    <h1 aria-label="Hi, I'm Vikasitha Liyanage">
                        <span className={`hi${typing.hi ? " typing" : ""}`}>
                            {hi}
                        </span>
                        <span className={`nm${typing.nm ? " typing" : ""}`}>
                            {nm}
                        </span>
                    </h1>
                    <p>
                        Researcher & aspiring educator, exploring intelligent
                        systems and emerging technologies with a lifelong
                        commitment to innovation, learning, and addressing
                        real-world challenges.
                    </p>
                    <div className="btns">
                        <a
                            className="btn"
                            href="https://mail.google.com/mail/?view=cm&fs=1&to=vikasithasathsara69@gmail.com&su=Hello%20Vikasitha"
                            target="_blank"
                        >
                            <MdEmail size={20} />
                            Email
                        </a>
                        <a
                            className="btn"
                            href="https://www.linkedin.com/in/vikasitha-liyanage-ba7168223"
                            target="_blank"
                        >
                            <FaLinkedin size={20} />
                            LinkedIn
                        </a>
                        <a
                            className="btn"
                            href="https://github.com/VikasithaSathsara"
                            target="_blank"
                        >
                            <FaGithub size={20} />
                            GitHub
                        </a>
                        <a
                            className="btn"
                            href="https://medium.com/@vikasithasathsara69"
                            target="_blank"
                        >
                            <IoBookSharp size={20} />
                            Blogs
                        </a>
                    </div>
                </div>
                <div
                    className="stage"
                    onMouseMove={tilt}
                    onMouseLeave={() => {
                        pw.current.style.transform = "";
                    }}
                >
                    <div className="pw" ref={pw}>
                        <div className="pf">
                            <img src={dp} alt="Portrait" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="scroll">SCROLL</div>
        </header>
    );
}

/* ---------- Page ---------- */
export default function App() {
    const bar = useRef(null);
    const [active, setActive] = useState("");

    useEffect(() => {
        const io = new IntersectionObserver(
            (es) =>
                es.forEach((e) =>
                    e.target.classList.toggle("show", e.isIntersecting)
                ),
            { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
        );
        document.querySelectorAll(".rv").forEach((el) => io.observe(el));

        const so = new IntersectionObserver(
            (es) =>
                es.forEach((e) => {
                    if (e.isIntersecting) setActive(e.target.id);
                }),
            { rootMargin: "-40% 0px -55% 0px" }
        );
        document.querySelectorAll("section").forEach((s) => so.observe(s));

        const onScroll = () => {
            const d = document.documentElement;
            bar.current.style.width =
                (d.scrollTop / (d.scrollHeight - d.clientHeight)) * 100 + "%";
        };
        addEventListener("scroll", onScroll, { passive: true });
        return () => {
            io.disconnect();
            so.disconnect();
            removeEventListener("scroll", onScroll);
        };
    }, []);

    return (
        <>
            <div id="bar" ref={bar} />
            <nav>
                <div className="wrap">
                    <div className="lk">
                        {NAV.map(([id, label]) => (
                            <a
                                key={id}
                                href={`#${id}`}
                                className={active === id ? "on" : ""}
                            >
                                {label}
                            </a>
                        ))}
                    </div>
                    <a className="btn" href="#">
                        Download CV
                    </a>
                </div>
            </nav>

            <Hero />

            <section id="about">
                <div className="wrap">
                    <Head eyebrow="Who I am">
                        About <span>me</span>
                    </Head>
                    <div className="about">
                        <div className="rv l">
                            <p>
                                I am a First Class Honours Computer Science
                                graduate from the University of Westminster, UK,
                                and the author of two research publications,
                                with one year of industry experience. I am
                                passionate about exploring emerging
                                technologies, experimenting with new ideas, and
                                translating research into practical solutions
                                that create meaningful impact.
                            </p>
                            <p></p>
                            <p>
                                Beyond academics, I am a President Scout and one
                                of the Sri Lankan scouts who represented the
                                country at an international jamboree. Through my
                                involvement in scouting and volunteering, I have
                                strengthened my leadership, teamwork, and
                                cross-cultural awareness while contributing to
                                the wider community.
                            </p>
                            <p>
                                I aspire to further develop my research
                                capabilities through postgraduate study,
                                collaborating with an international academic
                                community to explore innovative solutions to
                                real-world challenges and contribute to
                                sustainable development.
                            </p>
                        </div>
                        <div className="card facts rv r">
                            <div>
                                <small>Name</small> Vikasitha Sathsara Dambure
                                Liyanage
                            </div>
                            <div>
                                <small>Education</small>BSc (Hons) Computer
                                Science, First Class
                            </div>
                            <div>
                                <small>Publications</small>2 Conference Papers
                            </div>
                            <div>
                                <small>Industry Experience</small> 1 Year
                            </div>

                            <div>
                                <small>Research interests</small>· Internet of
                                Things <br />· Cybersecurity <br />· Artificial
                                Intelligence <br />· Edge Deployment
                            </div>
                            <div>
                                <small>Email</small>{" "}
                                vikasithasathsara69@gmail.com
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="research">
                <div className="wrap">
                    <Head eyebrow="CONTRIBUTIONS">
                        Research <span>publications</span>
                    </Head>
                    {/* { <div className="mets">
                        {METRICS.map((m, n) => (
                            <div
                                key={n}
                                className="card met rv"
                                style={delay(n)}
                            >
                                <div className="badge">
                                    <svg
                                        viewBox="0 0 24 24"
                                        dangerouslySetInnerHTML={{
                                            __html: ICONS[m[2]],
                                        }}
                                    />
                                </div>
                                <div>
                                    <b>{m[0]}</b>
                                    <small>{m[1]}</small>
                                </div>
                            </div>
                        ))}
                    </div> } */}
                    <div className="mid rv">
                        <a className="btn" href={SCHOLAR} target="_blank">
                            <svg
                                className="ic"
                                viewBox="0 0 24 24"
                                dangerouslySetInnerHTML={{ __html: ICONS.cap }}
                            />
                            View Google Scholar profile
                        </a>
                    </div>
                    {[
                        ["Full paper", "Full papers"],
                        ["Abstract", "Abstract publications"],
                    ].map(([t, label]) => {
                        const list = PUBS.filter((p) => p[0] === t);
                        return list.length ? (
                            <div key={t}>
                                <h3 className="sub rv">
                                    {label}
                                    <span className="cnt">{list.length}</span>
                                </h3>
                                <div className="pubs">
                                    {list.map((p, n) => (
                                        <Pub key={n} p={p} n={n} />
                                    ))}
                                </div>
                            </div>
                        ) : null;
                    })}
                </div>
            </section>

            <section id="projects">
                <div className="wrap">
                    <Head eyebrow="RESEARCH PROJECTS">
                        Research <span>experience</span>
                    </Head>
                    <ResearchList items={RESEARCH} />
                </div>
            </section>

            <section id="academic">
                <div className="wrap">
                    <Head eyebrow="Education">
                        Academic <span>journey</span>
                    </Head>
                    {/* <Coverflow slides={SLIDES_ACADEMIC} /> */}
                    <Timeline items={EDU} />
                    <h3 className="sub rv">Academic projects</h3>
                    <div className="aps">
                        {ACADEMIC_PROJECTS.map((p, n) => (
                            <div
                                key={n}
                                className="card ap rv"
                                style={delay(n)}
                            >
                                <div className="top">
                                    <h3 className="t">{p[0]}</h3>
                                    <time>{p[1]}</time>
                                </div>
                                <p className="d">{p[2]}</p>
                                {p[3] && <Chips items={p[3]} cls="c1" />}
                                {p[4] && (
                                    <div className="plinks">
                                        {p[4].map(([l, href, ic], j) => (
                                            <a
                                                key={j}
                                                className="lnk"
                                                href={href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {LINK_ICONS[ic]}
                                                <span>{l}</span>
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="professional">
                <div className="wrap">
                    <Head eyebrow="Career">
                        Work <span>experience</span>
                    </Head>
                    {/* <Coverflow slides={SLIDES_PRO} /> */}
                    <Timeline items={WORK} />
                    <h3 className="sub rv">Certifications</h3>
                    <div className="grid">
                        {CERTS.map((c, n) => (
                            <div key={n} className="card rv" style={delay(n)}>
                                <time
                                    className="org"
                                    style={{
                                        color: "var(--teal)",
                                        fontWeight: 600,
                                    }}
                                >
                                    {c[0]}
                                </time>
                                <h3 className="t" style={{ marginTop: 4 }}>
                                    {c[1]}
                                </h3>
                                <p className="d">{c[2]}</p>
                                <a
                                    className="lnk"
                                    href={c[3]}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View certificate
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="community">
                <div className="wrap">
                    <Head eyebrow="BEYOND ACADEMICS">
                        Leadership, Community Service <br /> &
                        <span> Global Engagement</span>
                    </Head>
                    {/* <Coverflow slides={SLIDES_COMMUNITY} /> */}
                    <Timeline items={SERVE} />
                </div>
            </section>

            <section id="skills">
                <div className="wrap">
                    <Head eyebrow="Expertise">
                        Skills & <span>Competencies</span>
                    </Head>
                    <div className="grid">
                        {SKILLS.map((s, n) => (
                            <div
                                key={n}
                                className="card skc rv"
                                style={delay(n)}
                            >
                                <h3 style={{ color: `var(--${s[2]})` }}>
                                    {s[0]}
                                </h3>
                                <Chips items={s[3]} cls={s[1]} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section id="moments">
                <div className="wrap">
                    <Head eyebrow="Gallery">
                        Moments <span>that matter</span>
                    </Head>

                    <Featured f={MOMENT_FEATURE} />

                    {MOMENTS.map((g, n) => (
                        <MomentGroup key={n} g={g} n={n} />
                    ))}
                </div>
            </section>

            <section className="cta" id="contact">
                <div className="wrap">
                    {/* <Head eyebrow="Contact">
                        Let's <span>connect</span>
                    </Head> */}
                    <p className="rv">
                        I look forward to learning beyond borders, exchanging
                        knowledge across cultures, and contributing to research
                        and innovation that make a meaningful difference in
                        society.
                    </p>
                    {/* <div
                        className="btns rv"
                        style={{ justifyContent: "center" }}
                    >
                        <a className="btn f" href="mailto:you@example.com">
                            you@example.com
                        </a>
                        <a className="btn" href="#">
                            LinkedIn
                        </a>
                        <a className="btn" href="#">
                            GitHub
                        </a>
                    </div> */}
                </div>
            </section>

            <footer>© Vikasitha Liyanage · Galle, Sri Lanka</footer>
        </>
    );
}
