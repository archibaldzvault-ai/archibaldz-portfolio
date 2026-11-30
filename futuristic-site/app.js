const blueprints = {
  vertexflow: {
    file: "archibald://pipelines/vertexflow-router.json",
    data: {
      pipeline: "VertexFlow AI Lead Intake & Priority Router",
      trigger: "Webhook POST /api/intake",
      stages: [
        "1. Validate & normalize inbound prospect payload",
        "2. Score scope, urgency & automation readiness via LLM",
        "3. Persist structured record to database",
        "4. Route HIGH priority leads to instant alert & tailored brief"
      ],
      status: "READY"
    }
  },
  storytelling: {
    file: "archibald://pipelines/storytelling-engine.json",
    data: {
      pipeline: "Automated Storytelling & Media Engine",
      trigger: "Scheduled Queue / Topic Seed",
      stages: [
        "1. Check vector/topic history to prevent duplicate stories",
        "2. Generate narrative beats & visual prompt sheets",
        "3. Synthesize voice narration & assemble media assets",
        "4. Export publish-ready package with metadata"
      ],
      status: "ACTIVE"
    }
  },
  vault: {
    file: "archibald://pipelines/digital-vault-flow.json",
    data: {
      pipeline: "Digital Vault & Automated Fulfilment",
      trigger: "Checkout Completed Webhook",
      stages: [
        "1. Verify payment event & customer payload",
        "2. Provision access link / digital asset bundle",
        "3. Enroll buyer in onboarding email sequence",
        "4. Log transaction telemetry"
      ],
      status: "READY"
    }
  }
};

// Dynamic footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll progress bar
const scrollBar = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  scrollBar.style.width = ${pct}%;
});

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Filter cards
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".glass-card[data-category]");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.style.display = match ? "" : "none";
    });
  });
});

// Workflow inspector
const traceTitle = document.getElementById("traceTitle");
const traceOutput = document.getElementById("traceOutput");

function loadBlueprint(key) {
  const item = blueprints[key] || blueprints.vertexflow;
  traceTitle.textContent = item.file;
  traceOutput.textContent = JSON.stringify(item.data, null, 2);
}

document.querySelectorAll(".inspect-trigger").forEach((btn) => {
  btn.addEventListener("click", () => {
    loadBlueprint(btn.dataset.system);
    document.getElementById("architecture").scrollIntoView({ behavior: "smooth" });
  });
});

loadBlueprint("vertexflow");

// Intersection reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));