import Link from "next/link";
import { PageTop } from "@/components/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Security",
  description: "How to report a security problem in a public DCW website.",
  path: "/security",
});

export default function SecurityPage() {
  return (
    <main id="main">
      <PageTop title="Report a security problem" />
      <div className="wrap pb-[clamp(3.75rem,8vw,7.5rem)]">
        <div className="prose text-lg">
          <p>
            If you find a weakness in a public DCW website, tell us through the{" "}
            <Link href="/contact" className="link">contact form</Link> with the subject “Security”.
          </p>
          <p>
            Say which page is affected and how to repeat the problem. Please leave passwords, keys and other people&apos;s
            data out of your first message.
          </p>
          <h2>What is separate from this site</h2>
          <p>
            Private IRISH systems are kept apart from this website. The public demo uses sample data and is read-only, so
            it cannot reach anyone&apos;s files, terminal or GitHub account.
          </p>
        </div>
      </div>
    </main>
  );
}
