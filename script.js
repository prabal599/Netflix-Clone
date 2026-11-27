const imageBase = "https://image.tmdb.org/t/p/w780";
const portraitBase = "https://image.tmdb.org/t/p/w500";

const catalog = [
  {
    title: "Trending Now",
    id: "trending",
    items: [
      { title: "Wednesday", year: "2022", genres: "Dark Comedy, Teen", cast: "Jenna Ortega, Emma Myers", match: 97, image: "/9PFonBhy4cQy7Jz20NpMygczOkv.jpg", description: "Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new rivals and friends at Nevermore Academy." },
      { title: "Squid Game", year: "2021", genres: "Thriller, Drama", cast: "Lee Jung-jae, Park Hae-soo", match: 96, image: "/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg", description: "Hundreds of cash-strapped contestants accept an invitation to compete in children's games. Inside, a tempting prize awaits, with deadly stakes." },
      { title: "The Witcher", year: "2019", genres: "Fantasy, Action", cast: "Henry Cavill, Anya Chalotra", match: 93, image: "/7vjaCdMw15FEbXyLQTVa04URsPm.jpg", description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts." },
      { title: "Money Heist", year: "2017", genres: "Crime, Thriller", cast: "Úrsula Corberó, Álvaro Morte", match: 95, image: "/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg", description: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan." },
      { title: "Dark", year: "2017", genres: "Sci-Fi, Mystery", cast: "Louis Hofmann, Lisa Vicari", match: 98, image: "/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg", description: "A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations." },
      { title: "Narcos", year: "2015", genres: "Crime, Drama", cast: "Pedro Pascal, Wagner Moura", match: 91, image: "/rTmal9fDbwh5F0waol2hq35U4ah.jpg", description: "The true story of notorious drug kingpins and the agents who risk everything to bring them down becomes a gripping game of cat and mouse." },
      { title: "Ozark", year: "2017", genres: "Crime, Drama", cast: "Jason Bateman, Laura Linney", match: 94, image: "/pCGyPIr0A5WmZ8HhVcfVYdQ8fQ.jpg", description: "A financial adviser drags his family from Chicago to the Missouri Ozarks, where he must launder $500 million in five years to appease a drug boss." },
      { title: "Peaky Blinders", year: "2013", genres: "Crime, Drama", cast: "Cillian Murphy, Paul Anderson", match: 97, image: "/vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg", description: "A notorious gang in 1919 Birmingham is led by the fierce Tommy Shelby, a crime boss determined to move up in the world." }
    ]
  },
  {
    title: "Popular on Netflix",
    id: "popular",
    items: [
      { title: "Stranger Things", year: "2016", genres: "Sci-Fi, Horror", cast: "Millie Bobby Brown, Finn Wolfhard", match: 99, image: "/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg", description: "A young boy disappears and his friends, family and the local police uncover a secret government experiment and a gateway to another world." },
      { title: "The Crown", year: "2016", genres: "Drama, History", cast: "Claire Foy, Olivia Colman", match: 92, image: "/1M876KPjulVwppEpldhdc8V4o68.jpg", description: "The inside story of two of the most famous addresses in England and the political and personal dramas behind the British monarchy." },
      { title: "Breaking Bad", year: "2008", genres: "Crime, Drama", cast: "Bryan Cranston, Aaron Paul", match: 99, image: "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg", description: "A high school chemistry teacher diagnosed with terminal cancer teams with a former student to manufacture and sell methamphetamine." },
      { title: "Black Mirror", year: "2011", genres: "Sci-Fi, Thriller", cast: "Daniel Lapaine, Hannah John-Kamen", match: 96, image: "/seN6rRfN0IEMnnhb6V2AfL9wZKv.jpg", description: "A collection of standalone stories that explore techno-paranoia and the unintended consequences of modern society." },
      { title: "Bridgerton", year: "2020", genres: "Romance, Drama", cast: "Phoebe Dynevor, Regé-Jean Page", match: 90, image: "/luoKpgVwi1E5nQsi7W0UuKHu2Rq.jpg", description: "Wealth, lust and betrayal define life in the Bridgerton family as eight close-knit siblings search for love and happiness in London." },
      { title: "The Queen's Gambit", year: "2020", genres: "Drama", cast: "Anya Taylor-Joy, Moses Ingram", match: 98, image: "/zU0htwkhNvBQdVSIKB9s6hgVeFK.jpg", description: "In a 1950s orphanage, a young girl reveals an astonishing talent for chess and begins an unlikely journey to stardom." },
      { title: "Mindhunter", year: "2017", genres: "Crime, Thriller", cast: "Jonathan Groff, Holt McCallany", match: 94, image: "/fbKE87moUyG1KUrXkXyqlqfYhTt.jpg", description: "In the late 1970s, two FBI agents expand criminal science by studying the psychology of murderers and interview imprisoned serial killers." },
      { title: "The Umbrella Academy", year: "2019", genres: "Sci-Fi, Action", cast: "Elliot Page, Tom Hopper", match: 95, image: "/scZlQQYnDVlnpxFTxaIv2g0BWnL.jpg", description: "Reunited after their father's death, estranged siblings with extraordinary powers uncover secrets and battle an oncoming apocalypse." }
    ]
  },
  {
    title: "Continue Watching for You",
    id: "continue",
    items: [
      { title: "Alice in Borderland", year: "2020", genres: "Sci-Fi, Thriller", cast: "Kento Yamazaki, Tao Tsuchiya", match: 93, image: "/20mOwAAPwZ1vLQkw0fvuQHiG7bO.jpg", description: "An aimless gamer and his friends find themselves in a parallel Tokyo, forced to compete in dangerous games for survival." },
      { title: "Lucifer", year: "2016", genres: "Fantasy, Crime", cast: "Tom Ellis, Lauren German", match: 91, image: "/ekZobS8isE6mA53RAiGDG93hBxL.jpg", description: "Bored with being the Lord of Hell, the devil relocates to Los Angeles and opens a nightclub, then assists police in solving crimes." },
      { title: "Outer Banks", year: "2020", genres: "Adventure, Drama", cast: "Chase Stokes, Madelyn Cline", match: 89, image: "/ovDgO2LPfwdVRfvScAqo9aMiIW.jpg", description: "A tight-knit group of teens in the Outer Banks of North Carolina find a mystery and a treasure map that could change their lives." },
      { title: "Vikings", year: "2013", genres: "Action, History", cast: "Travis Fimmel, Katheryn Winnick", match: 97, image: "/bQLrHIRNEkE3PdIWjrCTmD5K5PJ.jpg", description: "The legendary Norse hero Ragnar Lothbrok rises to fame as a Viking warrior and leader in this sweeping historical drama." },
      { title: "Cobra Kai", year: "2018", genres: "Action, Comedy", cast: "Ralph Macchio, William Zabka", match: 96, image: "/6POBWybSBDBKjSs1VAQcnQC1qyt.jpg", description: "Decades after the All Valley Karate Tournament, Johnny Lawrence seeks redemption by reopening Cobra Kai and reigniting his rivalry." },
      { title: "Lost in Space", year: "2018", genres: "Sci-Fi, Adventure", cast: "Molly Parker, Toby Stephens", match: 90, image: "/yR54fVypg9gM3q2nHkqztZn1M1u.jpg", description: "After crash-landing on an alien planet, the Robinson family fights against all odds to survive and escape." },
      { title: "The Last Kingdom", year: "2015", genres: "History, Drama", cast: "Alexander Dreymon, Emily Cox", match: 94, image: "/8eJf0hxgIhE6QSxbtuNCekTddy1.jpg", description: "As Alfred the Great defends his kingdom from Norse invaders, Uhtred of Bebbanburg seeks to reclaim his ancestral birthright." },
      { title: "Sex Education", year: "2019", genres: "Comedy, Drama", cast: "Asa Butterfield, Emma Mackey", match: 95, image: "/nRrxMZfWxpSiq01R6Rj6FQ8F5Q.jpg", description: "An awkward teenager teams with a classmate to start an underground sex therapy clinic at their high school." }
    ]
  },
  {
    title: "Critically Acclaimed TV Dramas",
    id: "tv-shows",
    items: [
      { title: "Better Call Saul", year: "2015", genres: "Crime, Drama", cast: "Bob Odenkirk, Rhea Seehorn", match: 98, image: "/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg", description: "In the years before Breaking Bad, small-time attorney Jimmy McGill transforms into the morally flexible lawyer Saul Goodman." },
      { title: "House of Cards", year: "2013", genres: "Political, Drama", cast: "Kevin Spacey, Robin Wright", match: 92, image: "/hKWxWjFwnMvkWQawbhvC0Y7ygQ8.jpg", description: "A ruthless congressman and his wife rise from power hungry outsiders to the most powerful couple in Washington." },
      { title: "The Walking Dead", year: "2010", genres: "Horror, Drama", cast: "Andrew Lincoln, Norman Reedus", match: 93, image: "/xf9wuDcqlUPWABZNeDKPbZUjWx0.jpg", description: "Sheriff's deputy Rick Grimes awakens from a coma to find a world overrun by zombies and leads a group of survivors." },
      { title: "Sherlock", year: "2010", genres: "Mystery, Drama", cast: "Benedict Cumberbatch, Martin Freeman", match: 98, image: "/7WTsnHkbA0FaG6R9twfFde0I9hl.jpg", description: "A modern update finds the famous sleuth and his doctor partner solving mysteries in contemporary London." },
      { title: "Daredevil", year: "2015", genres: "Action, Crime", cast: "Charlie Cox, Vincent D'Onofrio", match: 95, image: "/QWbPaDxiB6LW2LjiyxkkehpNeX.jpg", description: "Blinded as a boy, Matt Murdock fights crime by day as a lawyer and at night as the masked vigilante Daredevil." },
      { title: "Fargo", year: "2014", genres: "Crime, Thriller", cast: "Billy Bob Thornton, Allison Tolman", match: 97, image: "/6U9CPeD8obHzweikFhiLhXYEdie.jpg", description: "A crooked insurance salesman and a violent drifter bring murder and chaos to the frozen Midwest in this anthology crime series." },
      { title: "Love, Death & Robots", year: "2019", genres: "Animation, Sci-Fi", cast: "Scott Whyte, Nolan North", match: 96, image: "/asDqvkE66EegtKJJXbgOOsKoeMT.jpg", description: "Terrifying creatures, wicked surprises and dark comedy converge in this anthology of animated stories." },
      { title: "Anne with an E", year: "2017", genres: "Drama, Family", cast: "Amybeth McNulty, Geraldine James", match: 94, image: "/6P6tXhjT5tK3qOXzxF9OMLlG7iz.jpg", description: "A strong-hearted young orphan is mistakenly sent to a rural couple and brings an extraordinary spark to their quiet community." }
    ]
  }
];

const catalogElement = document.getElementById("catalog");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalHero = document.getElementById("modalHero");
const player = document.getElementById("player");

function createCard(item) {
  const card = document.createElement("article");
  card.className = "card";
  card.tabIndex = 0;
  card.innerHTML = `
    <img src="${imageBase}${item.image}" alt="${item.title}" loading="lazy">
    <div class="card-info">
      <div class="card-actions">
        <button class="card-play" aria-label="Play ${item.title}">&#9654;</button>
        <button class="card-add" aria-label="Add ${item.title} to My List">+</button>
        <button aria-label="Like ${item.title}">&#10003;</button>
        <button class="card-more" aria-label="More information about ${item.title}">&#8964;</button>
      </div>
      <div class="card-meta"><span class="match">${item.match}% Match</span><span>${item.year}</span><span class="quality">HD</span></div>
    </div>
  `;
  card.addEventListener("click", () => openModal(item));
  card.addEventListener("keydown", event => {
    if (event.key === "Enter") openModal(item);
  });
  card.querySelector(".card-play").addEventListener("click", event => {
    event.stopPropagation();
    openPlayer(item.title);
  });
  card.querySelector(".card-add").addEventListener("click", event => {
    event.stopPropagation();
    event.currentTarget.textContent = event.currentTarget.textContent === "+" ? "✓" : "+";
  });
  return card;
}

catalog.forEach(section => {
  const row = document.createElement("section");
  row.className = "row";
  row.id = section.id;
  row.innerHTML = `
    <div class="row-header">
      <h2 class="row-title">${section.title}</h2>
      <span class="row-explore">Explore All &#8250;</span>
    </div>
    <button class="row-arrow left" aria-label="Previous titles">&#8249;</button>
    <div class="card-track"></div>
    <button class="row-arrow right" aria-label="Next titles">&#8250;</button>
  `;
  const track = row.querySelector(".card-track");
  section.items.forEach(item => track.appendChild(createCard(item)));
  row.querySelector(".left").addEventListener("click", () => track.scrollBy({ left: -track.clientWidth * .8, behavior: "smooth" }));
  row.querySelector(".right").addEventListener("click", () => track.scrollBy({ left: track.clientWidth * .8, behavior: "smooth" }));
  catalogElement.appendChild(row);
});

function openModal(item) {
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalYear").textContent = item.year;
  document.getElementById("modalDescription").textContent = item.description;
  document.getElementById("modalCast").textContent = item.cast;
  document.getElementById("modalGenres").textContent = item.genres;
  modalHero.style.backgroundImage = `url("${imageBase}${item.image}")`;
  modalBackdrop.classList.add("open");
  modalBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) closeModal();
});

document.getElementById("openHero").addEventListener("click", () => openModal(catalog[1].items[0]));
document.getElementById("playHero").addEventListener("click", () => openPlayer("Stranger Things"));
document.querySelector(".modal-play").addEventListener("click", () => {
  closeModal();
  openPlayer(document.getElementById("modalTitle").textContent);
});

function openPlayer(title) {
  document.getElementById("playerTitle").textContent = title;
  player.classList.add("open");
  player.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

document.getElementById("playerClose").addEventListener("click", () => {
  player.classList.remove("open");
  player.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
});

document.getElementById("modalAdd").addEventListener("click", event => {
  event.currentTarget.textContent = event.currentTarget.textContent === "+" ? "✓" : "+";
});

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });

const searchToggle = document.querySelector(".search-toggle");
const searchBox = document.querySelector(".search-box");
const searchInput = searchBox.querySelector("input");

searchToggle.addEventListener("click", () => {
  const isOpen = searchBox.classList.toggle("open");
  searchToggle.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) searchInput.focus();
});

searchBox.addEventListener("submit", event => event.preventDefault());
searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    card.style.display = !query || card.querySelector("img").alt.toLowerCase().includes(query) ? "" : "none";
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (modalBackdrop.classList.contains("open")) closeModal();
    if (player.classList.contains("open")) document.getElementById("playerClose").click();
  }
});