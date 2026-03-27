document.addEventListener("DOMContentLoaded", () => {
  renderNavUser();

  const paramsMood = new URLSearchParams(location.search).get("mood");
  const moodEl = document.getElementById("mood");
  const typeEl = document.getElementById("type");
  const searchEl = document.getElementById("search");
  const languageEl = document.getElementById("language");
  const minYearEl = document.getElementById("minYear");
  const minRatingEl = document.getElementById("minRating");
  const clearBtn = document.getElementById("clear");
  const results = document.getElementById("results");
  const favoritesList = document.getElementById("favoritesList");
  const listTitle = document.getElementById("listTitle");

  if (paramsMood) moodEl.value = paramsMood;
  applyMoodTheme(moodEl.value || "happy");
  mountFavoriteHandler(document.body);

  function allItems(type, moodFilter = "") {
    let items = [];
    for (const mood of Object.keys(moodData)) {
      if (moodFilter && mood !== moodFilter) continue;
      const curated = (moodData[mood] || { movies: [], music: [] })[type];
      // No user-add in this fresh build; add later if needed
      items = items.concat(curated);
    }
    return items;
  }

  function render() {
    const mood = moodEl.value;
    const type = typeEl.value;
    const search = (searchEl.value || "").toLowerCase().trim();
    const language = languageEl.value;
    const minYear = parseInt(minYearEl.value || "0", 10);
    const minRating = parseFloat(minRatingEl.value || "0");

    applyMoodTheme(mood || "happy");

    let items = allItems(type, mood || "");

    items = items.filter(it => {
      const text = type === "movies" ? it.title : `${it.title} ${it.artist || ""}`;
      const matchesSearch = !search || text.toLowerCase().includes(search);
      const matchesLanguage = type === "movies" ? (!language || (it.lang === language)) : true;
      const matchesYear = !minYear || (it.year && it.year >= minYear);
      const matchesRating = type === "movies" ? (!minRating || (it.rating && it.rating >= minRating)) : true;
      return matchesSearch && matchesLanguage && matchesYear && matchesRating;
    });

    listTitle.textContent = `${type === "movies" ? "Movies" : "Music"} ${mood ? "— " + mood : ""} (${items.length})`;

    results.innerHTML = items.map(it => type === "movies" ? movieCard(it, mood || "happy") : musicCard(it, mood || "happy")).join("");

    renderFavorites();
  }

  function renderFavorites() {
    const favs = readStorage(STORAGE_KEYS.favorites);
    favoritesList.innerHTML = favs.length
      ? favs.map(f => {
          const detailUrl = `details.html?type=${encodeURIComponent(f.type)}&id=${encodeURIComponent(f.id)}`;
          return `
            <a class="card" href="${detailUrl}">
              <div class="thumb"><span>${f.type === "movie" ? "Poster" : "Album"}</span></div>
              <div class="body">
                <div class="title">${f.title}</div>
                <div class="meta">${f.type === "movie" ? `${f.year || ""}` : `${f.artist || ""} · ${f.year || ""}`}</div>
                <div class="actions">
                  <button class="btn danger" data-role="fav" data-type="${f.type}" data-title="${f.title}" data-artist="${f.artist || ""}" data-year="${f.year || ""}" onclick="event.preventDefault();">Remove</button>
                </div>
              </div>
            </a>
          `;
        }).join("")
      : `<p class="meta">No favorites yet. Save from any page.</p>`;
  }

  [moodEl, typeEl, searchEl, languageEl, minYearEl, minRatingEl].forEach(el => { el.addEventListener("input", render); el.addEventListener("change", render); });
  clearBtn.addEventListener("click", () => { searchEl.value = ""; languageEl.value = ""; minYearEl.value = ""; minRatingEl.value = ""; render(); });

  render();
});