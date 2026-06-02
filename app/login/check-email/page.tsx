import Link from "next/link";
import { Mail } from "lucide-react";

export default async function CheckEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const params = await searchParams;
  const email = params?.email;

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-sm">
        <div className="rounded-xl border border-border bg-card p-8 shadow-sm space-y-5 text-center">
          <div className="flex justify-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
              <Mail size={22} />
            </div>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-lg font-semibold text-foreground">Check your email</h1>
            <p className="text-sm text-muted-foreground">
              We sent a sign-in link to{" "}
              {email ? (
                <span className="font-medium text-foreground">{email}</span>
              ) : (
                "your email address"
              )}
              . Click the link to sign in.
            </p>
          </div>

          <p className="text-xs text-muted-foreground">
            The link expires in 15 minutes and can only be used once.
          </p>

          <Link
            href="/login"
            className="inline-block text-sm text-primary hover:underline underline-offset-4"
          >
            Didn&apos;t get it? Try again
          </Link>
        </div>
      </div>
    </div>
  );
}
