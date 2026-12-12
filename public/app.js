const app = document.querySelector("#app");

const episodes = [
  {
    title: "Misteri Buah yang Menempel di Kulkas",
    short: "Magnet dan benda magnetis",
    emoji: "🧲",
    artwork: "./images/episode-1",
    pageCount: 5,
    challenge: { question: "Benda mana yang termasuk feromagnetik?", options: ["Karet", "Paku besi", "Kertas"], answer: 1 }
  },
  {
    title: "Jurus Rahasia Membuat Magnet",
    short: "Menggosok, induksi, elektromagnet",
    emoji: "🧲",
    artwork: "./images/episode-2",
    pageCount: 5,
    challenge: { question: "Cara membuat magnet yang memakai kumparan dan arus listrik adalah...", options: ["Menggosok", "Induksi", "Elektromagnetik"], answer: 2 }
  },
  {
    title: "Kenapa Mobil Balap Budi Mogok?",
    short: "Baterai, kutub, dan arus tertutup",
    emoji: "🏎️",
    artwork: "./images/episode-3",
    pageCount: 5,
    challenge: { question: "Bagaimana arah pemasangan baterai yang aman untuk percobaan?", options: ["Sembarang", "Mengikuti kutub + dan -", "Langsung sentuh kabel"], answer: 1 }
  },
  {
    title: "Proyek Lampu Kota Cilik",
    short: "Rangkaian seri dan paralel",
    emoji: "🏙️",
    artwork: "./images/episode-4",
    pageCount: 5,
    challenge: { question: "Jika satu lampu paralel mati, lampu lain tetap menyala karena...", options: ["Memiliki jalur sendiri", "Tidak ada arus", "Baterai habis"], answer: 0 }
  },
  {
    title: "Dari Kompas Kuno Hingga Kereta Melayang",
    short: "Kompas, Bumi, dan Maglev",
    emoji: "🧭",
    artwork: "./images/episode-5",
    pageCount: 5,
    challenge: { question: "Prinsip kerja kereta Maglev memanfaatkan...", options: ["Gaya gesek udara", "Gaya tolak magnet", "Roda besar"], answer: 1 }
  }
];

const quiz = [
  ["Benda yang ditarik kuat oleh magnet disebut...", ["plastik", "feromagnetik", "non-magnetik"], 1],
  ["Menggosok paku searah berulang kali dapat menghasilkan...", ["magnet buatan", "listrik panas", "plastik"], 0],
  ["Kutub baterai dilambangkan positif dan...", ["netral", "negatif", "atas"], 1],
  ["Jangan menyentuh listrik saat tangan...", ["kering", "basah", "berkancing"], 1],
  ["Rangkaian lampu satu jalur adalah rangkaian...", ["seri", "paralel", "putus"], 0],
  ["Pada rangkaian paralel, lampu dapat menyala secara...", ["mandiri", "bersama lalu mati", "acak"], 0],
  ["Jarum kompas menunjuk arah magnet Bumi. Ini membantu...", ["memasak", "navigasi", "menjahit"], 1],
  ["Kereta Maglev melayang menggunakan gaya...", ["tarik menempel", "tolak-menolak magnet", "gesekan roda"], 1]
];

let state = {
  view: "home",
  episode: 0,
  panel: 0,
  provider: "gemini",
  quizIndex: 0,
  quizScore: 0,
  answered: false
};

const progress = JSON.parse(localStorage.getItem("ipas-progress") || "{}");

function saveProgress() {
  localStorage.setItem("ipas-progress", JSON.stringify(progress));
}

function shell(content) {
  app.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <button class="icon-button" id="backHome" aria-label="Beranda">⌂</button>
        <h1>IPAS Kelas V</h1>
        <button class="icon-button" id="share" aria-label="Bagikan">⌁</button>
      </header>
      ${content}
      <nav class="bottom-nav">
        ${navButton("home", "🏠", "Beranda")}
        ${navButton("episodes", "📚", "Episode")}
        ${navButton("ai", "🤖", "Tanya AI")}
        ${navButton("quiz", "✅", "Evaluasi")}
      </nav>
    </div>`;
  bindGlobal();
}

function navButton(view, icon, label) {
  return `<button class="${state.view === view ? "active" : ""}" data-view="${view}"><span>${icon}</span><small>${label}</small></button>`;
}

function bindGlobal() {
  document.querySelector("#backHome")?.addEventListener("click", () => route("home"));
  document.querySelector("#share")?.addEventListener("click", () => route("qr"));
  document.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => route(button.dataset.view)));
}

function route(view) {
  state.view = view;
  if (view === "home") renderHome();
  if (view === "episodes") renderEpisodes();
  if (view === "reader") renderReader();
  if (view === "ai") renderAI();
  if (view === "quiz") renderQuiz();
  if (view === "qr") renderQR();
  window.scrollTo(0, 0);
}

function renderHome() {
  shell(`
    <main class="content">
      <section class="hero">
        <div class="mascot">🧑🏽‍🔬</div>
        <h2>Petualangan IPAS</h2>
        <p>Ikuti Siti, Budi, dan Bu Dewi untuk menjelajahi magnet, listrik, dan teknologi.</p>
      </section>
      <div class="stack">
        <button class="primary-btn" id="start">Mulai Petualangan Komik</button>
        <button class="secondary-btn" id="openAI">Tanya Sobat AI</button>
        <button class="secondary-btn" id="openGuide">Petunjuk Belajar</button>
      </div>
    </main>
  `);
  document.querySelector("#start").addEventListener("click", () => route("episodes"));
  document.querySelector("#openAI").addEventListener("click", () => route("ai"));
  document.querySelector("#openGuide").addEventListener("click", () => {
    alert("1. Pilih episode.\n2. Geser panel cerita.\n3. Jawab tantangan.\n4. Tanyakan materi sulit.\n5. Kerjakan evaluasi akhir.");
  });
}

function renderEpisodes() {
  shell(`
    <main class="content">
      <h2>Pilih Episode</h2>
      <p>Temukan konsep baru pada setiap petualangan.</p>
      <div class="episode-grid">
        ${episodes.map((episode, index) => `
          <button class="episode-card ${progress[`episode-${index}`] ? "done" : ""}" data-episode="${index}">
            <div class="episode-number">${index + 1}</div>
            <div><strong>${episode.title}</strong><small>${episode.short}</small></div>
          </button>
        `).join("")}
      </div>
    </main>
  `);
  document.querySelectorAll("[data-episode]").forEach((button) => button.addEventListener("click", () => {
    state.episode = Number(button.dataset.episode);
    state.panel = 0;
    route("reader");
  }));
}

function renderReader() {
  const episode = episodes[state.episode];
  const lastPanel = state.panel === episode.pageCount - 1;
  const imageURL = new URL(`${episode.artwork}/page-${state.panel + 1}.jpg`, import.meta.url);
  shell(`
    <main class="content reader">
      <h2>Episode ${state.episode + 1}: ${episode.title}</h2>
      <figure class="comic-page">
        <img src="${imageURL}" alt="${episode.title}, halaman ${state.panel + 1}" decoding="async">
        <figcaption>Halaman ${state.panel + 1} dari ${episode.pageCount}</figcaption>
      </figure>
      ${lastPanel ? renderChallenge(episode) : ""}
      <div class="reader-controls">
        <button id="previous" ${state.panel === 0 ? "disabled" : ""}>← Sebelumnya</button>
        <button id="next">${lastPanel ? "Selesai membaca" : "Berikutnya →"}</button>
      </div>
    </main>
  `);
  document.querySelector("#previous").addEventListener("click", () => {
    state.panel = Math.max(0, state.panel - 1);
    renderReader();
  });
  document.querySelector("#next").addEventListener("click", () => {
    if (!lastPanel) {
      state.panel += 1;
      renderReader();
    } else {
      route("episodes");
    }
  });
  document.querySelectorAll("[data-answer]").forEach((button) => button.addEventListener("click", () => {
    if (button.dataset.answered === "true") return;
    const selected = Number(button.dataset.answer);
    const correct = episode.challenge.answer;
    document.querySelectorAll("[data-answer]").forEach((option) => {
      option.dataset.answered = "true";
      if (Number(option.dataset.answer) === correct) option.classList.add("correct");
    });
    if (selected !== correct) button.classList.add("wrong");
    const feedback = document.querySelector("#challengeFeedback");
    feedback.textContent = selected === correct ? "Hebat! Jawabanmu tepat." : "Belum tepat. Perhatikan fakta pada cerita.";
    if (selected === correct) {
      progress[`episode-${state.episode}`] = true;
      saveProgress();
    }
  }));
}

function renderChallenge(episode) {
  return `
    <section class="challenge">
      <strong>Tantangan Refleksi</strong>
      <p>${episode.challenge.question}</p>
      <div class="options">
        ${episode.challenge.options.map((option, index) => `<button class="option" data-answer="${index}">${option}</button>`).join("")}
      </div>
      <div class="feedback" id="challengeFeedback"></div>
    </section>
  `;
}

function renderAI() {
  shell(`
    <main class="content ai-box">
      <h2>Tanya Sobat AI</h2>
      <p>Pilih layanan, lalu tanyakan materi yang belum kamu pahami.</p>
      <div class="provider">
        <button class="${state.provider === "gemini" ? "active" : ""}" data-provider="gemini">Gemini</button>
        <button class="${state.provider === "openai" ? "active" : ""}" data-provider="openai">ChatGPT</button>
      </div>
      <div class="chat" id="chat">
        <div class="bubble ai">Halo! Aku Sobat IPAS. Coba tanyakan misalnya, “Mengapa lampu seri ikut mati?”</div>
      </div>
      <form class="chat-form" id="chatForm">
        <input id="chatInput" required placeholder="Tulis pertanyaanmu..." autocomplete="off">
        <button class="primary-btn" style="width:auto;padding:12px" type="submit">Kirim</button>
      </form>
    </main>
  `);
  document.querySelectorAll("[data-provider]").forEach((button) => button.addEventListener("click", () => {
    state.provider = button.dataset.provider;
    renderAI();
  }));
  const form = document.querySelector("#chatForm");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const input = document.querySelector("#chatInput");
    const message = input.value.trim();
    if (!message) return;
    const chat = document.querySelector("#chat");
    chat.insertAdjacentHTML("beforeend", `<div class="bubble user"></div>`);
    chat.lastElementChild.textContent = message;
    input.value = "";
    chat.insertAdjacentHTML("beforeend", `<div class="bubble ai">Sedang berpikir...</div>`);
    try {
      chat.lastElementChild.textContent =
        "Versi GitHub Pages belum terhubung ke layanan AI server. Gunakan ringkasan materi pada setiap episode.";
    } catch {
      chat.lastElementChild.textContent = "Koneksi AI belum tersedia. Coba lagi nanti.";
    }
  });
}

function renderQuiz() {
  if (state.quizIndex >= quiz.length) {
    shell(`
      <main class="content">
        <section class="hero">
          <div class="mascot">🏆</div>
          <h2>Evaluasi Selesai</h2>
          <p>Skor kamu: <strong>${state.quizScore} dari ${quiz.length}</strong></p>
        </section>
        <button class="primary-btn" id="retry">Ulangi Evaluasi</button>
      </main>
    `);
    document.querySelector("#retry").addEventListener("click", () => {
      state.quizIndex = 0;
      state.quizScore = 0;
      state.answered = false;
      renderQuiz();
    });
    return;
  }

  const [question, options, answer] = quiz[state.quizIndex];
  shell(`
    <main class="content">
      <h2>Evaluasi Bab 3</h2>
      <div class="progress"><div style="width:${((state.quizIndex + 1) / quiz.length) * 100}%"></div></div>
      <section class="quiz-card">
        <strong>${state.quizIndex + 1}. ${question}</strong>
        <div class="options">
          ${options.map((option, index) => `<button class="option" data-quiz-answer="${index}">${option}</button>`).join("")}
        </div>
        <div class="feedback" id="quizFeedback"></div>
      </section>
    </main>
  `);
  document.querySelectorAll("[data-quiz-answer]").forEach((button) => button.addEventListener("click", () => {
    if (state.answered) return;
    state.answered = true;
    const selected = Number(button.dataset.quizAnswer);
    document.querySelectorAll("[data-quiz-answer]").forEach((option) => {
      if (Number(option.dataset.quizAnswer) === answer) option.classList.add("correct");
    });
    if (selected !== answer) button.classList.add("wrong");
    else state.quizScore += 1;
    document.querySelector("#quizFeedback").textContent = selected === answer ? "Jawaban benar!" : "Jawaban kurang tepat.";
    setTimeout(() => {
      state.quizIndex += 1;
      state.answered = false;
      renderQuiz();
    }, 900);
  }));
}

function renderQR() {
  const url = `${location.origin}${location.pathname}`;
  shell(`
    <main class="content qr">
      <h2>Akses Lewat QR Code</h2>
      <p>Di Google Chrome, buka situs ini lalu pilih menu <strong>Bagikan → Buat kode QR</strong>. Browser akan membuat QR secara lokal.</p>
      <div class="qr-url"><strong>URL situs:</strong><br><small>${url}</small></div>
      <button class="secondary-btn" id="copyURL">Salin URL Situs</button>
    </main>
  `);
  document.querySelector("#copyURL").addEventListener("click", async () => {
    await navigator.clipboard?.writeText(url);
    alert("URL situs sudah disalin.");
  });
}

route("home");
