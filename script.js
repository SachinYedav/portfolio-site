// ---------- Small Utilities ----------
const el = (s) => document.querySelector(s);
const els = (s) => Array.from(document.querySelectorAll(s));

// ---------- Project Data ----------
const projects = [
    {
    title: "Sales Performance & Forecasting Dashboard",
    desc: "Designed a multi-layered Excel dashboard to track monthly sales, regional KPIs, and predictive forecasts.",
    tags: ["Excel", "Forecasting", "Automation"],
    details: `• Automated data refresh using Power Query  
• Built 12-month rolling forecast model  
• Region-wise KPI cards, trend lines, variance analysis  
• Added dynamic slicers for product, region & sales teams  
• Reduced monthly reporting time from 6 hours to 20 minutes`,
    sampleUrl: "samples/sales_dashboard.xlsx"
  },
  {
    title: "Inventory Optimization & Reorder Management System",
    desc: "Created an end-to-end inventory tracking system with automated alerts and reorder logic.",
    tags: ["Excel", "Data Modelling", "Operations"],
    details: `• Real-time stock tracking with conditional formatting  
• Automated reorder level calculation (lead time + safety stock)  
• Visual depletion alerts and supplier tracking  
• Created dashboard for SKU-wise age, movement & slow-moving items`,
    sampleUrl: "samples/inventory_tracker.xlsx"
  },
  {
    title: "Automated HR Attendance & Overtime Tracker",
    desc: "Built a unified sheet to automate attendance, shift timings, and overtime calculations.",
    tags: ["Excel", "Automation", "HR"],
    details: `• Input forms using data validation  
• Overtime calculation using dynamic formulas  
• Auto-generated monthly summary per employee  
• Export-ready payroll sheets`,
    sampleUrl: "samples/hr_attendance.xlsx"
  },
    {
    title: "Client Presentation Suite for Leadership Meetings",
    desc: "Developed branded PowerPoint templates for recurring executive & stakeholder presentations.",
    tags: ["PowerPoint", "Branding", "Design"],
    details: `
      • Built Slide Masters, reusable layouts & branded theme  
      • Added data-linked Excel charts  
      • Created ready-to-use templates for strategy, finance & ops  
      • Ensured formatting consistency for all departments  
    `,
    sampleUrl: "samples/client_Presentation_Template.pptx"
  },
  {
    title: "Document Automation & Standardization Toolkit",
    desc: "Automated recurring Word documents using templates, styles, and fields.",
    tags: ["Word", "Automation", "Templates"],
    details: `
      • Created custom TOC, headings & branded styles  
      • Automated header/footer fields (dates, author, version)  
      • Built client-ready proposal and report templates  
      • Reduced document creation time by 60%  
    `,
    sampleUrl: "samples/word_automation.docx"
  },
  {
    title: "Power BI Executive Insights Dashboard",
    desc: "Delivered a real-time interactive BI dashboard with drill-downs for leadership.",
    tags: ["Power BI", "Analytics", "Reporting"],
    details: `
      • Integrated multiple data sources (Excel, SQL exports)  
      • Implemented row-level security  
      • Added drill-downs and custom DAX KPIs  
      • Published to Power BI Service with auto refresh  
    `,
    sampleUrl: "samples/powerBi_Dashboard.xlsx"
  },
  {
    title: "Financial Budget vs Actual Tracking Model",
    desc: "Built a dynamic budgeting model comparing planned vs actual spend with automated variance analysis.",
    tags: ["Excel", "Finance", "Automation"],
    details: `
      • Automated monthly data import using Power Query  
      • Department-wise variance (₹, %) with conditional alerts  
      • Dynamic charts for YoY, QoQ comparison  
      • Automated PDF export for management review  
    `,
    sampleUrl: "samples/Financial_Budget_vs_Actual_Tracker.xlsx"
  },
  {
    title: "Customer Support Insights Dashboard",
    desc: "Designed analytics dashboard to track support tickets, SLA breaches, and resolution time.",
    tags: ["Excel", "Analytics", "Operations"],
    details: `
      • Ticket categorization with Power Query transformations  
      • SLA compliance monitoring with red-yellow-green indicators  
      • Agent productivity scoring  
      • Monthly trend analysis for issue types  
    `,
    sampleUrl: "samples/Customer_Support_Insights_Dashboard.xlsx"
  },
  {
    title: "Marketing Campaign Performance Tracker",
    desc: "Created a ROI analysis model for marketing campaigns with CAC, retention & conversion metrics.",
    tags: ["Excel", "Marketing", "Data Analysis"],
    details: `
      • CAC, LTV & ROI auto-calculated  
      • Multi-channel performance (Google, Meta, Email)  
      • Funnel visualization & conversion heatmap  
      • Campaign comparison dashboard with slicers  
    `,
    sampleUrl: "samples/Marketing_Campaign_Performance_Tracker.xlsx"
  },
];

el("#downloadCV").addEventListener("click", () => {
  showToast("CV download started");
});

// ---------- Render Project Cards ----------
function renderProjects() {
  const wrap = el("#projectsList");
  wrap.innerHTML = "";

  projects.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "card project-item";

    card.innerHTML = `
      <div class="project-meta">
        <div class="dot" aria-hidden="true">${i + 1}</div>
        <div>
          <div class="project-title">${p.title}</div>
          <div class="muted small-text">${p.desc}</div>
        </div>
      </div>

      <div class="project-actions">
        <div class="project-tags muted small-text">${p.tags.join(" • ")}</div>
        <div class="project-btns">
          <button class="btn btn-outline" data-view="${i}">View</button>
          <button class="btn" data-share="${i}">Share</button>
        </div>
      </div>
    `;

    wrap.appendChild(card);
  });
}

// ---------- Modal System ----------
const backdrop = el("#backdrop");
const modal = el("#backdrop .modal");
const modalTitle = el("#modalTitle");
const modalBody = el("#modalBody");
const modalActions = el("#modalActions");
const modalClose = el("#modalClose");
const modalSecondary = el("#modalSecondary");

let lastFocused = null;

function showModal({
  title = "",
  html = "",
  actions = [],
  secondaryText = "",
  onClose = null,
}) {
  lastFocused = document.activeElement;

  modalTitle.textContent = title;
  modalBody.innerHTML = html;

  modalActions.innerHTML = "";
  modalSecondary.style.display = secondaryText ? "inline-block" : "none";
  modalSecondary.textContent = secondaryText;

  actions.forEach((a) => {
    const btn = document.createElement("button");
    btn.className = "btn " + (a.primary ? "btn-primary" : "");
    btn.textContent = a.label;

    btn.addEventListener("click", () => {
      a.onClick && a.onClick();
      if (a.closeOnClick !== false) closeModal();
    });

    modalActions.appendChild(btn);
  });

  modalSecondary.onclick = () => {
    onClose && onClose();
    closeModal();
  };

  backdrop.classList.add("show");
  backdrop.setAttribute("aria-hidden", "false");
}

function closeModal() {
  backdrop.classList.remove("show");
  backdrop.setAttribute("aria-hidden", "true");

  if (lastFocused) lastFocused.focus();
}

modalClose.addEventListener("click", closeModal);
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeModal();
});

// ESC key closes modal
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && backdrop.classList.contains("show")) closeModal();
});

// ---------- Toast ----------
const toastEl = el("#toast");
let toastTimer = null;

function showToast(msg, time = 2500) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), time);
}

// ---------- Modern Clipboard Helper ----------
async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied to clipboard");
      return true;
    } catch (err) {
      console.error("Clipboard API failed", err);
    }
  }

  // Fallback
  try {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "absolute";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showToast("Copied to clipboard");
    return true;
  } catch (err) {
    console.error("Fallback copy failed", err);
    return false;
  }
}

// ---------- Escape HTML ----------
function escapeHtml(str) {
  return String(str).replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

el("#copyEmail").addEventListener("click", async () => {
  const email = "pawankumar@gmail.com";

  if (await copyToClipboard(email)) {
    // Success handled in function
  } else {
    showModal({
      title: "Copy manually",
      html: `<input value="${escapeHtml(email)}" class="share-input">`,
      actions: [{ label: "OK", primary: true }],
    });
  }
});

// ---------- Contact Form ----------
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

el("#contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = el("#name").value.trim();
  const email = el("#email").value.trim();
  const message = el("#message").value.trim();

  if (!name || !email || !message) {
    return showModal({
      title: "Incomplete",
      html: "Please fill all fields.",
      actions: [{ label: "OK", primary: true }],
    });
  }

  if (!validateEmail(email)) {
    return showModal({
      title: "Invalid Email",
      html: "Please enter a valid email address.",
      actions: [{ label: "OK", primary: true }],
    });
  }

  showModal({
    title: "Sending",
    html: `<div class="sending"><div class="spinner"></div>Sending message...</div>`,
    actions: [],
  });

  await new Promise((r) => setTimeout(r, 1200));

  closeModal();

  showModal({
    title: "Message Sent",
    html: `Thanks <b>${escapeHtml(name)}</b>. I'll reply to <i>${escapeHtml(
      email
    )}</i>.`,
    actions: [{ label: "Close", primary: true }],
  });

  el("#contactForm").reset();
});

// ---------- Hire Button ----------
el("#hireBtn").addEventListener("click", () => {
  el("#message").value =
    "Hello Pawan, I would like to discuss a job or consulting opportunity.";
  document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
  el("#name").focus();
});

// ---------- View / Share (Delegation) ----------
document.addEventListener("click", async (ev) => {
  const viewBtn = ev.target.closest("[data-view]");
  const shareBtn = ev.target.closest("[data-share]");

  // ----- View -----
  if (viewBtn) {
    const i = parseInt(viewBtn.dataset.view);
    const p = projects[i];

    showModal({
      title: p.title,
      html: `
        <div>${escapeHtml(p.details)}</div>
        <hr>
        <b>Summary:</b> ${escapeHtml(p.desc)}
        <div class="muted mt-8">Tags: ${p.tags.join(", ")}</div>
      `,
      actions: [
  {
    label: "Download Sample",
    primary: true,
    onClick: () => {
      // Replace with actual project sample URL
      const sampleUrl = p.sampleUrl || "#";
      if (sampleUrl === "#") {
        showToast("Sample not available");
      } else {
        window.open(sampleUrl, "_blank");
      }
    }
  },
  {
    label: "Request similar work",
    primary: true,
    onClick: () => {
      el("#message").value = "I want a project similar to: " + p.title;
      document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
      el("#name").focus();
    }
  }
]

    });
  }

  // ----- Share -----
  if (shareBtn) {
    const i = parseInt(shareBtn.dataset.share);
    const p = projects[i];
    const url = location.origin + location.pathname + "#projects";
    const shareText = encodeURIComponent(p.title + " - " + p.desc);
    const encodedUrl = encodeURIComponent(url);

    // -------- 1. Native Share API (if supported) --------
    if (navigator.share) {
      try {
        await navigator.share({ title: p.title, text: p.desc, url });
        showToast("Shared");
        return;
      } catch (err) {
        console.error("Share API failed", err);
        // Fallback
      }
    }

    // -------- 2. WhatsApp / Facebook URLs --------
    const whatsappURL = `https://api.whatsapp.com/send?text=${shareText}%20${encodedUrl}`;
    const facebookURL = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;

    // -------- 3. Custom Share Modal --------
    showModal({
      title: "Share Project",
      html: `
        <div class="share-wrap">
          <button id="waShare" class="share-whatsapp">
            <span class="share-icon"><i class="fa-brands fa-whatsapp"></i></span> Share on WhatsApp
          </button>

          <button id="fbShare" class="share-facebook">
            <span class="share-icon"><i class="fa-brands fa-facebook"></i></span> Share on Facebook
          </button>

          <div class="share-divider"><i class="fa-solid fa-paperclip"></i></div>

          <input id="shareInput" class="share-input" value="${url}">
        </div>
      `,
      actions: [
        {
          label: "Copy Link",
          primary: true,
          closeOnClick: false,
          onClick: async () => {
            const val = el("#shareInput").value;
            await copyToClipboard(val);
          },
        },
        { label: "Close" },
      ],
    });

    // -------- 4. Attach share button clicks AFTER modal loads --------
    // Use requestAnimationFrame for better timing
    requestAnimationFrame(() => {
      const waShare = el("#waShare");
      const fbShare = el("#fbShare");
      if (waShare) waShare.onclick = () => (window.location.href = whatsappURL);
      if (fbShare) fbShare.onclick = () => window.open(facebookURL, "_blank");
    });
  }
});

// ---------- Auto-Fade on Scroll ----------
const fadeEls = els("[data-fade]");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) en.target.classList.add("in");
    });
  },
  { threshold: 0.12 }
);
fadeEls.forEach((n) => io.observe(n));

// ---------- Mobile Menu ----------
const hamburger = el("#hamburger");
const mainNav = el("#mainNav");

hamburger.addEventListener("click", () => {
  const isCurrentlyOpen = hamburger.getAttribute("aria-expanded") === "true";
  hamburger.setAttribute("aria-expanded", !isCurrentlyOpen);
  mainNav.classList.toggle("open", !isCurrentlyOpen);
});

// Auto-hide on nav click
els("#mainNav a").forEach((link) =>
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  })
);

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  el("#year").textContent = new Date().getFullYear();
  renderProjects();
});
