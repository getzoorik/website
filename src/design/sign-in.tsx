import type { JSX, ReactNode } from "react";

import { calendarUrl, routes, support } from "@/config/site";

import { SignInScript } from "./behaviour/sign-in-script";
import { GroundPreload } from "./ground-preload";
import { signInWith } from "./links";
import { GoogleMark, Logo, MicrosoftMark } from "./marks";

/** A link that opens its own tab, so the sign-in stays where it is. */
function Away({ href, children }: { href: string; children: ReactNode }): JSX.Element {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
      <span className="sr"> (opens in a new tab)</span>
    </a>
  );
}

/**
 * The sign-in and the sign-up. Nothing here takes a password: each button leads to the reader's own Microsoft or Google
 * account, and the console takes it from there. `up` changes the words only.
 */
export function SignIn({ up }: { up?: boolean }): JSX.Element {
  return (
    <div className="sign">
      <GroundPreload />
      <main className="sign-in">
        <a className="sign-logo" href="/" aria-label="Zoorik, home">
          <Logo />
        </a>
        <div className="sign-head">
          <h1>{up ? "Sign up for free" : "Sign in to Zoorik"}</h1>
          <p className="sign-say" hidden />
        </div>
        <div className="sign-acts">
          <a className="go" href={signInWith.microsoft} data-name="Microsoft">
            <MicrosoftMark />
            <span>Sign in with Microsoft</span>
          </a>
          <a className="go" href={signInWith.google} data-name="Google">
            <GoogleMark />
            <span>Sign in with Google</span>
          </a>
        </div>
        <div className="sign-small">
          <p className="sign-terms">
            <span>By signing {up ? "up" : "in"}, you agree</span> to the{" "}
            <Away href={routes.terms}>Terms of Use</Away> and the{" "}
            <Away href={routes.privacy}>Privacy Policy</Away>.
          </p>
          <p className="sign-new">
            {up ? (
              <>
                Already with Zoorik? <a href={routes.login}>Sign in</a>
              </>
            ) : (
              <>
                New to Zoorik? <Away href={calendarUrl}>Book a demo</Away>
              </>
            )}
          </p>
        </div>
        <footer className="sign-foot">
          <span>© 2026 Zoorik</span>
          <nav aria-label="Support">
            <Away href={support.center}>Support</Away>
          </nav>
        </footer>
      </main>
      <aside className="sign-show" aria-label="What Zoorik does">
        <canvas className="lamps" aria-hidden="true" />
        <p className="line">
          Zoorik keeps your cluster <span>secure and reduces its cost,</span> autonomously without
          downtime.
        </p>
      </aside>
      <SignInScript />
    </div>
  );
}
