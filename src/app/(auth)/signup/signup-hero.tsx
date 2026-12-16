import Image from "next/image";
import { site, home } from "@/content/site";

/** The panel beside the form on wide screens; small screens get only the form. */
export function SignupHero() {
  return (
    <div className="hidden flex-col justify-center gap-6 border-r border-border bg-muted/40 p-8 md:flex">
      <Image
        src="/brand/gn-academy-logo-mark.png"
        alt=""
        width={345}
        height={258}
        className="h-14 w-auto self-start rounded-xl bg-black"
      />
      <h2 className="font-display text-3xl text-balance">
        Learn. Prove. <span className="text-primary">Get hired.</span>
      </h2>
      <ul
        aria-label={site.name}
        className="flex flex-col items-start gap-2 font-ui text-sm font-medium"
      >
        {home.ladder.steps.map((step, i) => (
          <li
            key={step.title}
            className={
              i === home.ladder.steps.length - 1
                ? "rounded-[1.25rem] rounded-bl-md bg-brand px-4 py-2 text-brand-foreground"
                : "rounded-[1.25rem] rounded-bl-md border border-border bg-card px-4 py-2"
            }
          >
            {["Free to start", "Practical exams", "Verifiable certificate"][i]}
          </li>
        ))}
      </ul>
    </div>
  );
}
