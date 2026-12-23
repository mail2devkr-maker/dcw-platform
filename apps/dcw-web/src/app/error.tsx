"use client";

import { PageTop } from "@/components/sections";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main">
      <PageTop title="This page didn't load">
        <p>Something went wrong on our side. Trying again usually fixes it.</p>
        <button type="button" onClick={reset} className="btn btn-solid mt-8">Try again</button>
      </PageTop>
    </main>
  );
}
