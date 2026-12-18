import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Delete account · Bellora",
  description:
    "How to delete a Bellora account, what is deleted, and what is kept. There is no separate way to delete some answers and keep the account.",
  path: "/bellora/delete-account",
});

export default function BelloraDeleteAccountPage() {
  return (
    <article className="space-y-6 text-sm leading-6 text-muted">
      <div>
        <h1 className="text-xl font-medium text-foreground">Delete account</h1>
        <p className="mt-2">
          This page is for Bellora. It says how to delete a Bellora account, and what is deleted or kept.
        </p>
      </div>

      <section>
        <h2 className="text-base font-medium text-foreground">How to delete</h2>
        <p className="mt-2">
          In the app, open Settings, then Delete account. That removes the Firestore application for that Google
          account, the Firebase user, and the local session and draft.
        </p>
        <p className="mt-2">If the app asks you to sign in again, sign in and delete again.</p>
        <p className="mt-2">
          You can also write to Gaurav Sharma at{" "}
          <a className="text-foreground underline" href="mailto:thinkbrewin@gmail.com">thinkbrewin@gmail.com</a> to
          ask for deletion.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">What is deleted</h2>
        <p className="mt-2">
          The application answers and the Bellora sign-in for that Google account.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">What is kept</h2>
        <p className="mt-2">
          Nothing extra is kept for the waitlist after deletion. No extra retention period is set.
        </p>
      </section>

      <section>
        <h2 className="text-base font-medium text-foreground">Partial deletion</h2>
        <p className="mt-2">There is no separate way to delete some answers and keep the account.</p>
      </section>
    </article>
  );
}
