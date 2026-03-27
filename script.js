// Storage keys
const STORAGE_KEYS = {
  favorites: "moodmate:favorites",
  userMovies: "moodmate:user:movies",
  userMusic: "moodmate:user:music",
  users: "moodmate:users",
  session: "moodmate:session"
};

// Storage helpers
function readStorage(key, fallback = []) { try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; } }
function writeStorage(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

// Session helpers
function getSession() { return readStorage(STORAGE_KEYS.session, null); }
function setSession(user) { writeStorage(STORAGE_KEYS.session, user); }
function logout() { localStorage.removeItem(STORAGE_KEYS.session); }
function getUsers() { return readStorage(STORAGE_KEYS.users, []); }
function addUser(username) {
  const users = getUsers();
  const exists = users.find(u => u.username.toLowerCase() === username.toLowerCase());
  if (exists) return { ok: false, error: "User already exists" };
  const user = { username, avatar: username.slice(0,1).toUpperCase() };
  users.push(user); writeStorage(STORAGE_KEYS.users, users); return { ok: true, user };
}

// Favorites
function hashItem(item) { return btoa(encodeURIComponent(`${item.type}|${item.title}|${item.year || ""}|${item.artist || ""}`)); }
function isFavorite(item) { const favorites = readStorage(STORAGE_KEYS.favorites); return favorites.some(f => f.id === hashItem(item)); }
function toggleFavorite(item) {
  const favorites = readStorage(STORAGE_KEYS.favorites);
  const id = hashItem(item); const idx = favorites.findIndex(f => f.id === id);
  if (idx >= 0) { favorites.splice(idx, 1); writeStorage(STORAGE_KEYS.favorites, favorites); return false; }
  favorites.push({ id, ...item }); writeStorage(STORAGE_KEYS.favorites, favorites); return true;
}
function mountFavoriteHandler(root) {
  root.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-role='fav']"); if (!btn) return;
    e.preventDefault();
    const type = btn.getAttribute("data-type");
    const title = btn.getAttribute("data-title");
    const year = parseInt(btn.getAttribute("data-year") || "0", 10);
    const artist = btn.getAttribute("data-artist") || "";
    const item = { type, title, year, artist };
    const saved = toggleFavorite(item);
    btn.classList.toggle("success", saved); btn.textContent = saved ? "Saved" : "Save";
  });
}
// Detail link
function buildDetailUrl(item) { const id = hashItem(item); return `details.html?type=${encodeURIComponent(item.type)}&id=${encodeURIComponent(id)}`; }

// Consistent card renderers
function movieCard(movie, mood) {
  const item = { type: "movie", title: movie.title, year: movie.year };
  const fav = isFavorite(item);
  const detailUrl = buildDetailUrl(item);
  return `
    <a class="card" href="${detailUrl}">
      <div class="thumb">${movie.poster ? `<img src="${movie.poster}" alt="${movie.title} poster">` : `<span>Poster</span>`}</div>
      <div class="body">
        <div class="title">${movie.title}</div>
        <div class="meta">${movie.year || "—"} · ${movie.lang || ""} · ⭐ ${movie.rating ?? "—"}</div>
        <div class="actions">
          ${movie.imdb ? `<a class="btn" href="${movie.imdb}" target="_blank" rel="noopener" onclick="event.stopPropagation()">IMDb</a>` : `<button class="btn" disabled onclick="event.stopPropagation()">IMDb</button>`}
          <button class="btn ${fav ? "success" : ""}" data-role="fav" data-type="movie" data-title="${movie.title}" data-year="${movie.year || ""}" onclick="event.preventDefault();">${fav ? "Saved" : "Save"}</button>
        </div>
      </div>
    </a>
  `;
}
function musicCard(track, mood) {
  const item = { type: "music", title: track.title, artist: track.artist, year: track.year };
  const fav = isFavorite(item);
  const detailUrl = buildDetailUrl(item);
  return `
    <a class="card" href="${detailUrl}">
      <div class="thumb">${track.cover ? `<img src="${track.cover}" alt="${track.title} cover">` : `<span>Album</span>`}</div>
      <div class="body">
        <div class="title">${track.title}</div>
        <div class="meta">${track.artist || ""} · ${track.year || "—"}</div>
        <div class="actions">
          ${track.link ? `<a class="btn" href="${track.link}" target="_blank" rel="noopener" onclick="event.stopPropagation()">Listen</a>` : `<button class="btn" disabled onclick="event.stopPropagation()">Listen</button>`}
          <button class="btn ${fav ? "success" : ""}" data-role="fav" data-type="music" data-title="${track.title}" data-artist="${track.artist || ""}" data-year="${track.year || ""}" onclick="event.preventDefault();">${fav ? "Saved" : "Save"}</button>
        </div>
      </div>
    </a>
  `;
}
function randomPick(arr) { if (!arr || arr.length === 0) return null; return arr[Math.floor(Math.random() * arr.length)]; }

// Lookup for details (includes user-added)
function findItemById(id) {
  for (const mood of Object.keys(moodData)) {
    for (const m of moodData[mood].movies || []) { if (hashItem({ type:"movie", title:m.title, year:m.year }) === id) return { type:"movie", mood, data:m }; }
    for (const t of moodData[mood].music || []) { if (hashItem({ type:"music", title:t.title, artist:t.artist, year:t.year }) === id) return { type:"music", mood, data:t }; }
  }
  const um = readStorage(STORAGE_KEYS.userMovies); for (const m of um) { if (hashItem({ type:"movie", title:m.title, year:m.year }) === id) return { type:"movie", mood:m.mood, data:m }; }
  const ut = readStorage(STORAGE_KEYS.userMusic); for (const t of ut) { if (hashItem({ type:"music", title:t.title, artist:t.artist, year:t.year }) === id) return { type:"music", mood:t.mood, data:t }; }
  const favs = readStorage(STORAGE_KEYS.favorites); const f = favs.find(x => x.id === id); if (f) return { type:f.type, mood:"unknown", data:f };
  return null;
}

// Navbar user badge injection
function renderNavUser() {
  const session = getSession();
  const nav = document.querySelector(".nav .nav-links");
  if (!nav) return;
  const existing = nav.querySelector(".user-slot"); if (existing) existing.remove();
  const slot = document.createElement("span"); slot.className = "user-slot";
  slot.style.display = "inline-flex"; slot.style.gap = "8px"; slot.style.alignItems = "center";
  if (session) {
    slot.innerHTML = `<a href="profile.html" title="${session.username}"><span class="avatar">${session.avatar}</span></a>`;
  } else {
    slot.innerHTML = `<a href="login.html" class="btn">Login / Sign up</a>`;
  }
  nav.appendChild(slot);
}
// Add this helper (top-level in script.js)
function setThemeClass(mood) {
  // Reset classes to only 'dark' by default
  document.body.className = "dark";
  // Optionally add a glow class for panels (you can remove this if you want pure background only)
  document.body.classList.add("theme-glow");

  // Apply mood class if valid
  const moods = ["happy","sad","romantic","relaxed","scared","energetic","adventurous"];
  if (mood && moods.includes(mood)) {
    document.body.classList.add(mood);
  }
}

// REPLACE your existing applyMoodTheme with this
function applyMoodTheme(mood) {
  setThemeClass(mood);

  // Optional: accent primary buttons to match mood while preserving your original gradient style
  const colorMap = {
    happy: "var(--happy)",
    sad: "var(--sad)",
    romantic: "var(--romantic)",
    relaxed: "var(--relaxed)",
    scared: "var(--scared)",
    energetic: "var(--happy)",
    adventurous: "var(--adventurous)"
  };
  const color = colorMap[mood];

  document.querySelectorAll(".btn.primary").forEach(btn => {
    if (color) {
      btn.style.background = `linear-gradient(135deg, ${color}, var(--accent-2))`;
      btn.style.borderColor = "transparent";
    } else {
      btn.style.background = `linear-gradient(135deg, var(--accent), var(--accent-2))`;
      btn.style.borderColor = "transparent";
    }
  });

  // Navbar slight mood tint without breaking original look
  const nav = document.querySelector(".nav");
  if (nav) {
    if (color) {
      nav.style.background = `linear-gradient(180deg, ${color}33, rgba(15,17,21,.9))`;
      nav.style.borderBottomColor = "#202434";
    } else {
      nav.style.background = `linear-gradient(180deg, rgba(15,17,21,.9), rgba(15,17,21,.7))`;
      nav.style.borderBottomColor = "#202434";
    }
  }
}