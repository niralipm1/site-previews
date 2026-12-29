const BUSINESS = {
  name: "Fine Lines Aesthetics Ltd",
  whatsapp: "447395268785",
  email: "finelinesaesthetics2024@outlook.com",
  bookingPortal: "https://portal.aestheticnursesoftware.com/book-online/9926",
  timeZone: "Europe/London",
};

const SERVICES = [
  {
    name: "Anti-Wrinkle Treatment — 1 Area",
    category: "Aesthetics",
    price: 120,
    duration: 30,
    popular: false,
    description:
      "Smooth fine lines and wrinkles with precision anti-wrinkle injections for a refreshed look.",
  },
  {
    name: "Anti-Wrinkle Treatment — 2 Areas",
    category: "Aesthetics",
    price: 160,
    duration: 30,
    popular: false,
    description:
      "Target two areas for a more comprehensive, natural-looking anti-wrinkle treatment.",
  },
  {
    name: "Anti-Wrinkle Treatment — 3 Areas",
    category: "Aesthetics",
    price: 220,
    duration: 45,
    popular: false,
    description:
      "Full anti-wrinkle treatment covering three areas for balanced, lasting results.",
  },
  {
    name: "Lip Enhancement",
    category: "Aesthetics",
    price: 180,
    duration: 60,
    popular: true,
    description:
      "Beautiful, natural-looking lip augmentation tailored to your desired shape and volume.",
  },
  {
    name: "Dermal Fillers — Lips",
    category: "Aesthetics",
    price: 170,
    duration: 60,
    popular: false,
    description:
      "Enhance and restore volume with expertly placed dermal fillers for soft, defined lips.",
  },
  {
    name: "Jawline Contouring (Dermal Fillers)",
    category: "Aesthetics",
    price: 150,
    duration: 60,
    popular: false,
    description:
      "Achieve a sculpted, defined jawline with expertly placed dermal fillers.",
  },
  {
    name: "Skin Boosters",
    category: "Aesthetics",
    price: 150,
    duration: 45,
    popular: false,
    description:
      "Deep hydration treatments that improve skin quality, texture, and radiance from within.",
  },
  {
    name: "Fat Dissolving",
    category: "Aesthetics",
    price: 200,
    duration: 45,
    popular: false,
    description:
      "Non-surgical fat reduction for stubborn areas, helping you achieve a contoured silhouette.",
  },
  {
    name: "Vitamin B12 Injection",
    category: "Wellness",
    price: 30,
    duration: 15,
    popular: false,
    description:
      "Boost your energy and wellbeing with targeted vitamin B12 injections.",
  },
  {
    name: "Vitamin Injection Package",
    category: "Wellness",
    price: 75,
    duration: 15,
    popular: false,
    description:
      "Course of vitamin injections for sustained energy and wellness benefits.",
  },
];

const HOURS = [
  { day: "Monday", open: false },
  { day: "Tuesday", open: true, start: "09:00", end: "19:00" },
  { day: "Wednesday", open: true, start: "09:00", end: "19:00" },
  { day: "Thursday", open: true, start: "09:00", end: "21:00" },
  { day: "Friday", open: true, start: "09:00", end: "18:00" },
  { day: "Saturday", open: true, start: "10:00", end: "16:00" },
  { day: "Sunday", open: true, start: "09:00", end: "17:00" },
];

const GALLERY = [
  { src: "assets/gallery-1.jpg", caption: "Client admiring refreshed results at Salon R, Ashington" },
  { src: "assets/gallery-2.jpg", caption: "Profhilo skin booster preparation" },
  { src: "assets/gallery-3.jpg", caption: "Calm, gentle in-clinic treatment" },
  { src: "assets/gallery-8.jpg", caption: "Natural, luminous skin profile" },
  { src: "assets/gallery-7.jpg", caption: "Radiant complexion side profile" },
  { src: "assets/gallery-6.jpg", caption: "Precision anti-wrinkle care" },
];

const serviceGrid = document.getElementById("service-grid");
const serviceSelect = document.getElementById("booking-service");

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]
  ));
}

function renderServices(filter = "all") {
  const list = filter === "all" ? SERVICES : SERVICES.filter((s) => s.category === filter);
  serviceGrid.innerHTML = list
    .map(
      (s) => `
      <article class="service-card">
        <div>
          <div class="service-top">
            <div>
              <div class="service-badges">
                <span class="badge">${escapeHtml(s.category)}</span>
                ${s.popular ? '<span class="badge badge-popular">Popular</span>' : ""}
              </div>
              <h3>${escapeHtml(s.name)}</h3>
            </div>
            <div class="service-price">£${s.price}</div>
          </div>
          <p class="service-desc">${escapeHtml(s.description)}</p>
        </div>
        <div class="service-footer">
          <span class="service-duration">Approx. ${s.duration} mins</span>
          <button
            class="btn btn-ghost btn-sm"
            type="button"
            data-open-booking="${escapeHtml(s.name)}"
          >
            Book Treatment
          </button>
        </div>
      </article>`
    )
    .join("");
}

function populateServiceSelect() {
  const options = SERVICES.map(
    (s) => `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)} — £${s.price} (${s.duration}m)</option>`
  ).join("");
  serviceSelect.innerHTML =
    `<option value="General Consultation">General Consultation</option>` +
    options +
    `<option value="Gift Voucher Enquiry">Gift Voucher Enquiry</option>`;
}

// Category filters
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    renderServices(btn.dataset.filter);
  });
});

// Opening hours & UK live status
function toMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function updateHoursAndStatus() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: BUSINESS.timeZone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());

  const day = parts.find((p) => p.type === "weekday")?.value;
  const hour = Number(parts.find((p) => p.type === "hour")?.value || 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value || 0);
  const nowMins = hour * 60 + minute;

  const hoursList = document.getElementById("hours-list");
  hoursList.innerHTML = HOURS.map((entry) => {
    const isToday = entry.day === day;
    const label = entry.open ? `${entry.start} – ${entry.end}` : "Closed";
    return `<li class="${isToday ? "is-today" : ""}">
      <span>${entry.day}${isToday ? " · Today" : ""}</span>
      <span class="${entry.open ? "" : "is-closed-text"}">${label}</span>
    </li>`;
  }).join("");

  const today = HOURS.find((h) => h.day === day);
  const isOpen =
    today && today.open && nowMins >= toMinutes(today.start) && nowMins < toMinutes(today.end);
  const statusText = isOpen
    ? `Open until ${today.end}`
    : today && today.open && nowMins < toMinutes(today.start)
      ? `Opens today ${today.start}`
      : "Closed now";

  ["header-status", "hours-status"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.toggle("is-open", Boolean(isOpen));
    el.classList.toggle("is-closed", !isOpen);
    const textEl = el.querySelector(".status-text");
    if (textEl) textEl.textContent = statusText;
  });
}

// Mobile menu
const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("mobile-nav");
menuToggle?.addEventListener("click", () => {
  const isHidden = mobileNav.hasAttribute("hidden");
  mobileNav.toggleAttribute("hidden", !isHidden);
  menuToggle.setAttribute("aria-expanded", String(isHidden));
});
mobileNav?.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    mobileNav.setAttribute("hidden", "");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Booking drawer
const bookingBackdrop = document.getElementById("booking-backdrop");
const bookingForm = document.getElementById("booking-form");
const closeBookingBtn = document.getElementById("close-booking");
let lastFocused = null;

function openBooking(serviceName = "") {
  lastFocused = document.activeElement;
  if (serviceName) {
    serviceSelect.value = serviceName;
  }
  bookingBackdrop.removeAttribute("hidden");
  document.body.style.overflow = "hidden";
  serviceSelect.focus();
  mobileNav?.setAttribute("hidden", "");
  menuToggle?.setAttribute("aria-expanded", "false");
}

function closeBooking() {
  bookingBackdrop.setAttribute("hidden", "");
  document.body.style.overflow = "";
  lastFocused?.focus?.();
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-open-booking]");
  if (trigger) {
    openBooking(trigger.dataset.openBooking || "");
  }
});

closeBookingBtn?.addEventListener("click", closeBooking);
bookingBackdrop?.addEventListener("click", (e) => {
  if (e.target === bookingBackdrop) closeBooking();
});

function buildRequestMessage() {
  const service = serviceSelect.value;
  const location = document.getElementById("booking-location").value;
  const day = document.getElementById("booking-day").value.trim() || "Flexible";
  const name = document.getElementById("booking-name").value.trim() || "A client";
  const notes = document.getElementById("booking-notes").value.trim();
  const lines = [
    `Hi ${BUSINESS.name},`,
    `I'd like to request an appointment:`,
    `• Treatment: ${service}`,
    `• Location: ${location}`,
    `• Preferred day: ${day}`,
    `• Name: ${name}`,
  ];
  if (notes) lines.push(`• Notes: ${notes}`);
  return lines.join("\n");
}

bookingForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = encodeURIComponent(buildRequestMessage());
  window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${msg}`, "_blank", "noopener,noreferrer");
  closeBooking();
});

document.getElementById("booking-email-btn")?.addEventListener("click", () => {
  const subject = encodeURIComponent(`Appointment enquiry — ${serviceSelect.value}`);
  const body = encodeURIComponent(buildRequestMessage());
  window.location.href = `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
  closeBooking();
});

// Gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
let galleryIndex = 0;

function showGallery(index) {
  galleryIndex = (index + GALLERY.length) % GALLERY.length;
  const item = GALLERY[galleryIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption;
  lightboxCaption.textContent = item.caption;
  lightbox.removeAttribute("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.setAttribute("hidden", "");
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-gallery-index]").forEach((btn) => {
  btn.addEventListener("click", () => showGallery(Number(btn.dataset.galleryIndex)));
});
document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev")?.addEventListener("click", () => showGallery(galleryIndex - 1));
document.getElementById("lightbox-next")?.addEventListener("click", () => showGallery(galleryIndex + 1));
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!bookingBackdrop.hasAttribute("hidden") && e.key === "Escape") {
    closeBooking();
  } else if (!lightbox.hasAttribute("hidden")) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showGallery(galleryIndex - 1);
    if (e.key === "ArrowRight") showGallery(galleryIndex + 1);
  }
});

// Smooth reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

// Init
document.getElementById("year").textContent = String(new Date().getFullYear());
populateServiceSelect();
renderServices("all");
updateHoursAndStatus();
