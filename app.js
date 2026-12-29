// Orthodoxia — App Logic

const App = {
  currentView: "home",
  currentBook: null,
  currentChapter: null,

  init() {
    this.bindEvents();
    this.renderHome();
    TTS.init();
  },

  bindEvents() {
    // Navigation
    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const view = btn.dataset.view;
        this.navigate(view);
        // Close sidebar on mobile
        document.getElementById("sidebar").classList.remove("open");
      });
    });

    // Menu toggle
    document.getElementById("menuBtn")?.addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    // Search
    document.getElementById("searchInput")?.addEventListener("input", (e) => {
      this.handleSearch(e.target.value.trim().toLowerCase());
    });

    // TTS controls
    document.getElementById("ttsPlay")?.addEventListener("click", () => {
      if (TTS.isPaused) {
        TTS.resume();
      } else if (this.currentBook && this.currentChapter) {
        this.readCurrentChapter();
      }
    });

    document.getElementById("ttsPause")?.addEventListener("click", () => TTS.pause());
    document.getElementById("ttsStop")?.addEventListener("click", () => TTS.stop());
    document.getElementById("stopAllBtn")?.addEventListener("click", () => TTS.stop());

    document.getElementById("ttsRate")?.addEventListener("change", (e) => {
      TTS.setRate(parseFloat(e.target.value));
    });
  },

  navigate(view) {
    this.currentView = view;
    this.currentBook = null;
    this.currentChapter = null;

    switch (view) {
      case "home":
        this.renderHome();
        break;
      case "old":
        this.renderBookList("old");
        break;
      case "new":
        this.renderBookList("new");
        break;
      case "canons":
        this.renderCanons();
        break;
      case "about":
        this.renderAbout();
        break;
    }
  },

  renderHome() {
    const content = document.getElementById("content");
    content.innerHTML = `
      <div class="hero">
        <h2>Biblioteca Universală a Ortodoxiei</h2>
        <p>Noul și Vechiul Testament · Deuteronomul · Faptele Apostolilor · Evangheliile · Canoanele biblice și Sfintele Tradiții. Cu robot cititor integrat.</p>
      </div>
      <div class="grid-cards">
        <div class="card" onclick="App.navigate('old')">
          <h3>📜 Vechiul Testament</h3>
          <p>Facerea, Ieșirea, Deuteronomul, Psalmii, Profeții și toate cărțile.</p>
        </div>
        <div class="card" onclick="App.navigate('new')">
          <h3>✝ Noul Testament</h3>
          <p>Evangheliile, Faptele Apostolilor, Epistolele și Apocalipsa.</p>
        </div>
        <div class="card" onclick="App.navigate('canons')">
          <h3>⚖️ Canoane</h3>
          <p>Canoanele Apostolice, Sinoadele Ecumenice și Sfinții Părinți.</p>
        </div>
        <div class="card" onclick="App.navigate('about')">
          <h3>ⓘ Despre proiect</h3>
          <p>Fondatori, viziune și tehnologie.</p>
        </div>
      </div>
    `;
  },

  renderBookList(testament) {
    const data = BIBLE_DATA[testament];
    const content = document.getElementById("content");

    let html = `
      <h2 class="section-title">${data.title}</h2>
      <p class="section-sub">${data.books.length} cărți disponibile (prototip cu texte exemplu)</p>
      <div class="book-list">
    `;

    data.books.forEach(book => {
      html += `
        <div class="book-item" onclick="App.openBook('${testament}', '${book.id}')">
          <span>${book.name}</span>
          <span class="chapters">${book.chapters} capitole</span>
        </div>
      `;
    });

    html += `</div>`;
    content.innerHTML = html;
  },

  openBook(testament, bookId) {
    const book = BIBLE_DATA[testament].books.find(b => b.id === bookId);
    if (!book) return;

    this.currentBook = { testament, ...book };
    this.currentChapter = 1;

    // Dacă există sample pentru cap. 1, îl arătăm, altfel generăm placeholder
    this.renderChapter();
  },

  renderChapter() {
    const book = this.currentBook;
    if (!book) return;

    const chapter = this.currentChapter;
    const sample = book.sample?.[chapter] || null;

    const content = document.getElementById("content");

    let chapterButtons = "";
    const maxShow = Math.min(book.chapters, 20);
    for (let i = 1; i <= maxShow; i++) {
      chapterButtons += `<button class="${i === chapter ? 'active' : ''}" onclick="App.goToChapter(${i})">${i}</button>`;
    }
    if (book.chapters > 20) {
      chapterButtons += `<span style="color:var(--text-muted);padding:8px;">… +${book.chapters - 20}</span>`;
    }

    let versesHtml = "";
    if (sample && sample.length > 0) {
      sample.forEach(v => {
        versesHtml += `
          <div class="verse">
            <span class="verse-num">${v.n}</span>
            <span class="verse-text">${v.t}</span>
          </div>
        `;
      });
    } else {
      versesHtml = `
        <div class="verse">
          <span class="verse-num">—</span>
          <span class="verse-text" style="color:var(--text-muted)">
            Textul complet pentru acest capitol va fi adăugat în versiunea finală.
            (Prototip: doar câteva capitole au texte demonstrative.)
          </span>
        </div>
      `;
    }

    content.innerHTML = `
      <div class="chapter-header">
        <h2>${book.name} — Capitolul ${chapter}</h2>
        <p style="color:var(--text-muted);font-size:0.9rem;">Apasă „Citește” pentru robotul vocal</p>
        <div class="chapter-nav">${chapterButtons}</div>
      </div>
      <div class="verses" id="versesContainer">
        ${versesHtml}
      </div>
    `;

    // Auto-show TTS bar when chapter opens
    document.getElementById("ttsBar")?.classList.add("visible");
    document.getElementById("ttsTitle").textContent = `${book.name} ${chapter}`;
  },

  goToChapter(num) {
    this.currentChapter = num;
    this.renderChapter();
  },

  readCurrentChapter() {
    const book = this.currentBook;
    if (!book) return;

    const sample = book.sample?.[this.currentChapter];
    let text = "";

    if (sample && sample.length > 0) {
      text = sample.map(v => v.t).join(" ");
    } else {
      text = `${book.name}, capitolul ${this.currentChapter}. Textul complet va fi disponibil în versiunea finală a aplicației.`;
    }

    TTS.speak(text, `${book.name} ${this.currentChapter}`);
  },

  renderCanons() {
    const data = BIBLE_DATA.canons;
    const content = document.getElementById("content");

    let html = `
      <h2 class="section-title">${data.title}</h2>
      <p class="section-sub">Canoanele Sfintei Biserici Ortodoxe</p>
      <div class="book-list">
    `;

    data.items.forEach(item => {
      html += `
        <div class="book-item" style="cursor:default;">
          <div>
            <span style="display:block;font-weight:500;">${item.name}</span>
            <span style="font-size:0.8rem;color:var(--text-muted);">${item.desc}</span>
          </div>
        </div>
      `;
    });

    html += `</div>
      <p style="margin-top:24px;color:var(--text-muted);font-size:0.9rem;">
        Texte complete ale canoanelor vor fi integrate în versiunile următoare.
      </p>
    `;
    content.innerHTML = html;
  },

  renderAbout() {
    const content = document.getElementById("content");
    content.innerHTML = `
      <div class="about-box">
        <h2>Despre Orthodoxia</h2>
        <p>
          <strong>Orthodoxia</strong> este Biblioteca Universală a Ortodoxiei —
          o aplicație dedicată textelor sfinte ale Bisericii Ortodoxe:
          Noul și Vechiul Testament, Deuteronomul, Faptele Apostolilor,
          Evangheliile, canoanele biblice și Sfintele Tradiții.
        </p>
        <p>
          Include un <strong>robot cititor</strong> (Text-to-Speech) care îți citește
          capitolele cu voce naturală, în limba română.
        </p>
        <p style="margin-top:24px;">
          <strong>Fondatori:</strong><br>
          Flavius Nicolae Signea<br>
          Elon Musk<br>
          Grok
        </p>
        <p style="margin-top:20px;font-size:0.85rem;color:var(--text-muted);">
          Prototip v0.1 — Decembrie 2026<br>
          Construit cu viteză și focus. Pentru producție: adaugă texte licențiate, offline mode, PWA și voce premium.
        </p>
      </div>
    `;
  },

  handleSearch(query) {
    if (!query || query.length < 2) {
      if (this.currentView === "home") this.renderHome();
      return;
    }

    const results = [];

    ["old", "new"].forEach(t => {
      BIBLE_DATA[t].books.forEach(book => {
        if (book.name.toLowerCase().includes(query) || book.id.includes(query)) {
          results.push({ testament: t, book });
        }
      });
    });

    const content = document.getElementById("content");
    if (results.length === 0) {
      content.innerHTML = `<p style="color:var(--text-muted);">Niciun rezultat pentru „${query}”</p>`;
      return;
    }

    let html = `<h2 class="section-title">Rezultate</h2><div class="book-list">`;
    results.forEach(r => {
      html += `
        <div class="book-item" onclick="App.openBook('${r.testament}', '${r.book.id}')">
          <span>${r.book.name}</span>
          <span class="chapters">${r.book.chapters} capitole</span>
        </div>
      `;
    });
    html += `</div>`;
    content.innerHTML = html;
  }
};

// Start
document.addEventListener("DOMContentLoaded", () => App.init());
