import type { ColonyNode, ColonyConnection, FeatureTrail } from "./types";

// ─── Nodes ───────────────────────────────────────────────────────────────────
// Positions are normalised 0..1 (mapped to canvas at render time)

export const NODES: ColonyNode[] = [
  // ══════════════════════════════════════════════════════════════════════════
  // EXTERNAL ACTORS (y -0.04 – -0.01) — outside system boundary
  // ══════════════════════════════════════════════════════════════════════════
  { id: "ext-web-users",    label: "Web Users",            kind: "external", x: 0.30, y: -0.03, layers: ["architecture", "api"],              owner: "External",  size: 1.2, description: "End users accessing the platform via desktop/laptop browsers" },
  { id: "ext-mobile-users", label: "Mobile Users",         kind: "external", x: 0.70, y: -0.03, layers: ["architecture", "api"],              owner: "External",  size: 1.2, description: "Native iOS/Android app users and mobile web visitors" },
  { id: "ext-partners",     label: "Partner APIs",         kind: "external", x: 0.10, y: -0.02, layers: ["architecture", "api"],              owner: "External",  description: "B2B partner integrations consuming public APIs" },
  { id: "ext-webhooks",     label: "Webhooks",             kind: "external", x: 0.90, y: -0.02, layers: ["architecture", "api", "events"],    owner: "External",  description: "Outbound webhook delivery to merchant/partner endpoints" },

  // ══════════════════════════════════════════════════════════════════════════
  // PRESENTATION LAYER — Micro-frontends (y 0.03 – 0.15)
  // ══════════════════════════════════════════════════════════════════════════
  { id: "shell",           label: "App Shell",            kind: "microfrontend", x: 0.50, y: 0.03, layers: ["architecture", "api", "ownership"], owner: "Platform",        size: 1.4, description: "Root container orchestrating micro-frontend composition via Module Federation" },
  { id: "checkout-mfe",    label: "Checkout MFE",         kind: "microfrontend", x: 0.12, y: 0.07, layers: ["architecture", "api", "ownership"], owner: "Commerce", description: "Multi-step checkout flow with cart summary, address, and payment steps" },
  { id: "catalog-mfe",     label: "Catalog MFE",          kind: "microfrontend", x: 0.30, y: 0.10, layers: ["architecture", "api", "ownership"], owner: "Commerce", description: "Product listing pages with filtering, sorting, and category navigation" },
  { id: "pricing-mfe",     label: "Pricing MFE",          kind: "microfrontend", x: 0.70, y: 0.10, layers: ["architecture", "api", "ownership"], owner: "Commerce", description: "Dynamic pricing display with tier-based and promotional pricing rules" },
  { id: "account-mfe",     label: "Account MFE",          kind: "microfrontend", x: 0.88, y: 0.07, layers: ["architecture", "api", "ownership"], owner: "Identity", description: "User profile management, security settings, and order history" },
  { id: "admin-mfe",       label: "Admin Panel",          kind: "microfrontend", x: 0.96, y: 0.03, layers: ["architecture", "ownership"],        owner: "Internal Tools", description: "Internal dashboard for content management, user moderation, and analytics" },
  { id: "marketing-mfe",   label: "Marketing MFE",        kind: "microfrontend", x: 0.04, y: 0.03, layers: ["architecture", "api", "ownership"], owner: "Growth", description: "Landing pages, A/B test variants, and campaign-specific UI components" },
  { id: "support-mfe",     label: "Support MFE",          kind: "microfrontend", x: 0.04, y: 0.14, layers: ["architecture", "api", "ownership"], owner: "Support", description: "Help center, live chat widget, and ticket submission forms" },
  { id: "onboarding-mfe",  label: "Onboarding MFE",       kind: "microfrontend", x: 0.96, y: 0.14, layers: ["architecture", "api", "ownership"], owner: "Growth", description: "Step-by-step user onboarding wizard with progress tracking" },
  { id: "search-mfe",      label: "Search MFE",           kind: "microfrontend", x: 0.50, y: 0.13, layers: ["architecture", "api", "ownership"], owner: "Discovery", description: "Instant search bar with autocomplete, filters, and faceted results" },

  // ══════════════════════════════════════════════════════════════════════════
  // GATEWAY LAYER (y ~0.21)
  // ══════════════════════════════════════════════════════════════════════════
  { id: "api-gateway",     label: "API Gateway",          kind: "service", x: 0.50, y: 0.21, layers: ["architecture", "api"],              owner: "Platform", size: 1.5, description: "Central ingress point handling auth, rate limiting, and request routing" },
  { id: "bff-web",         label: "BFF Web",              kind: "service", x: 0.30, y: 0.21, layers: ["architecture", "api"],              owner: "Platform", description: "Backend-for-Frontend aggregating data for desktop/web clients" },
  { id: "bff-mobile",      label: "BFF Mobile",           kind: "service", x: 0.70, y: 0.21, layers: ["architecture", "api"],              owner: "Platform", description: "Optimized BFF for mobile apps with reduced payload sizes" },

  // ══════════════════════════════════════════════════════════════════════════
  // CORE SERVICES (y 0.28 – 0.55)
  // ══════════════════════════════════════════════════════════════════════════
  { id: "auth-svc",        label: "Auth Service",         kind: "service", x: 0.08, y: 0.29, layers: ["architecture", "api", "ownership"], owner: "Identity", description: "OAuth 2.0 / OIDC provider handling SSO, MFA, and token lifecycle" },
  { id: "user-svc",        label: "User Service",         kind: "service", x: 0.22, y: 0.29, layers: ["architecture", "api", "ownership"], owner: "Identity", description: "User profile CRUD, preferences, and consent management" },
  { id: "order-svc",       label: "Order Service",        kind: "service", x: 0.26, y: 0.38, layers: ["architecture", "api", "events", "ownership"], owner: "Commerce", description: "Order lifecycle management: creation, fulfillment, returns, and refunds" },
  { id: "cart-svc",        label: "Cart Service",         kind: "service", x: 0.12, y: 0.40, layers: ["architecture", "api", "ownership"], owner: "Commerce", description: "Session-based and persistent cart with merge and expiry logic" },
  { id: "pricing-svc",     label: "Pricing Engine",       kind: "service", x: 0.64, y: 0.30, layers: ["architecture", "api", "ownership"], owner: "Commerce", description: "Rule-based pricing engine with tiered, bulk, and geo-based strategies" },
  { id: "catalog-svc",     label: "Catalog Service",      kind: "service", x: 0.46, y: 0.32, layers: ["architecture", "api", "ownership"], owner: "Commerce", description: "Product catalog with variants, categories, and rich attribute management" },
  { id: "search-svc",      label: "Search Service",       kind: "service", x: 0.50, y: 0.44, layers: ["architecture", "api", "ownership"], owner: "Discovery", description: "Elasticsearch-powered full-text search with relevance tuning and synonyms" },
  { id: "inventory-svc",   label: "Inventory Svc",        kind: "service", x: 0.60, y: 0.46, layers: ["architecture", "api", "events"],    owner: "Supply Chain", description: "Real-time stock tracking across warehouses with reservation support" },
  { id: "shipping-svc",    label: "Shipping Svc",         kind: "service", x: 0.36, y: 0.48, layers: ["architecture", "api", "events", "ownership"], owner: "Logistics", description: "Carrier integration, label generation, and shipment tracking" },
  { id: "payment-svc",     label: "Payment Svc",          kind: "service", x: 0.10, y: 0.52, layers: ["architecture", "api"],              owner: "Payments", description: "PCI-compliant payment processing with Stripe, Adyen, and PayPal" },
  { id: "billing-svc",     label: "Billing Svc",          kind: "service", x: 0.24, y: 0.52, layers: ["architecture", "api", "ownership"], owner: "Payments", description: "Invoice generation, subscription billing, and revenue recognition" },
  { id: "notif-svc",       label: "Notification Svc",     kind: "service", x: 0.84, y: 0.32, layers: ["architecture", "events", "ownership"], owner: "Engagement", description: "Multi-channel notification routing: email, SMS, push, and in-app" },
  { id: "email-svc",       label: "Email Svc",            kind: "service", x: 0.94, y: 0.42, layers: ["architecture", "events", "ownership"], owner: "Engagement", description: "Transactional and marketing email delivery via SendGrid/SES" },
  { id: "sms-svc",         label: "SMS Svc",              kind: "service", x: 0.94, y: 0.30, layers: ["architecture", "events"],           owner: "Engagement", description: "SMS delivery via Twilio with template management and opt-out handling" },
  { id: "review-svc",      label: "Review Svc",           kind: "service", x: 0.76, y: 0.40, layers: ["architecture", "api", "ownership"], owner: "Commerce", description: "Product reviews and ratings with moderation and spam detection" },
  { id: "recommend-svc",   label: "Recommend Svc",        kind: "service", x: 0.78, y: 0.28, layers: ["architecture", "api"],              owner: "Discovery", description: "ML-powered recommendation engine using collaborative filtering" },
  { id: "loyalty-svc",     label: "Loyalty Svc",          kind: "service", x: 0.04, y: 0.44, layers: ["architecture", "api", "ownership"], owner: "Growth", description: "Points accrual, tier management, and reward redemption system" },
  { id: "promo-svc",       label: "Promotions Svc",       kind: "service", x: 0.40, y: 0.28, layers: ["architecture", "api", "ownership"], owner: "Growth", description: "Coupon codes, flash sales, and rule-based promotional campaigns" },
  { id: "config-svc",      label: "Config Svc",           kind: "service", x: 0.82, y: 0.48, layers: ["architecture", "api"],              owner: "Platform", description: "Centralized configuration management with hot-reload support" },
  { id: "feature-flag-svc",label: "Feature Flags",        kind: "service", x: 0.92, y: 0.52, layers: ["architecture", "api"],              owner: "Platform", description: "Feature toggle service for gradual rollouts and A/B experiments" },
  { id: "audit-svc",       label: "Audit Svc",            kind: "service", x: 0.70, y: 0.52, layers: ["architecture", "events"],           owner: "Compliance", description: "Immutable audit trail for compliance, SOC 2, and GDPR requirements" },
  { id: "fraud-svc",       label: "Fraud Detect",         kind: "service", x: 0.04, y: 0.56, layers: ["architecture", "events", "api"],    owner: "Risk", description: "Real-time fraud scoring using ML models and rule-based heuristics" },
  { id: "rate-limiter",    label: "Rate Limiter",         kind: "service", x: 0.50, y: 0.26, layers: ["architecture", "api"],              owner: "Platform", description: "Token-bucket rate limiting per client/IP — 1000 req/min default, 100 req/min for auth" },
  { id: "cqrs-read",       label: "CQRS Read Model",      kind: "service", x: 0.38, y: 0.42, layers: ["architecture", "api", "events"],   owner: "Commerce", description: "Materialized read projections for order history, denormalized for fast query access" },

  // ══════════════════════════════════════════════════════════════════════════
  // EXTERNAL INTEGRATIONS (positioned at edges, y varies)
  // ══════════════════════════════════════════════════════════════════════════
  { id: "ext-stripe",      label: "Stripe",               kind: "external", x: 0.04, y: 0.64, layers: ["architecture", "api"],              owner: "External",  description: "Stripe payment gateway — card processing, 3D Secure, and payout management" },
  { id: "ext-sendgrid",    label: "SendGrid",             kind: "external", x: 0.96, y: 0.54, layers: ["architecture", "events"],           owner: "External",  description: "SendGrid / AWS SES — transactional email delivery with 99.9% deliverability SLA" },
  { id: "ext-twilio",      label: "Twilio",               kind: "external", x: 0.96, y: 0.38, layers: ["architecture", "events"],           owner: "External",  description: "Twilio Programmable SMS — delivery, number management, and compliance" },
  { id: "ext-shipping",    label: "Carrier APIs",         kind: "external", x: 0.22, y: 0.56, layers: ["architecture", "api"],              owner: "External",  description: "FedEx, UPS, DHL — rate calculation, label generation, and tracking webhooks" },
  { id: "ext-cdn",         label: "CDN Edge",             kind: "external", x: 0.88, y: 0.14, layers: ["architecture"],                     owner: "External",  description: "CloudFront/Fastly — 200+ global edge locations, sub-50ms TTFB" },

  // Edge / Ingress (y ~0.17)
  { id: "waf",             label: "WAF",                  kind: "infrastructure", x: 0.36, y: 0.17, layers: ["architecture", "api"],              owner: "Security",  description: "Web Application Firewall — OWASP Top 10 protection, bot mitigation, and geo-blocking" },
  { id: "load-balancer",   label: "Load Balancer",        kind: "infrastructure", x: 0.64, y: 0.17, layers: ["architecture", "api"],              owner: "Platform",  description: "L7 load balancer with SSL termination, health checks, and weighted routing" },

  // Cross-cutting services (y ~0.56–0.58)
  { id: "service-mesh",    label: "Service Mesh",         kind: "infrastructure", x: 0.50, y: 0.56, layers: ["architecture", "api"],              owner: "Platform",  size: 1.2, description: "Istio/Envoy sidecar mesh — mTLS, retries, circuit breaking, and traffic shaping" },
  { id: "service-registry",label: "Service Registry",     kind: "infrastructure", x: 0.38, y: 0.56, layers: ["architecture", "api"],              owner: "Platform",  description: "Consul-based service discovery with health checking and DNS interface" },
  { id: "secret-manager",  label: "Secret Manager",       kind: "infrastructure", x: 0.18, y: 0.58, layers: ["architecture"],                    owner: "Security",  description: "HashiCorp Vault — dynamic secrets, PKI, and encryption-as-a-service" },

  // Event infrastructure additions (y ~0.60–0.66)
  { id: "schema-registry", label: "Schema Registry",      kind: "infrastructure", x: 0.28, y: 0.64, layers: ["architecture", "events"],           owner: "Platform",  description: "Confluent Schema Registry — Avro/Protobuf schema versioning and compatibility checks" },
  { id: "dlq",             label: "Dead Letter Q",        kind: "event-bus",      x: 0.50, y: 0.68, layers: ["architecture", "events"],           owner: "Platform",  description: "Dead-letter queue for failed event processing with retry policies and alerting" },

  // ══════════════════════════════════════════════════════════════════════════
  // EVENT INFRASTRUCTURE (y 0.60 – 0.66)
  // ══════════════════════════════════════════════════════════════════════════
  { id: "event-bus",       label: "Kafka Bus",            kind: "event-bus", x: 0.40, y: 0.62, layers: ["architecture", "events"], owner: "Platform", size: 1.4, description: "Apache Kafka cluster handling 50K+ events/sec across 120 topics" },
  { id: "event-bus-2",     label: "SQS Bus",              kind: "event-bus", x: 0.60, y: 0.64, layers: ["architecture", "events"], owner: "Platform", size: 1.1, description: "AWS SQS queues for async job processing and dead-letter handling" },
  { id: "analytics-svc",   label: "Analytics Eng",        kind: "service",   x: 0.80, y: 0.62, layers: ["architecture", "events"], owner: "Data", description: "Event ingestion and transformation pipeline feeding BI dashboards" },
  { id: "etl-svc",         label: "ETL Pipeline",         kind: "service",   x: 0.92, y: 0.64, layers: ["architecture", "events"], owner: "Data", description: "Batch and streaming ETL jobs syncing data to the analytics warehouse" },

  // ══════════════════════════════════════════════════════════════════════════
  // OBSERVABILITY LAYER (y 0.94 – 0.98) — bottom of data layer
  // ══════════════════════════════════════════════════════════════════════════
  { id: "monitoring",      label: "Monitoring",           kind: "infrastructure", x: 0.10, y: 0.94, layers: ["architecture"],                    owner: "Platform",  description: "Prometheus + Grafana — metrics collection, dashboards, and SLA alerting" },
  { id: "tracing",         label: "Dist. Tracing",        kind: "infrastructure", x: 0.24, y: 0.96, layers: ["architecture"],                    owner: "Platform",  description: "Jaeger/OpenTelemetry — distributed tracing across 60+ services, 99th percentile latency tracking" },
  { id: "log-aggregator",  label: "Log Aggregator",       kind: "infrastructure", x: 0.40, y: 0.98, layers: ["architecture"],                    owner: "Platform",  description: "ELK Stack — centralized logging with structured log parsing and 30-day retention" },
  { id: "object-storage",  label: "Object Storage",       kind: "database",       x: 0.70, y: 0.94, layers: ["architecture"],                    owner: "Platform",  description: "S3-compatible object storage for images, documents, backups, and ML model artifacts" },

  // ══════════════════════════════════════════════════════════════════════════
  // DATA LAYER — Databases & caches (y 0.72 – 0.92)
  // ══════════════════════════════════════════════════════════════════════════
  { id: "orders-db",       label: "Orders DB",            kind: "database", x: 0.24, y: 0.73, layers: ["architecture", "ownership"], owner: "Commerce", description: "PostgreSQL — order records, line items, and fulfillment status" },
  { id: "users-db",        label: "Users DB",             kind: "database", x: 0.10, y: 0.71, layers: ["architecture", "ownership"], owner: "Identity", description: "PostgreSQL — user accounts, credentials, and profile data" },
  { id: "products-db",     label: "Products DB",          kind: "database", x: 0.50, y: 0.75, layers: ["architecture", "ownership"], owner: "Supply Chain", description: "PostgreSQL — product catalog with 2M+ SKUs and variant data" },
  { id: "search-index",    label: "Search Index",         kind: "database", x: 0.42, y: 0.84, layers: ["architecture"],              owner: "Discovery", description: "Elasticsearch cluster with 8 shards for sub-100ms query latency" },
  { id: "events-store",    label: "Event Store",          kind: "database", x: 0.34, y: 0.92, layers: ["architecture", "events"],    owner: "Platform", description: "Append-only event store for event sourcing and replay" },
  { id: "analytics-dw",    label: "Analytics DW",         kind: "database", x: 0.84, y: 0.78, layers: ["architecture"],              owner: "Data", description: "BigQuery data warehouse with 3TB+ of historical analytics data" },
  { id: "cache-redis",     label: "Redis Cache",          kind: "database", x: 0.66, y: 0.72, layers: ["architecture"],              owner: "Platform", description: "Redis cluster for session cache, rate limiting, and pub/sub" },
  { id: "cache-cdn",       label: "CDN Cache",            kind: "database", x: 0.76, y: 0.75, layers: ["architecture"],              owner: "Platform", description: "CloudFront CDN edge cache for static assets and API responses" },
  { id: "billing-db",      label: "Billing DB",           kind: "database", x: 0.16, y: 0.82, layers: ["architecture", "ownership"], owner: "Payments", description: "PostgreSQL — invoices, payment records, and subscription state" },
  { id: "reviews-db",      label: "Reviews DB",           kind: "database", x: 0.60, y: 0.84, layers: ["architecture", "ownership"], owner: "Commerce", description: "MongoDB — product reviews, ratings, and moderation queue" },
  { id: "notif-db",        label: "Notif DB",             kind: "database", x: 0.92, y: 0.78, layers: ["architecture"],              owner: "Engagement", description: "DynamoDB — notification delivery log and user preferences" },
  { id: "loyalty-db",      label: "Loyalty DB",           kind: "database", x: 0.04, y: 0.80, layers: ["architecture", "ownership"], owner: "Growth", description: "PostgreSQL — loyalty points ledger and reward catalog" },
  { id: "config-db",       label: "Config DB",            kind: "database", x: 0.78, y: 0.88, layers: ["architecture"],              owner: "Platform", description: "etcd-backed config store with versioned key-value pairs" },
  { id: "audit-log-db",    label: "Audit Log DB",         kind: "database", x: 0.54, y: 0.92, layers: ["architecture", "events"],    owner: "Compliance", description: "Immutable append-only log for regulatory audit compliance" },
  { id: "session-store",   label: "Session Store",        kind: "database", x: 0.28, y: 0.84, layers: ["architecture"],              owner: "Identity", description: "Redis-backed session store with 24h TTL and sliding expiry" },
];

// ─── Connections ─────────────────────────────────────────────────────────────

export const CONNECTIONS: ColonyConnection[] = [
  // ── MFEs ↔ Shell (bidirectional — Module Federation remotes) ──
  { id: "c1",  from: "checkout-mfe",   to: "shell",        kind: "api",   label: "Module Federation",  layers: ["architecture", "api"], direction: "bi" },
  { id: "c2",  from: "catalog-mfe",    to: "shell",        kind: "api",   label: "Module Federation",  layers: ["architecture", "api"], direction: "bi" },
  { id: "c3",  from: "pricing-mfe",    to: "shell",        kind: "api",   label: "Module Federation",  layers: ["architecture", "api"], direction: "bi" },
  { id: "c4",  from: "account-mfe",    to: "shell",        kind: "api",   label: "Module Federation",  layers: ["architecture", "api"], direction: "bi" },
  { id: "c5",  from: "admin-mfe",      to: "shell",        kind: "api",   label: "Admin API",          layers: ["architecture", "api"], direction: "bi" },
  { id: "c6",  from: "marketing-mfe",  to: "shell",        kind: "api",   label: "Module Federation",  layers: ["architecture", "api"], direction: "bi" },
  { id: "c7",  from: "support-mfe",    to: "shell",        kind: "api",   label: "Module Federation",  layers: ["architecture", "api"], direction: "bi" },
  { id: "c8",  from: "onboarding-mfe", to: "shell",        kind: "api",   label: "Module Federation",  layers: ["architecture", "api"], direction: "bi" },
  { id: "c9",  from: "search-mfe",     to: "shell",        kind: "api",   label: "Module Federation",  layers: ["architecture", "api"], direction: "bi" },

  // ── Shell ↔ Gateways (bidirectional — request/response) ──
  { id: "c10", from: "shell",          to: "api-gateway",  kind: "api",   label: "REST / GraphQL",     layers: ["architecture", "api"], direction: "bi" },
  { id: "c11", from: "shell",          to: "bff-web",      kind: "api",   label: "BFF Queries",        layers: ["architecture", "api"], direction: "bi" },
  { id: "c12", from: "shell",          to: "bff-mobile",   kind: "api",   label: "BFF Queries",        layers: ["architecture", "api"], direction: "bi" },

  // ── Gateway ↔ Core Services (bidirectional — request/response) ──
  { id: "c13", from: "api-gateway",    to: "auth-svc",     kind: "api",   label: "Auth check",         layers: ["architecture", "api"], direction: "bi" },
  { id: "c14", from: "api-gateway",    to: "user-svc",     kind: "api",   label: "User profile",       layers: ["architecture", "api"], direction: "bi" },
  { id: "c15", from: "api-gateway",    to: "order-svc",    kind: "api",   label: "Order API",          layers: ["architecture", "api"], direction: "bi" },
  { id: "c16", from: "api-gateway",    to: "catalog-svc",  kind: "api",   label: "Catalog API",        layers: ["architecture", "api"], direction: "bi" },
  { id: "c17", from: "api-gateway",    to: "pricing-svc",  kind: "api",   label: "Price lookup",       layers: ["architecture", "api"], direction: "bi" },
  { id: "c18", from: "api-gateway",    to: "search-svc",   kind: "api",   label: "Search API",         layers: ["architecture", "api"], direction: "bi" },
  { id: "c19", from: "api-gateway",    to: "cart-svc",     kind: "api",   label: "Cart API",           layers: ["architecture", "api"], direction: "bi" },
  { id: "c20", from: "api-gateway",    to: "review-svc",   kind: "api",   label: "Reviews API",        layers: ["architecture", "api"], direction: "bi" },
  { id: "c21", from: "api-gateway",    to: "recommend-svc",kind: "api",   label: "Recommendations",    layers: ["architecture", "api"], direction: "bi" },
  { id: "c22", from: "api-gateway",    to: "promo-svc",    kind: "api",   label: "Promotions API",     layers: ["architecture", "api"], direction: "bi" },

  // ── BFF ↔ Services (bidirectional — request/response) ──
  { id: "c23", from: "bff-web",        to: "catalog-svc",  kind: "api",   label: "Aggregated catalog", layers: ["architecture", "api"], direction: "bi" },
  { id: "c24", from: "bff-web",        to: "pricing-svc",  kind: "api",   label: "Price bundle",       layers: ["architecture", "api"], direction: "bi" },
  { id: "c25", from: "bff-mobile",     to: "order-svc",    kind: "api",   label: "Mobile orders",      layers: ["architecture", "api"], direction: "bi" },
  { id: "c26", from: "bff-mobile",     to: "notif-svc",    kind: "api",   label: "Push config",        layers: ["architecture", "api"], direction: "bi" },

  // ── Service → Service (uni = fire-and-forget command, bi = request/response) ──
  { id: "c27", from: "order-svc",      to: "payment-svc",  kind: "api",   label: "Process payment",    layers: ["architecture", "api"], direction: "bi" },
  { id: "c28", from: "order-svc",      to: "inventory-svc",kind: "api",   label: "Reserve stock",      layers: ["architecture", "api"], direction: "bi" },
  { id: "c29", from: "order-svc",      to: "shipping-svc", kind: "api",   label: "Create shipment",    layers: ["architecture", "api"], direction: "uni" },
  { id: "c30", from: "order-svc",      to: "billing-svc",  kind: "api",   label: "Generate invoice",   layers: ["architecture", "api"], direction: "uni" },
  { id: "c31", from: "cart-svc",       to: "pricing-svc",  kind: "api",   label: "Apply pricing",      layers: ["architecture", "api"], direction: "bi" },
  { id: "c32", from: "cart-svc",       to: "promo-svc",    kind: "api",   label: "Apply promos",       layers: ["architecture", "api"], direction: "bi" },
  { id: "c33", from: "cart-svc",       to: "inventory-svc",kind: "api",   label: "Check availability", layers: ["architecture", "api"], direction: "bi" },
  { id: "c34", from: "pricing-svc",    to: "inventory-svc",kind: "api",   label: "Stock-based price",  layers: ["architecture", "api"], direction: "bi" },
  { id: "c35", from: "catalog-svc",    to: "search-svc",   kind: "api",   label: "Index products",     layers: ["architecture", "api"], direction: "uni" },
  { id: "c36", from: "catalog-svc",    to: "recommend-svc",kind: "api",   label: "Product vectors",    layers: ["architecture", "api"], direction: "uni" },
  { id: "c37", from: "notif-svc",      to: "email-svc",    kind: "api",   label: "Send email",         layers: ["architecture", "api"], direction: "uni" },
  { id: "c38", from: "notif-svc",      to: "sms-svc",      kind: "api",   label: "Send SMS",           layers: ["architecture", "api"], direction: "uni" },
  { id: "c39", from: "payment-svc",    to: "fraud-svc",    kind: "api",   label: "Fraud check",        layers: ["architecture", "api"], direction: "bi" },
  { id: "c40", from: "payment-svc",    to: "billing-svc",  kind: "api",   label: "Record payment",     layers: ["architecture", "api"], direction: "uni" },
  { id: "c41", from: "auth-svc",       to: "user-svc",     kind: "api",   label: "Identity lookup",    layers: ["architecture", "api"], direction: "bi" },
  { id: "c42", from: "user-svc",       to: "loyalty-svc",  kind: "api",   label: "Loyalty tier",       layers: ["architecture", "api"], direction: "bi" },
  { id: "c43", from: "config-svc",     to: "feature-flag-svc", kind: "api", label: "Flag evaluation",  layers: ["architecture", "api"], direction: "bi" },
  { id: "c44", from: "shipping-svc",   to: "inventory-svc",kind: "api",   label: "Fulfill stock",      layers: ["architecture", "api"], direction: "uni" },

  // ── Events (always unidirectional — publish or consume) ──
  { id: "e1",  from: "order-svc",      to: "event-bus",    kind: "event", label: "OrderPlaced",        layers: ["architecture", "events"], direction: "uni" },
  { id: "e2",  from: "payment-svc",    to: "event-bus",    kind: "event", label: "PaymentProcessed",   layers: ["architecture", "events"], direction: "uni" },
  { id: "e3",  from: "shipping-svc",   to: "event-bus",    kind: "event", label: "ShipmentCreated",    layers: ["architecture", "events"], direction: "uni" },
  { id: "e4",  from: "inventory-svc",  to: "event-bus",    kind: "event", label: "StockUpdated",       layers: ["architecture", "events"], direction: "uni" },
  { id: "e5",  from: "event-bus",      to: "notif-svc",    kind: "event", label: "Send notification",  layers: ["architecture", "events"], direction: "uni" },
  { id: "e6",  from: "event-bus",      to: "analytics-svc",kind: "event", label: "Track event",        layers: ["architecture", "events"], direction: "uni" },
  { id: "e7",  from: "event-bus",      to: "audit-svc",    kind: "event", label: "Audit log",          layers: ["architecture", "events"], direction: "uni" },
  { id: "e8",  from: "event-bus",      to: "search-svc",   kind: "event", label: "Reindex trigger",    layers: ["architecture", "events"], direction: "uni" },
  { id: "e9",  from: "event-bus",      to: "recommend-svc",kind: "event", label: "Behavior signal",    layers: ["architecture", "events"], direction: "uni" },
  { id: "e10", from: "event-bus",      to: "loyalty-svc",  kind: "event", label: "Points earned",      layers: ["architecture", "events"], direction: "uni" },
  { id: "e11", from: "fraud-svc",      to: "event-bus",    kind: "event", label: "FraudAlert",         layers: ["architecture", "events"], direction: "uni" },
  { id: "e12", from: "user-svc",       to: "event-bus-2",  kind: "event", label: "UserUpdated",        layers: ["architecture", "events"], direction: "uni" },
  { id: "e13", from: "event-bus-2",    to: "email-svc",    kind: "event", label: "Welcome email",      layers: ["architecture", "events"], direction: "uni" },
  { id: "e14", from: "event-bus-2",    to: "analytics-svc",kind: "event", label: "User analytics",     layers: ["architecture", "events"], direction: "uni" },
  { id: "e15", from: "catalog-svc",    to: "event-bus-2",  kind: "event", label: "ProductUpdated",     layers: ["architecture", "events"], direction: "uni" },
  { id: "e16", from: "event-bus-2",    to: "search-svc",   kind: "event", label: "Index update",       layers: ["architecture", "events"], direction: "uni" },
  { id: "e17", from: "analytics-svc",  to: "etl-svc",      kind: "event", label: "ETL trigger",        layers: ["architecture", "events"], direction: "uni" },
  { id: "e18", from: "review-svc",     to: "event-bus",    kind: "event", label: "ReviewPosted",       layers: ["architecture", "events"], direction: "uni" },

  // ── Data connections (bi = read/write, uni = write-only) ──
  { id: "d1",  from: "order-svc",      to: "orders-db",    kind: "data",  label: "Write orders",       layers: ["architecture"], direction: "bi" },
  { id: "d2",  from: "auth-svc",       to: "users-db",     kind: "data",  label: "Auth store",         layers: ["architecture"], direction: "bi" },
  { id: "d3",  from: "user-svc",       to: "users-db",     kind: "data",  label: "User profiles",      layers: ["architecture"], direction: "bi" },
  { id: "d4",  from: "auth-svc",       to: "session-store",kind: "data",  label: "Sessions",           layers: ["architecture"], direction: "bi" },
  { id: "d5",  from: "inventory-svc",  to: "products-db",  kind: "data",  label: "Product catalog",    layers: ["architecture"], direction: "bi" },
  { id: "d6",  from: "catalog-svc",    to: "products-db",  kind: "data",  label: "Catalog data",       layers: ["architecture"], direction: "bi" },
  { id: "d7",  from: "search-svc",     to: "search-index", kind: "data",  label: "Search index",       layers: ["architecture"], direction: "bi" },
  { id: "d8",  from: "event-bus",      to: "events-store", kind: "data",  label: "Persist events",     layers: ["architecture", "events"], direction: "uni" },
  { id: "d9",  from: "analytics-svc",  to: "analytics-dw", kind: "data",  label: "Warehouse ingest",   layers: ["architecture"], direction: "uni" },
  { id: "d10", from: "etl-svc",        to: "analytics-dw", kind: "data",  label: "ETL load",           layers: ["architecture"], direction: "uni" },
  { id: "d11", from: "pricing-svc",    to: "cache-redis",  kind: "data",  label: "Price cache",        layers: ["architecture"], direction: "bi" },
  { id: "d12", from: "inventory-svc",  to: "cache-redis",  kind: "data",  label: "Stock cache",        layers: ["architecture"], direction: "bi" },
  { id: "d13", from: "catalog-svc",    to: "cache-cdn",    kind: "data",  label: "CDN invalidation",   layers: ["architecture"], direction: "uni" },
  { id: "d14", from: "recommend-svc",  to: "cache-redis",  kind: "data",  label: "ML embeddings",      layers: ["architecture"], direction: "bi" },
  { id: "d15", from: "billing-svc",    to: "billing-db",   kind: "data",  label: "Invoices",           layers: ["architecture"], direction: "bi" },
  { id: "d16", from: "review-svc",     to: "reviews-db",   kind: "data",  label: "Reviews data",       layers: ["architecture"], direction: "bi" },
  { id: "d17", from: "notif-svc",      to: "notif-db",     kind: "data",  label: "Notification log",   layers: ["architecture"], direction: "uni" },
  { id: "d18", from: "loyalty-svc",    to: "loyalty-db",   kind: "data",  label: "Points ledger",      layers: ["architecture"], direction: "bi" },
  { id: "d19", from: "config-svc",     to: "config-db",    kind: "data",  label: "Config store",       layers: ["architecture"], direction: "bi" },
  { id: "d20", from: "feature-flag-svc",to: "config-db",   kind: "data",  label: "Flags store",        layers: ["architecture"], direction: "bi" },
  { id: "d21", from: "audit-svc",      to: "audit-log-db", kind: "data",  label: "Audit records",      layers: ["architecture", "events"], direction: "uni" },
  { id: "d22", from: "event-bus-2",    to: "events-store", kind: "data",  label: "Persist SQS events", layers: ["architecture", "events"], direction: "uni" },
  { id: "d23", from: "fraud-svc",      to: "orders-db",    kind: "data",  label: "Flag orders",        layers: ["architecture"], direction: "bi" },
  { id: "d24", from: "shipping-svc",   to: "orders-db",    kind: "data",  label: "Tracking data",      layers: ["architecture"], direction: "uni" },

  // ── Infrastructure connections ──
  // Edge / Ingress
  { id: "i1",  from: "shell",          to: "waf",           kind: "api",   label: "HTTPS ingress",      layers: ["architecture", "api"], direction: "uni" },
  { id: "i2",  from: "waf",            to: "load-balancer", kind: "api",   label: "Filtered traffic",   layers: ["architecture", "api"], direction: "uni" },
  { id: "i3",  from: "load-balancer",  to: "api-gateway",   kind: "api",   label: "Route request",      layers: ["architecture", "api"], direction: "uni" },
  { id: "i4",  from: "load-balancer",  to: "bff-web",       kind: "api",   label: "Web route",          layers: ["architecture", "api"], direction: "uni" },
  { id: "i5",  from: "load-balancer",  to: "bff-mobile",    kind: "api",   label: "Mobile route",       layers: ["architecture", "api"], direction: "uni" },

  // Service Mesh (mTLS, discovery)
  { id: "i6",  from: "service-mesh",   to: "api-gateway",   kind: "api",   label: "mTLS sidecar",       layers: ["architecture", "api"], direction: "bi" },
  { id: "i7",  from: "service-mesh",   to: "order-svc",     kind: "api",   label: "Circuit breaker",    layers: ["architecture", "api"], direction: "bi" },
  { id: "i8",  from: "service-mesh",   to: "payment-svc",   kind: "api",   label: "mTLS sidecar",       layers: ["architecture", "api"], direction: "bi" },
  { id: "i9",  from: "service-mesh",   to: "catalog-svc",   kind: "api",   label: "Traffic shaping",    layers: ["architecture", "api"], direction: "bi" },
  { id: "i10", from: "service-mesh",   to: "inventory-svc", kind: "api",   label: "Retry policy",       layers: ["architecture", "api"], direction: "bi" },
  { id: "i11", from: "service-registry",to: "service-mesh",  kind: "api",   label: "Service discovery",  layers: ["architecture", "api"], direction: "bi" },
  { id: "i12", from: "service-registry",to: "api-gateway",   kind: "api",   label: "Route registry",     layers: ["architecture", "api"], direction: "bi" },

  // Secret Manager
  { id: "i13", from: "secret-manager", to: "auth-svc",      kind: "api",   label: "JWT signing keys",   layers: ["architecture"], direction: "uni" },
  { id: "i14", from: "secret-manager", to: "payment-svc",   kind: "api",   label: "Payment keys",       layers: ["architecture"], direction: "uni" },
  { id: "i15", from: "secret-manager", to: "api-gateway",   kind: "api",   label: "TLS certs",          layers: ["architecture"], direction: "uni" },

  // Schema Registry + DLQ
  { id: "i16", from: "schema-registry",to: "event-bus",     kind: "api",   label: "Schema validation",  layers: ["architecture", "events"], direction: "bi" },
  { id: "i17", from: "schema-registry",to: "event-bus-2",   kind: "api",   label: "Schema validation",  layers: ["architecture", "events"], direction: "bi" },
  { id: "i18", from: "event-bus",      to: "dlq",           kind: "event", label: "Failed events",      layers: ["architecture", "events"], direction: "uni" },
  { id: "i19", from: "event-bus-2",    to: "dlq",           kind: "event", label: "Failed jobs",        layers: ["architecture", "events"], direction: "uni" },

  // Observability — all services emit metrics/traces/logs
  { id: "o1",  from: "api-gateway",    to: "monitoring",    kind: "data",  label: "Metrics export",     layers: ["architecture"], direction: "uni" },
  { id: "o2",  from: "order-svc",      to: "tracing",       kind: "data",  label: "Trace spans",        layers: ["architecture"], direction: "uni" },
  { id: "o3",  from: "payment-svc",    to: "tracing",       kind: "data",  label: "Trace spans",        layers: ["architecture"], direction: "uni" },
  { id: "o4",  from: "service-mesh",   to: "monitoring",    kind: "data",  label: "Mesh metrics",       layers: ["architecture"], direction: "uni" },
  { id: "o5",  from: "event-bus",      to: "monitoring",    kind: "data",  label: "Broker metrics",     layers: ["architecture"], direction: "uni" },
  { id: "o6",  from: "auth-svc",       to: "log-aggregator",kind: "data",  label: "Auth logs",          layers: ["architecture"], direction: "uni" },
  { id: "o7",  from: "fraud-svc",      to: "log-aggregator",kind: "data",  label: "Fraud alerts log",   layers: ["architecture"], direction: "uni" },
  { id: "o8",  from: "monitoring",     to: "log-aggregator",kind: "data",  label: "Alert events",       layers: ["architecture"], direction: "uni" },
  { id: "o9",  from: "tracing",        to: "log-aggregator",kind: "data",  label: "Trace logs",         layers: ["architecture"], direction: "uni" },

  // Object Storage
  { id: "o10", from: "catalog-svc",    to: "object-storage",kind: "data",  label: "Product images",     layers: ["architecture"], direction: "uni" },
  { id: "o11", from: "review-svc",     to: "object-storage",kind: "data",  label: "Review media",       layers: ["architecture"], direction: "uni" },
  { id: "o12", from: "analytics-svc",  to: "object-storage",kind: "data",  label: "Report exports",     layers: ["architecture"], direction: "uni" },
  { id: "o13", from: "etl-svc",        to: "object-storage",kind: "data",  label: "Data lake files",    layers: ["architecture"], direction: "uni" },

  // ── External actor connections ──
  { id: "x1",  from: "ext-web-users",  to: "shell",         kind: "api",   label: "HTTPS",              layers: ["architecture", "api"], direction: "bi" },
  { id: "x2",  from: "ext-mobile-users",to: "shell",        kind: "api",   label: "HTTPS / gRPC-Web",   layers: ["architecture", "api"], direction: "bi" },
  { id: "x3",  from: "ext-partners",   to: "api-gateway",   kind: "api",   label: "Public REST API",    layers: ["architecture", "api"], direction: "bi" },
  { id: "x4",  from: "notif-svc",      to: "ext-webhooks",  kind: "event", label: "Webhook delivery",   layers: ["architecture", "api", "events"], direction: "uni" },
  { id: "x5",  from: "ext-cdn",        to: "shell",         kind: "api",   label: "Static assets",      layers: ["architecture"], direction: "uni" },
  { id: "x6",  from: "cache-cdn",      to: "ext-cdn",       kind: "data",  label: "Origin pull",        layers: ["architecture"], direction: "bi" },

  // ── External integration connections ──
  { id: "x7",  from: "payment-svc",    to: "ext-stripe",    kind: "api",   label: "Charge / Refund",    layers: ["architecture", "api"], direction: "bi" },
  { id: "x8",  from: "email-svc",      to: "ext-sendgrid",  kind: "api",   label: "SMTP / API",         layers: ["architecture", "events"], direction: "uni" },
  { id: "x9",  from: "sms-svc",        to: "ext-twilio",    kind: "api",   label: "SMS API",            layers: ["architecture", "events"], direction: "uni" },
  { id: "x10", from: "shipping-svc",   to: "ext-shipping",  kind: "api",   label: "Rate / Label API",   layers: ["architecture", "api"], direction: "bi" },

  // ── Rate limiter connections ──
  { id: "x11", from: "api-gateway",    to: "rate-limiter",  kind: "api",   label: "Rate check",         layers: ["architecture", "api"], direction: "bi" },
  { id: "x12", from: "rate-limiter",   to: "cache-redis",   kind: "data",  label: "Token buckets",      layers: ["architecture"], direction: "bi" },

  // ── CQRS connections ──
  { id: "x13", from: "event-bus",      to: "cqrs-read",     kind: "event", label: "Order projections",  layers: ["architecture", "events"], direction: "uni" },
  { id: "x14", from: "cqrs-read",      to: "orders-db",     kind: "data",  label: "Read replica",       layers: ["architecture"], direction: "bi" },
  { id: "x15", from: "api-gateway",    to: "cqrs-read",     kind: "api",   label: "Order queries",      layers: ["architecture", "api"], direction: "bi" },
];

// ─── Feature Trails ──────────────────────────────────────────────────────────

export const FEATURE_TRAILS: FeatureTrail[] = [
  {
    id: "checkout-flow",
    name: "Checkout Flow",
    path: ["ext-web-users", "checkout-mfe", "shell", "waf", "load-balancer", "api-gateway", "rate-limiter", "auth-svc", "cart-svc", "pricing-svc", "order-svc", "payment-svc", "ext-stripe", "fraud-svc", "event-bus", "notif-svc", "email-svc", "ext-sendgrid", "orders-db"],
    color: "hsl(16,85%,56%)",
  },
  {
    id: "search-discovery",
    name: "Search & Discovery",
    path: ["ext-web-users", "search-mfe", "shell", "waf", "load-balancer", "api-gateway", "search-svc", "search-index", "catalog-svc", "products-db", "recommend-svc", "cache-redis"],
    color: "hsl(175,65%,48%)",
  },
  {
    id: "analytics-pipeline",
    name: "Analytics Pipeline",
    path: ["order-svc", "event-bus", "schema-registry", "analytics-svc", "etl-svc", "analytics-dw", "object-storage"],
    color: "hsl(220,80%,60%)",
  },
  {
    id: "user-onboarding",
    name: "User Onboarding",
    path: ["ext-mobile-users", "onboarding-mfe", "shell", "waf", "load-balancer", "api-gateway", "auth-svc", "user-svc", "event-bus-2", "email-svc", "ext-sendgrid", "loyalty-svc", "users-db"],
    color: "hsl(280,70%,60%)",
  },
  {
    id: "order-fulfillment",
    name: "Order Fulfillment",
    path: ["order-svc", "shipping-svc", "ext-shipping", "inventory-svc", "event-bus", "notif-svc", "sms-svc", "ext-twilio", "products-db", "orders-db"],
    color: "hsl(45,90%,55%)",
  },
  {
    id: "observability",
    name: "Observability Stack",
    path: ["api-gateway", "service-mesh", "monitoring", "tracing", "log-aggregator"],
    color: "hsl(290,60%,55%)",
  },
  {
    id: "security-flow",
    name: "Security Chain",
    path: ["ext-web-users", "shell", "ext-cdn", "waf", "load-balancer", "api-gateway", "secret-manager", "auth-svc", "service-mesh"],
    color: "hsl(0,70%,55%)",
  },
  {
    id: "cqrs-flow",
    name: "CQRS Read Path",
    path: ["order-svc", "event-bus", "cqrs-read", "orders-db", "api-gateway", "ext-partners"],
    color: "hsl(160,70%,50%)",
  },
];
