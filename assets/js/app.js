(function () {
  const searchInput = document.getElementById("search-input");
  const categoryFilter = document.getElementById("category-filter");
  const formatFilter = document.getElementById("format-filter");
  const resetBtn = document.getElementById("reset-btn");
  const resultsCount = document.getElementById("results-count");
  const domainTiles = document.querySelectorAll(".domain-tile");

  const tabCards = document.getElementById("tab-cards");
  const tabTable = document.getElementById("tab-table");
  const panelCards = document.getElementById("panel-cards");
  const panelTable = document.getElementById("panel-table");

  const datasetCards = Array.from(document.querySelectorAll(".dataset-card"));
  const datasetRows = Array.from(document.querySelectorAll(".dataset-row"));
  const cardsEmpty = document.getElementById("cards-empty");
  const toastEl = document.getElementById("toast");

  if (!searchInput) return;

  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.style.display = "block";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.style.display = "none";
    }, 2400);
  }

  function switchView(mode) {
    const isCards = mode === "cards";
    tabCards.classList.toggle("is-active", isCards);
    tabCards.setAttribute("aria-selected", String(isCards));
    tabTable.classList.toggle("is-active", !isCards);
    tabTable.setAttribute("aria-selected", String(!isCards));

    panelCards.style.display = isCards ? "block" : "none";
    panelTable.style.display = isCards ? "none" : "block";
  }

  function filterCatalog() {
    const q = searchInput.value.trim().toLowerCase();
    const cat = categoryFilter.value;
    const fmt = formatFilter.value;

    let visibleCount = 0;

    datasetCards.forEach((card, idx) => {
      const cardCat = card.getAttribute("data-category");
      const cardFormats = (card.getAttribute("data-formats") || "").split(",");
      const haystack = (card.getAttribute("data-search") || "").toLowerCase();

      const matchesCat = cat === "all" || cardCat === cat;
      const matchesFmt = fmt === "all" || cardFormats.includes(fmt);
      const matchesSearch = !q || haystack.includes(q);

      const show = matchesCat && matchesFmt && matchesSearch;
      card.style.display = show ? "flex" : "none";
      if (datasetRows[idx]) {
        datasetRows[idx].style.display = show ? "" : "none";
      }
      if (show) visibleCount++;
    });

    domainTiles.forEach((tile) => {
      tile.classList.toggle("active", tile.getAttribute("data-category") === cat);
    });

    if (cardsEmpty) {
      cardsEmpty.style.display = visibleCount === 0 ? "block" : "none";
    }

    const hasFilters = q !== "" || cat !== "all" || fmt !== "all";
    resetBtn.style.display = hasFilters ? "inline-block" : "none";
    resultsCount.textContent = `Showing ${visibleCount} of ${datasetCards.length} datasets`;
  }

  domainTiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      const targetCat = tile.getAttribute("data-category");
      categoryFilter.value = categoryFilter.value === targetCat ? "all" : targetCat;
      filterCatalog();
    });
  });

  if (tabCards && tabTable) {
    tabCards.addEventListener("click", () => switchView("cards"));
    tabTable.addEventListener("click", () => switchView("table"));
  }

  document.querySelectorAll(".copy-endpoint-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const url = btn.getAttribute("data-url");
      navigator.clipboard.writeText(url).then(() => {
        showToast("JSON endpoint URL copied to clipboard");
      });
    });
  });

  searchInput.addEventListener("input", filterCatalog);
  categoryFilter.addEventListener("change", filterCatalog);
  formatFilter.addEventListener("change", filterCatalog);

  resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "all";
    formatFilter.value = "all";
    filterCatalog();
  });
})();
