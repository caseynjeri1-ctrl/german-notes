const container = document.getElementById("notes");
const searchInput = document.getElementById("search");
const tabs = document.querySelectorAll(".tab");
const themeToggle = document.getElementById("themeToggle");

let currentLevel = "ALL";

function render() {
  const query = searchInput.value.toLowerCase();
  container.innerHTML = "";

  Object.entries(notes).forEach(([level, items]) => {
    if (currentLevel !== "ALL" && currentLevel !== level) return;

    const filtered = items.filter((item) =>
      item.title.toLowerCase().includes(query),
    );

    if (filtered.length === 0) return;

    const section = document.createElement("section");

    const h2 = document.createElement("h2");
    h2.textContent = level;
    section.appendChild(h2);

    const grid = document.createElement("div");
    grid.className = "grid";

    filtered.forEach((item) => {
      const card = document.createElement("div");
      card.className = "card";

      const title = document.createElement("h3");
      title.textContent = item.title;
      card.appendChild(title);

      const links = document.createElement("div");
      links.className = "links";

      if (item.youtube) {
        const yt = document.createElement("a");
        yt.href = item.youtube;
        yt.textContent = "▶ YouTube";
        yt.target = "_blank";
        yt.className = "btn yt";
        links.appendChild(yt);
      }

      if (item.pdf) {
        const pdf = document.createElement("a");
        pdf.href = item.pdf;
        pdf.textContent = "📄 PDF";
        pdf.target = "_blank";
        pdf.className = "btn pdf";
        links.appendChild(pdf);
      }

      card.appendChild(links);
      grid.appendChild(card);
    });

    section.appendChild(grid);
    container.appendChild(section);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    currentLevel = tab.dataset.level;
    render();
  });
});

searchInput.addEventListener("input", render);

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark")
    ? "☀️"
    : "🌙";
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark") ? "dark" : "light",
  );
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️";
}

render();
