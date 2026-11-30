(function () {
  const sectionsEl = document.getElementById("sections");
  const searchEl = document.getElementById("search");
  const emptyEl = document.getElementById("empty");
  const titleEl = document.getElementById("greeting");
  const eyebrowEl = document.querySelector(".eyebrow");

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const matches = (item, q) =>
    (item.name + " " + (item.description || "")).toLowerCase().includes(q);

  function card({ href, icon, name, description, meta }) {
    return `
      <li>
        <a class="card" href="${href}">
          <span class="icon" aria-hidden="true">${icon || "🔗"}</span>
          <span class="text">
            <span class="name">${name}</span>
            ${description ? `<span class="desc">${description}</span>` : ""}
            ${meta ? `<span class="meta">${meta}</span>` : ""}
          </span>
          <span class="arrow" aria-hidden="true">→</span>
        </a>
      </li>`;
  }

  // Home: one card per section. While searching, show matching apps instead.
  function renderHome(q) {
    eyebrowEl.textContent = "Ome-yei";
    titleEl.textContent = greeting;
    document.title = "Ome-yei · Dashboard";

    if (!q) {
      sectionsEl.innerHTML = `<ul class="grid">${SECTIONS.map((s) =>
        card({
          href: "#" + s.id,
          icon: s.icon,
          name: s.title,
          description: s.description,
          meta: `${s.apps.length} ${s.apps.length === 1 ? "app" : "apps"}`,
        })
      ).join("")}</ul>`;
      return SECTIONS.length;
    }

    const found = SECTIONS.flatMap((s) =>
      s.apps.filter((a) => matches(a, q)).map((a) => ({ ...a, meta: s.title }))
    );
    sectionsEl.innerHTML = `<ul class="grid">${found
      .map((a) => card({ ...a, description: a.description }))
      .join("")}</ul>`;
    return found.length;
  }

  // Section view: the apps inside one section.
  function renderSection(section, q) {
    eyebrowEl.innerHTML = `<a class="back" href="#">← All sections</a>`;
    titleEl.textContent = section.title;
    document.title = `${section.title} · Ome-yei`;

    const apps = section.apps.filter((a) => matches(a, q));
    sectionsEl.innerHTML = `
      ${section.description ? `<p class="lead">${section.description}</p>` : ""}
      <ul class="grid">${apps.map(card).join("")}</ul>`;
    return apps.length;
  }

  function currentSection() {
    const id = decodeURIComponent(location.hash.slice(1));
    return SECTIONS.find((s) => s.id === id);
  }

  function render() {
    const q = searchEl.value.trim().toLowerCase();
    const section = currentSection();
    const shown = section ? renderSection(section, q) : renderHome(q);
    emptyEl.hidden = shown > 0;
  }

  window.addEventListener("hashchange", () => {
    searchEl.value = "";
    render();
    window.scrollTo(0, 0);
  });
  searchEl.addEventListener("input", render);
  searchEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const first = sectionsEl.querySelector(".card");
      if (first) first.click();
    }
    if (e.key === "Escape") {
      if (searchEl.value) {
        searchEl.value = "";
        render();
      } else if (currentSection()) {
        location.hash = "";
      }
      searchEl.blur();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchEl) {
      e.preventDefault();
      searchEl.focus();
    }
  });

  render();
})();
