import type { Metadata } from "next";

import { pageTitle, routes } from "@/config/site";
import { pageOpenGraph } from "@/config/social";
import { SignIn } from "@/design/sign-in";

import "@/styles/design/login.css";

const title = "Sign in";
const description = "Sign in to Zoorik with your Microsoft or Google account.";

/** Not for search engines: this page is for people who already know Zoorik. It has no canonical address for that reason. */
export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  openGraph: pageOpenGraph(routes.login, { title: pageTitle(title), description }),
  /* 🔴 A page opened from here learns only that the reader came from zoorik.com: this address can carry the console
     page they asked for, and Clarity and Google Analytics record the page a reader came from. */
  referrer: "strict-origin",
};

export default function LoginPage(): React.JSX.Element {
  return <SignIn />;
}
