
const benefits = [
  {
    title: "Unified AI Orchestration",
    description:
      "Compose LLM, agents, and blockchain actions in one low-latency execution graph with robust version control.",
  },
  {
    title: "Governance by Design",
    description:
      "Enforce policy checks, PII protection, and compliance gates before any model output reaches production users.",
  },
  {
    title: "Live Observability",
    description:
      "Trace each prompt, decision, and contract call in real-time with actionable telemetry and root-cause insights.",
  },
  {
    title: "Enterprise-Grade Security",
    description:
      "Deploy in your cloud with encrypted memory, secret rotation, and role-based access across teams.",
  },
];

export function Benefits() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10" aria-labelledby="benefits-heading">
      <div className="mx-auto max-w-2xl text-center">
        <h2 id="benefits-heading" className="text-3xl font-semibold sm:text-4xl">
          Everything you need to scale intelligent products
        </h2>
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {benefits.map((benefit) => (
          <article
            key={benefit.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-purple-300/30 hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold">{benefit.title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/70">{benefit.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
