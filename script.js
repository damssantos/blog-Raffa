/* ==========================================================================
   Portofolio Kewarganegaraan — Interactivity & Weekly Modules Data
   ========================================================================== */

const MODULES_DATA = [
  {
    number: "01",
    title: "Negara dan Kekuasaan",
    summary:
      "Memahami hakikat negara, sumber legitimasi kekuasaan, serta relasi antara pemerintah dan warga negara.",
    objective:
      "Mahasiswa mampu menjelaskan unsur terbentuknya negara, sumber legitimasi kekuasaan yang demokratis, serta hubungan timbal balik antara pemerintah dan warga negara dalam kontrak sosial.",
    points: [
      "Unsur konstitutif dan deklaratif berdirinya suatu negara",
      "Sumber legitimasi kekuasaan (rasional-legal, tradisional, dan kedaulatan rakyat)",
      "Pembatasan kekuasaan melalui mekanisme checks and balances",
      "Relasi hak dan kewajiban antara negara dan warga negara"
    ],
    reflection:
      "Kekuasaan negara tidak berdiri sendiri; legitimasinya bersumber dari rakyat dan harus dijalankan untuk kesejahteraan umum."
  },
  {
    number: "02",
    title: "Rule of Law dan Konstitusi",
    summary:
      "Telaah prinsip supremasi hukum, konstitusionalisme UUD 1945, dan perlindungan hukum bagi masyarakat.",
    objective:
      "Mahasiswa memahami prinsip negara hukum (Rule of Law), kedudukan UUD NRI Tahun 1945 sebagai konstitusi tertinggi, serta perannya dalam melindungi hak warga negara.",
    points: [
      "Prinsip supremasi hukum (supremacy of law) dan kesetaraan di hadapan hukum",
      "Konstitusionalisme dan pembatasan kewenangan lembaga negara dalam UUD 1945",
      "Peran peradilan yang independen dalam menjamin perlindungan hukum",
      "Kepatuhan hukum dan kesadaran konstitusional warga negara"
    ],
    reflection:
      "Supremasi hukum memastikan kebijakan publik berpijak pada aturan yang adil dan melindungi masyarakat dari penyalahgunaan wewenang."
  },
  {
    number: "03",
    title: "Demokrasi",
    summary:
      "Kajian mengenai kedaulatan rakyat, partisipasi publik, kebebasan berpendapat, dan akuntabilitas pemerintah.",
    objective:
      "Mahasiswa mampu menganalisis prinsip kedaulatan rakyat, mekanisme partisipasi publik yang konstruktif, serta pentingnya akuntabilitas dan transparansi pemerintahan.",
    points: [
      "Hakikat kedaulatan rakyat dalam sistem Demokrasi Pancasila",
      "Partisipasi politik warga negara di ruang publik maupun ruang digital",
      "Kebebasan berpendapat yang disertai etika dan tanggung jawab faktual",
      "Akuntabilitas, transparansi, dan pengawasan publik terhadap kebijakan"
    ],
    reflection:
      "Demokrasi yang sehat membutuhkan warga negara yang aktif berpartisipasi, kritis terhadap kebijakan, dan tetap menjaga ruang dialog."
  },
  {
    number: "04",
    title: "HAM (Hak Asasi Manusia)",
    summary:
      "Pembahasan mengenai Hak Asasi Manusia, prinsip universalitas, serta kewajiban negara dalam melindungi HAM.",
    objective:
      "Mahasiswa memahami konsep dasar dan prinsip universalitas Hak Asasi Manusia serta tanggung jawab negara dan warga negara dalam menghormati, melindungi, dan memenuhi HAM.",
    points: [
      "Sifat universal, tidak dapat dicabut, dan saling bergantung dari HAM",
      "Jaminan HAM dalam UUD NRI Tahun 1945 dan peraturan perundang-undangan nasional",
      "Kewajiban negara (to respect, to protect, to fulfill) terhadap hak sipil dan ekonomi",
      "Keselarasan antara kebebasan individu dan penghormatan terhadap hak orang lain"
    ],
    reflection:
      "Perlindungan HAM dimulai dari pengakuan atas martabat setiap manusia, termasuk hak ekonomi dan kebebasan sipil warga negara."
  },
  {
    number: "05",
    title: "Multikulturalisme",
    summary:
      "Pemahaman tentang keberagaman budaya, toleransi, inklusivitas, dan persatuan dalam bingkai Bhinneka Tunggal Ika.",
    objective:
      "Mahasiswa mampu menumbuhkan sikap toleran, inklusif, dan menghargai keberagaman suku, agama, ras, serta budaya untuk menjaga persatuan nasional.",
    points: [
      "Realitas kemajemukan masyarakat Indonesia sebagai kekayaan bangsa",
      "Penerapan nilai Bhinneka Tunggal Ika dalam kehidupan bermasyarakat",
      "Pencegahan diskriminasi, stereotip, dan polarisasi sosial di era digital",
      "Kolaborasi lintas identitas untuk memperkuat kohesi dan persatuan nasional"
    ],
    reflection:
      "Keberagaman menjadi kekuatan pemersatu ketika setiap warga negara mengedepankan empati, toleransi, dan dialog yang inklusif."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initReadingProgress();
  initModules();
  initShowcaseFilters();
  initLightbox();
  initReportModal();
  initPodcastSourceHelper();
  initScrollReveal();
});

/* --------------------------------------------------------------------------
   Navigation & Active Scroll Tracking
   -------------------------------------------------------------------------- */
function initNavigation() {
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   Reading Progress Bar
   -------------------------------------------------------------------------- */
function initReadingProgress() {
  const bar = document.getElementById("readingProgress");
  if (!bar) return;

  const updateBar = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, percent))}%`;
  };

  window.addEventListener("scroll", updateBar, { passive: true });
  updateBar();
}

/* --------------------------------------------------------------------------
   Materi Kuliah List & Detail Modal
   -------------------------------------------------------------------------- */
function initModules() {
  const list = document.getElementById("modulesList");
  if (!list) return;

  list.innerHTML = "";

  MODULES_DATA.forEach((mod) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "topic-row";
    row.innerHTML = `
      <span class="topic-num">${escapeHtml(mod.number)}</span>
      <h3 class="topic-title">${escapeHtml(mod.title)}</h3>
      <p class="topic-desc">${escapeHtml(mod.summary)}</p>
      <span class="topic-action">Baca Materi →</span>
    `;
    row.addEventListener("click", () => openModuleModal(mod));
    list.appendChild(row);
  });
}

function openModuleModal(mod) {
  const modal = document.getElementById("moduleModal");
  if (!modal) return;

  document.getElementById("modalModuleWeek").textContent = `Materi ${mod.number}`;
  document.getElementById("modalModuleTitle").textContent = mod.title;
  document.getElementById("modalModuleObjective").textContent = mod.objective;
  document.getElementById("modalModuleSummary").textContent = mod.summary;
  document.getElementById("modalModuleReflection").textContent = mod.reflection;

  const listEl = document.getElementById("modalModulePoints");
  listEl.innerHTML = "";
  mod.points.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    listEl.appendChild(li);
  });

  openModal(modal);
}

/* --------------------------------------------------------------------------
   Showcase Karya Filter Tabs
   -------------------------------------------------------------------------- */
function initShowcaseFilters() {
  const buttons = document.querySelectorAll("[data-work-filter]");
  const cards = document.querySelectorAll("[data-work-type]");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.workFilter;
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const visible = target === "all" || card.dataset.workType === target;
        card.classList.toggle("hidden", !visible);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   Infographic Lightbox & Modal Helpers
   -------------------------------------------------------------------------- */
function initLightbox() {
  const trigger = document.getElementById("infographicTrigger");
  const btn = document.getElementById("openLightboxBtn");
  const lightbox = document.getElementById("lightboxModal");
  const srcImg = document.getElementById("infographicImage");
  const lightboxImg = document.getElementById("lightboxImg");

  const showLightbox = () => {
    if (!lightbox || !srcImg || !lightboxImg) return;
    lightboxImg.src = srcImg.src;
    openModal(lightbox);
  };

  if (trigger) {
    trigger.addEventListener("click", showLightbox);
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showLightbox();
      }
    });
  }

  if (btn) {
    btn.addEventListener("click", showLightbox);
  }

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      const targetModal = document.getElementById(el.dataset.closeModal);
      if (targetModal) closeModal(targetModal);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".modal:not([hidden])").forEach((m) => closeModal(m));
  });
}

/* --------------------------------------------------------------------------
   Laporan Penelitian Modal & Optional Local PDF Check
   -------------------------------------------------------------------------- */
function initReportModal() {
  const trigger = document.getElementById("reportTrigger");
  const btn = document.getElementById("openReportBtn");
  const modal = document.getElementById("reportModal");
  const pdfLink = document.getElementById("reportPdfLink");

  const showReport = () => {
    if (modal) openModal(modal);
  };

  if (trigger) {
    trigger.addEventListener("click", showReport);
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showReport();
      }
    });
  }

  if (btn) {
    btn.addEventListener("click", showReport);
  }

  if (pdfLink && window.location.protocol !== "file:") {
    fetch(pdfLink.getAttribute("href"), { method: "HEAD" })
      .then((res) => {
        if (res.ok) pdfLink.classList.remove("hidden");
      })
      .catch(() => {});
  }
}

function openModal(modal) {
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  modal.hidden = true;
  const anyOpen = document.querySelector(".modal:not([hidden])");
  if (!anyOpen) {
    document.body.style.overflow = "";
  }
}

/* --------------------------------------------------------------------------
   Podcast YouTube / Local Video Switcher
   -------------------------------------------------------------------------- */
const DEFAULT_YOUTUBE_ID = "7MV_2lO0d2E";

function initPodcastSourceHelper() {
  const toggleBtn = document.getElementById("toggleEmbedHelper");
  const form = document.getElementById("embedHelperForm");
  const input = document.getElementById("youtubeUrlInput");
  const resetBtn = document.getElementById("resetVideoBtn");
  const stage = document.getElementById("videoStage");
  const label = document.getElementById("activeVideoLabel");

  if (!toggleBtn || !form || !stage || !label) return;

  renderYouTubeStage(stage, label, DEFAULT_YOUTUBE_ID);

  toggleBtn.addEventListener("click", () => {
    form.classList.toggle("hidden");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const videoId = extractYouTubeId(input.value.trim());
    if (!videoId) {
      alert("Link YouTube tidak dikenali. Gunakan URL seperti https://www.youtube.com/watch?v=...");
      return;
    }

    renderYouTubeStage(stage, label, videoId);
    form.classList.add("hidden");
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      renderYouTubeStage(stage, label, DEFAULT_YOUTUBE_ID);
      input.value = "";
      form.classList.add("hidden");
    });
  }
}

function renderYouTubeStage(stage, label, videoId) {
  const isLocalFile = window.location.protocol === "file:";

  if (isLocalFile) {
    stage.innerHTML = `
      <a class="yt-fallback-card" href="https://www.youtube.com/watch?v=${videoId}" target="_blank" rel="noopener noreferrer" aria-label="Putar Video Podcast di YouTube">
        <img src="https://i.ytimg.com/vi/${videoId}/hqdefault.jpg" onerror="this.onerror=null;this.src='assets/podcast-poster.svg';" alt="Thumbnail Video Podcast Kewarganegaraan" />
        <span class="yt-play-btn" aria-hidden="true"></span>
        <span class="yt-fallback-caption">Mode file lokal — Klik untuk putar di YouTube</span>
      </a>
    `;
    label.textContent = `YouTube (youtu.be/${videoId}) • Pratinjau file lokal`;
    return;
  }

  stage.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?rel=0" title="Video Podcast Kewarganegaraan" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  label.textContent = `YouTube (youtu.be/${videoId})`;
}

function extractYouTubeId(url) {
  if (!url) return null;
  const regex = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

/* --------------------------------------------------------------------------
   Scroll Reveal Animation
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((el) => observer.observe(el));
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
