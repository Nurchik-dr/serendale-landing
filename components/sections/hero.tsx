import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.24),transparent_45%),radial-gradient(circle_at_15%_25%,rgba(236,72,153,0.16),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(59,130,246,0.15),transparent_28%)]" />
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-6 text-center lg:px-10">
        <p className="mb-6 inline-flex rounded-full border border-fuchsia-300/35 bg-fuchsia-500/10 px-4 py-1.5 text-xs font-medium tracking-[0.16em] text-fuchsia-200 uppercase">
          AI Infrastructure for Modern Teams
        </p>
        <h1 className="max-w-5xl text-balance text-4xl leading-tight font-semibold sm:text-6xl lg:text-7xl">
          Build autonomous products with a
          <span className="block bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
            trusted, scalable intelligence layer
          </span>
        </h1>
        <p className="mt-7 max-w-3xl text-base text-white/70 sm:text-lg">
          Serendale unifies orchestration, observability, and security controls so your team can ship AI, blockchain, and automation workflows faster.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#"
            className="rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 px-8 py-3 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Start Free Trial
          </a>
          <a
            href="#"
            className="rounded-full border border-white/30 px-8 py-3 text-sm font-semibold text-white transition hover:border-white/55 hover:bg-white/10"
          >
            Book a Demo
          </a>
        </div>

        <div className="relative mt-16 w-full max-w-5xl rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-4 shadow-[0_0_120px_rgba(122,84,255,0.25)] sm:p-6">
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black/50">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(236,72,153,0.20),transparent_35%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.20),transparent_35%)]" />
            <Image
              src="/images/hero-grid.webp"
              alt="Abstract futuristic interface for Serendale platform"
              width={1280}
              height={720}
              priority
              className="h-auto w-full opacity-40"
            />
            <div className="absolute inset-0 grid place-items-center p-6">
              <div className="h-52 w-52 rounded-[30%] border border-white/20 bg-gradient-to-br from-fuchsia-500/35 via-violet-500/35 to-cyan-400/35 shadow-[0_0_80px_rgba(147,51,234,0.5)] blur-[0.3px] sm:h-72 sm:w-72" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
