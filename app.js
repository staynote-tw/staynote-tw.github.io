(function () {
  "use strict";

  const data = window.TRIP_NOTE_DATA;
  if (!data || !Array.isArray(data.cities) || data.cities.length === 0) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const hashCity = window.location.hash.replace("#", "").trim().toLowerCase();
  const initialCityParam = (params.get("city") || hashCity || "").toLowerCase();
  const initialSrc = (params.get("src") || "").trim();
  const isAdminMode = params.get("admin") === "1";

  const state = {
    cityId: data.cities.some((c) => c.id === initialCityParam)
      ? initialCityParam
      : data.cities[0].id,
    filterTag: "全部",
    searchQuery: "",
    srcTag: initialSrc || "direct",
  };

  const els = {
    adminBanner: document.getElementById("admin-banner"),
    adminStatusText: document.getElementById("admin-status-text"),
    adminCitySelect: document.getElementById("admin-city-select"),
    adminSrcInput: document.getElementById("admin-src-input"),
    adminCopyBtn: document.getElementById("admin-copy-btn"),
    adminPreviewUrl: document.getElementById("admin-preview-url"),
    siteTitleLink: document.getElementById("site-title-link"),
    siteSubtitle: document.getElementById("site-subtitle"),
    footerHandle: document.getElementById("footer-handle"),
    versionStamp: document.getElementById("version-stamp"),
    cityTabs: document.getElementById("city-tabs"),
    toggleSearchBtn: document.getElementById("toggle-search-btn"),
    searchDrawer: document.getElementById("search-drawer"),
    closeSearchBtn: document.getElementById("close-search-btn"),
    filterChips: document.getElementById("filter-chips"),
    searchInput: document.getElementById("search-input"),
    resultCount: document.getElementById("result-count"),
    hotelGrid: document.getElementById("hotel-grid"),
    emptyState: document.getElementById("empty-state"),
    resetFilterBtn: document.getElementById("reset-filter-btn"),
    openGuideBtn: document.getElementById("open-guide-btn"),
    closeGuideBtn: document.getElementById("close-guide-btn"),
    shareListBtn: document.getElementById("share-list-btn"),
    guideDialog: document.getElementById("guide-dialog"),
    dialogTitle: document.getElementById("dialog-title"),
    dialogTips: document.getElementById("dialog-tips"),
    toast: document.getElementById("toast"),
  };

  let toastTimer = null;

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.setAttribute("data-visible", "true");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.setAttribute("data-visible", "false");
    }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise((resolve, reject) => {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (ok) resolve();
        else reject(new Error("Copy failed"));
      } catch (err) {
        document.body.removeChild(textarea);
        reject(err);
      }
    });
  }

  function createSvgIcon(paths, className) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("aria-hidden", "true");
    if (className) svg.setAttribute("class", className);

    paths.forEach((d) => {
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("stroke-linejoin", "round");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });
    return svg;
  }

  const CITY_TRIP_IDS = { tokyo: "228", osaka: "219", taiwan: "617" };

  function buildTripAffiliateUrl(hotel) {
    const aff = data.config.tripAffiliate || {};
    const prefix = aff.ouidPrefix || "tripnote";
    const safeSrc = state.srcTag.replace(/[^a-zA-Z0-9_-]/g, "_");
    const safeHotel = hotel.id.replace(/[^a-zA-Z0-9_-]/g, "_");
    const subTag = `${prefix}_${safeSrc}_${safeHotel}`.slice(0, 64);

    const rawUrl = (hotel.tripUrl || "").trim();
    const cityIdParam = CITY_TRIP_IDS[state.cityId] || "228";
    const baseUrl = rawUrl
      ? rawUrl
      : `https://tw.trip.com/hotels/list?city=${cityIdParam}&keyword=${encodeURIComponent(hotel.searchKeyword || hotel.enName || hotel.name)}`;

    try {
      const url = new URL(baseUrl);
      const keysLower = new Set(
        Array.from(url.searchParams.keys()).map((k) => k.toLowerCase())
      );

      if (!keysLower.has("allianceid") && aff.allianceId) {
        url.searchParams.set("Allianceid", aff.allianceId);
      }
      if (!keysLower.has("sid") && aff.defaultSid) {
        url.searchParams.set("SID", aff.defaultSid);
      }
      if (!url.searchParams.get("trip_sub1")) {
        url.searchParams.set("trip_sub1", subTag);
      }
      if (!keysLower.has("locale")) {
        url.searchParams.set("locale", "zh-TW");
      }
      if (!keysLower.has("curr")) {
        url.searchParams.set("curr", "TWD");
      }
      return url.toString();
    } catch (_err) {
      return baseUrl;
    }
  }

  function getActiveCity() {
    return data.cities.find((c) => c.id === state.cityId) || data.cities[0];
  }

  function syncUrlQuery(usePush = true) {
    if (!window.history) return;
    const nextParams = new URLSearchParams(window.location.search);
    nextParams.set("city", state.cityId);
    const queryStr = nextParams.toString();
    const nextUrl = `${window.location.pathname}${queryStr ? "?" + queryStr : ""}`;
    if (usePush && typeof window.history.pushState === "function") {
      window.history.pushState({ cityId: state.cityId }, "", nextUrl);
    } else if (typeof window.history.replaceState === "function") {
      window.history.replaceState({ cityId: state.cityId }, "", nextUrl);
    }
  }

  function buildShareUrl(cityId, srcTag) {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    url.searchParams.set("city", cityId);
    if (srcTag && srcTag.trim()) {
      url.searchParams.set("src", srcTag.trim());
    }
    return url.toString();
  }

  function setSearchOpen(isOpen) {
    if (!els.searchDrawer || !els.toggleSearchBtn) return;
    els.searchDrawer.hidden = !isOpen;
    els.toggleSearchBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    if (isOpen && els.searchInput) {
      els.searchInput.focus();
    }
  }

  function renderHeaderAndFooter() {
    if (els.siteTitleLink) els.siteTitleLink.textContent = data.config.siteTitle;
    if (els.siteSubtitle) els.siteSubtitle.textContent = data.config.subtitle;
    if (els.footerHandle) {
      els.footerHandle.textContent = `Threads 交流：${data.config.threadsHandle}`;
    }
    if (els.versionStamp) els.versionStamp.textContent = data.config.version;
  }

  function renderAdminBanner() {
    if (!isAdminMode || !els.adminBanner) return;
    els.adminBanner.hidden = false;

    const aff = data.config.tripAffiliate || {};
    const allHotels = data.cities.flatMap((c) => c.hotels);
    const directLinkCount = allHotels.filter((h) => (h.tripUrl || "").trim().length > 0).length;
    const hasPlaceholderIds =
      !aff.allianceId ||
      aff.allianceId === "YOUR_ALLIANCE_ID" ||
      !aff.defaultSid ||
      aff.defaultSid === "YOUR_SID";

    els.adminStatusText.textContent = hasPlaceholderIds
      ? `提醒：尚未填入 Allianceid / SID（專屬連結：${directLinkCount}/${allHotels.length}）`
      : `分潤就緒（專屬連結：${directLinkCount}/${allHotels.length} 間）`;

    els.adminCitySelect.value = state.cityId;

    const updatePreview = () => {
      const shareUrl = buildShareUrl(
        els.adminCitySelect.value,
        els.adminSrcInput.value || "threads_post"
      );
      els.adminPreviewUrl.textContent = shareUrl;
    };

    updatePreview();
    els.adminCitySelect.addEventListener("change", updatePreview);
    els.adminSrcInput.addEventListener("input", updatePreview);
    els.adminCopyBtn.addEventListener("click", () => {
      const shareUrl = buildShareUrl(
        els.adminCitySelect.value,
        els.adminSrcInput.value || "threads_post"
      );
      copyText(shareUrl)
        .then(() => showToast("已複製追蹤連結"))
        .catch(() => showToast("複製失敗，請手動複製"));
    });
  }

  function renderCityTabs() {
    els.cityTabs.textContent = "";
    data.cities.forEach((city) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "city-tab";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", city.id === state.cityId ? "true" : "false");
      btn.textContent = city.name;

      btn.addEventListener("click", () => {
        if (state.cityId === city.id) return;
        state.cityId = city.id;
        state.filterTag = "全部";
        state.searchQuery = "";
        els.searchInput.value = "";
        setSearchOpen(false);
        syncUrlQuery(true);
        renderAll();
      });

      els.cityTabs.appendChild(btn);
    });
  }

  function renderFilterChips(city) {
    els.filterChips.textContent = "";
    city.filters.forEach((tag) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      btn.textContent = tag;
      btn.setAttribute("aria-pressed", state.filterTag === tag ? "true" : "false");

      btn.addEventListener("click", () => {
        state.filterTag = tag;
        renderFilterChips(city);
        renderHotels(city);
      });

      els.filterChips.appendChild(btn);
    });
  }

  function matchesHotel(hotel) {
    const tagMatch =
      state.filterTag === "全部" ||
      (Array.isArray(hotel.tags) && hotel.tags.includes(state.filterTag));

    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return tagMatch;

    const haystack = [
      hotel.name,
      hotel.enName,
      hotel.transit,
      hotel.pick,
      hotel.warn,
      ...(hotel.specs || []),
      ...(hotel.tags || []),
    ]
      .join(" ")
      .toLowerCase();

    return tagMatch && haystack.includes(q);
  }

  function createHotelCard(hotel) {
    const card = document.createElement("article");
    card.className = "hotel-card";

    const body = document.createElement("div");
    body.className = "hotel-card__body";

    // Header row: Name + Short Price
    const head = document.createElement("div");
    head.className = "hotel-card__head";

    const title = document.createElement("h2");
    title.className = "hotel-card__title";
    title.textContent = hotel.name;

    const pricePill = document.createElement("span");
    pricePill.className = "price-pill";
    pricePill.textContent = hotel.priceShort;

    head.appendChild(title);
    head.appendChild(pricePill);

    // Transit line
    const transit = document.createElement("p");
    transit.className = "hotel-transit";
    transit.appendChild(
      createSvgIcon(
        [
          "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z",
          "M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
        ]
      )
    );
    const transitSpan = document.createElement("span");
    transitSpan.textContent = hotel.transit;
    transit.appendChild(transitSpan);

    // Spec pills
    const specsWrap = document.createElement("div");
    specsWrap.className = "hotel-specs";
    (hotel.specs || []).forEach((spec) => {
      const sp = document.createElement("span");
      sp.className = "spec-pill";
      sp.textContent = spec;
      specsWrap.appendChild(sp);
    });

    // Notes: 推 + 雷
    const notesWrap = document.createElement("div");
    notesWrap.className = "hotel-notes";

    const proRow = document.createElement("p");
    proRow.className = "note-row";
    const proBadge = document.createElement("span");
    proBadge.className = "note-badge note-badge--pro";
    proBadge.textContent = "推";
    const proText = document.createElement("span");
    proText.textContent = hotel.pick;
    proRow.appendChild(proBadge);
    proRow.appendChild(proText);

    const conRow = document.createElement("p");
    conRow.className = "note-row note-row--warn";
    const conBadge = document.createElement("span");
    conBadge.className = "note-badge note-badge--con";
    conBadge.textContent = "雷";
    const conText = document.createElement("span");
    conText.textContent = hotel.warn;
    conRow.appendChild(conBadge);
    conRow.appendChild(conText);

    notesWrap.appendChild(proRow);
    notesWrap.appendChild(conRow);

    body.appendChild(head);
    body.appendChild(transit);
    body.appendChild(specsWrap);
    body.appendChild(notesWrap);

    // CTA button
    const cta = document.createElement("a");
    cta.className = "hotel-cta";
    cta.href = buildTripAffiliateUrl(hotel);
    cta.rel = "noopener sponsored";

    const ctaLabel = document.createElement("span");
    ctaLabel.className = "hotel-cta__label";
    ctaLabel.dataset.defaultLabel = "去 Trip.com 查即時房價";
    ctaLabel.textContent = "去 Trip.com 查即時房價";
    cta.appendChild(ctaLabel);
    cta.appendChild(
      createSvgIcon(["M7 17 17 7", "M7 7h10v10"])
    );

    cta.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      cta.classList.add("is-loading");
      ctaLabel.textContent = "正在前往 Trip.com 查房價…";
      showToast("正在前往 Trip.com，約需 1–3 秒載入…");
    });

    card.appendChild(body);
    card.appendChild(cta);
    return card;
  }

  function renderHotels(city) {
    const filtered = city.hotels.filter(matchesHotel);
    els.resultCount.textContent = `${filtered.length} 間`;

    els.hotelGrid.textContent = "";

    if (filtered.length === 0) {
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    const frag = document.createDocumentFragment();
    filtered.forEach((hotel) => {
      frag.appendChild(createHotelCard(hotel));
    });
    els.hotelGrid.appendChild(frag);
  }

  function openGuideDialog() {
    const city = getActiveCity();
    els.dialogTitle.textContent = `${city.name}・挑房心法`;
    els.dialogTips.textContent = "";
    (city.guideTips || []).forEach((tip) => {
      const li = document.createElement("li");
      li.textContent = tip;
      els.dialogTips.appendChild(li);
    });
    if (typeof els.guideDialog.showModal === "function") {
      els.guideDialog.showModal();
    }
  }

  function bindEvents() {
    if (els.toggleSearchBtn) {
      els.toggleSearchBtn.addEventListener("click", () => {
        const isCurrentlyHidden = els.searchDrawer.hidden;
        setSearchOpen(isCurrentlyHidden);
      });
    }

    if (els.closeSearchBtn) {
      els.closeSearchBtn.addEventListener("click", () => {
        state.searchQuery = "";
        els.searchInput.value = "";
        setSearchOpen(false);
        renderHotels(getActiveCity());
      });
    }

    els.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderHotels(getActiveCity());
    });

    els.resetFilterBtn.addEventListener("click", () => {
      state.filterTag = "全部";
      state.searchQuery = "";
      els.searchInput.value = "";
      setSearchOpen(false);
      const city = getActiveCity();
      renderFilterChips(city);
      renderHotels(city);
    });

    els.openGuideBtn.addEventListener("click", openGuideDialog);
    els.closeGuideBtn.addEventListener("click", () => els.guideDialog.close());
    els.guideDialog.addEventListener("click", (e) => {
      if (e.target === els.guideDialog) {
        els.guideDialog.close();
      }
    });

    els.shareListBtn.addEventListener("click", () => {
      const shareUrl = buildShareUrl(
        state.cityId,
        state.srcTag === "direct" ? "share_btn" : state.srcTag
      );
      copyText(shareUrl)
        .then(() => showToast(`已複製「${getActiveCity().name}」清單連結`))
        .catch(() => showToast("複製失敗，請直接複製網址列"));
    });

    if (els.siteTitleLink) {
      els.siteTitleLink.addEventListener("click", (e) => {
        e.preventDefault();
        state.cityId = data.cities[0].id;
        state.filterTag = "全部";
        state.searchQuery = "";
        els.searchInput.value = "";
        setSearchOpen(false);
        syncUrlQuery(true);
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    window.addEventListener("popstate", () => {
      const nextParams = new URLSearchParams(window.location.search);
      const nextCity = (nextParams.get("city") || "").toLowerCase();
      state.cityId = data.cities.some((c) => c.id === nextCity)
        ? nextCity
        : data.cities[0].id;
      state.filterTag = "全部";
      state.searchQuery = "";
      els.searchInput.value = "";
      setSearchOpen(false);
      renderAll();
    });

    window.addEventListener("pageshow", () => {
      document.querySelectorAll(".hotel-cta.is-loading").forEach((btn) => {
        btn.classList.remove("is-loading");
        const lbl = btn.querySelector(".hotel-cta__label");
        if (lbl && lbl.dataset.defaultLabel) {
          lbl.textContent = lbl.dataset.defaultLabel;
        }
      });
      if (els.toast) {
        els.toast.setAttribute("data-visible", "false");
      }
    });
  }

  function renderAll() {
    const city = getActiveCity();
    renderCityTabs();
    renderFilterChips(city);
    renderHotels(city);
  }

  renderHeaderAndFooter();
  renderAdminBanner();
  bindEvents();
  renderAll();
})();
