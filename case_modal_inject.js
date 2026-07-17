// Case study modal logic (single reusable modal in index.html)
(() => {
  const modal = document.getElementById("caseModal");
  const titleEl = document.getElementById("caseModalTitle");
  const bodyEl = document.getElementById("caseModalBody");

  if (!modal || !titleEl || !bodyEl) return;

  function escapeHtml(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    // Ensure modal content starts from the top every time
    const content = modal.querySelector(".case-modal__content");
    if (content) content.scrollTop = 0;
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    titleEl.textContent = "";
    bodyEl.innerHTML = "";
  }

  function renderCase(data) {
    const title = data?.title || "Case Study";
    const subtitle = data?.subtitle || "";
    const highlights = Array.isArray(data?.highlights) ? data.highlights : [];
    const sections =
      data?.sections && typeof data.sections === "object" ? data.sections : {};

    titleEl.textContent = title;

    const highlightItems = highlights
      .map((h) => `<li>${escapeHtml(h)}</li>`)
      .join("");

    const sectionBlocks = Object.entries(sections)
      .map(([k, v]) => {
        const sectionTitle = `<h3>${escapeHtml(k)}</h3>`;

        if (Array.isArray(v)) {
          const bullets = v.map((x) => `<li>${escapeHtml(x)}</li>`).join("");
          return `<section class="case-modal__section">${sectionTitle}<ul>${bullets}</ul></section>`;
        }

        return `<section class="case-modal__section">${sectionTitle}<p>${escapeHtml(v || "")}</p></section>`;
      })
      .join("");

    bodyEl.innerHTML = `
      ${subtitle ? `<p class="case-modal__subtitle">${escapeHtml(subtitle)}</p>` : ""}
      ${highlightItems.length ? `<ul class="case-modal__highlights">${highlightItems}</ul>` : ""}
      ${sectionBlocks}
      <div class="case-modal__placeholder-note">
        Screenshots are placeholders.
      </div>
    `;
  }

  async function loadCase(caseId) {
    const res = await fetch(`projects/${caseId}-preview.json`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderCase(data);
    openModal();
  }

  document.addEventListener("click", (e) => {
    const link = e.target?.closest?.(".project-link");
    if (link) {
      e.preventDefault();
      const caseId = link.getAttribute("data-case-id");
      if (!caseId) return;

      loadCase(caseId).catch(() => {
        renderCase({
          title: "Case Study",
          subtitle: "",
          highlights: [],
          sections: { Error: "Could not load preview." },
        });
        openModal();
      });
      return;
    }

    const closeBtn = e.target?.closest?.("[data-close-modal]");
    if (closeBtn) {
      e.preventDefault();
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
})();
