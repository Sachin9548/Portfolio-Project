import { createFileRoute } from "@tanstack/react-router";
import { getProject } from "@/data/projects";
import { CaseStudy } from "@/components/site/CaseStudy";

export const Route = createFileRoute("/projects/ads-manager")({
  head: () => ({
    meta: [
      { title: "Ads Manager & Meta Ads Engine — Case Study | Sachin Meshram" },
      {
        name: "description",
        content:
          "From campaign dashboard to full Meta Ads Engine — NestJS microservice with 5 custom CAPI events, BullMQ queues, Transactional Outbox, RTO risk scoring, and PAUSED-first campaign publishing. Live on AWS Singapore.",
      },
      { property: "og:title", content: "Ads Manager & Meta Ads Engine — Case Study | Sachin Meshram" },
      {
        property: "og:description",
        content:
          "5 custom CAPI events, BullMQ 6 queues, KMS encryption, RTO risk scoring, Transactional Outbox — profit-aware Meta advertising in production.",
      },
      { property: "og:url", content: "/projects/ads-manager" },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/projects/ads-manager" }],
  }),
  component: AdsManagerPage,
});

function AdsManagerPage() {
  const project = getProject("/projects/ads-manager");
  if (!project) return null;
  return <CaseStudy project={project} />;
}
