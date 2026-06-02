import { signIn } from "@/auth";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";

const ERROR_MESSAGES: Record<string, string> = {
  AccessDenied:
    "This email is not authorized to access the HR Agent. Contact your administrator if you believe this is an error.",
  Verification:
    "The sign-in link has expired or already been used. Please request a new one.",
  Default: "An error occurred during sign-in. Please try again.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; callbackUrl?: string }>;
}) {
  const params = await searchParams;
  const errorKey = params?.error;
  const callbackUrl = params?.callbackUrl ?? "/";
  const errorMessage = errorKey ? (ERROR_MESSAGES[errorKey] ?? ERROR_MESSAGES.Default) : null;

  async function handleLogin(formData: FormData) {
    "use server";
    const email = (formData.get("email") as string)?.trim();
    if (!email) return;
    try {
      await signIn("resend", {
        email,
        redirectTo: "/login/check-email",
      });
    } catch (err) {
      if (err instanceof AuthError) {
        redirect(`/login?error=${err.type}`);
      }
      throw err;
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-sm">
        <div className="rounded-xl border border-border bg-card p-8 shadow-sm space-y-6">
          {/* Header */}
          <div className="space-y-1">
            <h1 className="text-xl font-semibold text-foreground tracking-tight">
              Castler HR Agent
            </h1>
            <p className="text-sm text-muted-foreground">
              Sign in with your Castler email address.
            </p>
          </div>

          {/* Error */}
          {errorMessage && (
            <div className="rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive">
              {errorMessage}
            </div>
          )}

          {/* Magic link form */}
          <form action={handleLogin} className="space-y-3">
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@castler.com"
                required
                autoFocus
                className="w-full px-3 py-2 text-sm rounded-md border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="w-full px-4 py-2 text-sm font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Send sign-in link
            </button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-2 bg-card text-xs text-muted-foreground">or</span>
            </div>
          </div>

          {/* SSO (disabled) */}
          <div className="relative group">
            <button
              type="button"
              disabled
              title="Microsoft SSO is not yet configured"
              className="w-full px-4 py-2 text-sm rounded-md border border-border bg-background text-muted-foreground opacity-50 cursor-not-allowed flex items-center justify-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="9" height="9" fill="#f25022"/>
                <rect x="11" y="1" width="9" height="9" fill="#7fba00"/>
                <rect x="1" y="11" width="9" height="9" fill="#00a4ef"/>
                <rect x="11" y="11" width="9" height="9" fill="#ffb900"/>
              </svg>
              Sign in with Microsoft
              <span className="ml-auto text-xs bg-muted border border-border px-1.5 py-0.5 rounded text-muted-foreground">
                Coming soon
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
