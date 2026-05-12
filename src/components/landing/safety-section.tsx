import { BadgeCheck, LockKeyhole, ShieldAlert } from "lucide-react";

const safetyItems = [
  {
    icon: BadgeCheck,
    title: "Cleaner verification",
    text: "Cleaners go through identity review before they can appear publicly on Bukit.",
  },
  {
    icon: LockKeyhole,
    title: "Payment handled by Bukit",
    text: "Hirers pay through Bukit first, and cleaner payout can be released after work completion.",
  },
  {
    icon: ShieldAlert,
    title: "Reports and disputes",
    text: "Misconduct, no-shows, theft claims, or vandalism reports can be reviewed by Bukit admins.",
  },
];

export function SafetySection() {
  return (
    <section id="safety" className="bg-background px-4 py-20 md:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">
            Safety first
          </p>

          <h2 className="mt-4 text-3xl font-black tracking-tight md:text-5xl">
            Built for trust from day one.
          </h2>

          <p className="mt-5 text-base leading-8 text-muted-foreground">
            Cleaning requires trust because cleaners enter homes and offices.
            Bukit is designed around verification, payment control, reviews, and
            clear reporting.
          </p>
        </div>

        <div className="grid gap-5">
          {safetyItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-border bg-muted p-6 md:flex md:items-start md:gap-5 md:p-7"
              >
                <div className="mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-white md:mb-0">
                  <Icon size={25} />
                </div>

                <div>
                  <h3 className="text-xl font-black">{item.title}</h3>
                  <p className="mt-3 leading-7 text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}