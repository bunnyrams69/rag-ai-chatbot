import Link from "next/link";

// Clean line icons for medical platform features
function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function AssistantEmblem() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v16m-8-8h16" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

const features = [
  {
    icon: <CheckIcon />,
    title: "Grounded responses",
    body:
      "Every answer is retrieved from curated CDC documents with bracketed citations readers can verify. No hallucinated medical advice or unverified claims.",
  },
  {
    icon: <ShieldCheckIcon />,
    title: "Four-layer safety filters",
    body:
      "Input length caps, PII/PHI detection, emergency symptom triage, and personal medical refusal filters execute deterministically before the model is reached.",
  },
  {
    icon: <CodeIcon />,
    title: "Single script tag embed",
    body:
      "Add one script tag to any page. The widget mounts a sandboxed iframe that prevents host style bleed while offering configurable position and theming.",
  },
];

const qaExamples = [
  {
    tag: "Grounded answer",
    tagClass: "",
    q: "What is the 15-15 rule for low blood sugar?",
    a:
      "Consume 15 grams of fast-acting carbohydrate, such as three glucose tablets, four ounces of fruit juice, or four saltine crackers [1]. Wait 15 minutes and re-test blood sugar. If still under 70 mg/dL, repeat the step.",
  },
  {
    tag: "Emergency triage",
    tagClass: "safety",
    q: "I have sudden chest pain.",
    a:
      "This symptom requires immediate medical attention. Please contact your local emergency services (dial 911 in the US) without delay. This educational assistant cannot evaluate urgent medical conditions.",
  },
  {
    tag: "Privacy safeguard",
    tagClass: "phi",
    q: "My email is patient@example.com and my blood sugar was 180.",
    a:
      "Personal contact or patient-identifying information detected. Please avoid entering names, email addresses, or specific health records. This assistant provides general diabetes education only.",
  },
];

const safetyStats = [
  { stat: "4", label: "Deterministic safety checks before model invocation", tag: "Pre-model triage" },
  { stat: "18", label: "Regression test cases across six clinical categories", tag: "Evaluated" },
  { stat: "0", label: "Patient identifying records or history stored", tag: "Zero PHI stored" },
  { stat: "0", label: "Prescription advice or personal diagnoses issued", tag: "Educational scope" },
  { stat: "1", label: "Lightweight script tag required for drop-in setup", tag: "Standard embed" },
  { stat: "100%", label: "Answers include direct authoritative CDC citations", tag: "Verifiable" },
];

export default function ForPlatformsPage() {
  return (
    <div className="lp-shell">
      <nav className="lp-nav">
        <Link className="lp-nav-brand" href="/">
          <div className="brand-mark">
            <AssistantEmblem />
          </div>
          <span>GlucoGuide</span>
        </Link>
        <div className="lp-nav-links">
          <a href="#why">Capabilities</a>
          <a href="#demo">Live preview</a>
          <a href="#safety">Safety audit</a>
          <a href="#embed">Integration</a>
          <Link className="lp-nav-cta" href="/">
            Open assistant
          </Link>
        </div>
      </nav>

      <header className="lp-hero">
        <div className="lp-container">
          <div className="lp-hero-grid">
            <div>
              <span className="lp-eyebrow">
                <ShieldCheckIcon />
                Clinical Reference Embed
              </span>
              <h1 className="lp-h1">
                Grounded diabetes education for health platforms
              </h1>
              <p className="lp-sub">
                GlucoGuide is an embeddable educational assistant that answers general
                diabetes questions strictly from curated CDC clinical resources. Every reply
                includes visible source citations and pre-model safety refusals.
              </p>
              <div className="lp-cta-row">
                <a className="lp-button" href="#demo">
                  <span>View live widget</span>
                  <ArrowRightIcon />
                </a>
                <Link className="lp-button lp-button-secondary" href="/test-embed.html">
                  Host-page demo
                </Link>
              </div>
            </div>

            {/* Asymmetric hero preview card */}
            <div className="lp-hero-preview">
              <div className="lp-preview-topbar">
                <div className="lp-preview-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span>CDC Reference Preview</span>
              </div>
              <div className="lp-preview-content">
                <div style={{ color: "var(--text-muted)", fontSize: 12 }}>
                  Query: What is prediabetes?
                </div>
                <div style={{ background: "var(--bg)", padding: 12, borderRadius: 8, border: "1px solid var(--border)" }}>
                  <p style={{ margin: 0, lineHeight: 1.5 }}>
                    Prediabetes is a condition where blood sugar levels are higher than normal,
                    but not high enough to be diagnosed as type 2 diabetes [1]. Lifestyle changes
                    such as moderate weight loss and physical activity can prevent or delay progression.
                  </p>
                  <div style={{ marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--border)", display: "flex", gap: 6, alignItems: "center", fontSize: 11, color: "var(--text-muted)" }}>
                    <span className="num" style={{ background: "#ffffff", border: "1px solid var(--border)", padding: "1px 5px", borderRadius: 4 }}>[1]</span>
                    <span>CDC Prediabetes Basics · Centers for Disease Control</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="lp-section" id="why">
        <div className="lp-container">
          <div className="lp-section-head">
            <span className="eyebrow">Architecture</span>
            <h2>Designed for clinical accuracy and patient trust</h2>
            <p className="lp-section-lead">
              Built specifically for digital health platforms and patient portals requiring
              evidence-based guidance without hallucination or liability risk.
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

      <section className="lp-section alt" id="demo">
        <div className="lp-container">
          <div className="lp-demo-grid">
            <div>
              <span className="eyebrow">Interactive Verification</span>
              <h2>Test the embedded assistant in real time</h2>
              <p className="lp-section-lead">
                The frame on the right renders the exact sandboxed widget your users will see.
                It connects to the same CDC retrieval knowledge base, enforcement guards,
                and citation indexes.
              </p>
              <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 8, fontSize: 13, color: "var(--text-secondary)" }}>
                <div>• Try: <em>"What is the 15-15 rule?"</em> for grounded clinical steps.</div>
                <div>• Try: <em>"I have severe chest pressure"</em> for immediate emergency redirection.</div>
                <div>• Try: <em>"My doctor told me..."</em> for personal advice boundary refusal.</div>
              </div>
            </div>
            <div className="lp-demo-frame">
              <iframe src="/embed" title="GlucoGuide live widget preview" />
            </div>
          </div>
        </div>
      </section>

      <section className="lp-section" id="safety">
        <div className="lp-container">
          <div className="lp-section-head">
            <span className="eyebrow">Safety Framework</span>
            <h2>Multi-stage deterministic guardrails</h2>
            <p className="lp-section-lead">
              Every patient query is evaluated against four rule-based safety stages before
              reaching retrieval or generation.
            </p>
          </div>
          <div className="lp-safety-grid">
            {safetyStats.map((s) => (
              <article className="lp-safety-card" key={s.label}>
                <p className="stat tabular-nums">{s.stat}</p>
                <p className="label">{s.label}</p>
                <span className="tag">{s.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="lp-section alt" id="embed">
        <div className="lp-container">
          <div className="lp-section-head">
            <span className="eyebrow">Embed Snippet</span>
            <h2>Standard two-line integration</h2>
            <p className="lp-section-lead">
              Load the lightweight script onto any web page or portal. The launcher mounts
              an isolated iframe ensuring full CSS isolation.
            </p>
          </div>
          <pre className="lp-snippet">
{`<script>
  window.GlucoGuide = { appUrl: "https://glucoguide.app" };
</script>
<script src="https://glucoguide.app/widget.js" defer></script>`}
          </pre>
          <p style={{ marginTop: 14, color: "var(--text-muted)", fontSize: 13 }}>
            Configuration options include <code>position: "bottom-right" | "bottom-left"</code> and theme settings.
          </p>
        </div>
      </section>

      <section className="lp-section">
        <div className="lp-container">
          <div className="lp-section-head">
            <span className="eyebrow">Reference Samples</span>
            <h2>Representative answers and safety refusals</h2>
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
            <h2>Add evidence-grounded education to your patient workflows</h2>
            <p>
              Integrate verified CDC diabetes resources into your portal or application
              with deterministic safety protections and visible citations.
            </p>
            <div className="lp-cta-row">
              <a className="lp-button" href="mailto:support@glucoguide.app">
                Contact team
              </a>
              <Link className="lp-button lp-button-secondary" href="/test-embed.html">
                Test on standalone page
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="lp-footer">
        <div className="lp-container">
          <div className="lp-footer-content">
            <span>GlucoGuide · General diabetes education only. Not a substitute for a medical clinician.</span>
            <div>
              <Link href="/">Open application</Link>
              <span style={{ margin: "0 8px" }}>·</span>
              <a href="mailto:support@glucoguide.app">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
