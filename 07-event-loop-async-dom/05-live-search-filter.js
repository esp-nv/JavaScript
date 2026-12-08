function debounce(fn, delay = 300) {
  let timerId = null;

  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

function initLiveSearch(items) {
  const searchBox = document.querySelector("#search-box");
  const resultsList = document.querySelector("#results");

  if (!searchBox || !resultsList) return;

  const renderResults = (filteredItems) => {
    const fragment = document.createDocumentFragment();

    for (const item of filteredItems) {
      const li = document.createElement("li");
      li.textContent = item;
      fragment.appendChild(li);
    }

    resultsList.replaceChildren(fragment);
  };

  const handleSearch = debounce((event) => {
    const query = event.target.value.trim().toLowerCase();
    const filtered = items.filter((item) => item.toLowerCase().includes(query));
    renderResults(filtered);
  }, 300);

  searchBox.addEventListener("input", handleSearch);
  renderResults(items);
}

// Примерна инициализация в браузър:
if (typeof document !== "undefined") {
  initLiveSearch(["JavaScript", "TypeScript", "C#", "Python", "Node.js", "React"]);
}
