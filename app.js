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
    filterChips: document.getElementById("filter-chips"),
    searchInput: document.getElementById("search-input"),
    cityHeading: document.getElementById("city-heading"),
    resultCount: document.getElementById("result-count"),
    cityTagline: document.getElementById("city-tagline"),
    cityNote: document.getElementById("city-note"),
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
    }, 2400);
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

      // 大小寫不敏感檢查，保留既有的官方聯盟參數（含 trip_sub3）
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
      ? `提醒：data/hotels.js 尚未填入真實 Allianceid / SID（目前已貼專屬連結：${directLinkCount}/${allHotels.length} 間）`
      : `分潤參數已就緒（專屬連結：${directLinkCount}/${allHotels.length} 間，其餘自動走預設追蹤搜尋連結）`;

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
        .then(() => showToast("已複製帶來源追蹤的分享網址"))
        .catch(() => showToast("複製失敗，請手動複製下方網址"));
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

      const zhSpan = document.createElement("span");
      zhSpan.textContent = city.name;

      const enSpan = document.createElement("span");
      enSpan.className = "city-tab__en";
      enSpan.textContent = city.enName;

      btn.appendChild(zhSpan);
      btn.appendChild(enSpan);

      btn.addEventListener("click", () => {
        if (state.cityId === city.id) return;
        state.cityId = city.id;
        state.filterTag = "全部";
        state.searchQuery = "";
        els.searchInput.value = "";
        syncUrlQuery();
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
      hotel.area,
      hotel.transit,
      hotel.verdict,
      hotel.pitfall,
      hotel.bestFor,
      ...(hotel.pros || []),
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

    // Meta row
    const meta = document.createElement("div");
    meta.className = "hotel-card__meta";

    const areaPill = document.createElement("span");
    areaPill.className = "area-pill";
    areaPill.appendChild(
      createSvgIcon(
        [
          "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z",
          "M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
        ],
        "icon"
      )
    );
    const areaText = document.createElement("span");
    areaText.textContent = hotel.area;
    areaPill.appendChild(areaText);
    meta.appendChild(areaPill);

    // Title
    const title = document.createElement("h3");
    title.className = "hotel-card__title";
    title.textContent = hotel.name;

    const enName = document.createElement("span");
    enName.className = "hotel-card__en";
    enName.textContent = hotel.enName;
    title.appendChild(enName);

    // Transit
    const transit = document.createElement("p");
    transit.className = "hotel-transit";
    transit.appendChild(
      createSvgIcon(
        [
          "M8 6v6",
          "M15 6v6",
          "M2 12h19.6",
          "M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",
          "M7 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
          "M17 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
        ],
        "icon"
      )
    );
    const transitSpan = document.createElement("span");
    transitSpan.textContent = hotel.transit;
    transit.appendChild(transitSpan);

    // Verdict
    const verdict = document.createElement("p");
    verdict.className = "hotel-verdict";
    verdict.textContent = `一句話定位：${hotel.verdict}`;

    // Pros list
    const prosList = document.createElement("ul");
    prosList.className = "hotel-pros";
    (hotel.pros || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      prosList.appendChild(li);
    });

    // Candid pitfall note
    const pitfall = document.createElement("div");
    pitfall.className = "hotel-pitfall";
    pitfall.appendChild(
      createSvgIcon(
        [
          "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z",
          "M12 9v4",
          "M12 17h.01",
        ],
        "icon"
      )
    );
    const pitfallText = document.createElement("p");
    pitfallText.className = "hotel-pitfall__text";
    pitfallText.textContent = `避雷先看：${hotel.pitfall}`;
    pitfall.appendChild(pitfallText);

    // Tags
    const tagsWrap = document.createElement("div");
    tagsWrap.className = "hotel-tags";
    (hotel.tags || []).forEach((tag) => {
      const tagEl = document.createElement("span");
      tagEl.className = "hotel-tag";
      tagEl.textContent = `#${tag}`;
      tagsWrap.appendChild(tagEl);
    });

    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(transit);
    body.appendChild(verdict);
    body.appendChild(prosList);
    body.appendChild(pitfall);
    body.appendChild(tagsWrap);

    // Footer + CTA
    const footer = document.createElement("div");
    footer.className = "hotel-card__footer";

    const bestFor = document.createElement("p");
    bestFor.className = "hotel-bestfor";
    bestFor.textContent = `最適合誰：${hotel.bestFor}`;

    const price = document.createElement("p");
    price.className = "hotel-price";
    price.textContent = hotel.priceRange;

    const cta = document.createElement("a");
    cta.className = "btn hotel-cta";
    cta.href = buildTripAffiliateUrl(hotel);
    cta.rel = "noopener sponsored";

    const ctaLabel = document.createElement("span");
    ctaLabel.className = "hotel-cta__label";
    ctaLabel.dataset.defaultLabel = "去 Trip.com 查即時房價";
    ctaLabel.textContent = "去 Trip.com 查即時房價";
    cta.appendChild(ctaLabel);
    cta.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      cta.classList.add("is-loading");
      ctaLabel.textContent = "正在前往 Trip.com 查即時房價…";
      showToast("正在前往 Trip.com，約需 1–3 秒載入…");
    });
    cta.appendChild(
      createSvgIcon(
        [
          "M7 17 17 7",
          "M7 7h10v10",
        ],
        "icon"
      )
    );

    footer.appendChild(bestFor);
    footer.appendChild(price);
    footer.appendChild(cta);

    card.appendChild(body);
    card.appendChild(footer);
    return card;
  }

  function renderHotels(city) {
    const filtered = city.hotels.filter(matchesHotel);
    els.cityHeading.textContent = `${city.name}選房筆記（${city.enName}）`;
    els.resultCount.textContent = `顯示 ${filtered.length} / ${city.hotels.length} 間`;
    els.cityTagline.textContent = city.tagline;
    els.cityNote.textContent = city.strategyNote;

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
    els.dialogTitle.textContent = `${city.name}・30 秒挑房避雷心法`;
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
    els.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderHotels(getActiveCity());
    });

    els.resetFilterBtn.addEventListener("click", () => {
      state.filterTag = "全部";
      state.searchQuery = "";
      els.searchInput.value = "";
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
      const shareUrl = buildShareUrl(state.cityId, state.srcTag === "direct" ? "share_btn" : state.srcTag);
      copyText(shareUrl)
        .then(() => showToast(`已複製「${getActiveCity().name}」清單連結`))
        .catch(() => showToast("複製失敗，請直接複製瀏覽器網址列"));
    });

    if (els.siteTitleLink) {
      els.siteTitleLink.addEventListener("click", (e) => {
        e.preventDefault();
        const homeCityId = data.cities[0].id;
        state.cityId = homeCityId;
        state.filterTag = "全部";
        state.searchQuery = "";
        els.searchInput.value = "";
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

