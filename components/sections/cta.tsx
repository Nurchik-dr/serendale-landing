export function CtaSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-10">
      <div className="rounded-3xl border border-fuchsia-300/30 bg-gradient-to-r from-fuchsia-500/20 via-violet-500/20 to-blue-500/20 p-8 text-center sm:p-12">
        <h2 className="text-3xl font-semibold sm:text-4xl">Ready to deploy trusted intelligence?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-white/75">
          Join teams building next-generation AI products with production-grade reliability and governance.
        </p>
        <a
          href="#"
          className="mt-8 inline-flex rounded-full bg-white px-8 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
        >
          Talk to Sales
        </a>
      </div>
    </section>
  );
}
