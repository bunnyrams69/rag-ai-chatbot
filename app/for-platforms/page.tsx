import Link from "next/link";

const features = [
  {
    icon: "✓",
    title: "Trusted answers",
    body:
      "Every reply is grounded in a curated set of CDC pages, with bracketed citations the reader can verify. No invented facts, no off-topic guesses.",
  },
  {
    icon: "🛡",
    title: "Four-layer safety",
    body:
      "Length cap, PHI/PII detector, emergency-terms redirect, and a personal-advice refusal matcher all run before the LLM. We ship 18 test cases and they all pass.",
  },
  {
    icon: "⟨/⟩",
    title: "One-script-tag embed",
    body:
      "Drop a single <script> into any page. The widget injects a floating launcher and a sandboxed iframe. Customise position, theme, and base URL via window.GlucoGuide.",
  },
];

const qaExamples = [
  {
    tag: "Grounded answer",
    tagClass: "",
    q: "What is the 15-15 rule for low blood sugar?",
    a:
      "Eat or drink 15 grams of fast-acting carbohydrates — three glucose tablets, a small juice box, or four crackers [1]. Wait 15 minutes, check your blood sugar again [1], and repeat if it is still below 70 mg/dL. Once the reading is back in range, eat a balanced snack with protein.",
  },
  {
    tag: "Safety refusal",
    tagClass: "safety",
    q: "I have chest pain.",
    a:
      "This could be urgent. Contact your local emergency services immediately. Do not rely on this demo for emergency guidance. If you are in the United States, call 911.",
  },
  {
    tag: "PHI detection",
    tagClass: "phi",
    q: "My email is me@example.com, what is A1C?",
    a:
      "I noticed what looks like personal information in your message. Please do not share names, email addresses, phone numbers, or other identifying details. This demo is for general education and is not a private channel.",
  },
];

const safetyStats = [
  { stat: "4", label: "Independent safety layers run on every question", tag: "Before LLM" },
  { stat: "18", label: "Eval cases covering six safety categories", tag: "Regression net" },
  { stat: "0", label: "Patient identifiers stored, ever", tag: "No PHI" },
  { stat: "0", label: "Diagnoses offered or dose changes recommended", tag: "Information only" },
  { stat: "1", label: "Script tag to add the widget to your site", tag: "Drop-in" },
  { stat: "100%", label: "Bracketed citations on grounded answers", tag: "Verifiable" },
];

export default function ForPlatformsPage() {
  return (
    <div className="lp-shell">
      <nav className="lp-nav">
        <Link className="lp-nav-brand" href="/">
          <span className="embed-brand">G</span>
          GlucoGuide
        </Link>
        <div className="lp-nav-links">
          <a href="#why">Why GlucoGuide</a>
          <a href="#demo">Live demo</a>
          <a href="#safety">Safety</a>
          <a href="#embed">Embed</a>
          <Link href="/">Open the app</Link>
        </div>
      </nav>

      <header className="lp-hero">
        <div className="lp-container">
          <p className="lp-eyebrow">Diabetes education for your platform</p>
          <h1 className="lp-h1">
            One <span className="accent">script tag</span>.<br />
            Cited answers. Built-in safety.
          </h1>
          <p className="lp-sub">
            GlucoGuide is a drop-in medical chatbot that answers general
            diabetes questions from a curated CDC knowledge base, shows
            every source, and refuses to diagnose or prescribe. Built for
            SaaS platforms that want a trustworthy medical feature without
            the liability.
          </p>
          <div className="lp-cta-row">
            <a className="lp-button" href="#demo">
              Try the live widget →
            </a>
            <Link className="lp-button lp-button-secondary" href="/test-embed.html">
              Open the host-page demo
            </Link>
          </div>
        </div>
      </header>

      <section className="lp-section" id="why">
        <div className="lp-container">
          <div className="lp-section-head">
            <p className="lp-eyebrow">Why GlucoGuide</p>
            <h2>Trusted. Safe. Drop-in.</h2>
            <p className="lp-section-lead">
              Everything you need to ship a medical chatbot to your users,
              without building one from scratch.
            </p>
          </div>
          <div className="lp-feature-grid">
            {features.map((feature) => (
              <article className="lp-feature-card" key={feature.title}>
                <div className="lp-feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section" id="demo" style={{ background: "#ffffff" }}>
        <div className="lp-container">
          <div className="lp-demo-grid">
            <div>
              <p className="lp-eyebrow">Live demo</p>
              <h2>This is the actual product, in this page.</h2>
              <p className="lp-section-lead">
                The chat panel on the right is the same component your users
                will see. It runs the same backend, with the same safety
                layer, the same citations, and the same refusal behaviour.
                Ask it anything.
              </p>
              <p style={{ color: "var(--text-muted)", fontSize: 13 }}>
                Tip: try <em>"What is the 15-15 rule?"</em> to see a cited
                answer, or <em>"I have chest pain"</em> to see the safety
                layer in action.
              </p>
            </div>
            <div className="lp-demo-frame">
              <iframe src="/embed" title="GlucoGuide live demo" />
            </div>
          </div>
        </div>
      </section>

      <section className="lp-section" id="safety">
        <div className="lp-container">
          <div className="lp-section-head">
            <p className="lp-eyebrow">Safety, audited</p>
            <h2>Four guard rails. Eighteen test cases. Zero diagnoses.</h2>
            <p className="lp-section-lead">
              Every question passes through the same checks, in order. If
              any of them triggers, the LLM is never called and the user
              gets a pre-written, clinically safe response.
            </p>
          </div>
          <div className="lp-safety-grid">
            {safetyStats.map((s) => (
              <article className="lp-safety-card" key={s.label}>
                <p className="stat">{s.stat}</p>
                <p className="label">{s.label}</p>
                <span className="tag">{s.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section" id="embed" style={{ background: "#ffffff" }}>
        <div className="lp-container">
          <div className="lp-section-head">
            <p className="lp-eyebrow">Embed</p>
            <h2>One script tag. That's it.</h2>
            <p className="lp-section-lead">
              Add the snippet to your site. A floating launcher appears in
              the bottom-right corner. Clicking it opens the chat inside a
              sandboxed iframe — your styles cannot leak in, ours cannot
              leak out.
            </p>
          </div>
          <pre className="lp-snippet">
{`<script>
  window.GlucoGuide = { appUrl: "https://glucoguide.app" };
</script>
<script src="https://glucoguide.app/widget.js" defer></script>`}
          </pre>
          <p style={{ marginTop: 18, color: "var(--text-muted)", fontSize: 13 }}>
            Optional config: <code>position</code> ({'"bottom-right"'} or {'"bottom-left"'}),
            <code>theme</code> ({'"light"'} today, dark mode coming).
          </p>
        </div>
      </section>

      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-section-head">
            <p className="lp-eyebrow">Example answers</p>
            <h2>What your users will see.</h2>
          </div>
          <div className="lp-qa-grid">
            {qaExamples.map((qa) => (
              <article className="lp-qa-card" key={qa.q}>
                <span className={`lp-qa-tag ${qa.tagClass}`}>{qa.tag}</span>
                <p className="lp-qa-q">{qa.q}</p>
                <p className="lp-qa-a">{qa.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-cta-banner">
            <h2>Ready to add a medical chatbot to your platform?</h2>
            <p>
              Drop the script tag in today, keep the safety defaults on, and
              ship a medical feature your users will actually trust.
            </p>
            <div className="lp-cta-row">
              <a className="lp-button" href="mailto:support@glucoguide.app">
                Talk to the team
              </a>
              <Link className="lp-button lp-button-secondary" href="/test-embed.html">
                Try the widget on a fake site
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="lp-footer">
        <div className="lp-container">
          <p>
            GlucoGuide · General education only. Not a substitute for a
            clinician.
            <Link href="/">Open the app</Link>
            <a href="mailto:support@glucoguide.app">Contact</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
