import type { ColonyNode, ColonyConnection, FeatureTrail } from "./types";

// ─── Nodes ───────────────────────────────────────────────────────────────────
// Positions are normalised 0..1 (mapped to canvas at render time)

export const NODES: ColonyNode[] = [
  // ── Surface layer (Presentation / MFEs) ──
  { id: "web-shell",   label: "Web Shell",       kind: "microfrontend", x: 0.50, y: 0.07, layers: ["architecture", "api", "ownership"], owner: "Platform", size: 1.3 },
  { id: "checkout-mfe",label: "Checkout MFE",     kind: "microfrontend", x: 0.28, y: 0.12, layers: ["architecture", "api", "ownership"], owner: "Commerce" },
  { id: "pricing-mfe", label: "Pricing MFE",      kind: "microfrontend", x: 0.72, y: 0.12, layers: ["architecture", "api", "ownership"], owner: "Commerce" },
  { id: "admin-mfe",   label: "Admin Dashboard",  kind: "microfrontend", x: 0.88, y: 0.08, layers: ["architecture", "ownership"], owner: "Internal Tools" },

  // ── Mid layer (Services) ──
  { id: "api-gateway", label: "API Gateway",      kind: "service", x: 0.50, y: 0.25, layers: ["architecture", "api"], owner: "Platform", size: 1.4 },
  { id: "auth-svc",    label: "Auth Service",     kind: "service", x: 0.18, y: 0.30, layers: ["architecture", "api", "ownership"], owner: "Identity" },
  { id: "order-svc",   label: "Order Service",    kind: "service", x: 0.38, y: 0.38, layers: ["architecture", "api", "events", "ownership"], owner: "Commerce" },
  { id: "pricing-svc", label: "Pricing Engine",   kind: "service", x: 0.65, y: 0.35, layers: ["architecture", "api", "ownership"], owner: "Commerce" },
  { id: "notif-svc",   label: "Notification Svc", kind: "service", x: 0.82, y: 0.32, layers: ["architecture", "events", "ownership"], owner: "Engagement" },
  { id: "inventory-svc",label: "Inventory Svc",   kind: "service", x: 0.55, y: 0.48, layers: ["architecture", "api", "events"], owner: "Supply Chain" },

  // ── Infrastructure layer ──
  { id: "event-bus",   label: "Event Bus",        kind: "event-bus", x: 0.45, y: 0.58, layers: ["architecture", "events"], owner: "Platform", size: 1.3 },
  { id: "payment-svc", label: "Payment Gateway",  kind: "service", x: 0.22, y: 0.55, layers: ["architecture", "api"], owner: "Payments" },
  { id: "analytics",   label: "Analytics Engine",  kind: "service", x: 0.75, y: 0.56, layers: ["architecture", "events"], owner: "Data" },

  // ── Data layer (Databases) ──
  { id: "orders-db",   label: "Orders DB",        kind: "database", x: 0.30, y: 0.74, layers: ["architecture", "ownership"], owner: "Commerce" },
  { id: "users-db",    label: "Users DB",         kind: "database", x: 0.15, y: 0.72, layers: ["architecture", "ownership"], owner: "Identity" },
  { id: "products-db", label: "Products DB",      kind: "database", x: 0.58, y: 0.76, layers: ["architecture", "ownership"], owner: "Supply Chain" },
  { id: "events-store",label: "Event Store",      kind: "database", x: 0.45, y: 0.85, layers: ["architecture", "events"], owner: "Platform" },
  { id: "analytics-db",label: "Analytics DW",     kind: "database", x: 0.78, y: 0.80, layers: ["architecture"], owner: "Data" },
  { id: "cache",       label: "Redis Cache",      kind: "database", x: 0.68, y: 0.65, layers: ["architecture"], owner: "Platform" },
];

// ─── Connections ─────────────────────────────────────────────────────────────

export const CONNECTIONS: ColonyConnection[] = [
  // Surface → Gateway
  { id: "c1",  from: "web-shell",    to: "api-gateway",  kind: "api",   label: "REST / GraphQL",    layers: ["architecture", "api"] },
  { id: "c2",  from: "checkout-mfe", to: "api-gateway",  kind: "api",   label: "Checkout API",      layers: ["architecture", "api"] },
  { id: "c3",  from: "pricing-mfe",  to: "api-gateway",  kind: "api",   label: "Pricing API",       layers: ["architecture", "api"] },
  { id: "c4",  from: "admin-mfe",    to: "api-gateway",  kind: "api",   label: "Admin API",         layers: ["architecture", "api"] },

  // Gateway → Services
  { id: "c5",  from: "api-gateway",  to: "auth-svc",     kind: "api",   label: "Auth check",        layers: ["architecture", "api"] },
  { id: "c6",  from: "api-gateway",  to: "order-svc",    kind: "api",   label: "Order API",         layers: ["architecture", "api"] },
  { id: "c7",  from: "api-gateway",  to: "pricing-svc",  kind: "api",   label: "Price lookup",      layers: ["architecture", "api"] },
  { id: "c8",  from: "api-gateway",  to: "notif-svc",    kind: "api",   label: "Push notifications",layers: ["architecture", "api"] },
  { id: "c9",  from: "api-gateway",  to: "inventory-svc",kind: "api",   label: "Stock check",       layers: ["architecture", "api"] },

  // Service → Service
  { id: "c10", from: "order-svc",    to: "payment-svc",  kind: "api",   label: "Process payment",   layers: ["architecture", "api"] },
  { id: "c11", from: "order-svc",    to: "inventory-svc",kind: "api",   label: "Reserve stock",     layers: ["architecture", "api"] },
  { id: "c12", from: "pricing-svc",  to: "inventory-svc",kind: "api",   label: "Availability check",layers: ["architecture", "api"] },

  // Events
  { id: "c13", from: "order-svc",    to: "event-bus",    kind: "event", label: "OrderPlaced event", layers: ["architecture", "events"] },
  { id: "c14", from: "event-bus",    to: "notif-svc",    kind: "event", label: "Send confirmation", layers: ["architecture", "events"] },
  { id: "c15", from: "event-bus",    to: "analytics",    kind: "event", label: "Track conversion",  layers: ["architecture", "events"] },
  { id: "c16", from: "event-bus",    to: "inventory-svc",kind: "event", label: "Update stock",      layers: ["architecture", "events"] },
  { id: "c17", from: "payment-svc",  to: "event-bus",    kind: "event", label: "PaymentProcessed",  layers: ["architecture", "events"] },

  // Data
  { id: "c18", from: "order-svc",    to: "orders-db",    kind: "data",  label: "Write orders",      layers: ["architecture"] },
  { id: "c19", from: "auth-svc",     to: "users-db",     kind: "data",  label: "User lookup",       layers: ["architecture"] },
  { id: "c20", from: "inventory-svc",to: "products-db",  kind: "data",  label: "Product catalog",   layers: ["architecture"] },
  { id: "c21", from: "event-bus",    to: "events-store", kind: "data",  label: "Persist events",    layers: ["architecture", "events"] },
  { id: "c22", from: "analytics",    to: "analytics-db", kind: "data",  label: "Warehouse ingest",  layers: ["architecture"] },
  { id: "c23", from: "pricing-svc",  to: "cache",        kind: "data",  label: "Price cache",       layers: ["architecture"] },
  { id: "c24", from: "inventory-svc",to: "cache",        kind: "data",  label: "Stock cache",       layers: ["architecture"] },
];

// ─── Feature Trails ──────────────────────────────────────────────────────────

export const FEATURE_TRAILS: FeatureTrail[] = [
  {
    id: "checkout-flow",
    name: "Checkout Flow",
    path: ["checkout-mfe", "api-gateway", "auth-svc", "order-svc", "payment-svc", "event-bus", "notif-svc", "orders-db"],
    color: "hsl(16,85%,56%)",
  },
  {
    id: "pricing-flow",
    name: "Price Lookup",
    path: ["pricing-mfe", "api-gateway", "pricing-svc", "cache", "inventory-svc", "products-db"],
    color: "hsl(175,65%,48%)",
  },
  {
    id: "analytics-flow",
    name: "Analytics Pipeline",
    path: ["order-svc", "event-bus", "analytics", "analytics-db"],
    color: "hsl(220,80%,60%)",
  },
];
