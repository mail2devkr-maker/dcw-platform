import Link from "next/link";
import { PageTop } from "@/components/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy",
  description: "What the DCW website collects, why, and what it does not do: no account, no advertising cookies, and no sale of your details.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main id="main">
      <PageTop title="Privacy" />
      <div className="wrap pb-[clamp(3.75rem,8vw,7.5rem)]">
        <div className="prose text-lg">
          <p>This website gives information about DCW. You do not need an account to use it.</p>
          <h2>When you write to us</h2>
          <p>
            The <Link href="/contact" className="link">contact form</Link> sends us the name, email, subject and message you
            enter. An email service may carry the message to us. We use your details to reply, and we do not sell them.
          </p>
          <h2>When you visit</h2>
          <p>
            Our hosting may log your IP address, browser type and the page you asked for, as part of running the site. We
            do not use advertising cookies here.
          </p>
          <h2>What this site cannot reach</h2>
          <p>It is not connected to private IRISH controls, owner accounts or anyone&apos;s local files.</p>
        </div>
      </div>
    </main>
  );
}
