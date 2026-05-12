import { CalendarCheck, MapPin, Star } from "lucide-react";

const steps = [
  {
    icon: MapPin,
    title: "Find cleaners nearby",
    text: "Bukit uses your location to show verified cleaners close to you, so you can quickly compare options.",
  },
  {
    icon: CalendarCheck,
    title: "Book once or regularly",
    text: "Choose a one-time cleaning session or set up a weekly or monthly cleaning arrangement.",
  },
  {
    icon: Star,
    title: "Review and rebook",
    text: "After the job, rate your cleaner and easily rebook the same person when you need them again.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-muted px-4 py-20 md:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            How it works
          </p>
          <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">
            Cleaning help in a few simple steps.
          </h2>
          <p className="mt-5 text-base leading-8 text-muted-foreground">
            Bukit keeps the process simple for both hirers and cleaners, from
            discovery to booking and review.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="rounded-3xl border border-border bg-background p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <Icon size={26} />
                </div>

                <p className="mt-8 text-sm font-bold text-accent">
                  Step {index + 1}
                </p>

                <h3 className="mt-3 text-xl font-black text-foreground">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-muted-foreground">
                  {step.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}