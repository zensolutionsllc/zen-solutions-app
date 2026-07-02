import Image from "next/image";
export default function ZenSolutionsWebsite() {
  return (
    <div className="min-h-screen bg-white text-slate-900"><header className="border-b border-slate-200 bg-white">
  <div className="mx-auto flex max-w-6xl items-center justify-center px-6 py-6">
    <Image
      src="/logo.png"
      alt="Zen Solutions"
      width={700}
      height={220}
      priority
      className="h-auto w-full max-w-2xl"
    />
  </div>
</header>
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                Revenue growth across the full sales funnel
              </div>

              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Zen Solutions helps turn interest into income.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                We operate across two critical stages of the sales funnel:
                generating qualified leads at the top, and earning commission
                when those leads become closed deals at the bottom.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#services"
                  className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
                >
                  Explore Services
                </a>

                <a
                  href="#contact"
                  className="rounded-2xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Get in Touch
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Stage 1
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-950">
                  Lead Generation
                </h2>
                <p className="mt-3 text-slate-600">
                  We identify, engage, and qualify potential buyers before
                  passing strong opportunities to the factory or sales team.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Stage 2
                </p>
                <h2 className="mt-2 text-2xl font-semibold">
                  Sales Commission
                </h2>
                <p className="mt-3 text-slate-300">
                  We share in the outcome by earning commission when the leads
                  we generate convert into real, closed business.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">
            What we do
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Two stages. One growth engine.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Zen Solutions supports both the start and the finish of the sales
            process, helping businesses build a stronger pipeline and a more
            measurable path to revenue.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mb-4 inline-flex rounded-2xl bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
              Top of Funnel
            </div>
            <h3 className="text-2xl font-semibold text-slate-950">
              Lead Generation
            </h3>
            <p className="mt-4 text-slate-600">
              We focus on sourcing and qualifying prospective buyers so your
              sales team can spend more time closing and less time chasing
              unqualified opportunities.
            </p>
            <ul className="mt-6 space-y-3 text-slate-700">
              <li>• Find potential buyers that match your target profile</li>
              <li>• Qualify leads before handoff</li>
              <li>• Route high-intent opportunities to the right team</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <div className="mb-4 inline-flex rounded-2xl bg-slate-900 px-3 py-1 text-sm font-medium text-white">
              Bottom of Funnel
            </div>
            <h3 className="text-2xl font-semibold text-slate-950">
              Sales Commission
            </h3>
            <p className="mt-4 text-slate-600">
              Our model stays aligned with results. We earn commission when the
              leads we help create progress all the way to signed, closed deals.
            </p>
            <ul className="mt-6 space-y-3 text-slate-700">
              <li>• Performance tied to real outcomes</li>
              <li>• Incentives aligned with your revenue goals</li>
              <li>• Clear value from lead to close</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <p className="text-4xl font-semibold text-slate-950">01</p>
              <h3 className="mt-4 text-xl font-semibold text-slate-950">
                Identify
              </h3>
              <p className="mt-3 text-slate-600">
                We find businesses and buyers who are likely to benefit from
                your offering.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <p className="text-4xl font-semibold text-slate-950">02</p>
              <h3 className="mt-4 text-xl font-semibold text-slate-950">
                Qualify
              </h3>
              <p className="mt-3 text-slate-600">
                We screen for fit and readiness, ensuring only strong
                opportunities are passed forward.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <p className="text-4xl font-semibold text-slate-950">03</p>
              <h3 className="mt-4 text-xl font-semibold text-slate-950">
                Close
              </h3>
              <p className="mt-3 text-slate-600">
                We share in success when qualified leads convert into completed
                sales.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">
          Why Zen Solutions
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          A practical model built around pipeline and performance.
        </h2>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          By covering both lead generation and sales commission, Zen Solutions
          creates continuity across the funnel. That means better-qualified
          opportunities upfront and stronger alignment with revenue results on
          the backend.
        </p>
      </section>

      <section id="contact" className="bg-slate-950">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Ready to build a stronger sales funnel?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            Let’s talk about how Zen Solutions can help generate qualified
            leads and create value all the way through closed deals.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:zensolutionsllc7@gmail.com"
              className="rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm transition hover:opacity-90"
            >
              zensolutionsllc7@gmail.com
            </a>

            <a
              href="tel:4019034411"
              className="rounded-2xl border border-slate-700 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-500 hover:bg-slate-900"
            >
              (401) 903-4411
            </a>
          </div>

          <div className="mt-10 text-sm text-slate-400">
            <p>Phone: (401) 903-4411</p>
            <p>Email: zensolutionsllc7@gmail.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}