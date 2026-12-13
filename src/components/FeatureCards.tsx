import { FileSignature, MailCheck, UserRoundCheck, type LucideIcon } from "lucide-react";

const features: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: FileSignature,
    title: "AI-Powered Cover Letters",
    description:
      "Generate personalized cover letters based on job descriptions and resume information.",
  },
  {
    icon: UserRoundCheck,
    title: "Smart Resume Summary",
    description:
      "Create professional resume summaries highlighting relevant skills and experience.",
  },
  {
    icon: MailCheck,
    title: "PDF & Email Delivery",
    description:
      "Receive professionally formatted application documents directly through email.",
  },
];

export function FeatureCards() {
  return (
    <section id="features" className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Features</p>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
            Everything a strong application needs
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            One submission produces the documents recruiters read first, written around the role
            you are applying for.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="rounded-2xl border border-border bg-background p-7 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-elevated"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-foreground">{title}</h3>
              <p className="mt-2.5 leading-relaxed text-muted-foreground">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
