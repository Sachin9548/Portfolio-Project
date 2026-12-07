import type { Accent } from "./skills";

export type DiagramIconKey =
  | "api"
  | "source"
  | "ingest"
  | "validate"
  | "queue"
  | "worker"
  | "transform"
  | "db"
  | "analytics-api"
  | "dashboard"
  | "user"
  | "config"
  | "process"
  | "cloud"
  | "s3"
  | "ec2"
  | "image"
  | "webhook"
  | "rules"
  | "message"
  | "response"
  | "question"
  | "vector"
  | "context"
  | "llm"
  | "event"
  | "collect"
  | "report"
  | "preview";

export interface DiagramStage {
  label: string;
  sub?: string;
  detail: string;
  icon: DiagramIconKey;
}

export interface DiagramSpec {
  title: string;
  description: string;
  stages: DiagramStage[];
}

export interface ProjectDecision {
  title: string;
  detail: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectResult {
  value: string;
  label: string;
  note: string;
}

export interface ExternalLink {
  label: string;
  url: string;
}

export interface FeaturedProject {
  id: string;
  slug: string;
  name: string;
  kind: string;
  tagline: string;
  positioning: string;
  accent: Accent;
  links: ExternalLink[];
  // Media slots stay empty until real product screenshots are supplied.
  media: { alt: string; caption: string; src?: string };
  context: string;
  problem: string;
  myRole: string;
  contributions: string[];
  architectures: DiagramSpec[];
  journeys?: DiagramSpec[];
  narrative?: { title: string; paragraphs: string[] };
  decisions: ProjectDecision[];
  stack: string[];
  challenges: ProjectChallenge[];
  results: ProjectResult[];
  relatedCapabilities: string[];
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: "profit-first",
    slug: "/projects/profit-first",
    name: "Profit First",
    kind: "AI Business Intelligence SaaS",
    tagline: "One platform for your real net profit — across every channel.",
    positioning:
      "A multi-platform AI-powered business intelligence SaaS that connects Shopify, WordPress, Meta, Google, and shipping partners to give business owners their true net profit, with an AI chatbot and calling agent grounded in their own financial data.",
    accent: "blue",
    links: [
      { label: "Visit product", url: "https://profitfirstanalytics.co.in/" },
      { label: "Shopify App Store listing", url: "https://apps.shopify.com/profit-first-v1" },
    ],
    media: {
      alt: "Profit First dashboard — business intelligence platform",
      caption: "Profit First — unified business intelligence dashboard.",
      src: "/profit-first.png",
    },
    context:
      "Business owners sell across Shopify, WordPress, and advertise on Meta and Google — but their real net profit (after COGS, GST, shipping costs, returns, ad spend, and expenses) is scattered across 6-7 platforms that don't talk to each other.",
    problem:
      "Business owners needed one single source of truth for their actual net profit, assembled automatically from all connected platforms, with an AI advisor and calling agent grounded in their own numbers — not generic financial advice.",
    myRole:
      "I designed and developed the full event-driven SaaS architecture on AWS — the data ingestion, synchronization, analytics, AI chatbot, and calling agent layers of the platform.",
    contributions: [
      "Architected an event-driven SaaS backend using AWS ECS, SQS, and DynamoDB, with independent processing components and background workers for ingestion, synchronization, transformation, and analytics workloads.",
      "Built integrations with Shopify, WordPress, Meta (ads + conversions), Google Ads, and shipping partners — syncing orders, products, ad performance, shipping records, product costs, expenses, and RTO data into a unified data layer.",
      "Designed a single-table DynamoDB architecture using partition keys, sort keys, and Global Secondary Indexes — access-pattern-driven data modeling for profit, COGS, GST, shipping, and RTO analytics.",
      "Developed a RAG-based AI business advisor using AWS Bedrock and Pinecone — retrieval-grounded responses over merchant financial data, not free-floating generation.",
      "Built an AI calling agent that proactively reaches out to business owners with business performance summaries and alerts grounded in their real data.",
      "Developed a React Native mobile executive application (Android + iOS) giving business owners secure access to real-time business performance and revenue summaries.",
    ],
    architectures: [
      {
        title: "Event-driven ingestion pipeline",
        description:
          "How connected platform data becomes reliable, queryable merchant state.",
        stages: [
          {
            label: "Shopify API · Meta API",
            sub: "Connected sources",
            icon: "source",
            detail:
              "Merchant commerce and advertising platforms push and serve data: orders, catalog and events from Shopify, campaign performance from Meta.",
          },
          {
            label: "Data Ingestion Layer",
            icon: "ingest",
            detail:
              "A dedicated ingestion service receives everything the platforms emit, normalizes payloads at the boundary.",
          },
          {
            label: "Webhook Validation",
            icon: "validate",
            detail:
              "Inbound webhooks are verified and made idempotent, so replays and forged requests can't corrupt merchant state.",
          },
          {
            label: "AWS SQS Queue",
            sub: "Buffer",
            icon: "queue",
            detail:
              "Validated events are buffered in SQS, absorbing traffic spikes from sales events without overwhelming workers.",
          },
          {
            label: "Background Workers",
            icon: "worker",
            detail:
              "ECS worker services consume the queue and maintain data consistency during high-traffic events.",
          },
          {
            label: "Data Transformation",
            icon: "transform",
            detail:
              "Raw events are transformed into structured merchant metrics: profit, COGS, GST, RTO.",
          },
          {
            label: "DynamoDB",
            sub: "Single-table design",
            icon: "db",
            detail:
              "A single-table DynamoDB schema with Global Secondary Indexes designed around the platform's analytical access patterns.",
          },
          {
            label: "Analytics API",
            icon: "analytics-api",
            detail:
              "The API layer serves computed metrics to the product surface.",
          },
          {
            label: "Business Intelligence Dashboard",
            icon: "dashboard",
            detail:
              "Merchants see profit, COGS, GST and RTO analytics in one place.",
          },
        ],
      },
      {
        title: "RAG-based AI consultation",
        description:
          "AI answers grounded in the merchant's own financial data, not free-floating generation.",
        stages: [
          {
            label: "Merchant Question",
            icon: "question",
            detail:
              "The merchant asks a business question in natural language.",
          },
          {
            label: "Context Retrieval",
            icon: "vector",
            detail:
              "The question is embedded and matched against merchant context in Pinecone.",
          },
          {
            label: "Pinecone Vector Search",
            icon: "context",
            detail:
              "Vector search retrieves the financial context relevant to the question.",
          },
          {
            label: "Merchant Financial Context",
            icon: "db",
            detail:
              "Retrieved context is assembled into a prompt the model can reason over.",
          },
          {
            label: "AWS Bedrock / LLM",
            icon: "llm",
            detail:
              "The LLM generates a response constrained to the retrieved merchant data.",
          },
          {
            label: "Grounded AI Response",
            icon: "report",
            detail:
              "The merchant receives advice anchored in their actual numbers.",
          },
        ],
      },
      {
        title: "Single-table DynamoDB design (conceptual)",
        description:
          "One table, modeled around how the product actually queries data — not around habit.",
        stages: [
          {
            label: "Merchant Data Writes",
            sub: "Orders · costs · shipping · ads",
            icon: "ingest",
            detail:
              "Synchronized commerce data lands as items in a single DynamoDB table, whatever its type.",
          },
          {
            label: "Partition Key (PK)",
            icon: "db",
            detail:
              "Items are grouped so a merchant's related data lives together, keeping hot queries on one partition.",
          },
          {
            label: "Sort Key (SK)",
            icon: "rules",
            detail:
              "Sort keys order items inside a partition, letting ranges like time-windowed analytics be fetched efficiently.",
          },
          {
            label: "Global Secondary Indexes",
            icon: "collect",
            detail:
              "GSIs expose alternate query shapes, so analytical reads don't fight the table's primary layout.",
          },
          {
            label: "Profit · COGS · GST queries",
            icon: "report",
            detail:
              "Access patterns for profitability analytics are served directly from the modeled keys and indexes.",
          },
          {
            label: "RTO & shipping analytics",
            icon: "analytics-api",
            detail:
              "Return-to-origin and shipping views use the same access-pattern-driven design — no ad-hoc scans.",
          },
        ],
      },
    ],
    journeys: [
      {
        title: "Merchant journey",
        description:
          "From installing the app to asking the AI advisor for grounded recommendations.",
        stages: [
          {
            label: "Installs the Shopify app",
            icon: "user",
            detail: "The merchant installs Profit First from the Shopify App Store.",
          },
          {
            label: "Connects integrations",
            icon: "api",
            detail: "Shopify, Meta and shipping partner accounts are connected to the platform.",
          },
          {
            label: "Historical sync begins",
            icon: "source",
            detail:
              "The system synchronizes historical and new business data automatically.",
          },
          {
            label: "Background processing",
            icon: "worker",
            detail:
              "Workers process and transform incoming records into business metrics.",
          },
          {
            label: "Unified dashboard",
            icon: "dashboard",
            detail: "The merchant opens one analytics dashboard instead of fragmented spreadsheets.",
          },
          {
            label: "Explores insights",
            icon: "report",
            detail:
              "Profitability, expenses, RTO, shipping and advertising insights are explored in one place.",
          },
          {
            label: "Asks the AI advisor",
            icon: "question",
            detail:
              "The merchant asks for contextual business recommendations grounded in their own data.",
          },
        ],
      },
    ],
    narrative: {
      title: "One Platform for Real Net Profit — Across Every Channel",
      paragraphs: [
        "A business owner's day produces hundreds of financial events across completely separate systems: an order on Shopify, a sale on WordPress, a Meta ad click, a Google campaign cost, a shipment returned by a courier, a COGS update. None of those facts individually tells you whether the business is profitable — and no platform tells you the combined picture.",
        "Profit First solves exactly that. Every connected platform — Shopify, WordPress, Meta, Google, shipping partners — feeds into a single event-driven pipeline that normalizes, validates, and transforms raw events into one unified financial view: real net profit after ad spend, COGS, GST, returns, shipping costs, and expenses.",
        "The AI layer follows the same principle. When a business owner asks a financial question, the system retrieves their actual data through vector search and constrains the model to answer only from it. There's also an AI calling agent that proactively reaches out with performance summaries — not because AI is trendy, but because business owners don't always open dashboards.",
        "The mobile app brings the same data to Android and iOS, so a business owner can check their real net profit from anywhere — without opening a laptop.",
      ],
    },
    decisions: [
      {
        title: "Single-table DynamoDB with GSIs",
        detail:
          "Modeling the whole dataset in one table with Global Secondary Indexes lets each analytical query pattern be served efficiently, instead of fighting a relational model in a key-value store.",
      },
      {
        title: "Webhook verification + idempotency",
        detail:
          "External webhooks are verified at the boundary and every handler is idempotent, so replays and duplicates can never double-count a merchant's revenue or costs.",
      },
      {
        title: "Queued background workers",
        detail:
          "Ingestion is decoupled from processing via SQS so high-traffic events produce backpressure in a queue rather than lost or corrupted data.",
      },
      {
        title: "RAG over raw generation",
        detail:
          "AI consultation is grounded through Pinecone retrieval of merchant financial context, because an ungrounded model has no place in a financial product.",
      },
    ],
    stack: [
      "Node.js",
      "TypeScript",
      "AWS ECS",
      "SQS",
      "DynamoDB",
      "Pinecone",
      "AWS Bedrock",
      "Shopify API",
      "WordPress",
      "Meta API",
      "Google Ads API",
      "React Native",
      "React.js",
    ],
    challenges: [
      {
        challenge: "Commerce traffic arrives in violent bursts around sales events.",
        solution:
          "Event ingestion is buffered in SQS and processed by background workers, keeping the system consistent through peak load instead of processing everything inline.",
      },
      {
        challenge: "Duplicate or forged webhooks could silently corrupt financial metrics.",
        solution:
          "Webhook verification and idempotent processing at the ingestion boundary make replays harmless by design.",
      },
      {
        challenge: "A financial AI assistant is only useful if it can't make numbers up.",
        solution:
          "RAG with Pinecone vector search and AWS Bedrock grounds every answer in the merchant's retrieved financial context.",
      },
    ],
    results: [
      {
        value: "Millions",
        label: "of historical e-commerce records processed",
        note: "Platform capacity claim — the volume of historical records the platform processes for its merchants.",
      },
      {
        value: "3k–10k+",
        label: "orders per day supported per business",
        note: "Approximate order volumes the platform supports for businesses, as stated by the product.",
      },
      {
        value: "<2s",
        label: "reported latency for 1-year analytical reports",
        note: "Stated performance benchmark for complex analytical reports over one year of historical data — a reported figure, not an independently benchmarked measurement.",
      },
    ],
    relatedCapabilities: [
      "Event-Driven Architecture",
      "Database Engineering",
      "AI & RAG Architecture",
    ],
  },
  {
    id: "ads-manager",
    slug: "/projects/ads-manager",
    name: "Ads Manager & Meta Ads Engine",
    kind: "Advertising Analytics + CAPI Signal Platform",
    tagline: "From campaign launch to profit-aware conversion signals — server-side, at scale.",
    positioning:
      "Started as a campaign management dashboard, evolved into a full Meta Ads Engine — a separate NestJS microservice handling 5 custom CAPI events, RTO risk scoring, BullMQ queue processing, KMS-encrypted token management, and profit-aware campaign optimization. Live in production on AWS Singapore.",
    accent: "violet",
    links: [
      { label: "Ads Manager", url: "https://ads.profitfirstanalytics.com/" },
      { label: "Ads Engine API", url: "https://ads-api.profitfirstanalytics.com" },
    ],
    media: {
      alt: "Ads Manager — advertising analytics platform",
      caption: "Ads Manager — campaign management and Meta Ads Engine dashboard.",
      src: "/ads-manager.png",
    },
    context:
      "Advertising teams needed one place to launch, monitor, and optimize Meta campaigns — with conversion tracking that doesn't depend on browser pixels, and profit-aware signals that reflect real business outcomes, not just reported purchases.",
    problem:
      "Browser-based conversion tracking under-reports real conversions. Standard purchase events don't distinguish COD confirmations from RTO-prone orders. Campaign launches are error-prone multi-step processes. And there was no way to feed real net profit data back into Meta's optimization algorithm.",
    myRole:
      "I built the original Ads Manager dashboard and then architected and developed the full Meta Ads Engine — a separate NestJS microservice deployed on EC2 (Singapore) with its own PostgreSQL database, Redis/BullMQ queue system, and KMS-encrypted token management.",
    contributions: [
      "Architected a separate NestJS + TypeScript microservice (profitfirst-meta-ads-engine) deployed on EC2 t4g.medium (Singapore) behind Nginx + Let's Encrypt SSL — completely isolated from the main Profit First backend.",
      "Built 5 custom Meta CAPI events: QualifiedPurchase, PrepaidPurchase, OrderDelivered, OrderRTO, OrderCancelled — with SHA-256 PII hashing, event deduplication via unique event_id, and automatic dead-marking for events older than 6 days (Meta's 7-day cutoff).",
      "Designed a PostgreSQL schema with monthly partitioned tables (capi_events, order_signals) and Row-Level Security (brand_id isolation) — using Prisma ORM + PgBouncer for connection pooling on a db.t4g.micro RDS instance.",
      "Built a BullMQ queue system with 6 isolated queues (webhooks-ingest, events-decide, capi-send, audience-sync, meta-publish, insights-pull) — per-brand concurrency limits so a sale-day spike from one brand can't block others.",
      "Implemented RTO Risk Scoring (v1) — scoring orders by pincode, customer history, payment mode, and order value band to calculate expected_profit = max(1, P_deliv × (1 − r) − L_rto × r) before sending signals to Meta.",
      "Built a 6-step atomic campaign launcher: all campaigns created PAUSED first, verified step-by-step with rollback on failure, then switched ACTIVE — with pre-publish guards blocking launch on unhealthy Meta token, missing CAPI flow, or missing exclusion audiences.",
      "Implemented KMS envelope encryption for Meta/Shopify access tokens and HMAC-SHA256 + timing-safe verification for all Shopify webhooks — tokens never exposed to frontend responses via Prisma select projections.",
      "Built a Transactional Outbox pattern for CAPI events — events written to DB atomically with order state, then picked up by BullMQ workers with exponential backoff (1s→1h) and a dead-letter queue for failed events.",
      "Integrated a Redis Token Bucket rate limiter to stay under Meta's CAPI rate limits — with Grafana alerts at 75% capacity and real-time SSE stream to the ProfitFirst frontend via Redis Pub/Sub.",
      "Implemented Meta Marketing API integrations: campaign creation, ad set configuration, budget management, creative management, performance reporting, and profit-aware POAS/Real ROAS analytics.",
    ],
    architectures: [
      {
        title: "CAPI Signal Engine — order to Meta event",
        description: "How a Shopify order becomes a qualified, profit-aware conversion signal sent to Meta.",
        stages: [
          {
            label: "Shopify Webhook / Web Pixel",
            sub: "orders/create · fbclid · _fbc · _fbp",
            icon: "webhook",
            detail: "Shopify webhooks (orders/create, orders/updated) and Web Pixel data (fbclid, _fbc, _fbp) arrive at ads-api.profitfirstanalytics.com — HMAC-SHA256 verified before any processing.",
          },
          {
            label: "webhooks-ingest Queue",
            icon: "queue",
            detail: "Verified events are immediately queued in BullMQ webhooks-ingest queue — webhook handler returns 200 fast, no synchronous processing.",
          },
          {
            label: "Event Decision Engine",
            sub: "signals module",
            icon: "worker",
            detail: "Worker reads order data, joins COGS from DynamoDB, calculates RTO risk score, and applies COD confirmation rules — decides which CAPI event to fire and what value to send.",
          },
          {
            label: "RTO Risk Scoring",
            icon: "validate",
            detail: "Scores the order by pincode history, customer flags, payment mode, and order value band. Calculates expected_profit = max(1, P_deliv × (1 − r) − L_rto × r) — never sends ≤₹0 value to Meta.",
          },
          {
            label: "Transactional Outbox",
            sub: "capi_events table",
            icon: "db",
            detail: "CAPI event written atomically to PostgreSQL outbox with status=pending. If worker crashes here, the event is never lost — it stays pending until picked up.",
          },
          {
            label: "capi-send Queue",
            sub: "BullMQ + exponential backoff",
            icon: "queue",
            detail: "BullMQ picks up pending outbox events. Redis Token Bucket rate limiter enforces Meta's API limits. Exponential backoff (1s→1h) on failures. Events >6 days old auto-marked dead.",
          },
          {
            label: "Meta Conversions API",
            sub: "SHA-256 hashed PII",
            icon: "api",
            detail: "Validated event sent to Meta with SHA-256 hashed customer PII, deduplicated via unique event_id — QualifiedPurchase, PrepaidPurchase, OrderDelivered, OrderRTO, or OrderCancelled.",
          },
          {
            label: "Real-time SSE Dashboard",
            sub: "Redis Pub/Sub → SSE",
            icon: "dashboard",
            detail: "Event status updates published to Redis channel, consumed by SSE endpoint, streamed live to ProfitFirst frontend — zero polling needed.",
          },
        ],
      },
      {
        title: "6-Step Atomic Campaign Launcher",
        description: "Campaigns are created PAUSED, verified step-by-step, then activated — with full rollback on failure.",
        stages: [
          {
            label: "Business User",
            icon: "user",
            detail: "Business owner selects a goal template (Higher Real ROAS, Max Net Profit, Max Prepaid Orders, Max Delivery Rate) and configures audience and budget.",
          },
          {
            label: "Pre-publish Guards",
            icon: "validate",
            detail: "Blocks launch if: Meta token unhealthy, no 24h CAPI flow detected, exclusion audiences missing, or creative specs invalid. Zero failed launches reach Meta.",
          },
          {
            label: "Create Campaign (PAUSED)",
            icon: "process",
            detail: "Campaign, ad sets, and ads created in PAUSED state via Meta Marketing API — nothing goes live yet.",
          },
          {
            label: "Step-by-step Verification",
            icon: "validate",
            detail: "Each entity (campaign → ad set → ad → creative) verified after creation. Any failure triggers full rollback — all created entities deleted from Meta.",
          },
          {
            label: "Switch ACTIVE",
            icon: "event",
            detail: "Only after all steps verified successfully does the campaign switch to ACTIVE — atomic, no partial live states.",
          },
          {
            label: "Real-time Progress via SSE",
            icon: "dashboard",
            detail: "Each launch step streamed live to the frontend via Server-Sent Events — business owner sees exact progress without polling.",
          },
        ],
      },
      {
        title: "Meta Conversions API (CAPI) — original v1",
        description: "Server-side conversion events, independent of browser-based tracking.",
        stages: [
          {
            label: "Storefront Event",
            icon: "event",
            detail: "A shopper action happens on the storefront — a view, an add-to-cart, a purchase.",
          },
          {
            label: "Server-side Event Collection",
            icon: "collect",
            detail: "The event is captured on the server, independent of browser-based tracking restrictions.",
          },
          {
            label: "Event Validation",
            icon: "validate",
            detail: "Events are validated before being forwarded, so the ad platform receives clean signals.",
          },
          {
            label: "Meta Conversions API",
            icon: "api",
            detail: "Validated events are sent to Meta server-to-server, alongside — not instead of — browser pixels.",
          },
          {
            label: "Conversion Reporting",
            icon: "report",
            detail: "Conversions are attributed and reported in campaign performance.",
          },
        ],
      },
    ],
    journeys: [
      {
        title: "Advertiser journey",
        description: "From connecting a Meta account to profit-aware campaign optimization.",
        stages: [
          {
            label: "Connects Meta account",
            icon: "user",
            detail: "OAuth 2.0 flow — KMS-encrypted token stored in PostgreSQL, never exposed to frontend.",
          },
          {
            label: "CAPI goes live",
            icon: "api",
            detail: "Test event code verified in QA mode → brand switched to live CAPI mode. EMQ score >= 7 confirmed before going live.",
          },
          {
            label: "Orders flow in",
            icon: "event",
            detail: "Shopify webhooks arrive, COD confirmations detected, RTO risk scored, expected profit calculated.",
          },
          {
            label: "Qualified signals sent",
            icon: "collect",
            detail: "5 custom CAPI events sent to Meta with real profit values — better signals than standard purchase events.",
          },
          {
            label: "Campaign launched",
            icon: "process",
            detail: "6-step atomic launcher creates campaign PAUSED, verifies all steps, then activates — zero partial failures.",
          },
          {
            label: "Performance monitored",
            icon: "dashboard",
            detail: "Real ROAS, POAS, spend, and profit-aware insights surfaced in the dashboard.",
          },
        ],
      },
    ],
    narrative: {
      title: "From a Dashboard to a Full Ads Engine",
      paragraphs: [
        "Ads Manager started as a campaign launch dashboard — one click instead of a manual sequence across Meta's ad platform. But standard purchase events tell Meta very little: they don't distinguish a prepaid order that will deliver from a COD order that will RTO, and they carry no real profit information.",
        "The Meta Ads Engine was built to fix that. It's a completely separate NestJS microservice — its own EC2 instance, its own PostgreSQL database with monthly-partitioned tables, its own BullMQ queue system. The separation was deliberate: the main Profit First backend processes millions of commerce records; the ads engine has different throughput characteristics and needed isolated failure modes.",
        "The five custom CAPI events — QualifiedPurchase, PrepaidPurchase, OrderDelivered, OrderRTO, OrderCancelled — tell Meta exactly what happened to each order. The expected profit formula (max(1, P_deliv × (1 − r) − L_rto × r)) ensures Meta's value optimization algorithm sees real business outcomes, not just transaction amounts. Events older than 6 days are automatically dead-marked before Meta rejects them.",
        "The Transactional Outbox pattern means no event is ever lost: a CAPI event is written to the database atomically with the order state, then processed by BullMQ workers. If the server restarts mid-processing, the event stays pending until it's picked up again — not silently dropped.",
      ],
    },
    decisions: [
      {
        title: "Separate microservice, not a module",
        detail: "The ads engine runs on its own EC2 instance with its own database and queue system — isolated failure modes, independent deployments, and no resource contention with the main Profit First backend.",
      },
      {
        title: "Transactional Outbox for CAPI events",
        detail: "CAPI events are written to PostgreSQL atomically with order state before any network call to Meta — a server crash or queue failure never silently drops a conversion event.",
      },
      {
        title: "5 custom events over standard Purchase",
        detail: "Standard Purchase doesn't distinguish COD confirmations from RTO-prone orders. Five custom events (QualifiedPurchase, PrepaidPurchase, OrderDelivered, OrderRTO, OrderCancelled) give Meta's algorithm real signal quality.",
      },
      {
        title: "PAUSED-first campaign publishing",
        detail: "Every campaign is created PAUSED with step-by-step verification and full rollback on failure — no partial live states, no orphaned ad entities on Meta.",
      },
      {
        title: "KMS envelope encryption for tokens",
        detail: "Meta and Shopify access tokens are KMS-encrypted before storage — never exposed in API responses via Prisma select projections.",
      },
      {
        title: "Redis Token Bucket rate limiter",
        detail: "A Redis-backed token bucket enforces Meta's CAPI rate limits with Grafana alerts at 75% capacity — the queue backs up gracefully instead of hitting 429s.",
      },
    ],
    stack: [
      "NestJS",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "BullMQ",
      "AWS EC2",
      "AWS RDS",
      "AWS SQS",
      "AWS KMS",
      "Docker",
      "Meta Ads API",
      "Meta Conversions API",
      "React.js",
    ],
    challenges: [
      {
        challenge: "Standard purchase events give Meta no signal about order quality or real profit.",
        solution: "5 custom CAPI events with RTO risk scoring and expected profit calculation — Meta's algorithm gets real business outcomes, not just transaction amounts.",
      },
      {
        challenge: "CAPI events must never be lost on server restart or queue failure.",
        solution: "Transactional Outbox pattern — events written to PostgreSQL atomically with order state, picked up by BullMQ workers with exponential backoff and a dead-letter queue.",
      },
      {
        challenge: "One brand's sale-day spike shouldn't block other brands' campaign events.",
        solution: "6 isolated BullMQ queues with per-brand concurrency limits — each brand's workload is independently throttled.",
      },
      {
        challenge: "Campaign launches are multi-step and must not leave partial live states on Meta.",
        solution: "PAUSED-first publishing with step-by-step verification and full rollback — nothing goes live until every step is confirmed.",
      },
    ],
    results: [
      {
        value: "5",
        label: "custom CAPI events in production",
        note: "QualifiedPurchase, PrepaidPurchase, OrderDelivered, OrderRTO, OrderCancelled — all live and sending profit-aware signals to Meta.",
      },
      {
        value: "6",
        label: "isolated BullMQ queues",
        note: "webhooks-ingest, events-decide, capi-send, audience-sync, meta-publish, insights-pull — per-brand concurrency limits, exponential backoff, dead-letter queue.",
      },
      {
        value: "0",
        label: "lost CAPI events on failure",
        note: "Transactional Outbox pattern ensures every event is persisted before any network call — server restarts and queue failures never silently drop conversion events.",
      },
    ],
    relatedCapabilities: ["Backend Architecture", "Event-Driven Architecture", "AWS Infrastructure"],
  },
  {
    id: "see-before-buy",
    slug: "/projects/see-before-buy",
    name: "See Before Buy",
    kind: "AI-Powered Virtual Try-On (Shopify App)",
    tagline: "Let shoppers visualize products on themselves before they commit.",
    positioning:
      "A standalone Shopify app that gives shoppers AI-generated product previews — reducing purchase hesitation and returns without a heavyweight AR implementation.",
    accent: "cyan",
    links: [{ label: "Shopify App Store listing", url: "https://apps.shopify.com/see-before-buy-ai-full" }],
    media: {
      alt: "See Before Buy — AI virtual try-on Shopify app",
      caption: "See Before Buy — product visualization experience in the Shopify storefront.",
      src: "/see-before-buy.png",
    },
    context:
      "E-commerce shoppers buy products they can't physically try — clothing, accessories, home decor — which results in hesitation at checkout and high return rates after delivery.",
    problem:
      "Merchants needed a way to let shoppers visualize products on themselves before purchasing, without building a full camera-based AR system.",
    myRole:
      "I built the product visualization functionality and the scalable AWS image-processing pipelines behind it.",
    contributions: [
      "Built product visualization functionality.",
      "Developed scalable AWS image-processing pipelines.",
      "Worked with S3, EC2, and SQS.",
      "Used asynchronous processing for image workflows.",
      "Worked on the product preview experience for e-commerce merchants.",
    ],
    architectures: [
      {
        title: "Image-processing pipeline",
        description:
          "Every preview image travels the same reliable asynchronous path.",
        stages: [
          {
            label: "Customer Upload · Product Selection",
            icon: "image",
            detail:
              "A customer uploads a photo or selects a product to visualize.",
          },
          {
            label: "Image Request",
            icon: "config",
            detail:
              "A preview request is created and handed to the processing pipeline.",
          },
          {
            label: "AWS S3",
            sub: "Object storage",
            icon: "s3",
            detail:
              "Source and generated images are stored durably in S3.",
          },
          {
            label: "SQS Queue",
            sub: "Buffer",
            icon: "queue",
            detail:
              "Requests are queued so bursts of shopper activity never overload processing.",
          },
          {
            label: "Image Processing Worker · EC2",
            icon: "ec2",
            detail:
              "EC2 workers pull requests and run the AI visualization stages asynchronously.",
          },
          {
            label: "Processed Image",
            icon: "image",
            detail:
              "The generated preview image is written back to storage.",
          },
          {
            label: "Product Preview Experience",
            icon: "preview",
            detail:
              "The shopper sees the product preview in the storefront experience.",
          },
        ],
      },
    ],
    journeys: [
      {
        title: "Shopper journey",
        description:
          "From a product page visit to a confident purchase decision.",
        stages: [
          {
            label: "Opens the product page",
            icon: "preview",
            detail: "A shopper browses the merchant's Shopify storefront.",
          },
          {
            label: "Selects a product",
            icon: "image",
            detail: "The shopper picks a product they're considering.",
          },
          {
            label: "Clicks Virtual Try-On",
            icon: "event",
            detail: "The React-based storefront widget opens the try-on experience.",
          },
          {
            label: "Uploads a photo",
            icon: "image",
            detail: "The shopper uploads their photograph for the visualization.",
          },
          {
            label: "Submits the request",
            icon: "config",
            detail: "The backend receives the image-processing request.",
          },
          {
            label: "Processing state",
            icon: "worker",
            detail:
              "The request moves through the queue-based AWS infrastructure — the shopper sees progress, not a hang.",
          },
          {
            label: "Views the generated preview",
            icon: "image",
            detail: "The AI-generated product preview is delivered to the shopper.",
          },
          {
            label: "Continues shopping",
            icon: "user",
            detail: "With more confidence in the product, the shopper continues the journey.",
          },
        ],
      },
      {
        title: "Merchant setup journey",
        description: "What a merchant does to bring the widget into their storefront.",
        stages: [
          {
            label: "Installs the app",
            icon: "user",
            detail: "The merchant installs See Before Buy from the Shopify App Store.",
          },
          {
            label: "Configures the widget",
            icon: "config",
            detail: "The product visualization experience is configured for their catalog.",
          },
          {
            label: "Customizes appearance",
            icon: "process",
            detail: "The widget's look and feel is adjusted to match the storefront.",
          },
          {
            label: "Enables on the storefront",
            icon: "event",
            detail: "The React-based widget goes live inside the Shopify storefront.",
          },
          {
            label: "Monitors usage",
            icon: "report",
            detail: "Application usage is monitored from the merchant side.",
          },
        ],
      },
    ],
    decisions: [
      {
        title: "Asynchronous image workflows",
        detail:
          "Image generation is queued and processed by workers on EC2, because a shopper should never wait on a synchronous HTTP call for a GPU-bound task.",
      },
      {
        title: "S3 as the pipeline's spine",
        detail:
          "Every stage reads and writes through S3, so the pipeline is restartable and artifacts are durable.",
      },
      {
        title: "AI-generated previews, honestly framed",
        detail:
          "The product is based on AI-generated visual previews — not camera-based AR — and is presented as exactly that.",
      },
    ],
    stack: ["AWS S3", "AWS EC2", "AWS SQS", "AI image processing", "Shopify", "React.js"],
    challenges: [
      {
        challenge: "Image generation is slow enough that shoppers can't wait synchronously.",
        solution:
          "Requests are queued through SQS and processed asynchronously by EC2 workers, with the storefront showing the preview as soon as it lands.",
      },
      {
        challenge: "Bursts of shopper activity could overwhelm a fixed processing capacity.",
        solution:
          "The queue decouples demand from processing capacity and smooths traffic through the pipeline.",
      },
    ],
    results: [
      {
        value: "8%",
        label: "reported increase in merchant conversion rates",
        note: "Reported project outcome, alongside reduced returns. Presented as a reported figure — the underlying measurement is not available to me to verify here.",
      },
      {
        value: "↓ returns",
        label: "reported reduction in returns",
        note: "Reported alongside the conversion lift; the reduction is a reported outcome, not a benchmark I measured.",
      },
    ],
    relatedCapabilities: ["AWS Infrastructure", "Event-Driven Architecture", "Product & Full Stack Development"],
  },
  {
    id: "whatsapp-automation",
    slug: "/projects/whatsapp-automation",
    name: "WAutomation",
    kind: "Revenue-Oriented WhatsApp Automation",
    tagline: "Turn Shopify events into revenue — through WhatsApp conversations.",
    positioning:
      "A revenue-oriented WhatsApp automation platform that integrates deeply with Shopify — automated abandoned cart recovery, order communication, customer retargeting, and AI-powered support, all triggered by real storefront events.",
    accent: "warm",
    links: [{ label: "Visit product", url: "https://www.wautomation.shop/" }],
    media: {
      alt: "WAutomation — WhatsApp automation platform",
      caption: "WAutomation — revenue-oriented WhatsApp automation for Shopify merchants.",
      src: "/wautomation.png",
    },
    context:
      "Abandoned carts, order questions and follow-ups demand personal, timely communication that no support team can scale by hand.",
    problem:
      "Merchants needed customer communication that responds to storefront events automatically — recovery flows, retargeting and support — without manual effort.",
    myRole:
      "I built the automated messaging pipelines, the Shopify integration layer, and the customer recovery and retargeting workflows.",
    contributions: [
      "Built automated messaging pipelines triggered by real Shopify events — abandoned carts, order confirmations, shipping updates, and post-purchase follow-ups.",
      "Integrated deeply with Shopify APIs and webhooks to capture customer context (cart contents, order history, customer tier) so messages are relevant, not generic.",
      "Developed revenue-focused automation workflows: abandoned cart recovery sequences, retargeting flows, and upsell/cross-sell triggers based on purchase behavior.",
      "Built AI-powered support flows that resolve common customer queries automatically — order status, return requests, product questions — without manual agent involvement.",
      "Implemented rule-based campaign builder allowing merchants to define trigger conditions, message timing, and follow-up sequences without writing code.",
    ],
    architectures: [
      {
        title: "Trigger-to-recovery messaging workflow",
        description:
          "How a storefront event becomes a well-timed customer conversation.",
        stages: [
          {
            label: "Shopify Event",
            icon: "event",
            detail:
              "A storefront event occurs — an abandoned checkout, an order, a status change.",
          },
          {
            label: "Webhook Receiver",
            icon: "webhook",
            detail:
              "Shopify webhooks are received and verified at the platform boundary.",
          },
          {
            label: "Event Processing",
            icon: "process",
            detail:
              "Events are processed and matched to the automation rules that apply.",
          },
          {
            label: "Customer Context",
            icon: "context",
            detail:
              "Order, cart and customer history are assembled so messages are relevant, not generic.",
          },
          {
            label: "Automation Rules",
            icon: "rules",
            detail:
              "Rule-based workflows decide whether, when and what to send.",
          },
          {
            label: "WhatsApp Messaging",
            icon: "message",
            detail:
              "Messages are delivered through the WhatsApp messaging pipeline.",
          },
          {
            label: "Customer Response",
            icon: "response",
            detail:
              "Customer replies are captured and can drive the next step of the flow.",
          },
          {
            label: "Recovery / Follow-up Workflow",
            icon: "rules",
            detail:
              "Responses feed recovery and follow-up workflows — reminders, answers, retargeting.",
          },
        ],
      },
    ],
    decisions: [
      {
        title: "Event-driven messaging, not scheduled blasts",
        detail:
          "Messages are triggered by verified Shopify webhooks and assembled with real customer context, so communication lands when it is actually relevant.",
      },
      {
        title: "Customer context before content",
        detail:
          "Every workflow stage has access to order, cart and history context — recovery flows reference what the customer actually did.",
      },
      {
        title: "Recovery as a workflow, not a single message",
        detail:
          "Customer responses feed follow-up stages, so a conversation can continue instead of ending at one notification.",
      },
    ],
    stack: ["Node.js", "Shopify APIs", "Webhooks", "WhatsApp messaging", "Automation workflows", "Background processing"],
    challenges: [
      {
        challenge: "Manual customer follow-up doesn't scale and is inconsistent.",
        solution:
          "Automated, trigger-based messaging pipelines with customer context handle recovery and retargeting without manual effort.",
      },
      {
        challenge: "Generic blasts train customers to ignore messages.",
        solution:
          "Context-aware rules built from real customer activity keep messages relevant to what the customer actually did.",
      },
    ],
    results: [
      {
        value: "80%",
        label: "of support queries resolved",
        note: "Reported product figure, referring to the share of support queries handled through automated resolution — not an overall satisfaction score.",
      },
    ],
    relatedCapabilities: ["Backend Architecture", "Event-Driven Architecture", "AI & Automation"],
  },
];

export interface OtherProject {
  name: string;
  url?: string;
  description: string;
  category: "E-commerce" | "Web App" | "Mobile App" | "Experiment";
  stack: string[];
  contribution: string;
  media?: { src: string; alt: string };
}

// Populated only from real, supplied projects — never seeded with invented entries.
export const otherProjects: OtherProject[] = [
  {
    name: "Profit First Mobile App",
    url: "#",
    description:
      "A React Native executive app for Profit First — giving business owners real-time access to net profit, revenue summaries, and business performance on Android and iOS. The same financial data from the SaaS platform, in your pocket.",
    category: "Mobile App",
    stack: ["React Native", "Node.js", "AWS", "TypeScript"],
    contribution:
      "Built the full mobile application from scratch — React Native frontend, Node.js backend APIs, and AWS infrastructure. Supports both Android and iOS.",
  },
  {
    name: "Multi-Store Shopify Product & Collection Cloner",
    url: "https://shopify-product-cloner-lake.vercel.app",
    description:
      "A full-stack internal tool that clones products and collections from any public Shopify store into OAuth-connected target stores — zero data loss, duplicate prevention, and checkpoint/resume on token expiry. Built to solve a real agency pain point: migrating 500–5,000 products with 50+ variants without manual CSV breakage.",
    category: "Web App",
    stack: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "Prisma", "Shopify GraphQL API", "OAuth 2.0"],
    contribution:
      "Personal project — designed and built end to end. Fetch-first snapshot pipeline, idempotent GraphQL uploads, exponential backoff on rate limits, DB-backed job queue with resume support, and HMAC-SHA256 OAuth verification.",
  },
];

export const otherProjectCategories = [
  "All",
  "E-commerce",
  "Web App",
  "Mobile App",
  "Experiment",
] as const;

export function getProject(slug: string): FeaturedProject | undefined {
  return featuredProjects.find((p) => p.slug === slug);
}
