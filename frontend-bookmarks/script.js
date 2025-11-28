
const bookmarks = [];

const bookmarkForm = document.getElementById("bookmarkForm");
const titleInput = document.getElementById("title");
const urlInput = document.getElementById("url");
const errorMessage = document.getElementById("errorMessage");
const bookmarksContainer = document.getElementById("bookmarksContainer");
const emptyState = document.getElementById("emptyState");

const themeToggleBtn = document.getElementById("themeToggle");
const cardsViewBtn = document.getElementById("cardsViewBtn");
const listViewBtn = document.getElementById("listViewBtn");
const yearSpan = document.getElementById("year");


yearSpan.textContent = new Date().getFullYear();



function validateInputs(title, url) {
  if (!title.trim()) {
    return "Title is required.";
  }
  if (!url.trim()) {
    return "URL is required.";
  }
  if (!(url.startsWith("http://") || url.startsWith("https://"))) {
    return 'URL must start with "http://" or "https://".';
  }
  return "";
}

function clearForm() {
  titleInput.value = "";
  urlInput.value = "";
}

function showError(message) {
  errorMessage.textContent = message;
}

function clearError() {
  errorMessage.textContent = "";
}

function updateEmptyState() {
  if (bookmarks.length === 0) {
    emptyState.style.display = "block";
  } else {
    emptyState.style.display = "none";
  }
}



function createBookmarkElement(bookmark, index) {
  const wrapper = document.createElement("article");
  wrapper.className = "bookmark";
  if (bookmark.favorite) {
    wrapper.classList.add("favorite");
  }
  wrapper.dataset.index = String(index);

  
  const header = document.createElement("div");
  header.className = "bookmark-header";

  const titleEl = document.createElement("h3");
  titleEl.className = "bookmark-title";

  const favoriteDot = document.createElement("span");
  favoriteDot.className = "favorite-indicator";

  const titleText = document.createElement("span");
  titleText.textContent = bookmark.title;

  titleEl.appendChild(favoriteDot);
  titleEl.appendChild(titleText);

  const openBtn = document.createElement("button");
  openBtn.type = "button";
  openBtn.className = "action-btn";
  openBtn.textContent = "Open";

  openBtn.addEventListener("click", () => {
    window.open(bookmark.url, "_blank", "noopener");
  });

  header.appendChild(titleEl);
  header.appendChild(openBtn);

  
  const link = document.createElement("a");
  link.className = "bookmark-url";
  link.href = bookmark.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = bookmark.url;

  
  const actions = document.createElement("div");
  actions.className = "bookmark-actions";

  const favoriteBtn = document.createElement("button");
  favoriteBtn.type = "button";
  favoriteBtn.className = "action-btn favorite-toggle";
  favoriteBtn.innerHTML = "★ Favorite";
  if (bookmark.favorite) {
    favoriteBtn.classList.add("active");
  }
  favoriteBtn.addEventListener("click", () => {
    toggleFavorite(index);
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "action-btn delete";
  deleteBtn.innerHTML = "🗑 Delete";
  deleteBtn.addEventListener("click", () => {
    deleteBookmark(index);
  });

  actions.appendChild(favoriteBtn);
  actions.appendChild(deleteBtn);

  
  wrapper.appendChild(header);
  wrapper.appendChild(link);
  wrapper.appendChild(actions);

  return wrapper;
}

function renderBookmarks() {
  bookmarksContainer.innerHTML = "";

  bookmarks.forEach((bookmark, index) => {
    const el = createBookmarkElement(bookmark, index);
    bookmarksContainer.appendChild(el);
  });

  updateEmptyState();
}



function addBookmark(title, url) {
  const newBookmark = {
    title: title.trim(),
    url: url.trim(),
    favorite: false,
  };
  bookmarks.push(newBookmark);
  renderBookmarks();
}

function toggleFavorite(index) {
  const bookmark = bookmarks[index];
  if (!bookmark) return;
  bookmark.favorite = !bookmark.favorite;
  renderBookmarks();
}

function deleteBookmark(index) {
  if (index < 0 || index >= bookmarks.length) return;
  bookmarks.splice(index, 1);
  renderBookmarks();
}

function setViewMode(mode) {
  if (mode === "cards") {
    bookmarksContainer.classList.add("cards");
    bookmarksContainer.classList.remove("list");
    cardsViewBtn.classList.add("active");
    listViewBtn.classList.remove("active");
  } else {
    bookmarksContainer.classList.add("list");
    bookmarksContainer.classList.remove("cards");
    listViewBtn.classList.add("active");
    cardsViewBtn.classList.remove("active");
  }
}

cardsViewBtn.addEventListener("click", () => setViewMode("cards"));
listViewBtn.addEventListener("click", () => setViewMode("list"));

themeToggleBtn.addEventListener("click", () => {
  const body = document.body;
  const isDark = body.classList.contains("dark");
  if (isDark) {
    body.classList.remove("dark");
    body.classList.add("light");
    themeToggleBtn.textContent = "🌙 Dark Mode";
  } else {
    body.classList.remove("light");
    body.classList.add("dark");
    themeToggleBtn.textContent = "☀️ Light Mode";
  }
});



bookmarkForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearError();

  const title = titleInput.value;
  const url = urlInput.value;

  const validationError = validateInputs(title, url);
  if (validationError) {
    showError(validationError);
    return;
  }

  addBookmark(title, url);
  clearForm();
});



renderBookmarks();   
setViewMode("cards"); 