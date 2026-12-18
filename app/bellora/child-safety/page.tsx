import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Child safety standards · Bellora",
  description:
    "Bellora prohibits child sexual abuse and exploitation. These standards say how to report a concern and what the team does.",
  path: "/bellora/child-safety",
});

export default function BelloraChildSafetyPage() {
  return (
    <article className="space-y-6 text-sm leading-6 text-muted">
      <div>
        <h1 className="text-xl font-medium text-foreground">Child safety standards</h1>
        <p className="mt-2">
          Bellora is a waitlist for adults who want a long-term relationship. These standards say what Bellora
          prohibits, how to report a concern, and what the team does.
        </p>
      </div>

      <section>
        <h2 className="text-base font-medium text-foreground">Who can use Bellora</h2>
        <p className="mt-2">
          Bellora is only for people who are 18 or older. If someone says they are under 18, the app clears what they
          entered and does not keep an account.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">What is prohibited</h2>
        <p className="mt-2">
          Bellora prohibits child sexual abuse and exploitation (CSAE). That includes grooming a child, sextortion,
          trafficking a child for sex, and any other sexual exploitation of a child. Bellora also prohibits child
          sexual abuse material (CSAM): any image, video, or computer-generated image of a minor in sexually explicit
          conduct.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">How to report</h2>
        <p className="mt-2">
          Anyone can report a child safety concern to Gaurav Sharma at{" "}
          <a className="text-foreground underline" href="mailto:thinkbrewin@gmail.com">
            thinkbrewin@gmail.com
          </a>
          . In the app, About, the privacy notice, the terms, and the community rules show that contact.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">What the team does</h2>
        <p className="mt-2">
          A person on the team reads each application and the photo kept with it. If the team learns of CSAE or CSAM,
          they remove the material they hold, close the account, and report confirmed CSAM to the authorities required
          by Indian law.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">Contact</h2>
        <p className="mt-2">
          The child safety contact for Bellora is Gaurav Sharma,{" "}
          <a className="text-foreground underline" href="mailto:thinkbrewin@gmail.com">
            thinkbrewin@gmail.com
          </a>
          .
        </p>
      </section>

      <p className="text-faint">18 December 2026. These words describe Bellora as it works today.</p>
    </article>
  );
}
