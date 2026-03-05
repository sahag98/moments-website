import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Terms of Service | Moments",
  description: "Terms of Use (EULA) for the Moments mobile application.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/" className="mb-8 inline-flex">
            ← Back
          </Link>
        </Button>

        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Moments – Terms of Use (EULA)
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Last Updated: March 5, 2026
        </p>

        <p className="mt-8 text-foreground">
          Welcome to Moments. By downloading, accessing, or using the Moments
          mobile application (&quot;App&quot;), you agree to comply with and be
          bound by these Terms of Use (&quot;Terms&quot;). If you do not agree
          with these Terms, you may not use the App.
        </p>

        <section className="mt-10 space-y-8">
          <div>
            <h2 className="text-xl font-semibold">1. Acceptance of Terms</h2>
            <p className="mt-2 text-foreground">
              By creating an account or using Moments, you agree to follow these
              Terms and all applicable laws and regulations. You are responsible
              for any activity that occurs under your account.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">2. User Conduct</h2>
            <p className="mt-2 text-foreground">
              Moments is intended to be a safe and positive environment for
              users. By using the App, you agree not to post, upload, share, or
              distribute content that:
            </p>
            <ul className="mt-3 list-inside list-disc space-y-1 text-foreground">
              <li>
                Is illegal, harmful, threatening, abusive, harassing,
                defamatory, or hateful
              </li>
              <li>
                Promotes violence, discrimination, or harassment against
                individuals or groups
              </li>
              <li>
                Contains sexually explicit, pornographic, or otherwise
                inappropriate material
              </li>
              <li>
                Infringes on intellectual property rights or privacy rights
              </li>
              <li>Contains spam, scams, or misleading information</li>
              <li>Encourages dangerous or unlawful behavior</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              3. Zero Tolerance for Objectionable Content
            </h2>
            <p className="mt-2 text-foreground">
              Moments maintains zero tolerance for objectionable content or
              abusive behavior.
            </p>
            <p className="mt-2 text-foreground">
              Any user who posts or engages in the following may have their
              content removed and account suspended or permanently terminated:
            </p>
            <ul className="mt-3 list-inside list-disc space-y-1 text-foreground">
              <li>Harassment or bullying</li>
              <li>Hate speech or discriminatory content</li>
              <li>Explicit or inappropriate content</li>
              <li>Threats or abusive behavior toward other users</li>
              <li>Repeated violations of community guidelines</li>
            </ul>
            <p className="mt-3 text-foreground">
              Moments reserves the right to review, remove, or moderate content
              at its sole discretion to maintain a safe environment.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              4. User Reporting and Moderation
            </h2>
            <p className="mt-2 text-foreground">
              Users can report content or accounts that violate these Terms.
              Reported content will be reviewed by the Moments moderation team.
            </p>
            <p className="mt-2 text-foreground">
              If a violation is confirmed, Moments may:
            </p>
            <ul className="mt-3 list-inside list-disc space-y-1 text-foreground">
              <li>Remove the offending content</li>
              <li>Issue warnings</li>
              <li>Temporarily suspend the account</li>
              <li>Permanently ban the account</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              5. User Content Responsibility
            </h2>
            <p className="mt-2 text-foreground">
              You are solely responsible for any content you upload, post, or
              share through the App. Moments does not guarantee the accuracy,
              safety, or reliability of user-generated content.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">6. Account Termination</h2>
            <p className="mt-2 text-foreground">
              Moments reserves the right to suspend or terminate any account
              that violates these Terms or is deemed harmful to the community.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              7. Limitation of Liability
            </h2>
            <p className="mt-2 text-foreground">
              Moments is provided &quot;as is&quot; without warranties of any
              kind. To the fullest extent permitted by law, Moments shall not be
              liable for any damages resulting from the use or inability to use
              the App.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">8. Changes to Terms</h2>
            <p className="mt-2 text-foreground">
              Moments may update these Terms from time to time. Continued use of
              the App after updates constitutes acceptance of the revised Terms.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">9. Contact</h2>
            <p className="mt-2 text-foreground">
              If you have questions regarding these Terms, please contact:
            </p>
            <p className="mt-2 text-foreground">
              Email:{" "}
              <a
                href="mailto:arzsahag@gmail.com"
                className="text-primary underline-offset-4 hover:underline"
              >
                arzsahag@gmail.com
              </a>
            </p>
          </div>
        </section>

        <div className="mt-12">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/">← Back to home</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
