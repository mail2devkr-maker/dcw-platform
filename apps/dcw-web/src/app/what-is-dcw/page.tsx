import { DCW, siteUrl } from "@dcw/brand";
import { JsonLd } from "@/components/json-ld";
import { ProductPanels } from "@/components/product-grid";
import { ContactBand, PageTop } from "@/components/sections";
import { breadcrumb, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "What is DCW? Technology and product development brand",
  description: "DCW at dcw.co.in is the technology and product development brand behind FastQue and IRISH. It is not DCW Limited, the chemical company.",
  path: "/what-is-dcw",
  absoluteTitle: true,
});

const dcwUrl = siteUrl("dcw");

const faqs = [
  {
    question: "What is DCW?",
    answer: DCW.definition,
  },
  {
    question: "What does DCW build?",
    answer:
      "DCW builds digital products, AI-enabled solutions, web and mobile platforms, business automation systems, games and other practical software.",
  },
  {
    question: "Which products and platforms are built by DCW?",
    answer:
      "FastQue and IRISH are products powered by DCW. LAM360 and ASHENGRID: SURVIVAL are active products in development. Swarnanjali Jewels is a live online jewellery store designed and developed by DCW Technology.",
  },
  {
    question: "Is this DCW the same as DCW Limited?",
    answer:
      "No. DCW on dcw.co.in is a technology and product development brand. It is not affiliated with DCW Limited, the Indian chemical manufacturing company, or with other unrelated organizations that also use the initials DCW.",
  },
  {
    question: "What does DCW stand for?",
    answer:
      "DCW is the public name of this technology and product development brand. We do not publish a longer form of the name.",
  },
];

export default function WhatIsDcwPage() {
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${dcwUrl}/what-is-dcw#webpage`,
      url: `${dcwUrl}/what-is-dcw`,
      name: "What is DCW? Technology & Product Development Brand",
      description: DCW.definition,
      isPartOf: { "@id": `${dcwUrl}/#website` },
      about: { "@id": `${dcwUrl}/#organization` },
      mainEntity: { "@id": `${dcwUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${dcwUrl}/what-is-dcw#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    breadcrumb("What is DCW?", "/what-is-dcw"),
  ];

  return (
    <main id="main">
      <JsonLd graph={graph} />
      <PageTop title="What is DCW?">
        <p>{DCW.definition}</p>
      </PageTop>
      <ProductPanels />

      <section className="wrap band split">
        <h2>Which DCW is this?</h2>
        <div className="prose text-lg">
          <p>
            On <strong>dcw.co.in</strong>, DCW means the brand behind FastQue and IRISH, with LAM360 and ASHENGRID:
            SURVIVAL in development, and the team that designed and developed Swarnanjali Jewels.
          </p>
          <p>
            It is <strong>not affiliated with DCW Limited</strong>, the Indian chemical manufacturing company, or with
            any other organisation or programme that uses the letters DCW.
          </p>
        </div>
      </section>

      <section className="plum">
        <div className="wrap band split">
          <h2>Common questions</h2>
          <div className="rules">
            {faqs.map((item) => (
              <article key={item.question}>
                <h3>{item.question}</h3>
                <p className="muted mt-2">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </main>
  );
}
