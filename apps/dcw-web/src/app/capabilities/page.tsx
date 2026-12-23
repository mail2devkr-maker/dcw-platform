import { dcwCapabilities } from "@dcw/brand";
import { ContactBand, PageTop } from "@/components/sections";
import { SmartLink } from "@/components/smart-link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Capabilities",
  description: "What DCW can build: web platforms, online stores, mobile apps, AI workflows, business automation and games, each shown by a real build.",
  path: "/capabilities",
});

export default function CapabilitiesPage() {
  return (
    <main id="main">
      <PageTop title="What we build, and where to see it">
        <p>Each capability is backed by something DCW has made or is making now, so you can judge the work itself.</p>
      </PageTop>
      <div className="wrap pb-[clamp(3.75rem,8vw,7.5rem)]">
        <div className="rules">
          {dcwCapabilities.map((item) => (
            <article key={item.title} className="service">
              <h2 className="text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)]">{item.title}</h2>
              <p className="muted text-lg">{item.body}</p>
              <p><SmartLink href={item.proof.href} className="link link-block">See {item.proof.label}</SmartLink></p>
            </article>
          ))}
        </div>
      </div>
      <ContactBand />
    </main>
  );
}
