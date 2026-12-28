import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Image from "next/image";
import Card from "@/components/eventsi/Card";
import Chrome from "@/components/eventsi/Chrome";
import CountUp from "@/components/eventsi/CountUp";
import Kinetic from "@/components/eventsi/Kinetic";
import MessBoard from "@/components/eventsi/MessBoard";
import Picker from "@/components/eventsi/Picker";
import Reveal from "@/components/eventsi/Reveal";
import Story from "@/components/eventsi/Story";
import Swatches from "@/components/eventsi/Swatches";
import Tilt from "@/components/eventsi/Tilt";
import Zoom from "@/components/eventsi/Zoom";
import { IMG, LEDE, META, SHOT } from "@/data/eventsi";
import "./eventsi.css";

// Variable DM Sans (wght 100–1000): the kinetic letters animate font-variation-settings.
const dmSans = localFont({
  src: "./DMSans.woff2",
  weight: "100 1000",
  display: "swap",
  variable: "--font-dm",
});

export const metadata: Metadata = {
  title: "Eventsi case study",
  description: LEDE,
  alternates: { canonical: "/work/eventsi" },
  openGraph: {
    type: "article",
    title: "Eventsi case study",
    description: LEDE,
    url: "/work/eventsi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eventsi case study",
    description: LEDE,
  },
};

export const viewport: Viewport = {
  themeColor: "#181d19",
  viewportFit: "cover",
};

export default function EventsiPage() {
  return (
    <div className={`ev ${dmSans.variable}`}>
      <Chrome />

      <header className="s hero" id="overview">
        {/* Plain <a>, not next/link: a full page load keeps this page's unscoped CSS apart from the homepage's. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="home" href="/">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
          Back to portfolio
        </a>
        <Kinetic as="h1" text="Eventsi" />
        <p className="lede">{LEDE}</p>
        <dl className="meta">
          {META.map(([dt, dd]) => (
            <div key={dt}>
              <dt>{dt}</dt>
              <dd>{dd}</dd>
            </div>
          ))}
        </dl>
        <div className="stage3d">
          <Tilt>
            <Image
              src={`${IMG}/dashboard.png`}
              alt="Eventsi dashboard for an event called Nairobby Design"
              width={SHOT.width}
              height={SHOT.height}
              sizes="(min-width:1020px) 980px, calc(100vw - 40px)"
              priority
            />
            <div className="float f1">
              <small>Total revenue</small>
              <CountUp n={496000} pre="KES " />
            </div>
            <div className="float f2">
              <small>Tickets sold</small>
              <CountUp n={248} suf=" / 800" />
            </div>
            <div className="float f3">
              <small>Orders</small>
              <CountUp n={196} />
            </div>
          </Tilt>
        </div>
      </header>

      <section className="s">
        <div className="head">
          <h2>Everything for your event in one place</h2>
          <p>
            With Eventsi, organizers can create an event, sell tickets and help guests without jumping between
            different tools.
          </p>
        </div>
        <div className="bento">
          <Card className="d">
            <h3>The goal</h3>
            <p>Help organizers see how their event is doing at a glance, and know what to do next.</p>
          </Card>
          <Card className="m">
            <h3>The users</h3>
            <p>Independent organizers and small teams who do it all: planning, pricing, promoting and replying to guests.</p>
          </Card>
          <Card>
            <h3>The outcome</h3>
            <p>A complete design for creating, publishing and managing events. The guest side comes next.</p>
          </Card>
        </div>
      </section>

      <section className="s wh" id="problem">
        <div className="head">
          <h2>Too many tools, too much guessing</h2>
          <p>
            <span>
              Event details, payments and guest lists often sit in different places. Just checking how sales are going
              can take real work.
            </span>{" "}
            <strong>How might we help organizers see where their event stands without digging for it?</strong>
          </p>
        </div>
        <MessBoard />
        <div className="bento">
          <Card className="m wide">
            <h3>What I assumed</h3>
            <ul>
              <li>Organizers check sales and remaining tickets many times a day</li>
              <li>Setting up takes more than one sitting, so work should save and be easy to pick up later</li>
              <li>When a guest asks a question, the order needs to be found fast</li>
              <li>Step by step setup means fewer mistakes before an event goes live</li>
            </ul>
          </Card>
          <Card className="d wide">
            <h3>Design principles</h3>
            <ul>
              <li>
                <strong>Show the key numbers first.</strong> <span>The details come after.</span>
              </li>
              <li>
                <strong>One main button.</strong> <span>Lime always marks the next step.</span>
              </li>
              <li>
                <strong>Never lose work.</strong> <span>Drafts are saved and easy to find.</span>
              </li>
              <li>
                <strong>Friendly and clear.</strong> <span>Warm headings, plain labels.</span>
              </li>
            </ul>
          </Card>
        </div>
      </section>

      <section className="s dk" id="structure">
        <div className="head">
          <h2>Four simple sections</h2>
          <p>The menu uses words organizers already use. Pick an event once and every screen shows that event.</p>
        </div>
        <Picker />
      </section>

      <section className="s" id="create">
        <div className="head">
          <h2>Creating an event, one step at a time</h2>
          <p>
            A long form can put people off. I split it into details, tickets and review, and you can save and come back
            at any point.
          </p>
        </div>
        <Story />
      </section>

      <section className="s li" id="dashboard">
        <div className="head">
          <h2>A dashboard that answers “how are we doing?”</h2>
          <p>The main numbers sit at the top, then sales over time, then recent orders. Tap a section to zoom in.</p>
        </div>
        <Zoom />
      </section>

      <section className="s mi" id="visual">
        <div className="head">
          <h2>Calm colours with a bit of fun</h2>
          <p>
            Dark green for the menu, light backgrounds so numbers are easy to read, and ticket shapes to bring in the
            event feel.
          </p>
        </div>
        <Swatches />
        <div className="type">
          <Kinetic text="DM Sans" />
          <div className="sizes">
            <span style={{ fontSize: 36, fontWeight: 700 }}>Title 36</span>
            <span style={{ fontSize: 32, fontWeight: 700 }}>Metric 32</span>
            <span style={{ fontSize: 19, fontWeight: 700 }}>Heading 19</span>
            <span style={{ fontSize: 14 }}>Body 14</span>
            <span style={{ fontSize: 11 }}>Caption 11</span>
          </div>
          <p style={{ marginTop: 18 }}>I used one font everywhere. It is easy to read in big numbers and small tables.</p>
        </div>
      </section>

      <section className="s dk" id="reflection">
        <div className="head">
          <h2>Next, the guest side</h2>
          <p>Every number on this dashboard comes from a guest buying a ticket. That is what I want to design next.</p>
        </div>
        <div className="bye">
          <Kinetic text="Asante sana" />
          <p style={{ fontSize: 20, marginTop: 18 }}>Thank you for reading.</p>
          {/* Plain <a>, not next/link: a full page load keeps this page's unscoped CSS apart from the homepage's. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="btn" href="/">
            Back to portfolio
          </a>
        </div>
      </section>
      <div style={{ height: 70, background: "var(--dark)" }} />

      <Reveal />
    </div>
  );
}
