import Link from "next/link";

const valueProps = [
  {
    title: "Built for the browser",
    description:
      "SaaS products live in the cloud and reach customers instantly through a web browser or mobile app—no installs, no shipping, no manual updates."
  },
  {
    title: "Subscription-first business model",
    description:
      "Revenue is recurring. Customers pay monthly or annually for continued access, which produces predictable cashflow when churn is controlled."
  },
  {
    title: "Multi-tenant architecture",
    description:
      "One codebase serves many customers. Data is isolated per tenant while infrastructure stays shared, keeping operations efficient at scale."
  },
  {
    title: "Continuous delivery",
    description:
      "Product teams ship improvements frequently. Automatic releases, telemetry, and A/B testing keep learning loops short."
  }
];

const pricingModels = [
  {
    name: "Seat-based",
    detail: "Charge per user account. Works well for collaboration software (Slack, Notion, HubSpot)."
  },
  {
    name: "Usage-based",
    detail:
      "Bill from actual consumption—API calls, stored data, compute time. Aligns price with customer value (Twilio, Snowflake)."
  },
  {
    name: "Tiered bundles",
    detail:
      "Package features into Good/Better/Best tiers. Great for speed of sale and clear upgrade paths."
  },
  {
    name: "Hybrid",
    detail:
      "Blend a platform fee with usage add-ons or premium support to capture more expansion revenue."
  }
];

const launchMilestones = [
  {
    title: "Pinpoint the painful workflow",
    summary:
      "Interview target customers. Document the job-to-be-done, the existing alternatives, and the willingness to pay for a better outcome."
  },
  {
    title: "Design a narrow, lovable solution",
    summary:
      "Ship the smallest experience that solves the core job. Instrument analytics from day zero and bake onboarding into the product itself."
  },
  {
    title: "Automate provisioning & billing",
    summary:
      "Use platforms like Stripe Billing for subscriptions, Clerk/Auth0 for authentication, and Vercel/Supabase for hosting data quickly."
  },
  {
    title: "Market with insight loops",
    summary:
      "Publish educational content (guides, templates, calculators) and collect product feedback to iterate toward product-market fit."
  }
];

const metrics = [
  {
    label: "MRR",
    description: "Monthly Recurring Revenue—track ARR, new bookings, contraction, and churn."
  },
  {
    label: "Net Revenue Retention",
    description: "Percentage of revenue kept after expansions and churn. Above 100% means compounding growth."
  },
  {
    label: "Activation",
    description:
      "Percentage of new accounts that experience the key value moment quickly. Define clear activation criteria and instrument it."
  },
  {
    label: "Payback period",
    description:
      "Time needed to recoup acquisition spend. Shorter payback unlocks faster reinvestment into growth."
  }
];

const faq = [
  {
    question: "Is SaaS only for B2B?",
    answer:
      "No. Many B2C tools such as Duolingo or Spotify operate like SaaS with subscriptions and continuous updates. The B2B segment is simply more common."
  },
  {
    question: "How is SaaS different from traditional software licensing?",
    answer:
      "Traditional licensing sells a one-time installable product. SaaS is hosted, managed, updated, and billed by the provider on an ongoing basis."
  },
  {
    question: "Do I need to build everything from scratch?",
    answer:
      "Modern SaaS stacks lean on managed services—authentication, payments, databases, AI inference—to stay focused on the core differentiator."
  },
  {
    question: "What about compliance and security?",
    answer:
      "Adopt industry baselines early: SOC 2 readiness, SSO, audit logs, encryption. Leverage cloud platforms with baked-in compliance controls."
  }
];

const examples = [
  {
    name: "Figma",
    category: "Design collaboration",
    insight: "Real-time multiplayer editing, accessible in the browser, replaced heavy desktop apps."
  },
  {
    name: "Shopify",
    category: "E-commerce infrastructure",
    insight: "SaaS admin dashboards + extensibility let small merchants launch stores within hours."
  },
  {
    name: "Linear",
    category: "Product delivery",
    insight: "Speedy issue tracking with opinionated workflows and delightful UX led to strong adoption."
  },
  {
    name: "Notion",
    category: "Knowledge operating system",
    insight: "Low-floor, high-ceiling canvas keeps teams engaged and paying as they scale."
  }
];

export default function Page() {
  return (
    <main className="main">
      <section className="hero section">
        <span className="badge">What is SaaS?</span>
        <h1>Software as a Service demystified</h1>
        <p className="lead">
          Software as a Service (SaaS) is a business model where software is delivered over the
          internet, maintained by the provider, and sold on a recurring subscription. Customers sign
          in through a browser, benefit from continuous updates, and scale up or down without owning
          infrastructure.
        </p>
        <div className="hero-cta">
          <a className="primary-btn" href="#essentials">
            Explore the essentials
          </a>
          <a className="secondary-btn" href="#playbook">
            View launch playbook
          </a>
        </div>
      </section>

      <section id="essentials" className="section">
        <h2>The anatomy of a SaaS offering</h2>
        <p className="lead">
          Successful SaaS products combine a recurring revenue engine with cloud-native
          infrastructure and relentless customer empathy. Key traits include:
        </p>
        <div className="grid grid-2" style={{ marginTop: "2rem" }}>
          {valueProps.map((item) => (
            <article key={item.title} className="card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Why teams choose SaaS</h2>
        <div className="card" style={{ marginTop: "1.8rem" }}>
          <p>
            SaaS shifts software from capex to opex, lowers the barrier to adoption, and accelerates
            feedback loops. For builders, it unlocks compounding revenue with the right retention and
            expansion mechanics.
          </p>
          <div className="tag-row" style={{ marginTop: "1rem" }}>
            <span className="tag">Predictable cash flow</span>
            <span className="tag">Continuous delivery</span>
            <span className="tag">Global reach</span>
            <span className="tag">Lower switching costs</span>
            <span className="tag">Data-driven iteration</span>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Common pricing archetypes</h2>
        <div className="grid grid-2" style={{ marginTop: "2rem" }}>
          {pricingModels.map((model) => (
            <article key={model.name} className="card">
              <h3>{model.name}</h3>
              <p>{model.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Notable SaaS examples</h2>
        <p className="lead">
          Modern SaaS spans horizontal tools, vertical specialists, and infra platforms. Study these
          companies to understand positioning, onboarding, and monetization playbooks.
        </p>
        <div className="grid grid-2" style={{ marginTop: "2rem" }}>
          {examples.map((example) => (
            <article key={example.name} className="card">
              <div className="tag-row">
                <span className="tag">{example.category}</span>
              </div>
              <h3 style={{ marginTop: "0.8rem" }}>{example.name}</h3>
              <p>{example.insight}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="playbook" className="section">
        <h2>Launch playbook</h2>
        <p className="lead">
          From idea to $10K MRR, keep the loop tight: learn quickly, ship fast, charge early, and
          invest in retention instrumentation.
        </p>
        <div className="timeline">
          {launchMilestones.map((step) => (
            <article key={step.title} className="timeline-item">
              <h3>{step.title}</h3>
              <p>{step.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Metrics that power SaaS</h2>
        <div className="grid grid-2" style={{ marginTop: "2rem" }}>
          {metrics.map((metric) => (
            <article key={metric.label} className="card">
              <h3>{metric.label}</h3>
              <p>{metric.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>FAQ</h2>
        <div className="faq">
          {faq.map((item) => (
            <article key={item.question} className="faq-item">
              <h3>{item.question}</h3>
              <p style={{ marginTop: "0.4rem" }}>{item.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Continue learning</h2>
        <div className="grid grid-2" style={{ marginTop: "2rem" }}>
          <article className="card">
            <h3>SaaS Metrics Template</h3>
            <p>Spreadsheet for tracking MRR, churn, LTV, and payback. Duplicate and customize.</p>
            <Link
              href="https://www.bvp.com/atlas/the-bvp-saas-metrics-template"
              target="_blank"
              rel="noopener noreferrer"
            >
              Duplicate the template →
            </Link>
          </article>
          <article className="card">
            <h3>From idea to paying customers</h3>
            <p>
              Step-by-step guide on validating demand, building an MVP, and launching an effective pricing page.
            </p>
            <Link
              href="https://www.ycombinator.com/library/4A-how-to-launch-your-startup"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read the playbook →
            </Link>
          </article>
        </div>
      </section>

      <footer>
        Crafted by Agentic Codex · Updated {new Date().getFullYear()}
      </footer>
    </main>
  );
}
