import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { PageTop } from "@/components/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Tell DCW what you want to build: a web platform, online store, mobile app, AI workflow, automation or game.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main">
      <PageTop title="Tell us what you want to build">
        <p>Write it the way you would explain it to a colleague. No brief or technical detail needed.</p>
      </PageTop>
      <div className="wrap grid gap-14 pb-[clamp(3.75rem,8vw,7.5rem)] lg:grid-cols-[7fr_5fr]">
        <ContactForm />
        <aside className="gold self-start p-[clamp(1.5rem,3vw,2.75rem)]">
          <h2 className="text-[1.7rem]">What helps us most</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-lg">
            <li>The problem, and who has it today</li>
            <li>What you use now, even if it is paper or a spreadsheet</li>
            <li>What would be different if this worked</li>
            <li>Any date you are working towards</li>
          </ul>
          <p className="mt-7">
            Using FastQue already? Go to <a className="font-bold underline underline-offset-4" href="https://fastque.com">fastque.com</a>.
            Found a security problem? See <Link className="font-bold underline underline-offset-4" href="/security">how to report it</Link>.
          </p>
        </aside>
      </div>
    </main>
  );
}
