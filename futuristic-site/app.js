/* ==========================================================================
   ARCHIBALD.AI — INTERACTIVE PORTFOLIO, THEME ENGINE & AUTOMATION LAB
   ========================================================================== */

const STORAGE_KEY = "archibald_portfolio_state_v2";
const THEME_KEY = "archibald_portfolio_theme_v2";

// Crisp inline SVG generator so zero external images ever break
function makeSvgArt(title, subtitle, accent = "#0B4F53", secondary = "#0600AB") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="560" viewBox="0 0 960 560">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${accent}" />
        <stop offset="100%" stop-color="${secondary}" />
      </linearGradient>
    </defs>
    <rect width="960" height="560" fill="#0f172a"/>
    <circle cx="800" cy="110" r="220" fill="url(#g)" opacity="0.35"/>
    <circle cx="150" cy="480" r="190" fill="${accent}" opacity="0.28"/>
    <rect x="64" y="68" width="832" height="424" rx="26" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
    <g stroke="rgba(255,255,255,0.12)" stroke-width="2">
      <line x1="120" y1="280" x2="840" y2="280" stroke-dasharray="8 8"/>
      <circle cx="220" cy="280" r="22" fill="${accent}"/>
      <circle cx="480" cy="280" r="22" fill="${secondary}"/>
      <circle cx="740" cy="280" r="22" fill="#10b981"/>
    </g>
    <text x="96" y="150" fill="#94a3b8" font-family="monospace" font-size="18" font-weight="700">ARCHIBALD.AI // SYSTEM ARCHITECTURE</text>
    <text x="96" y="205" fill="#ffffff" font-family="sans-serif" font-size="36" font-weight="700">${title}</text>
    <text x="96" y="365" fill="#cbd5e1" font-family="monospace" font-size="20">${subtitle}</text>
  </svg>`;
  return data:image/svg+xml;utf8,${encodeURIComponent(svg)};
}

const DEFAULT_DATA = {
  text: {
    brandName: "Archibald.ai",
    brandSub: "AI Automation Engineer",
    availability: "AVAILABLE FOR REMOTE AI ARCHITECTURE & B2B AUTOMATION",
    location: "Akure / Global • archibaldzvault.com",
    heroEyebrow: "ARCHITECTING AUTONOMOUS ENTERPRISE PIPELINES",
    heroTitle: "Archibald Calaway Ezeomah",
    heroSubtitle:
      "AI Automation Engineer designing production n8n orchestration, custom MCP servers, vector RAG pipelines, and zero-touch operations.",
    heroBio:
      "I engineer deterministic, fault-tolerant AI automation systems that bridge LLMs, APIs, vector databases, and enterprise CRMs—turning complex multi-step human bottlenecks into auditable, self-healing workflows.",
    heroBadge: "n8n • MCP • RAG • Python/TS",
    footerDomain: "archibaldzvault.com",
  },
  heroMedia: {
    type: "image",
    url: makeSvgArt(
      "Archibald Calaway Ezeomah",
      "Autonomous Workflows • Custom MCP Servers • RAG Systems",
      "#0284C7",
      "#0600AB"
    ),
    caption: "Archibald Calaway Ezeomah — AI Automation Engineering Architecture",
  },
  metrics: [
    { value: "94%", label: "Manual Triage Eliminated", sub: "Across B2B intake & compliance flows" },
    { value: "40+", label: "Production Workflows", sub: "n8n Cloud, Webhooks & Custom MCP" },
    { value: "< 1.8s", label: "Median Agent Latency", sub: "Structured routing & vector retrieval" },
    { value: "24/7", label: "Autonomous Execution", sub: "Self-healing retries & audit logging" },
  ],
  systems: [
    {
      id: "sys-1",
      category: "Agents & MCP",
      title: "VertexFlow AI Lead Intake & Compliance Router",
      description:
        "Ingests multi-channel B2B inquiries, validates Certificate of Insurance (COI) & legal compliance fields, scores intent via structured LLM outputs, and routes High/Medium/Low leads into CRM + Slack.",
      impact: "Cut lead qualification time from 28 minutes to 11 seconds with 99.2% schema accuracy.",
      tags: ["n8n", "Custom MCP", "Claude Sonnet", "Supabase", "Webhooks"],
      mediaType: "image",
      mediaUrl: makeSvgArt("VertexFlow Intake & Compliance", "Webhook → Schema Guard → Multi-Agent Score → CRM", "#0B4F53", "#0600AB"),
      videoUrl: "",
      blueprintId: "bp-triage",
    },
    {
      id: "sys-2",
      category: "AI Workflows",
      title: "RAG Enterprise Knowledge & Policy Assistant",
      description:
        "Hybrid semantic + keyword retrieval pipeline powered by pgvector and Pinecone with citation-enforced responses, automated document chunking, and continuous embedding sync.",
      impact: "Zero-hallucination cited answers across 12,000+ indexed operational records.",
      tags: ["Pinecone", "Supabase pgvector", "RAG", "REST API", "TypeScript"],
      mediaType: "image",
      mediaUrl: makeSvgArt("Hybrid Vector RAG Pipeline", "Doc Parser → Semantic Chunking → pgvector → Cited LLM", "#0D6E6E", "#1D4ED8"),
      videoUrl: "",
      blueprintId: "bp-rag",
    },
    {
      id: "sys-3",
      category: "Videos & Demos",
      title: "Automated Storytelling & Omnichannel Media Engine",
      description:
        "End-to-end production pipeline combining local Ollama & cloud LLMs, vector deduplication, neural voice synthesis, and automated packaging for faceless video channels and digital storefronts.",
      impact: "6x content output velocity while cutting per-asset production cost by 82%.",
      tags: ["n8n", "Ollama", "FFmpeg", "Lemon Squeezy", "MailerLite"],
      mediaType: "image",
      mediaUrl: makeSvgArt("Autonomous Media & Content Engine", "Topic Dedup → Script Agent → Voice & Visual Render", "#0B4F53", "#0E7C5B"),
      videoUrl: "",
      blueprintId: "bp-media",
    },
    {
      id: "sys-4",
      category: "Architecture",
      title: "Automated Operational Reporting & Audit Compiler",
      description:
        "Scheduled and event-driven aggregation agent that normalizes raw operational logs, validates data integrity, and generates formatted executive reports and spreadsheets automatically.",
      impact: "Eliminated 16+ hours/week of manual reconciliation and spreadsheet formatting.",
      tags: ["n8n", "JSON Schema", "Excel/CSV Automation", "Cloudflare"],
      mediaType: "image",
      mediaUrl: makeSvgArt("Automated Reporting Compiler", "Raw Logs → Validation Gate → Structured Report Output", "#1E3A8A", "#0B4F53"),
      videoUrl: "",
      blueprintId: "bp-report",
    },
  ],
  mediaGallery: [
    {
      id: "med-1",
      category: "Architecture",
      type: "image",
      title: "Multi-Agent Orchestration Topology",
      caption: "Event-driven n8n router with deterministic fallback nodes and dead-letter queue.",
      url: makeSvgArt("Multi-Agent Topology", "Trigger → Router → Specialist Agents → Audit Store", "#0B4F53", "#0600AB"),
      videoUrl: "",
    },
    {
      id: "med-2",
      category: "Agents & MCP",
      type: "image",
      title: "Custom MCP Server Tool Bridge",
      caption: "Exposing internal databases and file pipelines safely to Claude & autonomous coding agents.",
      url: makeSvgArt("Custom MCP Server Bridge", "LLM Client ↔️ MCP Protocol ↔️ Internal Tools & DB", "#0600AB", "#0D6E6E"),
      videoUrl: "",
    },
    {
      id: "med-3",
      category: "Videos & Demos",
      type: "video",
      title: "Live Workflow Walkthrough & Node Trace",
      caption: "Add your MP4 or YouTube walkthrough link anytime in Edit Mode to showcase live demos.",
      url: makeSvgArt("Video Demo Showcase", "Click to Play Walkthrough or Attach MP4 / YouTube URL", "#0E7C5B", "#0B4F53"),
      videoUrl: "",
    },
  ],
  skills: [
    { name: "n8n Workflow Orchestration & Webhooks", level: 96 },
    { name: "AI Agents, Tool Calling & Custom MCP Servers", level: 93 },
    { name: "RAG Architecture (Supabase pgvector & Pinecone)", level: 91 },
    { name: "LLM Prompt Engineering & Structured JSON Outputs", level: 95 },
    { name: "Local & Cloud Model Routing (Ollama, Claude, OpenAI)", level: 90 },
    { name: "Full-Stack Web & API Integration (HTML/CSS/JS/Next.js)", level: 88 },
  ],
  testimonials: [
    {
      quote:
        "Archibald transformed a fragmented, error-prone manual intake process into a rock-solid automated pipeline that runs 24/7 without babysitting.",
      author: "Operations Director — B2B Logistics & Compliance",
    },
    {
      quote:
        "Rare combination of systems rigor, legal-grade attention to edge cases, and practical AI engineering. Every node is documented and auditable.",
      author: "Founder — Digital Media & SaaS Studio",
    },
  ],
  socials: [
    { id: "soc-gh", platform: "GitHub", handle: "@archibaldzvault", url: "https://github.com/archibaldzvault", code: "GH" },
    { id: "soc-li", platform: "LinkedIn", handle: "Archibald Calaway Ezeomah", url: "https://www.linkedin.com", code: "IN" },
    { id: "soc-x", platform: "X (Twitter)", handle: "@archibaldzvault", url: "https://x.com", code: "X" },
    { id: "soc-yt", platform: "YouTube", handle: "Archibaldz Story Book & AI Labs", url: "https://www.youtube.com", code: "YT" },
    { id: "soc-ig", platform: "Instagram", handle: "@archibaldzvault", url: "https://www.instagram.com", code: "IG" },
    { id: "soc-tt", platform: "TikTok", handle: "@archibaldzvault", url: "https://www.tiktok.com", code: "TT" },
    { id: "soc-fb", platform: "Facebook", handle: "Archibald Calaway Ezeomah", url: "https://www.facebook.com", code: "FB" },
    { id: "soc-th", platform: "Threads", handle: "@archibaldzvault", url: "https://www.threads.net", code: "TH" },
    { id: "soc-wa", platform: "WhatsApp", handle: "Direct Business Line", url: "https://wa.me/", code: "WA" },
    { id: "soc-tg", platform: "Telegram", handle: "@archibaldzvault", url: "https://t.me/", code: "TG" },
    { id: "soc-sub", platform: "Substack / Blog", handle: "AI Automation Dispatches", url: "https://archibaldzvault.com", code: "SB" },
    { id: "soc-cal", platform: "Calendly", handle: "Book 30-Min Architecture Call", url: "https://calendly.com", code: "CL" },
    { id: "soc-em", platform: "Email", handle: "hello@archibaldzvault.com", url: "mailto:hello@archibaldzvault.com", code: "EM" },
  ],
};

const BLUEPRINTS = [
  {
    id: "bp-triage",
    shortName: "Lead & Compliance Triage",
    category: "MULTI-AGENT ROUTING",
    title: "VertexFlow Lead & COI Compliance Triage",
    summary:
      "Validates inbound payloads, checks compliance rules against vector policy docs, scores deal priority, and dispatches instant CRM + team alerts.",
    kpis: ["Latency: 1.4s", "Est. Cost: $0.004/run", "SLA: 99.95%"],
    nodes: [
      { name: "Webhook Intake & HMAC Signature Guard", detail: "Verifies payload integrity & normalizes fields", tech: "Webhook" },
      { name: "Policy & COI Vector Lookup", detail: "Queries Supabase pgvector for compliance thresholds", tech: "pgvector" },
      { name: "Structured Triage Agent", detail: "Enforces strict JSON schema for priority & risk flags", tech: "Claude Sonnet" },
      { name: "Deterministic Branch & CRM Sync", detail: "Routes High-Priority to Slack + creates CRM deal", tech: "n8n Router" },
      { name: "Immutable Execution Audit Log", detail: "Writes trace ID, token usage & outcome to DB", tech: "Postgres" },
    ],
    schema: {
      workflow: "vertexflow_lead_compliance_triage_v3",
      trigger: { type: "webhook", method: "POST", auth: "HMAC-SHA256" },
      agents: [
        {
          id: "triage_classifier",
          model: "claude-sonnet-4",
          temperature: 0.1,
          output_schema: ["priority_tier", "compliance_status", "next_best_action", "confidence"],
        },
      ],
      fallback: { retry_attempts: 3, dead_letter_queue: "ops_alerts_channel" },
    },
  },
  {
    id: "bp-rag",
    shortName: "n8n + Vector RAG Pipeline",
    category: "KNOWLEDGE RETRIEVAL",
    title: "Hybrid Semantic + Metadata RAG Pipeline",
    summary:
      "Automated ingestion and retrieval system combining recursive document chunking, metadata filtering, re-ranking, and citation-locked generation.",
    kpis: ["Recall@5: 96.4%", "Latency: 1.7s", "Zero-Hallucination Guard"],
    nodes: [
      { name: "Document Watcher & Parser", detail: "Extracts clean markdown from PDFs, Docs & Notion", tech: "Parser" },
      { name: "Semantic Chunk & Embedder", detail: "Generates 1536-d embeddings with source metadata", tech: "Embeddings" },
      { name: "Hybrid Vector + Keyword Search", detail: "Fuses cosine similarity with exact metadata filters", tech: "Pinecone" },
      { name: "Grounded Synthesis Agent", detail: "Answers strictly from retrieved chunks with [source] IDs", tech: "LLM Guard" },
    ],
    schema: {
      workflow: "hybrid_rag_knowledge_engine_v2",
      retrieval: { top_k: 6, score_threshold: 0.78, hybrid_alpha: 0.7 },
      guardrails: { require_citations: true, abstain_if_below_threshold: true },
    },
  },
  {
    id: "bp-media",
    shortName: "Automated Media Engine",
    category: "CONTENT & VOICE PIPELINE",
    title: "Autonomous Storytelling & Media Repurposing Engine",
    summary:
      "Checks topic uniqueness in vector memory, generates multi-scene scripts, synthesizes voiceovers, and packages publish-ready assets.",
    kpis: ["6x Output Speed", "Cost: $0.09/asset", "100% Deduplicated"],
    nodes: [
      { name: "Idea & Trend Ingestion", detail: "Collects prompts & checks historical similarity", tech: "Vector Dedup" },
      { name: "Narrative & Scene Architect", detail: "Generates paced script + visual prompts", tech: "LLM Chain" },
      { name: "Audio & Visual Assembly", detail: "Renders TTS narration and compresses final MP4", tech: "FFmpeg / API" },
      { name: "Distribution & Lead Capture", detail: "Publishes metadata and syncs MailerLite funnel", tech: "n8n" },
    ],
    schema: {
      workflow: "autonomous_media_factory_v4",
      deduplication: { vector_store: "supabase_stories", max_similarity: 0.84 },
      outputs: ["youtube_longform", "shorts_vertical", "newsletter_digest"],
    },
  },
  {
    id: "bp-report",
    shortName: "Executive Report Compiler",
    category: "DATA & ANALYTICS OPS",
    title: "Zero-Touch Monthly & Quarterly Report Compiler",
    summary:
      "Aggregates multi-source operational records, flags anomalies automatically, and outputs clean executive spreadsheets and summary briefs.",
    kpis: ["16 hrs/wk Saved", "100% Formula Accuracy", "Scheduled + On-Demand"],
    nodes: [
      { name: "Multi-Source Data Collector", detail: "Pulls records from APIs, forms & CSV drops", tech: "n8n Cron" },
      { name: "Schema & Anomaly Validator", detail: "Flags missing fields or duplicate entries before merge", tech: "JS Transform" },
      { name: "Executive Narrative Synthesizer", detail: "Drafts variance commentary & key takeaways", tech: "LLM" },
      { name: "XLSX & PDF Package Delivery", detail: "Builds formatted workbooks and emails stakeholders", tech: "File Gen" },
    ],
    schema: {
      workflow: "executive_report_compiler_v1",
      schedule: "0 7 1 * *",
      validation: { strict_types: true, quarantine_anomalies: true },
    },
  },
];

const SIM_PRESETS = {
  b2b: JSON.stringify(
    {
      event: "inbound_enterprise_lead",
      company: "Meridian Freight & Supply",
      contact: "ops@meridianfreight.io",
      request: "Need an n8n + AI agent workflow to automate carrier COI verification and CRM routing for 3,500 monthly shipments.",
      budget_tier: "enterprise",
    },
    null,
    2
  ),
  compliance: JSON.stringify(
    {
      event: "document_audit_trigger",
      doc_type: "Certificate_of_Insurance_2026.pdf",
      policy_limit_usd: 2000000,
      expiry_date: "2027-04-15",
      vendor_id: "VND-8841",
    },
    null,
    2
  ),
  media: JSON.stringify(
    {
      event: "content_pipeline_dispatch",
      topic: "How Custom MCP Servers Turn Static LLMs into Autonomous Operators",
      channels: ["YouTube", "LinkedIn", "Newsletter"],
      tone: "authoritative_engineering",
    },
    null,
    2
  ),
};

// State Management
let appState = loadState();
let themeState = loadTheme();
let isEditing = false;
let activeProjectFilter = "All";
let activeMediaFilter = "All";
let activeBlueprintId = BLUEPRINTS[0].id;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_DATA),
      ...parsed,
      text: { ...DEFAULT_DATA.text, ...(parsed.text || {}) },
      heroMedia: { ...DEFAULT_DATA.heroMedia, ...(parsed.heroMedia || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function loadTheme() {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    return raw
      ? JSON.parse(raw)
      : {
          palette: "teal-ice",
          customPrimary: "",
          customSecondary: "",
          customBg: "",
          embossDepth: 100,
          radius: 18,
          typeStyle: "editorial",
        };
  } catch {
    return {
      palette: "teal-ice",
      customPrimary: "",
      customSecondary: "",
      customBg: "",
      embossDepth: 100,
      radius: 18,
      typeStyle: "editorial",
    };
  }
}

function saveTheme() {
  localStorage.setItem(THEME_KEY, JSON.stringify(themeState));
}

function applyTheme() {
  const root = document.documentElement;
  root.setAttribute("data-theme", themeState.palette);
  root.setAttribute("data-type", themeState.typeStyle);

  if (themeState.customPrimary) {
    root.style.setProperty("--accent-primary", themeState.customPrimary);
  } else {
    root.style.removeProperty("--accent-primary");
  }
  if (themeState.customSecondary) {
    root.style.setProperty("--accent-secondary", themeState.customSecondary);
  } else {
    root.style.removeProperty("--accent-secondary");
  }
  if (themeState.customBg) {
    root.style.setProperty("--bg-canvas", themeState.customBg);
  } else {
    root.style.removeProperty("--bg-canvas");
  }

  root.style.setProperty("--emboss-strength", String((themeState.embossDepth || 100) / 100));
  root.style.setProperty("--radius-card", ${themeState.radius || 18}px);

  const depthVal = document.getElementById("embossDepthVal");
  const radiusVal = document.getElementById("radiusScaleVal");
  if (depthVal) depthVal.textContent = ${themeState.embossDepth}%;
  if (radiusVal) radiusVal.textContent = ${themeState.radius}px;

  document.querySelectorAll(".palette-card").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.palette === themeState.palette);
  });
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.typeStyle === themeState.typeStyle);
  });
}

// Render Functions
function renderTextBindings() {
  document.querySelectorAll("[data-edit]").forEach((el) => {
    const key = el.dataset.edit;
    if (appState.text[key] !== undefined) {
      el.textContent = appState.text[key];
    }
    el.contentEditable = isEditing ? "true" : "false";
  });
}

function renderHeroMedia() {
  const frame = document.getElementById("heroMediaFrame");
  const media = appState.heroMedia;
  const existingVideo = frame.querySelector("video");
  const img = document.getElementById("heroPortraitImg");

  if (media.type === "video" && media.url) {
    img.style.display = "none";
    if (!existingVideo) {
      const vid = document.createElement("video");
      vid.src = media.url;
      vid.autoplay = true;
      vid.muted = true;
      vid.loop = true;
      vid.playsInline = true;
      frame.prepend(vid);
    } else {
      existingVideo.src = media.url;
    }
  } else {
    if (existingVideo) existingVideo.remove();
    img.style.display = "block";
    img.src = media.url;
  }
}

function renderMetrics() {
  const grid = document.getElementById("metricsGrid");
  grid.innerHTML = appState.metrics
    .map(
      (m, idx) => `
      <article class="metric-card emboss-surface level-1">
        <div class="metric-value" ${isEditing ? contenteditable="true" data-metric-idx="${idx}" data-metric-field="value" : ""}>${escapeHtml(m.value)}</div>
        <div class="metric-label" ${isEditing ? contenteditable="true" data-metric-idx="${idx}" data-metric-field="label" : ""}>${escapeHtml(m.label)}</div>
        <div class="metric-sub" ${isEditing ? contenteditable="true" data-metric-idx="${idx}" data-metric-field="sub" : ""}>${escapeHtml(m.sub)}</div>
      </article>
    `
    )
    .join("");
}

function renderSystems() {
  const categories = ["All", "Agents & MCP", "AI Workflows", "Videos & Demos", "Architecture"];
  const filterBar = document.getElementById("projectFilterBar");
  filterBar.innerHTML = categories
    .map(
      (cat) => `
      <button type="button" class="chip-btn ${activeProjectFilter === cat ? "active" : ""}" data-proj-filter="${cat}">
        ${cat}
      </button>
    `
    )
    .join("");

  const filtered =
    activeProjectFilter === "All"
      ? appState.systems
      : appState.systems.filter((s) => s.category === activeProjectFilter);

  const grid = document.getElementById("systemsGrid");
  grid.innerHTML = filtered
    .map(
      (sys) => `
      <article class="system-card emboss-surface level-2">
        <div>
          <div class="system-media-wrap">
            <span class="media-type-badge">${sys.videoUrl ? "▶️ VIDEO + ARCHITECTURE" : escapeHtml(sys.category)}</span>
            <img src="${escapeAttr(sys.mediaUrl)}" alt="${escapeAttr(sys.title)}" loading="lazy" />
          </div>

          <div class="system-header" style="margin-top:0.9rem;">
            <div>
              <span class="system-cat">${escapeHtml(sys.category)}</span>
              <h3 class="system-title">${escapeHtml(sys.title)}</h3>
            </div>
          </div>

          <p class="system-desc" style="margin-top:0.5rem;">${escapeHtml(sys.description)}</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.75rem;">
          <div class="tag-row">
            ${sys.tags.map((t) => <span class="stack-tag">${escapeHtml(t)}</span>).join("")}
          </div>
          <div class="system-impact">${escapeHtml(sys.impact)}</div>
          <div class="system-actions">
            <button type="button" class="emboss-btn btn-primary btn-sm" data-inspect-bp="${escapeAttr(sys.blueprintId || "bp-triage")}">
              Inspect Workflow JSON
            </button>
            <button type="button" class="emboss-btn btn-secondary btn-sm" data-view-system="${escapeAttr(sys.id)}">
              ${sys.videoUrl ? "▶️ Watch Demo" : "View Architecture"}
            </button>
            ${
              isEditing
                ? `<button type="button" class="emboss-btn btn-sm" data-edit-system="${escapeAttr(sys.id)}">Edit</button>
                   <button type="button" class="emboss-btn btn-sm btn-danger" data-del-system="${escapeAttr(sys.id)}">Delete</button>`
                : ""
            }
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderBlueprintInspector() {
  const selectorBar = document.getElementById("blueprintSelectorBar");
  selectorBar.innerHTML = BLUEPRINTS.map(
    (bp) => `
    <button type="button" class="chip-btn ${bp.id === activeBlueprintId ? "active" : ""}" data-select-bp="${bp.id}">
      ${escapeHtml(bp.shortName)}
    </button>
  `
  ).join("");

  const bp = BLUEPRINTS.find((b) => b.id === activeBlueprintId) || BLUEPRINTS[0];
  document.getElementById("bpCategoryLabel").textContent = bp.category;
  document.getElementById("bpTitle").textContent = bp.title;
  document.getElementById("bpSummary").textContent = bp.summary;

  document.getElementById("bpKpiPills").innerHTML = bp.kpis
    .map((k) => <span class="kpi-pill">${escapeHtml(k)}</span>)
    .join("");

  document.getElementById("bpNodePipeline").innerHTML = bp.nodes
    .map(
      (n, i) => `
      <div class="node-card">
        <div class="node-step">0${i + 1}</div>
        <div class="node-info">
          <strong>${escapeHtml(n.name)}</strong>
          <small>${escapeHtml(n.detail)}</small>
        </div>
        <span class="node-tech">${escapeHtml(n.tech)}</span>
      </div>
    `
    )
    .join("");

  document.getElementById("bpJsonOutput").textContent = JSON.stringify(bp.schema, null, 2);
}

function renderMediaGallery() {
  const cats = ["All", "Architecture", "Agents & MCP", "Videos & Demos", "AI Workflows"];
  const bar = document.getElementById("mediaFilterBar");
  bar.innerHTML = cats
    .map(
      (c) => `
      <button type="button" class="chip-btn ${activeMediaFilter === c ? "active" : ""}" data-media-filter="${c}">
        ${c}
      </button>
    `
    )
    .join("");

  const items =
    activeMediaFilter === "All"
      ? appState.mediaGallery
      : appState.mediaGallery.filter((m) => m.category === activeMediaFilter);

  const grid = document.getElementById("mediaGrid");
  grid.innerHTML = items
    .map(
      (m) => `
      <article class="media-card emboss-surface level-1">
        <div class="media-thumb" data-open-media="${escapeAttr(m.id)}">
          <img src="${escapeAttr(m.url)}" alt="${escapeAttr(m.title)}" loading="lazy" />
          ${m.type === "video" || m.videoUrl ? <span class="play-pill">▶️</span> : ""}
        </div>
        <div class="media-meta">
          <span class="system-cat">${escapeHtml(m.category)} • ${m.type === "video" || m.videoUrl ? "VIDEO" : "PHOTO"}</span>
          <h4>${escapeHtml(m.title)}</h4>
          <p>${escapeHtml(m.caption)}</p>
        </div>
        ${
          isEditing
            ? `<div class="system-actions">
                <button type="button" class="emboss-btn btn-sm" data-edit-media="${escapeAttr(m.id)}">Edit Media</button>
                <button type="button" class="emboss-btn btn-sm btn-danger" data-del-media="${escapeAttr(m.id)}">Remove</button>
              </div>`
            : ""
        }
      </article>
    `
    )
    .join("");
}

function renderSkillsAndOutcomes() {
  document.getElementById("skillsBars").innerHTML = appState.skills
    .map(
      (s) => `
      <div>
        <div class="skill-row-head">
          <span>${escapeHtml(s.name)}</span>
          <span>${s.level}%</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill" style="width:${Math.min(100, Math.max(10, s.level))}%"></div>
        </div>
      </div>
    `
    )
    .join("");

  document.getElementById("testimonialsList").innerHTML = appState.testimonials
    .map(
      (t) => `
      <div class="quote-card">
        <p>"${escapeHtml(t.quote)}"</p>
        <div class="quote-author">— ${escapeHtml(t.author)}</div>
      </div>
    `
    )
    .join("");
}

function renderSocials() {
  // Top 5 in Hero Bar
  const heroBar = document.getElementById("heroSocialBar");
  heroBar.innerHTML = appState.socials
    .slice(0, 6)
    .map(
      (s) => `
      <a href="${escapeAttr(s.url)}" target="_blank" rel="noopener noreferrer" class="emboss-btn btn-sm" title="${escapeAttr(s.platform)}">
        <strong>${escapeHtml(s.code)}</strong>
        <span>${escapeHtml(s.platform)}</span>
      </a>
    `
    )
    .join("");

  // Full Hub in Connect Section
  const allGrid = document.getElementById("allSocialGrid");
  allGrid.innerHTML = appState.socials
    .map(
      (s) => `
      <div class="social-tile">
        <a href="${escapeAttr(s.url)}" target="_blank" rel="noopener noreferrer" class="social-left">
          <span class="social-badge">${escapeHtml(s.code)}</span>
          <span class="social-meta">
            <strong>${escapeHtml(s.platform)}</strong>
            <span>${escapeHtml(s.handle)}</span>
          </span>
        </a>
        ${
          isEditing
            ? <button type="button" class="emboss-btn btn-sm" data-edit-social="${escapeAttr(s.id)}">Edit</button>
            : <a href="${escapeAttr(s.url)}" target="_blank" rel="noopener noreferrer" class="emboss-btn btn-sm">↗️</a>
        }
      </div>
    `
    )
    .join("");
}

function renderAll() {
  renderTextBindings();
  renderHeroMedia();
  renderMetrics();
  renderSystems();
  renderBlueprintInspector();
  renderMediaGallery();
  renderSkillsAndOutcomes();
  renderSocials();
}

// ==========================================================================
// INTERACTIVE LAB: PAYLOAD SIMULATOR & ROI CALCULATOR
// ==========================================================================

function runSimulation() {
  const rawInput = document.getElementById("simPayloadInput").value.trim();
  const model = document.getElementById("simModelSelect").value;
  const rag = document.getElementById("simRagToggle").value;
  const statusEl = document.getElementById("simRunStatus");
  const traceList = document.getElementById("simTraceList");
  const resultBox = document.getElementById("simResultBox");

  statusEl.textContent = "RUNNING...";
  let parsed = null;
  try {
    parsed = JSON.parse(rawInput);
  } catch {
    parsed = { natural_language_prompt: rawInput || "Empty payload" };
  }

  const steps = [
    { label: "01. Webhook Ingress & Schema Normalization", ms: "38ms", state: "VERIFIED" },
    {
      label: rag === "enabled" ? "02. Supabase pgvector Context Retrieval (Top-4)" : "02. Vector Retrieval Bypassed",
      ms: rag === "enabled" ? "142ms" : "0ms",
      state: rag === "enabled" ? "4 MATCHES" : "SKIPPED",
    },
    { label: 03. Structured Agent Reasoning (${model}), ms: model === "hermes-local" ? "410ms" : "690ms", state: "JSON VALID" },
    { label: "04. Downstream CRM / Webhook Dispatch & Audit Log", ms: "95ms", state: "200 OK" },
  ];

  traceList.innerHTML = steps
    .map(
      (st) => `
      <div class="trace-step">
        <span><strong>${st.label}</strong></span>
        <span class="mono-label">${st.ms} • ${st.state}</span>
      </div>
    `
    )
    .join("");

  const output = {
    trace_id: trc_${Date.now().toString(36)},
    routed_model: model,
    vector_memory: rag,
    classification: parsed.event || "autonomous_workflow_task",
    priority: "HIGH_IMPACT",
    recommended_pipeline: "n8n_orchestrator -> mcp_tool_bridge -> audit_store",
    input_preview: parsed,
  };

  resultBox.textContent = JSON.stringify(output, null, 2);
  statusEl.textContent = "COMPLETED (1.1s)";
}

function updateRoiCalculator() {
  const tasks = Number(document.getElementById("roiTasksSlider").value);
  const mins = Number(document.getElementById("roiMinutesSlider").value);
  const rate = Number(document.getElementById("roiRateSlider").value);
  const pct = Number(document.getElementById("roiAutoPctSlider").value);

  document.getElementById("roiTasksVal").textContent = tasks.toLocaleString();
  document.getElementById("roiMinutesVal").textContent = ${mins} mins;
  document.getElementById("roiRateVal").textContent = $${rate} / hr;
  document.getElementById("roiAutoPctVal").textContent = ${pct}%;

  const automatedTasks = tasks * (pct / 100);
  const hoursSaved = Math.round((automatedTasks * mins) / 60);
  const fte = (hoursSaved / 160).toFixed(2);
  const monthlySavings = Math.round(hoursSaved * rate);
  const annualSavings = monthlySavings * 12;

  document.getElementById("roiHoursOut").textContent = ${hoursSaved.toLocaleString()} hrs;
  document.getElementById("roiFteOut").textContent = fte;
  document.getElementById("roiSavingsOut").textContent = $${monthlySavings.toLocaleString()};
  document.getElementById("roiAnnualOut").textContent = $${annualSavings.toLocaleString()};

  const rec = document.getElementById("roiArchRecommendation");
  if (tasks > 4000) {
    rec.textContent = "High-Throughput Queue Architecture: n8n Worker Mode + Redis + Hybrid Local/Cloud LLM Routing";
  } else if (mins >= 20) {
    rec.textContent = "Deep Multi-Agent Pipeline: Custom MCP Tool Server + Supabase pgvector RAG + Human-in-the-Loop Approval";
  } else {
    rec.textContent = "n8n Cloud Webhook Trigger + Structured LLM Router + Automated CRM & Audit Sync";
  }
}

// ==========================================================================
// MODAL HELPERS (MEDIA LIGHTBOX, SEARCH, LIVE EDIT FORMS)
// ==========================================================================

function openModal(title, htmlContent) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = htmlContent;
  const modal = document.getElementById("universalModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  const modal = document.getElementById("universalModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.getElementById("modalBody").innerHTML = "";
}

function renderVideoOrImageEmbed(item) {
  const vUrl = (item.videoUrl || "").trim();
  if (vUrl) {
    const ytMatch = vUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (ytMatch) {
      return `<div style="aspect-ratio:16/9;border-radius:14px;overflow:hidden;">
        <iframe width="100%" height="100%" src="https://www.youtube.com/embed/${ytMatch[1]}" frameborder="0" allowfullscreen></iframe>
      </div>`;
    }
    return <video src="${escapeAttr(vUrl)}" controls autoplay style="width:100%;border-radius:14px;max-height:65vh;"></video>;
  }
  return <img src="${escapeAttr(item.url || item.mediaUrl)}" alt="${escapeAttr(item.title)}" style="width:100%;border-radius:14px;" />;
}

// ==========================================================================
// EVENT LISTENERS & INITIALIZATION
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  renderAll();

  // Initialize Simulator & ROI defaults
  document.getElementById("simPayloadInput").value = SIM_PRESETS.b2b;
  runSimulation();
  updateRoiCalculator();

  // Theme Drawer Open/Close
  document.getElementById("openThemeBtn").addEventListener("click", () => {
    const drawer = document.getElementById("themeDrawer");
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  });

  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => {
      const target = document.getElementById(el.dataset.closeDrawer);
      if (target) {
        target.classList.remove("open");
        target.setAttribute("aria-hidden", "true");
      }
    });
  });

  // Palette Selection
  document.querySelectorAll(".palette-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      themeState.palette = btn.dataset.palette;
      themeState.customPrimary = "";
      themeState.customSecondary = "";
      themeState.customBg = "";
      saveTheme();
      applyTheme();
    });
  });

  // Custom Color Pickers
  document.getElementById("customPrimaryColor").addEventListener("input", (e) => {
    themeState.customPrimary = e.target.value;
    saveTheme();
    applyTheme();
  });
  document.getElementById("customSecondaryColor").addEventListener("input", (e) => {
    themeState.customSecondary = e.target.value;
    saveTheme();
    applyTheme();
  });
  document.getElementById("customBgColor").addEventListener("input", (e) => {
    themeState.customBg = e.target.value;
    saveTheme();
    applyTheme();
  });

  // Emboss & Radius Sliders
  document.getElementById("embossDepthSlider").addEventListener("input", (e) => {
    themeState.embossDepth = Number(e.target.value);
    saveTheme();
    applyTheme();
  });
  document.getElementById("radiusScaleSlider").addEventListener("input", (e) => {
    themeState.radius = Number(e.target.value);
    saveTheme();
    applyTheme();
  });

  // Typography Toggle
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      themeState.typeStyle = btn.dataset.typeStyle;
      saveTheme();
      applyTheme();
    });
  });

  document.getElementById("resetThemeBtn").addEventListener("click", () => {
    themeState = {
      palette: "teal-ice",
      customPrimary: "",
      customSecondary: "",
      customBg: "",
      embossDepth: 100,
      radius: 18,
      typeStyle: "editorial",
    };
    saveTheme();
    applyTheme();
  });

  // Edit Mode Toggle
  const toggleEditBtn = document.getElementById("toggleEditModeBtn");
  toggleEditBtn.addEventListener("click", () => {
    isEditing = !isEditing;
    document.body.classList.toggle("is-editing", isEditing);
    toggleEditBtn.setAttribute("aria-pressed", String(isEditing));
    document.getElementById("editModeLabel").textContent = isEditing ? "Done Editing" : "Edit Site";
    document.getElementById("editBanner").hidden = !isEditing;
    renderAll();
  });

  // Save inline contentEditable text changes on input
  document.addEventListener("input", (e) => {
    if (!isEditing) return;
    const target = e.target;
    if (target.dataset && target.dataset.edit) {
      appState.text[target.dataset.edit] = target.textContent.trim();
      saveState();
    }
    if (target.dataset && target.dataset.metricIdx !== undefined) {
      const idx = Number(target.dataset.metricIdx);
      const field = target.dataset.metricField;
      if (appState.metrics[idx]) {
        appState.metrics[idx][field] = target.textContent.trim();
        saveState();
      }
    }
  });

  // Edit Hero Portrait / Video
  document.getElementById("editHeroMediaBtn").addEventListener("click", () => {
    openModal(
      "Update Hero Photo or Video",
      `
      <form id="heroMediaForm" class="contact-form">
        <label class="field-label">Media Type</label>
        <select id="hmType" class="emboss-input">
          <option value="image" ${appState.heroMedia.type === "image" ? "selected" : ""}>Photograph / Graphic</option>
          <option value="video" ${appState.heroMedia.type === "video" ? "selected" : ""}>Looping MP4 Video</option>
        </select>
        <label class="field-label">Image or MP4 URL</label>
        <input type="text" id="hmUrl" class="emboss-input" value="${escapeAttr(appState.heroMedia.url)}" />
        <label class="field-label">Or Upload Local Photo File</label>
        <input type="file" id="hmFile" accept="image/*" class="emboss-input" />
        <button type="submit" class="emboss-btn btn-primary">Save Hero Media</button>
      </form>
      `
    );

    const fileInput = document.getElementById("hmFile");
    fileInput.addEventListener("change", () => {
      const file = fileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById("hmUrl").value = reader.result;
        document.getElementById("hmType").value = "image";
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("heroMediaForm").addEventListener("submit", (ev) => {
      ev.preventDefault();
      appState.heroMedia.type = document.getElementById("hmType").value;
      appState.heroMedia.url = document.getElementById("hmUrl").value.trim() || appState.heroMedia.url;
      saveState();
      renderHeroMedia();
      closeModal();
    });
  });

  // Add New System Case Study
  document.getElementById("addCaseStudyBtn").addEventListener("click", () => {
    openSystemEditor(null);
  });

  // Add New Media Item
  document.getElementById("addMediaBtn").addEventListener("click", () => {
    openMediaEditor(null);
  });

  // Export / Import / Reset Portfolio JSON
  document.getElementById("exportConfigBtn").addEventListener("click", () => {
    downloadJsonFile("archibald-portfolio-config.json", appState);
  });

  document.getElementById("importConfigInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        appState = { ...structuredClone(DEFAULT_DATA), ...imported };
        saveState();
        renderAll();
      } catch {
        alert("Invalid JSON configuration file.");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("resetConfigBtn").addEventListener("click", () => {
    if (confirm("Reset all portfolio text, systems, media, and links back to default?")) {
      appState = structuredClone(DEFAULT_DATA);
      saveState();
      renderAll();
    }
  });

  // Quick Search Modal
  document.getElementById("openSearchBtn").addEventListener("click", () => {
    openModal(
      "Search Systems, Workflows & Stack",
      `
      <input type="search" id="quickSearchInput" class="emboss-input" placeholder="Type e.g. n8n, MCP, RAG, video, compliance..." autofocus />
      <div id="quickSearchResults" style="display:grid;gap:0.65rem;margin-top:1rem;"></div>
      `
    );
    const input = document.getElementById("quickSearchInput");
    const results = document.getElementById("quickSearchResults");
    const runSearch = () => {
      const q = input.value.toLowerCase().trim();
      const matches = appState.systems.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.tags.some((t) => t.toLowerCase().includes(q))
      );
      results.innerHTML = matches.length
        ? matches
            .map(
              (m) => `
            <div class="quote-card">
              <strong>${escapeHtml(m.title)}</strong>
              <p style="margin-top:0.25rem;">${escapeHtml(m.description)}</p>
            </div>`
            )
            .join("")
        : <p>No matching systems found.</p>;
    };
    runSearch();
    input.addEventListener("input", runSearch);
  });

  // Lab Tabs
  document.querySelectorAll("[data-lab-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.labTab;
      document.querySelectorAll("[data-lab-tab]").forEach((t) => {
        t.classList.toggle("active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      document.querySelectorAll(".lab-panel").forEach((panel) => {
        const show = panel.id === lab-${target};
        panel.classList.toggle("active", show);
        panel.hidden = !show;
      });
    });
  });

  // Blueprint Copy & Download
  document.getElementById("copyBlueprintJsonBtn").addEventListener("click", () => {
    const bp = BLUEPRINTS.find((b) => b.id === activeBlueprintId) || BLUEPRINTS[0];
    navigator.clipboard.writeText(JSON.stringify(bp.schema, null, 2));
    const btn = document.getElementById("copyBlueprintJsonBtn");
    btn.textContent = "Copied!";
    setTimeout(() => (btn.textContent = "Copy JSON"), 1500);
  });

  document.getElementById("downloadBlueprintJsonBtn").addEventListener("click", () => {
    const bp = BLUEPRINTS.find((b) => b.id === activeBlueprintId) || BLUEPRINTS[0];
    downloadJsonFile(${bp.schema.workflow}.json, bp.schema);
  });

  // Simulator Presets & Run
  document.querySelectorAll("[data-sim-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-sim-preset]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("simPayloadInput").value = SIM_PRESETS[btn.dataset.simPreset];
      runSimulation();
    });
  });
  document.getElementById("runSimulationBtn").addEventListener("click", runSimulation);

  // ROI Sliders
  ["roiTasksSlider", "roiMinutesSlider", "roiRateSlider", "roiAutoPctSlider"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateRoiCalculator);
  });

  // Contact Form & Webhook JSON Copy
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const payload = buildInquiryPayload();
    const subject = encodeURIComponent(AI Automation Inquiry — ${payload.scope} (${payload.name}));
    const body = encodeURIComponent(
      Name: ${payload.name}\nEmail: ${payload.email}\nScope: ${payload.scope}\nTimeline: ${payload.timeline}\n\nSpecification:\n${payload.message}
    );
    document.getElementById("contactFeedback").textContent =
      "Inquiry payload structured! Opening your email client to dispatch to hello@archibaldzvault.com...";
    window.location.href = mailto:hello@archibaldzvault.com?subject=${subject}&body=${body};
  });

  document.getElementById("copyInquiryJsonBtn").addEventListener("click", () => {
    const payload = buildInquiryPayload();
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    document.getElementById("contactFeedback").textContent = "Structured webhook JSON payload copied to clipboard!";
  });

  // Global Delegated Clicks (Filters, Inspectors, Modals, Edit Actions)
  document.addEventListener("click", (e) => {
    const projFilter = e.target.closest("[data-proj-filter]");
    if (projFilter) {
      activeProjectFilter = projFilter.dataset.projFilter;
      renderSystems();
      return;
    }

    const mediaFilter = e.target.closest("[data-media-filter]");
    if (mediaFilter) {
      activeMediaFilter = mediaFilter.dataset.mediaFilter;
      renderMediaGallery();
      return;
    }

    const selectBp = e.target.closest("[data-select-bp]");
    if (selectBp) {
      activeBlueprintId = selectBp.dataset.selectBp;
      renderBlueprintInspector();
      return;
    }

    const inspectBp = e.target.closest("[data-inspect-bp]");
    if (inspectBp) {
      activeBlueprintId = inspectBp.dataset.inspectBp;
      renderBlueprintInspector();
      document.getElementById("lab").scrollIntoView({ behavior: "smooth" });
      return;
    }

    const viewSys = e.target.closest("[data-view-system]");
    if (viewSys) {
      const sys = appState.systems.find((s) => s.id === viewSys.dataset.viewSystem);
      if (sys) {
        openModal(
          sys.title,
          `
          ${renderVideoOrImageEmbed(sys)}
          <p style="margin-top:1rem;">${escapeHtml(sys.description)}</p>
          <div class="system-impact" style="margin-top:0.75rem;">${escapeHtml(sys.impact)}</div>
          `
        );
      }
      return;
    }

    const openMedia = e.target.closest("[data-open-media]");
    if (openMedia) {
      const item = appState.mediaGallery.find((m) => m.id === openMedia.dataset.openMedia);
      if (item) {
        openModal(
          item.title,
          `
          ${renderVideoOrImageEmbed(item)}
          <p style="margin-top:1rem;">${escapeHtml(item.caption)}</p>
          `
        );
      }
      return;
    }

    const editSys = e.target.closest("[data-edit-system]");
    if (editSys) {
      openSystemEditor(editSys.dataset.editSystem);
      return;
    }

    const delSys = e.target.closest("[data-del-system]");
    if (delSys) {
      appState.systems = appState.systems.filter((s) => s.id !== delSys.dataset.delSystem);
      saveState();
      renderSystems();
      return;
    }

    const editMed = e.target.closest("[data-edit-media]");
    if (editMed) {
      openMediaEditor(editMed.dataset.editMedia);
      return;
    }

    const delMed = e.target.closest("[data-del-media]");
    if (delMed) {
      appState.mediaGallery = appState.mediaGallery.filter((m) => m.id !== delMed.dataset.delMedia);
      saveState();
      renderMediaGallery();
      return;
    }

    const editSoc = e.target.closest("[data-edit-social]");
    if (editSoc) {
      openSocialEditor(editSoc.dataset.editSocial);
      return;
    }
  });

  document.getElementById("closeModalBtn").addEventListener("click", closeModal);
  document.getElementById("closeModalBackdrop").addEventListener("click", closeModal);
});

// Editors for Systems, Media, and Social Links
function openSystemEditor(sysId) {
  const existing = sysId ? appState.systems.find((s) => s.id === sysId) : null;
  const item = existing || {
    id: sys-${Date.now()},
    category: "AI Workflows",
    title: "",
    description: "",
    impact: "",
    tags: ["n8n", "AI Agents", "Webhooks"],
    mediaType: "image",
    mediaUrl: makeSvgArt("New AI Automation System", "Custom Architecture & Live Metrics", "#0B4F53", "#0600AB"),
    videoUrl: "",
    blueprintId: "bp-triage",
  };

  openModal(
    existing ? "Edit Automation System" : "Add New Automation System",
    `
    <form id="sysEditForm" class="contact-form">
      <label class="field-label">System Title</label>
      <input type="text" id="seTitle" class="emboss-input" value="${escapeAttr(item.title)}" required />
      <label class="field-label">Category</label>
      <select id="seCat" class="emboss-input">
        <option ${item.category === "Agents & MCP" ? "selected" : ""}>Agents & MCP</option>
        <option ${item.category === "AI Workflows" ? "selected" : ""}>AI Workflows</option>
        <option ${item.category === "Videos & Demos" ? "selected" : ""}>Videos & Demos</option>
        <option ${item.category === "Architecture" ? "selected" : ""}>Architecture</option>
      </select>
      <label class="field-label">Description</label>
      <textarea id="seDesc" class="emboss-input" rows="3" required>${escapeHtml(item.description)}</textarea>
      <label class="field-label">Measured Outcome / ROI</label>
      <input type="text" id="seImpact" class="emboss-input" value="${escapeAttr(item.impact)}" required />
      <label class="field-label">Stack Tags (comma-separated)</label>
      <input type="text" id="seTags" class="emboss-input" value="${escapeAttr(item.tags.join(", "))}" />
      <label class="field-label">Cover Image URL (or upload below)</label>
      <input type="text" id="seImg" class="emboss-input" value="${escapeAttr(item.mediaUrl)}" />
      <input type="file" id="seFile" accept="image/*" class="emboss-input" />
      <label class="field-label">Optional Demo Video URL (YouTube or MP4)</label>
      <input type="text" id="seVid" class="emboss-input" placeholder="https://youtube.com/watch?v=... or .mp4" value="${escapeAttr(item.videoUrl || "")}" />
      <button type="submit" class="emboss-btn btn-primary">Save System</button>
    </form>
    `
  );

  const fileInput = document.getElementById("seFile");
  fileInput.addEventListener("change", () => {
    const f = fileInput.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => (document.getElementById("seImg").value = r.result);
    r.readAsDataURL(f);
  });

  document.getElementById("sysEditForm").addEventListener("submit", (e) => {
    e.preventDefault();
    item.title = document.getElementById("seTitle").value.trim();
    item.category = document.getElementById("seCat").value;
    item.description = document.getElementById("seDesc").value.trim();
    item.impact = document.getElementById("seImpact").value.trim();
    item.tags = document
      .getElementById("seTags")
      .value.split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    item.mediaUrl = document.getElementById("seImg").value.trim() || item.mediaUrl;
    item.videoUrl = document.getElementById("seVid").value.trim();

    if (!existing) appState.systems.unshift(item);
    saveState();
    renderSystems();
    closeModal();
  });
}

function openMediaEditor(mediaId) {
  const existing = mediaId ? appState.mediaGallery.find((m) => m.id === mediaId) : null;
  const item = existing || {
    id: med-${Date.now()},
    category: "Videos & Demos",
    type: "image",
    title: "",
    caption: "",
    url: makeSvgArt("Workflow Demo & Media", "High-Definition Architecture Snapshot", "#0B4F53", "#0600AB"),
    videoUrl: "",
  };

  openModal(
    existing ? "Edit Photo / Video Item" : "Add Photo or Video Demo",
    `
    <form id="medEditForm" class="contact-form">
      <label class="field-label">Title</label>
      <input type="text" id="meTitle" class="emboss-input" value="${escapeAttr(item.title)}" required />
      <label class="field-label">Category</label>
      <select id="meCat" class="emboss-input">
        <option ${item.category === "Architecture" ? "selected" : ""}>Architecture</option>
        <option ${item.category === "Agents & MCP" ? "selected" : ""}>Agents & MCP</option>
        <option ${item.category === "Videos & Demos" ? "selected" : ""}>Videos & Demos</option>
        <option ${item.category === "AI Workflows" ? "selected" : ""}>AI Workflows</option>
      </select>
      <label class="field-label">Caption</label>
      <input type="text" id="meCap" class="emboss-input" value="${escapeAttr(item.caption)}" required />
      <label class="field-label">Thumbnail / Photo URL (or upload file)</label>
      <input type="text" id="meUrl" class="emboss-input" value="${escapeAttr(item.url)}" />
      <input type="file" id="meFile" accept="image/*" class="emboss-input" />
      <label class="field-label">Video URL (YouTube or MP4 — leave blank if photo only)</label>
      <input type="text" id="meVid" class="emboss-input" value="${escapeAttr(item.videoUrl || "")}" />
      <button type="submit" class="emboss-btn btn-primary">Save Media Item</button>
    </form>
    `
  );

  const fileInput = document.getElementById("meFile");
  fileInput.addEventListener("change", () => {
    const f = fileInput.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => (document.getElementById("meUrl").value = r.result);
    r.readAsDataURL(f);
  });

  document.getElementById("medEditForm").addEventListener("submit", (e) => {
    e.preventDefault();
    item.title = document.getElementById("meTitle").value.trim();
    item.category = document.getElementById("meCat").value;
    item.caption = document.getElementById("meCap").value.trim();
    item.url = document.getElementById("meUrl").value.trim() || item.url;
    item.videoUrl = document.getElementById("meVid").value.trim();
    item.type = item.videoUrl ? "video" : "image";

    if (!existing) appState.mediaGallery.unshift(item);
    saveState();
    renderMediaGallery();
    closeModal();
  });
}

function openSocialEditor(socId) {
  const item = appState.socials.find((s) => s.id === socId);
  if (!item) return;
  openModal(
    Edit ${item.platform} Link,
    `
    <form id="socEditForm" class="contact-form">
      <label class="field-label">Display Handle / Label</label>
      <input type="text" id="soHandle" class="emboss-input" value="${escapeAttr(item.handle)}" required />
      <label class="field-label">Profile URL</label>
      <input type="text" id="soUrl" class="emboss-input" value="${escapeAttr(item.url)}" required />
      <button type="submit" class="emboss-btn btn-primary">Save Social Link</button>
    </form>
    `
  );
  document.getElementById("socEditForm").addEventListener("submit", (e) => {
    e.preventDefault();
    item.handle = document.getElementById("soHandle").value.trim();
    item.url = document.getElementById("soUrl").value.trim();
    saveState();
    renderSocials();
    closeModal();
  });
}

function buildInquiryPayload() {
  return {
    source: "archibaldzvault.com",
    timestamp: new Date().toISOString(),
    name: document.getElementById("cName").value.trim() || "Prospective Client",
    email: document.getElementById("cEmail").value.trim() || "client@example.com",
    scope: document.getElementById("cScope").value,
    timeline: document.getElementById("cTimeline").value,
    message: document.getElementById("cMessage").value.trim(),
  };
}

function downloadJsonFile(filename, dataObj) {
  const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}