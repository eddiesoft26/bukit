import Link from "next/link";
import { ArrowRight, Clock, Wallet, Users } from "lucide-react";

const benefits = [
  {
    icon: Wallet,
    title: "Earn from cleaning gigs",
    text: "Get connected to hirers who need part-time cleaning help.",
  },
  {
    icon: Clock,
    title: "Work with your schedule",
    text: "Set when you are available and accept jobs that fit your time.",
  },
  {
    icon: Users,
    title: "Build your reputation",
    text: "Complete jobs, get ratings, and become more trusted on Bukit.",
  },
];

export function BecomeCleaner() {
  return (
    <section
      id="become-cleaner"
      className="bg-primary px-4 py-20 text-white md:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-secondary">
              Become a cleaner
            </p>

            <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">
              Turn your free time into steady cleaning income.
            </h2>

            <p className="mt-5 text-base leading-8 text-white/75">
              Bukit helps students and young people find part-time cleaning
              opportunities from homes and offices nearby.
            </p>

            <Link
              href="/signup"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-black text-primary transition hover:bg-secondary"
            >
              Join as a cleaner
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3 lg:grid-cols-1">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-primary">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 text-xl font-black">{benefit.title}</h3>
                  <p className="mt-3 leading-7 text-white/75">
                    {benefit.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}