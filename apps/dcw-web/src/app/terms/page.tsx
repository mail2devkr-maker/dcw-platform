import Link from "next/link";
import { PageTop } from "@/components/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms",
  description: "Terms for using the public DCW and IRISH websites, including products still in development and access to private systems.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main id="main">
      <PageTop title="Terms" />
      <div className="wrap pb-[clamp(3.75rem,8vw,7.5rem)]">
        <div className="prose text-lg">
          <p>
            The public DCW and IRISH websites describe products, some of which are still in development. The information
            is provided as it is, without a warranty that every feature is complete or ready for production use.
          </p>
          <p>
            These websites do not give you a licence to IRISH source code, or permission to use its private runtime, sign-in
            or owner-only controls.
          </p>
          <p>Do not use this site to try to reach private infrastructure.</p>
          <p>Questions about these terms? <Link href="/contact" className="link">Write to us</Link>.</p>
        </div>
      </div>
    </main>
  );
}
