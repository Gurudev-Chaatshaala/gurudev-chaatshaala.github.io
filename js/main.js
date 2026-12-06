/* Gurudev Chaatshaala — shared site script */

const SHOP = {
  phoneDisplay: "093072 34221",
  phoneIntl: "919307234221", // used for WhatsApp links
  address: "Gurunanak Ward, Sindhi Colony, Hinganghat, Maharashtra 442301"
};

/* ---------- Mobile navigation ---------- */
(function nav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  // close the menu after picking a link (mobile)
  links.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  // highlight the current page
  const page = location.pathname.split("/").pop() || "index.html";
  links.querySelectorAll("a[data-page]").forEach(a => {
    if (a.dataset.page === page) a.classList.add("active");
  });
})();

/* ---------- Footer year ---------- */
document.querySelectorAll("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));

/* ---------- Scroll reveal ---------- */
(function reveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => io.observe(el));
})();

/* ---------- Copy address button ---------- */
document.querySelectorAll("[data-copy-address]").forEach(btn => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(SHOP.address);
      btn.textContent = "Copied ✓";
    } catch {
      btn.textContent = "Copy failed — select the text above";
    }
    setTimeout(() => (btn.textContent = "Copy address"), 2200);
  });
});

/* ---------- Dish card builder ---------- */
function dishCard(item) {
  const el = document.createElement("article");
  el.className = "dish";
  el.innerHTML = `
    <div class="dish-top">
      <h3></h3>
      <span class="price">₹${item.price}</span>
    </div>
    <p></p>
    <div class="tags"><span class="tag veg">Veg</span>${item.popular ? '<span class="tag">Crowd favourite</span>' : ""}</div>`;
  el.querySelector("h3").textContent = item.name;
  el.querySelector("p").textContent = item.desc;
  return el;
}

/* ---------- Home page: popular dishes ---------- */
(function popular() {
  const box = document.getElementById("popular-dishes");
  if (!box || typeof MENU_ITEMS === "undefined") return;
  MENU_ITEMS.filter(i => i.popular).slice(0, 6).forEach(i => box.appendChild(dishCard(i)));
})();

/* ---------- Menu page: filter + search ---------- */
(function menuPage() {
  const list = document.getElementById("menu-list");
  const filters = document.getElementById("menu-filters");
  const search = document.getElementById("menu-search");
  if (!list || typeof MENU_ITEMS === "undefined") return;

  let activeCat = "all";

  // build filter buttons
  [{ id: "all", label: "All" }, ...MENU_CATEGORIES].forEach(c => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "filter-btn" + (c.id === "all" ? " active" : "");
    b.textContent = c.label;
    b.dataset.cat = c.id;
    b.setAttribute("aria-pressed", c.id === "all" ? "true" : "false");
    filters.appendChild(b);
  });

  filters.addEventListener("click", e => {
    const b = e.target.closest(".filter-btn");
    if (!b) return;
    activeCat = b.dataset.cat;
    filters.querySelectorAll(".filter-btn").forEach(x => {
      x.classList.toggle("active", x === b);
      x.setAttribute("aria-pressed", x === b ? "true" : "false");
    });
    render();
  });

  search.addEventListener("input", render);

  function render() {
    const q = search.value.trim().toLowerCase();
    list.innerHTML = "";
    let shown = 0;

    MENU_CATEGORIES.forEach(cat => {
      if (activeCat !== "all" && activeCat !== cat.id) return;
      const items = MENU_ITEMS.filter(
        i => i.cat === cat.id && (!q || (i.name + " " + i.desc).toLowerCase().includes(q))
      );
      if (!items.length) return;

      const section = document.createElement("section");
      section.className = "menu-category";
      const h = document.createElement("h2");
      h.textContent = cat.label;
      const grid = document.createElement("div");
      grid.className = "dish-grid";
      items.forEach(i => grid.appendChild(dishCard(i)));
      section.append(h, grid);
      list.appendChild(section);
      shown += items.length;
    });

    if (!shown) {
      list.innerHTML = `<p class="empty-state">No dishes match “${escapeHtml(q)}”. Try another word — or just call us, we’ll make it happen!</p>`;
    }
  }

  render();
})();

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- Contact page: inquiry / order form ---------- */
(function contactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const status = document.getElementById("form-status");

  // fill the "order" dish list from menu data
  const dishSelect = form.querySelector("#dish");
  if (dishSelect && typeof MENU_ITEMS !== "undefined") {
    MENU_ITEMS.forEach(i => {
      const o = document.createElement("option");
      o.value = i.name;
      o.textContent = `${i.name} — ₹${i.price}`;
      dishSelect.appendChild(o);
    });
  }

  // show the dish picker only for orders / party orders
  const type = form.querySelector("#type");
  const dishField = form.querySelector("#dish-field");
  const syncType = () => {
    const show = type.value === "Order" || type.value === "Party / bulk order";
    dishField.hidden = !show;
  };
  type.addEventListener("change", syncType);
  syncType();

  const rules = {
    name: v => (v.trim().length >= 2 ? "" : "Please enter your name."),
    phone: v => (/^[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "").replace(/^(\+91|0)/, "")) ? "" : "Enter a valid 10-digit mobile number."),
    type: v => (v ? "" : "Please choose what this is about."),
    message: v => (v.trim().length >= 5 ? "" : "Please write a short message.")
  };

  function validateField(name) {
    const input = form.elements[name];
    const msg = rules[name](input.value);
    const field = input.closest(".field");
    field.classList.toggle("invalid", !!msg);
    field.querySelector(".error").textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  Object.keys(rules).forEach(n => form.elements[n].addEventListener("blur", () => validateField(n)));

  form.addEventListener("submit", e => {
    e.preventDefault();
    const ok = Object.keys(rules).map(validateField).every(Boolean);
    if (!ok) {
      showStatus("Please fix the highlighted fields.", "err");
      form.querySelector(".invalid input, .invalid select, .invalid textarea")?.focus();
      return;
    }

    const d = Object.fromEntries(new FormData(form).entries());
    const lines = [
      `Hello Gurudev Chaatshaala!`,
      `Type: ${d.type}`,
      `Name: ${d.name}`,
      `Phone: ${d.phone}`
    ];
    if (!dishField.hidden && d.dish) lines.push(`Dish: ${d.dish}`);
    if (d.people) lines.push(`No. of people / plates: ${d.people}`);
    lines.push(`Message: ${d.message}`);

    const url = `https://wa.me/${SHOP.phoneIntl}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener");
    showStatus("Opening WhatsApp with your message — just press send. Thank you!", "ok");
    form.reset();
    syncType();
  });

  function showStatus(text, kind) {
    status.textContent = text;
    status.className = `form-status show ${kind}`;
  }
})();

/* ---------- Gallery: friendly placeholder if a photo is missing ---------- */
document.querySelectorAll(".gallery img").forEach(img => {
  const fallback = () => {
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.textContent = img.alt;
    img.replaceWith(ph);
  };
  if (img.complete && img.naturalWidth === 0) fallback();
  else img.addEventListener("error", fallback);
});
