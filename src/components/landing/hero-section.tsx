import Link from "next/link";
import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="find-cleaner"
      className="relative overflow-hidden bg-background px-4 pt-32 pb-20 md:px-8 md:pt-40 lg:pb-28"
    >
      <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-secondary blur-3xl md:h-96 md:w-96" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <div className="animate-[fadeUp_0.7s_ease-out]">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-2 text-sm font-medium text-muted-foreground">
            <Sparkles size={16} className="text-accent" />
            Verified part-time cleaners near you
          </div>

          <h1 className="max-w-3xl text-4xl font-black tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Book trusted cleaners for your home or office.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
            Bukit helps you find verified part-time cleaners nearby for one-time
            cleaning or recurring weekly and monthly cleaning plans.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-bold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-hover"
            >
              Hire a cleaner
              <ArrowRight size={18} />
            </Link>

            <a
              href="#become-cleaner"
              className="inline-flex items-center justify-center rounded-full border border-border px-6 py-4 text-sm font-bold text-foreground transition hover:bg-muted"
            >
              Become a cleaner
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
            <ShieldCheck size={18} className="text-primary" />
            Identity verification, ratings, and secure booking flow.
          </div>
        </div>

        <div className="animate-[floatIn_0.9s_ease-out]">
          <div className="relative rounded-[2rem] border border-border bg-muted p-3 shadow-2xl">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] bg-foreground md:aspect-[4/5]">
              {/* Replace this div with your video later */}
              <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary via-primary-hover to-foreground px-8 text-center">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">
                    Video placeholder
                  </p>
                  <p className="mt-4 text-2xl font-black text-white">
                    Cleaner discovery preview
                  </p>
                  <p className="mt-3 text-sm leading-6 text-white/75">
                    Upload your demo video here later.
                  </p>
                </div>
              </div>

              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/20 bg-white/90 p-4 shadow-xl backdrop-blur-md">
                <p className="text-sm font-bold text-foreground">
                  Cleaners available near you
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Browse verified cleaners and book instantly.
                </p>

                <Link
                  href="/signup"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-hover"
                >
                  Hire a cleaner
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}