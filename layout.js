document.addEventListener("DOMContentLoaded", function () {
	
  // 1. Вставляем шапку и меню в начало контейнера
  const headerHTML = `
    <header class="header">
      <div class="header-top">
        <h1>Алгоритмы и информатика</h1>
		
        <div class="search-box">
          <input type="text" id="searchInput" placeholder="Поиск по странице..." onkeyup="filterContent()">
          <button type="button" onclick="filterContent()">Найти</button>
        </div>
      </div>
	  
	  <nav class="menu" id="mainMenu">
        <a href="index.html">Главная</a>
        <a href="ege.html">Подготовка к ЕГЭ</a>
        <a href="oge.html">ОГЭ</a>
        <a href="programs.html">Tcl (Wasm)</a>
        <a href="python.html">Python (Wasm)</a>
		<a href="bitcoin.html">Bitcoin и криптография</a>
     </nav>

    </header>
  `;

  // 2. Вставляем подвал в конец контейнера
  const footerHTML = `
    <footer class="footer">
      © 2026 Ваше Имя | почта@example.ru
    </footer>
  `;

  const container = document.querySelector(".container");
  if (container) {
    container.insertAdjacentHTML("afterbegin", headerHTML);
    container.insertAdjacentHTML("beforeend", footerHTML);
  }

  // 3. Автоматически подсвечиваем активную вкладку в меню
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const menuLinks = document.querySelectorAll("#mainMenu a");
  
  menuLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
});

// 4. Общая функция поиска для всех страниц
function filterContent() {
  const input = document.getElementById("searchInput");
  if (!input) return;

  const query = input.value.toLowerCase();
  const items = document.querySelectorAll("#dataTable tbody tr, .grid .card");
  let visibleCount = 0;

  items.forEach(item => {
    const text = item.textContent.toLowerCase();
    if (text.includes(query)) {
      item.style.display = "";
      visibleCount++;
    } else {
      item.style.display = "none";
    }
  });

  const noResults = document.getElementById("noResults");
  if (noResults) {
    noResults.style.display = (visibleCount === 0) ? "block" : "none";
  }
}
