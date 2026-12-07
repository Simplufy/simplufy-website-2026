import {
  ArrowRight,
  BadgeCheck,
  Camera,
  ChartColumn,
  CirclePlay,
  Download,
  Globe,
  LayoutTemplate,
  MapPin,
  Megaphone,
  Music2,
  Phone,
  Search,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import {
  AuditBar,
  Channels,
  HeroFlow,
  Nav,
  Reveals,
  SmoothScroll,
  Stack,
} from "./client";
import {
  BOOKING_URL,
  channels,
  faqItems,
  featuredCase,
  industries,
  navItems,
  nightLog,
  otherCases,
  plans,
  sampleAds,
  sampleAdsB,
  servicePick,
  services,
  steps,
} from "./data";
import Link from "next/link";
import { Fragment } from "react";
import { Arrow, Book, Brand, FinalCta, Footer } from "./shell";


type Ad = (typeof sampleAds)[number];
const AdCard = ({ ad }: { ad: Ad }) => (
  <article className="ad" aria-hidden="true">
    <span className="ad__sp">Sponsored</span>
    <span className="ad__url">{ad.url}</span>
    <h3>{ad.title}</h3>
    <p>{ad.body}</p>
    <div className="ad__links">
      {ad.links.map((l) => (
        <span key={l}>{l}</span>
      ))}
    </div>
    <div className="ad__call">{ad.call}</div>
  </article>
);

/* visuals for the How it works cards */
const stepVisuals = [
  <div className="vis-card" key="v1">
    <h4>
      Auditing Halyard Roofing <span className="pill pill--acc">Audit</span>
    </h4>
    <div className="vis-row"><span className="vis-dot" /><span>Website speed and service pages</span><em>Read</em></div>
    <div className="vis-row"><span className="vis-dot" /><span>Google Ads and LSA, last 90 days</span><em>Read</em></div>
    <div className="vis-row"><span className="vis-dot vis-dot--o" /><span>Lead reply time: 4 hrs 12 min</span><em className="o">Leak</em></div>
  </div>,
  <div className="vis-card" key="v2">
    <h4>Growth plan <span className="mono" style={{ fontWeight: 500 }}>$3,000/mo ads</span></h4>
    <div className="vis-row"><span className="vis-dot" /><span>Google Search: roof repair</span><em className="b">$1,500</em></div>
    <div className="vis-row"><span className="vis-dot" /><span>Local Services Ads</span><em className="b">$1,000</em></div>
    <div className="vis-row"><span className="vis-dot" /><span>Meta retargeting</span><em className="b">$500</em></div>
    <div className="vis-row"><span className="vis-dot vis-dot--g" /><span>Target per booked inspection</span><em>$95</em></div>
  </div>,
  <div className="vis-card" key="v3">
    <h4>Building <span className="pill pill--acc">3 pages</span></h4>
    <div className="vis-pages"><i /><i /><i /></div>
    <div className="vis-row"><span className="vis-dot vis-dot--g" /><span>Storm Damage? Inspection This Week</span><em>Written</em></div>
    <div className="vis-row"><span className="vis-dot vis-dot--g" /><span>Missed-call text-back</span><em>Wired</em></div>
  </div>,
  <div className="vis-card" key="v4">
    <h4>Launch checklist <span className="tag-you">Waiting on you</span></h4>
    <div className="vis-row"><span className="vis-dot" /><span>Pages</span><em className="b">3</em></div>
    <div className="vis-row"><span className="vis-dot" /><span>Ads</span><em className="b">2 campaigns</em></div>
    <div className="vis-row"><span className="vis-dot" /><span>Follow-up texts</span><em className="b">4</em></div>
    <div className="vis-btns"><span className="ok">Approve</span><span>Edit</span></div>
  </div>,
  <div className="vis-card" key="v5">
    <h4>First 30 days <span className="pill pill--acc">Live</span></h4>
    <div className="vis-row"><span className="vis-dot vis-dot--g" /><span>Day 1: calls and forms tracking</span><em>OK</em></div>
    <div className="vis-row"><span className="vis-dot vis-dot--g" /><span>Day 7: cut 11 wasted search terms</span><em>OK</em></div>
    <div className="vis-row"><span className="vis-dot vis-dot--o" /><span>Day 14: raise LSA budget 20%?</span><em className="o">Approve?</em></div>
    <div className="vis-row"><span className="vis-dot" /><span>Day 30: report emailed</span><em className="b">Report</em></div>
  </div>,
];

const StepCopy = ({ s }: { s: (typeof steps)[number] }) => (
  <div>
    <span className="scard__n">
      {s.n} {s.you && <span className="tag-you">You</span>}
    </span>
    <h3>{s.title}</h3>
    <p>{s.body}</p>
    <ul>
      {s.bullets.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  </div>
);

const typeIcons = [
  { label: "Google Search", Icon: Search },
  { label: "Local Services Ads", Icon: BadgeCheck },
  { label: "Performance Max", Icon: Sparkles },
  { label: "Meta", Icon: Users },
  { label: "Instagram", Icon: Camera },
  { label: "TikTok", Icon: Music2 },
  { label: "YouTube", Icon: CirclePlay },
  { label: "SEO, AEO and GEO", Icon: Globe },
  { label: "Google Business Profile", Icon: MapPin },
];

/* monthly report mock (showcase) */
const reportKpis = [
  { label: "Leads", value: "142", delta: "+18%", tone: "", spark: "0,16 10,14 20,15 30,11 40,10 50,7 60,4" },
  { label: "Booked calls", value: "61", delta: "+24%", tone: "", spark: "0,17 10,15 20,13 30,12 40,9 50,7 60,3" },
  { label: "First reply", value: "41s", delta: "was 3h", tone: "", spark: "0,3 10,4 20,9 30,12 40,15 50,16 60,17" },
  { label: "Cost per booking", value: "$58", delta: "-21%", tone: "", spark: "0,4 10,6 20,5 30,9 40,11 50,13 60,15" },
];
const reportWeeks = [8, 9, 12, 13, 15, 17];
const areaPts = reportWeeks.map((v, i) => ({
  v,
  wk: `Wk ${i + 1}`,
  x: Math.round((i / (reportWeeks.length - 1)) * 1000) / 10,
  y: Math.round(88 - (v / 20) * 76),
}));
const reportSources = [
  { name: "Local Services Ads", n: 24 },
  { name: "Google Search", n: 18 },
  { name: "Meta", n: 11 },
  { name: "Organic and maps", n: 8 },
];
const phoneNotes = [
  { title: "New booking", time: "now", body: "Dana R. booked a roof inspection for Thu 10:00 AM." },
  { title: "Answered in 38s", time: "4m ago", body: "Marcus T. asked about a quote. Two times offered." },
  { title: "Report ready", time: "8:00 AM", body: "61 booked calls in November. Cost per booking down 21%." },
];

const clientNames =["Detail Depot", "JP Mobile Detail", "Momentum Coaching", "State Termite"];

export function OnePage() {
  const youIndex = steps.findIndex((s) => s.you);
  const web = servicePick("web-development");
  const crm = servicePick("crm-solutions");
  const ppc = servicePick("google-ppc-management");
  const meta = servicePick("meta-advertising");
  const lsa = servicePick("google-local-service-ads");
  const tiktok = servicePick("tiktok-ad-management");
  const seo = servicePick("seo-aeo-geo");
  const ai = servicePick("ai-implementation-agent-orchestration");

  return (
    <div className="op" id="top">
      <SmoothScroll />
      <Reveals />
      <Nav brand={<Brand />} />

      <main>
        {/* ---------------- HERO ---------------- */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="sky">
            <div className="blob blob--c" />
            <div className="blob blob--a" />
            <div className="blob blob--b" />
            <div className="horizon" />
            <div className="reeds" />
            <div className="grain" />
          </div>
          <div className="hero__content">
            <a className="backed" href="#industries">
              <span className="backed__mark">
                <img src="/brand/simplufy-s-logo.png" alt="" width={26} height={26} />
              </span>
              Marketing agency for <strong>service businesses</strong>
              <ArrowRight className="backed__arrow" aria-hidden="true" />
            </a>
            <h1 className="hero__title" id="hero-title">
              More leads.
              <br />
              More <em>booked jobs</em>.
            </h1>
            <p className="hero__sub">
              We build your website, run your ads and answer every lead in seconds, so the traffic you already pay for
              turns into booked calls.
            </p>
            <div className="hero__ctas">
              <Book className="btn btn--white btn--lg">
                Book a free audit <Arrow />
              </Book>
              <a className="btn btn--glass btn--lg" href="#how-it-works">
                See how it works
              </a>
            </div>
            <div className="hero__fine">
              <span>Free 30-minute audit. No obligation.</span>
              <span>
                <span className="spark">●</span> $83,260 in pipeline for Detail Depot
              </span>
            </div>
            <a className="new-pill" href="#ai">
              <b>NEW</b> AI follow-up and intake, built into your CRM <ArrowRight width={14} height={14} aria-hidden="true" />
            </a>
          </div>

          <div className="window-wrap">
            <div className="window window-rise">
              <div className="window__bar">
                <span className="dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="window__url">simplufy.com/lead-flow</span>
                <span className="window__live"><i /> <span>Live</span></span>
              </div>
              <HeroFlow />
            </div>
            <div className="window-intro">
              <h2>Every lead answered in seconds.</h2>
              <p>
                A buyer searches, lands on a page built for that exact job and fills out a form. <b>Your follow-up texts
                them back in seconds</b>, offers real times from your calendar and books the job while your competitors
                are still checking voicemail.
              </p>
            </div>
          </div>
        </section>

        {/* ---------------- DEMO ---------------- */}
        <section className="demo" aria-labelledby="demo-title">
          <div className="container demo__grid">
            <div className="reveal">
              <h2 className="h2" id="demo-title">
                See every lead, from click to <em>booked call</em>.
              </h2>
              <p className="lede">
                Every lead lands in one pipeline. You can see who called, who got a reply and who booked, without
                digging through five apps.
              </p>
            </div>
            <div className="vframe reveal-up">
              <div className="vframe__bar">
                <span className="dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="window__url">pipeline.simplufy.com</span>
                <span className="window__live"><i /> <span>Live</span></span>
              </div>
              <div className="vframe__screen" aria-label="Simplufy lead pipeline">
                <div className="board">
                  <div className="board__col">
                    <h5>New <span>4</span></h5>
                    <div className="lead lead--move"><b>Dana R.</b><small>Roof repair · LSA</small><em>Texted 38s</em></div>
                    <div className="lead"><b>Marcus T.</b><small>Ceramic coating · Search</small><em>Texted 52s</em></div>
                    <div className="lead"><b>Priya S.</b><small>Botox consult · Meta</small><em>Texted 41s</em></div>
                  </div>
                  <div className="board__col">
                    <h5>Replied <span>3</span></h5>
                    <div className="lead"><b>Jordan K.</b><small>AC repair · Search</small><em>2 slots offered</em></div>
                    <div className="lead"><b>Elena M.</b><small>Lawn plan · Web</small><em>Quote sent</em></div>
                  </div>
                  <div className="board__col">
                    <h5>Booked <span>5</span></h5>
                    <div className="lead"><b>Sam W.</b><small>Inspection · Thu 10 AM</small><em className="g">Booked</em></div>
                    <div className="lead"><b>Lee H.</b><small>Consult · Fri 2 PM</small><em className="g">Booked</em></div>
                  </div>
                  <div className="board__col">
                    <h5>Won <span>2</span></h5>
                    <div className="lead"><b>Ana P.</b><small>Full roof · $14,200</small><em className="g">Won</em></div>
                    <div className="lead"><b>Chris B.</b><small>12-week program</small><em className="g">Won</em></div>
                  </div>
                </div>
                <div className="board__toast"><i /> Dana R. booked an inspection</div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- WORKS WITH ---------------- */}
        <section className="works" aria-label="Platforms we run">
          <p className="works__label">Runs on the platforms you already use</p>
          <div className="marquee">
            <div className="marquee__row">
              {[...channels, ...channels].map((c, i) => (
                <span key={i} aria-hidden={i >= channels.length}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- AD PREVIEW ---------------- */}
        <section className="preview" aria-labelledby="preview-title">
          <div className="container center">
            <h2 className="h2 reveal" id="preview-title">
              We write ads that make people <em>call</em>.
            </h2>
            <p className="lede lede--center reveal">
              Specific offers, real proof and a reason to call today. Drop your site below and we will audit it with you
              live.
            </p>
            <AuditBar />
          </div>
          <div className="admarquee" aria-hidden="true">
            <div className="admarquee__row admarquee__row--a">
              {[...sampleAds, ...sampleAds].map((ad, i) => (
                <AdCard key={i} ad={ad} />
              ))}
            </div>
            <div className="admarquee__row admarquee__row--b">
              {[...sampleAdsB, ...sampleAdsB].map((ad, i) => (
                <AdCard key={i} ad={ad} />
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- HOW IT WORKS ---------------- */}
        <section className="how" id="how-it-works" aria-labelledby="how-title">
          <div className="container how__head">
            <h2 className="h2 reveal" id="how-title">
              Five steps. Nothing goes live without <em>your OK</em>.
            </h2>
            <p className="lede reveal">
              One team runs your website, ads and follow-up. We do the work of a marketing department, then stop and get
              your sign-off before anything goes live.
            </p>
          </div>
          <Stack
            youIndex={youIndex}
            cards={steps.map((s, i) => (
              <Fragment key={s.n}>
                <StepCopy s={s} />
                <div className="scard__vis">{stepVisuals[i]}</div>
              </Fragment>
            ))}
          />
          <div className="container steps-m">
            {steps.map((s, i) => (
              <div className={`scard${s.you ? " scard--you" : ""}`} key={s.n}>
                <StepCopy s={s} />
                <div className="scard__vis">{stepVisuals[i]}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- CHANNELS CHAT ---------------- */}
        <section className="sec chan-sec" aria-labelledby="chan-title">
          <Channels
            intro={
              <>
                <h2 className="h2 reveal" id="chan-title">
                  We answer every lead in <em>seconds</em>.
                </h2>
                <p className="lede reveal">
                  Texts, missed calls, emails and web chat all get a fast, friendly reply that offers real times from
                  your calendar. Your team only steps in when a human should.
                </p>
              </>
            }
          />
        </section>

        {/* ---------------- TYPES ---------------- */}
        <section className="sec sec--tight center" id="s-types" aria-labelledby="types-title">
          <div className="container">
            <h2 className="h2 reveal" id="types-title">
              We run the channels that book jobs.
            </h2>
            <div className="types reveal">
              {typeIcons.map(({ label, Icon }) => (
                <span key={label}>
                  <i><Icon aria-hidden="true" /></i>
                  {label}
                </span>
              ))}
            </div>
            <p className="lede lede--center">We pick the two or three that fit your market. You approve the plan.</p>
          </div>
        </section>

        {/* ---------------- NIGHT SHIFT ---------------- */}
        <section className="sec sec--paper center" aria-labelledby="night-title">
          <div className="container">
            <h2 className="h2 reveal" id="night-title">
              Leads that come in at night still get <em>booked</em>.
            </h2>
            <p className="lede lede--center reveal">
              Most leads come in after hours. Your system replies, books and logs every one, then sends a summary before
              your first coffee.
            </p>
            <div className="v3-bento">
              <div className="v3-card b-log reveal-up">
                <h3>One night on an account</h3>
                <ol className="nlog">
                  {nightLog.map((l) => (
                    <li key={l.time}>
                      <time>{l.time}</time>
                      <div>
                        <b>{l.title}</b>
                        <span>{l.body}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="v3-card b-ask reveal-up">
                <h3>Ask us why</h3>
                <div className="bubble bubble--me">Why were leads down last week?</div>
                <div className="bubble">
                  <b style={{ display: "block", fontWeight: 500, fontSize: 12.5, color: "var(--muted)", marginBottom: 4 }}>Simplufy</b>
                  Your LSA budget hit its cap on Tuesday. We raised it and added 6 negative keywords. Want the call log?
                </div>
              </div>
              <div className="v3-card reveal-up">
                <h3>Service and city pages</h3>
                <p>One page for every job and every town you serve, so ads and search land on the right offer.</p>
                <div className="rws">
                  <div><i /><span>Roof repair in St. Petersburg</span><em>Live</em></div>
                  <div><i /><span>Ceramic coating in Tampa</span><em>Live</em></div>
                  <div><i className="w" /><span>Botox in Clearwater</span><em className="w">Writing</em></div>
                </div>
              </div>
              <div className="v3-card reveal-up" style={{ gridColumn: "1 / -1" }}>
                <h3>Free audit</h3>
                <p>Book a call and get a plain list of what to fix first.</p>
                <div className="rws">
                  <div><i className="r" /><span>Ad clicks going to the homepage, not a service page</span><em className="r">Fix first</em></div>
                  <div><i className="r" /><span>Form leads waiting hours for a reply</span><em className="r">Fix first</em></div>
                  <div><i className="w" /><span>No call tracking on Google Business Profile</span><em className="w">Improve</em></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- RESULTS ---------------- */}
        <section className="sec center" id="results" aria-labelledby="results-title">
          <div className="container">
            <h2 className="h2 reveal" id="results-title">
              Results from real client <em>accounts</em>.
            </h2>
            <p className="lede lede--center reveal">
              No invented testimonials. These are results from Simplufy client accounts, measured in leads, bookings and
              revenue, not clicks.
            </p>
            <div className="stats reveal-up">
              <div>
                <b>$83,260</b>
                <span>in pipeline for Detail Depot from 285 leads</span>
              </div>
              <div>
                <b>27.6x</b>
                <span>return on ad spend for Momentum Coaching</span>
              </div>
              <div>
                <b>$8.69</b>
                <span>cost per lead for Detail Depot across paid demand</span>
              </div>
            </div>
            <p className="cloud-l">Service businesses we have built for</p>
            <div className="cloud">
              <div className="cloud__row">
                {[...clientNames, ...clientNames, ...clientNames, ...clientNames].map((n, i) => (
                  <span key={i} aria-hidden={i >= clientNames.length}>
                    {n}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- CASE STUDIES ---------------- */}
        <section className="sec sec--paper center" aria-labelledby="cases-title">
          <div className="container">
            <h2 className="h2 reveal" id="cases-title">
              What we did for our <em>clients</em>.
            </h2>
            <p className="lede lede--center reveal">Websites, ads and follow-up, measured against booked outcomes.</p>
            <div className="cstudies">
              <article className="wide reveal-up">
                <div className="case-panel" aria-hidden="true">
                  {featuredCase.chips.map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </div>
                <div>
                  <small>Auto detailing · {featuredCase.name}</small>
                  <strong>
                    {featuredCase.metric}
                  </strong>
                  <em>{featuredCase.metricLabel}</em>
                  <p>{featuredCase.summary}</p>
                  <span>{featuredCase.chips.join(" · ")}</span>
                  <Link className="card__more" href={featuredCase.href}>
                    Read the case study <ArrowRight width={14} height={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
              {otherCases.map((c) => (
                <article className="reveal-up" key={c.slug}>
                  <div>
                    <small>{c.name}</small>
                    <strong>{c.metric}</strong>
                    <em>{c.metricLabel}</em>
                    <p>{c.summary}</p>
                    <span>{c.chips.join(" · ")}</span>
                    <Link className="card__more" href={c.href}>
                      Read more <ArrowRight width={14} height={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
              <article className="reveal-up">
                <div>
                  <small>Pest control · State Termite</small>
                  <strong>Since 1933</strong>
                  <em>modernized</em>
                  <p>Modernizing a brand that has served customers since 1933 with lead capture, call tracking and reviews.</p>
                  <span>Lead capture · Call tracking · Reviews</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ---------------- SHOWCASE ---------------- */}
        <section className="showcase center" aria-labelledby="show-title">
          <div className="container">
            <h2 className="h2 reveal" id="show-title">
              See exactly what you get for your money.
              <br />
              <span className="muted">One report, every month.</span>
            </h2>
            <div className="devices reveal-up">
              <div className="desk">
                <div className="desk__bar">
                  <span className="dots" aria-hidden="true"><i /><i /><i /></span>
                  <span className="window__url">reports.simplufy.com</span>
                  <span className="window__live"><i /> <span>Live</span></span>
                </div>
                <div className="desk__screen" aria-label="Simplufy monthly report for a roofing client">
                  <aside className="dash__side" aria-hidden="true">
                    <b><img src="/brand/simplufy-s-logo.png" alt="" /> Simplufy</b>
                    <span className="on"><ChartColumn /> Report</span>
                    <span><Users /> Leads</span>
                    <span><Phone /> Calls</span>
                    <span><Megaphone /> Campaigns</span>
                    <span><LayoutTemplate /> Pages</span>
                    <span><Star /> Reviews</span>
                    <div className="dash__acct">
                      <i>HR</i>
                      <div><b>Halyard Roofing</b><small>St. Petersburg, FL</small></div>
                    </div>
                  </aside>
                  <div className="dash__main">
                    <div className="dash__head">
                      <div>
                        <small>Monthly report</small>
                        <h4>November 2026</h4>
                      </div>
                      <div className="dash__tools" aria-hidden="true">
                        <span className="seg"><i className="on">30 days</i><i>90 days</i></span>
                        <span className="dash__btn"><Download /> Export</span>
                      </div>
                    </div>
                    <div className="kpis">
                      {reportKpis.map((k) => (
                        <div key={k.label}>
                          <span>{k.label}</span>
                          <b>{k.value}</b>
                          <em className={k.tone}>{k.delta}</em>
                          <svg className="spark" viewBox="0 0 60 20" preserveAspectRatio="none" aria-hidden="true">
                            <polyline points={k.spark} />
                          </svg>
                        </div>
                      ))}
                    </div>
                    <div className="dash__grid">
                      <div className="panel">
                        <div className="panel__h">
                          <b>Booked calls by week</b>
                          <span className="legend"><i /> Booked</span>
                        </div>
                        <div className="area" aria-hidden="true">
                          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                            <defs>
                              <linearGradient id="op-area" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0" stopColor="#fc0000" stopOpacity=".28" />
                                <stop offset="1" stopColor="#fc0000" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                            <path className="area__fill" d={`M${areaPts.map((p) => `${p.x} ${p.y}`).join(" L")} L100 100 L0 100 Z`} />
                            <path className="area__line" d={`M${areaPts.map((p) => `${p.x} ${p.y}`).join(" L")}`} />
                          </svg>
                          {areaPts.map((p, i) => (
                            <span
                              key={i}
                              className={`area__dot${i === areaPts.length - 1 ? " is-last" : ""}`}
                              style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${0.5 + i * 0.12}s` }}
                            >
                              {i === areaPts.length - 1 && <b>{p.v} booked</b>}
                            </span>
                          ))}
                        </div>
                        <div className="axis" aria-hidden="true">
                          {areaPts.map((p) => (
                            <span key={p.wk}>{p.wk}</span>
                          ))}
                        </div>
                      </div>
                      <div className="panel">
                        <div className="panel__h">
                          <b>Where bookings came from</b>
                        </div>
                        <ul className="srcs">
                          {reportSources.map((s, i) => (
                            <li key={s.name}>
                              <span>{s.name}</span>
                              <b>{s.n}</b>
                              <i style={{ ["--w" as string]: `${(s.n / reportSources[0].n) * 100}%`, animationDelay: `${0.3 + i * 0.1}s` }} />
                            </li>
                          ))}
                        </ul>
                        <div className="panel__foot">
                          <span>Ad spend</span>
                          <b>$3,540</b>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="phone" aria-hidden="true">
                <div className="phone__screen">
                  <div className="phone__status">
                    <span>9:41</span>
                    <i className="phone__isl" />
                    <span className="phone__sig"><i /><i /><i /></span>
                  </div>
                  <div className="phone__time">
                    <small>Tuesday, November 18</small>
                    <b>9:41</b>
                  </div>
                  <div className="notes">
                    {phoneNotes.map((n) => (
                      <div className="note-card" key={n.title}>
                        <img src="/brand/simplufy-s-logo.png" alt="" />
                        <div>
                          <p><b>{n.title}</b><time>{n.time}</time></p>
                          <span>{n.body}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="trio">
              <div>
                <h3>Website and pages</h3>
                <p>Fast pages for every service and city, written to turn a click into a call.</p>
              </div>
              <div>
                <h3>Ads and SEO</h3>
                <p>Google, LSA, Meta and TikTok plus search and AI visibility, aimed at booked jobs.</p>
              </div>
              <div>
                <h3>CRM and follow-up</h3>
                <p>Every lead in one pipeline with instant replies, reminders and a clear monthly report.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SERVICES (bento) ---------------- */}
        <section className="product" id="services" aria-labelledby="services-title">
          <div className="container">
            <div className="section-head">
              <h2 className="h2 reveal" id="services-title">
                Website, ads and CRM from <em>one team</em>.
              </h2>
              <p className="lede reveal">
                Most agencies sell one piece. We build the whole path from search to booked call, so nothing leaks between
                vendors.
              </p>
            </div>
            <div className="bento">
              <div className="card card--wide reveal-up">
                <div className="card__copy">
                  <h3>{web.name}</h3>
                  <p>{web.summary}</p>
                  <Link className="card__more" href={web.href}>Web development <ArrowRight width={14} height={14} aria-hidden="true" /></Link>
                </div>
                <div className="card__vis">
                  <div className="log">
                    <div className="log__head">Launch log <span className="live">Live</span></div>
                    <div className="log__row"><time>Mon</time><div><b>Homepage rebuilt.</b><span>Loads in 1.1s on mobile.</span></div></div>
                    <div className="log__row"><time>Tue</time><div><b>12 service pages.</b><span>One per job you sell.</span></div></div>
                    <div className="log__row"><time>Wed</time><div><b>Calendar embedded.</b><span>Book without a phone call.</span></div></div>
                  </div>
                </div>
              </div>
              <div className="card reveal-up">
                <h3>{crm.name}</h3>
                <p>{crm.summary}</p>
                <div className="card__vis flow">
                  <div className="flow__step"><i>1</i><b>Form or call</b><span>lands in CRM</span></div>
                  <div className="flow__line" />
                  <div className="flow__step"><i>2</i><b>Instant text</b><span>under a minute</span></div>
                  <div className="flow__line" style={{ ["--d" as string]: ".4s" }} />
                  <div className="flow__step"><i>3</i><b>Booked</b><span>on your calendar</span></div>
                </div>
              </div>
              <div className="card reveal-up">
                <h3>{ppc.name}</h3>
                <p>{ppc.summary}</p>
                <div className="card__vis ui-list">
                  <div className="shield"><b>-$412</b> wasted spend cut this month</div>
                  <div className="shield"><b>+11</b> negative keywords added</div>
                </div>
              </div>
              <div className="card reveal-up">
                <h3>{meta.name}</h3>
                <p>{meta.summary}</p>
                <div className="card__vis grades">
                  <span className="g g--a">A</span>
                  <span className="g g--b">B</span>
                  <span className="g g--c">C</span>
                </div>
              </div>
              <div className="card reveal-up">
                <h3>{lsa.name}</h3>
                <p>{lsa.summary}</p>
                <div className="card__vis ui-list">
                  <div className="shield"><b>Google</b> Screened badge setup</div>
                </div>
              </div>
              <div className="card reveal-up">
                <h3>{tiktok.name}</h3>
                <p>{tiktok.summary}</p>
                <div className="card__vis ui-list">
                  <div className="bubble">Hook: “3 signs your roof needs work before storm season.”</div>
                </div>
              </div>
              <div className="card card--wide reveal-up">
                <div className="card__copy">
                  <h3>{seo.name}</h3>
                  <p>{seo.summary}</p>
                  <Link className="card__more" href={seo.href}>SEO, AEO and GEO <ArrowRight width={14} height={14} aria-hidden="true" /></Link>
                </div>
                <div className="card__vis rws">
                  <div><i /><span>Google: “roof repair st pete”</span><em>Top 3</em></div>
                  <div><i /><span>Google Maps pack</span><em>Showing</em></div>
                  <div><i className="w" /><span>ChatGPT and AI Overviews</span><em className="w">Tracking</em></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- AI (dark) ---------------- */}
        <section className="dark" id="ai" aria-labelledby="ai-title">
          <div className="dark__glow" />
          <div className="dark__reeds" />
          <div className="container dark__grid">
            <div className="reveal">
              <span className="new-pill"><b>NEW</b> AI implementation</span>
              <h2 className="h2 h2--light" id="ai-title">
                AI that answers, books and <em>follows up</em>.
              </h2>
              <p className="lede lede--light">{ai.summary} Every workflow keeps a human sign-off where it matters.</p>
              <div className="dark__ctas">
                <Book className="btn btn--white btn--lg">
                  Talk about AI <Arrow />
                </Book>
                <Link className="btn btn--glass btn--lg" href={ai.href}>
                  Read more
                </Link>
              </div>
            </div>
            <div className="term reveal-up" aria-label="AI assistant conversation">
              <div className="term__bar">
                <span className="dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="window__url">assistant.simplufy.com</span>
                <span className="window__live"><i /> <span>Online</span></span>
              </div>
              <div className="term__body">
                <div className="t-me">Who from yesterday&apos;s leads still hasn&apos;t been called?</div>
                <div className="t-tool"><span>crm.search</span>leads created yesterday, no call logged</div>
                <div className="t-ai">Three leads are waiting. One already booked online, so two need a call today.</div>
                <div className="t-card">
                  <div><b>Jordan K. · AC repair</b><span>texted, no reply</span></div>
                  <div><b>Elena M. · Lawn plan</b><span>quote opened twice</span></div>
                  <div className="t-actions">
                    <span className="t-ok">Assign to Mike</span>
                    <span>Draft follow-up</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- INDUSTRIES ---------------- */}
        <section className="ops" id="industries" aria-labelledby="ind-title">
          <div className="container">
            <div className="ops__grid">
              <div className="ops__badge reveal-up">
                <span className="ef-mark">
                  <img src="/brand/simplufy-s-logo.png" alt="" width={112} height={112} />
                </span>
                <span className="ops__eyebrow">Simplufy</span>
                <span className="ops__site">St. Petersburg, Florida</span>
              </div>
              <div className="reveal">
                <h2 className="h2" id="ind-title">
                  We work with <em>service businesses</em>.
                </h2>
                <p className="lede">
                  Trades, clinics, auto shops, coaches and B2B firms. If you win when the phone rings and the calendar
                  fills, our system is built for you.
                </p>
                <div className="ops__cols">
                  <div>
                    <h3>Trades and home services</h3>
                    <p>Roofers, plumbers, HVAC, pest control, landscapers and windows. Search, LSA and speed-to-lead.</p>
                  </div>
                  <div>
                    <h3>Clinics, coaches and B2B</h3>
                    <p>Med spas, education, coaching and B2B services. Consult funnels, nurture and clear reporting.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="industries reveal">
              {industries.map((ind) => (
                <Link key={ind.slug} href={ind.href}>
                  {ind.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- PLANS ---------------- */}
        <section className="pricing" id="plans" aria-labelledby="plans-title">
          <div className="container center">
            <h2 className="h2 reveal" id="plans-title">
              Start with a free audit.
              <br />
              <span className="muted">Then pick a plan.</span>
            </h2>
            <p className="pricing__fee reveal">
              Every engagement starts the same way: we find the biggest leak between your ads and your calendar, then
              scope the work around fixing it.
            </p>
            <div className="plans" style={{ textAlign: "left" }}>
              {plans.map((p) => (
                <div className={`plan reveal-up${p.main ? " plan--main" : ""}`} key={p.name}>
                  <div className="plan__top">
                    <h3>{p.name}</h3>
                    {p.badge && <span className="pill pill--acc">{p.badge}</span>}
                  </div>
                  <div className="plan__price">
                    <b>{p.price}</b>
                    <span>{p.unit}</span>
                  </div>
                  <p className="plan__note">{p.note}</p>
                  <Book className={`btn btn--block ${p.main ? "btn--ink" : "btn--ghost"}`}>{p.cta}</Book>
                  <ul className="ticks">
                    {p.ticks.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="pricing__foot">Build and monthly pricing is scoped on the audit call, based on your market and goals.</p>
          </div>
        </section>

        {/* ---------------- FAQ ---------------- */}
        <section className="faq" id="faq" aria-labelledby="faq-title">
          <div className="container faq__grid">
            <h2 className="h2 reveal" id="faq-title">
              Questions
            </h2>
            <div className="faq__list">
              {faqItems.map((f, i) => (
                <details key={f.question} open={i === 0}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
