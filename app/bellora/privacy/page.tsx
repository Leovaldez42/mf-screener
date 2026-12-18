import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Privacy notice · Bellora",
  description:
    "Bellora is a waitlist for adults who want a long-term relationship. This notice says what the app keeps today, who can see it, and how you can remove it.",
  path: "/bellora/privacy",
});

export default function BelloraPrivacyPage() {
  return (
    <article className="space-y-6 text-sm leading-6 text-muted">
      <div>
        <h1 className="text-xl font-medium text-foreground">Privacy notice</h1>
        <p className="mt-2">
          Bellora is a waitlist for adults who want a long-term relationship. This notice says what the app keeps
          today, who can see it, and how you can remove it.
        </p>
      </div>

      <section>
        <h2 className="text-base font-medium text-foreground">The promise</h2>
        <p className="mt-2">
          We do not run ads, and we do not sell your answers or your email. There is no ad tracker in the app.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">What we keep</h2>
        <p className="mt-2">
          When you continue with Google, we receive the email address and the account id Google gives us. When you
          submit the application, we store your answers, one photo, and the time you sent them. Until you submit, a draft can stay
          on this phone. Signing out clears that draft.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">What we do not keep</h2>
        <p className="mt-2">
          We do not ask for a phone number in this version. There is no liveness check. We do not take payment. We do not ask
          about caste or community. Your city is whatever you type in the application. We do not collect a precise
          location.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">Why</h2>
        <p className="mt-2">
          We keep the application so a person can read it and so you can hold a place on the waitlist. We use your date
          of birth to keep Bellora for adults. Each question says whether the answer is for a future profile, for
          matching, or only for the team. Your surname, and your income if you share it, stay with the team. They are
          not shown to other members, and income is not a match score and not a reason to turn you away. A past
          marriage and having children are not firm no’s. The photo is taken with the front camera and kept for the
          team, to filter fakes. It is not
          shown to other members while Bellora is waitlisting.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">Who can see it</h2>
        <p className="mt-2">
          Google handles sign-in and stores the application in Firebase, in Mumbai. The team that reads applications
          can see what you submitted, including the photo. Other members cannot see your application or your photo
          while Bellora is waitlisting.
          Introductions, chat, and profiles for other people are not open.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">Age</h2>
        <p className="mt-2">
          If you say you are under 18, we clear what you entered and do not keep an account. Bellora is only for people
          who are 18 or older.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">Your choices</h2>
        <p className="mt-2">
          You can leave an answer blank when the question says it is optional. You can sign out, which clears the copy
          on this phone. Delete account, in Settings, removes the application we stored, the photo, and the Google
          sign-in for Bellora. Sending the application again overwrites the one we already have and replaces the photo.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">Contact</h2>
        <p className="mt-2">
          For a question about your data, or a complaint, write to Gaurav Sharma at{" "}
          <a className="text-foreground underline" href="mailto:thinkbrewin@gmail.com">thinkbrewin@gmail.com</a>.
          You can also remove what we hold with Delete account in Settings.
        </p>
      </section>

      <p className="text-faint">18 December 2026. These words describe the app as it works today.</p>
    </article>
  );
}
