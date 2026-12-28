import type { Metadata } from "next";

import { pageTitle, routes } from "@/config/site";
import { pageOpenGraph } from "@/config/social";
import { SignIn } from "@/design/sign-in";

import "@/styles/design/login.css";

const title = "Sign up for free";
const description =
  "Sign up with your Microsoft or Google account, connect your cluster and see your security risks and possible savings.";

/** Every "Sign up for free" leads here. Not for search engines, as the sign-in. */
export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  openGraph: pageOpenGraph(routes.signup, { title: pageTitle(title), description }),
  /* 🔴 A page opened from here learns only that the reader came from zoorik.com: this address can carry the console
     page they asked for, and Clarity and Google Analytics record the page a reader came from. */
  referrer: "strict-origin",
};

export default function SignupPage(): React.JSX.Element {
  return <SignIn up />;
}
