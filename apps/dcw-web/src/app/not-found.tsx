import Link from "next/link";
import { PageTop } from "@/components/sections";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main">
      <PageTop title="We can't find that page">
        <p>The address may have changed or been typed differently.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid">Go to the home page</Link>
          <Link href="/products" className="btn btn-line">See our products</Link>
        </div>
      </PageTop>
    </main>
  );
}
