const products = [
  ["FG3505", "%99 CO  %1 EA", "3/1 RHT", "BLUE", "157 CM", "14,75 OZ", "HEAVY BLUE", "Tok tutumlu, yüksek gramajlı mavi denim."],
  ["GK0636", "TEKNİK FÖY İÇİN İLETİŞİM", "—", "—", "—", "—", "SPECIAL EDIT", "Numune ve güncel teknik detaylar için satış ekibimize ulaşın."],
  ["GW2103", "%98,7 CO  %1,3 EA", "3/1 Z", "BLACK BLACK", "158 CM", "11,8 OZ", "DEEP BLACK", "Elastan katkılı, derin siyah denim seçeneği."],
  ["GW2132", "%98,7 CO  %1,3 EA", "3/1 Z", "BLUE", "160 CM", "12,8 OZ", "CORE BLUE", "Dengeli gramaj ve esnekliği buluşturan mavi denim."],
  ["LQ1210", "%98,5 CO  %1,5 EA", "3/1 Z", "BLUE", "160 CM", "12,75 OZ", "FLEX BLUE", "Günlük koleksiyonlar için esnek, orta-ağır mavi denim."],
  ["OA7902", "TEKNİK FÖY İÇİN İLETİŞİM", "—", "—", "—", "—", "SPECIAL EDIT", "Numune ve güncel teknik detaylar için satış ekibimize ulaşın."],
  ["OA7942", "%99 CO  %1 EA", "3/1 Z", "OD GREEN", "163 CM", "12,5 OZ", "UTILITY GREEN", "Denim karakterini utility yeşiliyle yorumlayan özel renk."],
  ["OA7966", "%99 CO  %1 EA", "3/1 Z", "OD BROWN", "163 CM", "12,5 OZ", "EARTH BROWN", "Toprak tonlu koleksiyonlar için kahverengi denim."],
  ["RX0300", "%98 CO  %2 EA", "3/1 Z", "BLACK BLACK", "168 CM", "12,4 OZ", "POWER STRETCH", "%2 elastan oranıyla esnek siyah denim."],
  ["RX0375", "%98 CO  %2 EA", "3/1 Z", "BLUE", "168 CM", "12,4 OZ", "POWER STRETCH", "Geniş en ve yüksek esnekliği bir araya getiren mavi denim."],
  ["YY1187", "%99 CO  %1 EA", "3/1 Z", "COAL BLACK", "161 CM", "11,25 OZ", "COAL BLACK", "Kömür siyahı tonu ve kontrollü esnekliğiyle modern bir yüzey."],
].map(([code, composition, weave, colour, width, weight, tag, description]) => ({
  code,
  composition,
  weave,
  colour,
  width,
  weight,
  tag,
  description,
  image: `assets/img/${code}.jpeg`,
}));

const slides = [
  { type: "cover", label: "Cover" },
  { type: "manifesto", label: "Story" },
  { type: "duo", label: "Indigo", title: "Indigo Weight", copy: "Yüksek gramajdan özel seçkilere uzanan karakterli yüzeyler.", products: products.slice(0, 2) },
  { type: "duo", label: "Duality", title: "Black / Blue", copy: "Siyahın derinliği ile indigonun zamansız tavrını buluşturan ikili.", products: products.slice(2, 4), reverse: true },
  { type: "duo", label: "Flexible", title: "Flexible Core", copy: "Günlük koleksiyonlar için kontrollü esneklik ve dengeli tutum.", products: products.slice(4, 6) },
  { type: "duo", label: "Utility", title: "Utility Shades", copy: "Yeşil ve toprak tonlarında denim karakterini yeniden yorumlayan özel renkler.", products: products.slice(6, 8), reverse: true },
  { type: "duo", label: "Stretch", title: "Power Stretch", copy: "Geniş en ve %2 elastan oranıyla hareket özgürlüğü sunan iki güçlü seçenek.", products: products.slice(8, 10) },
  { type: "signature", label: "Signature", product: products[10] },
  { type: "contact", label: "Contact" },
];

function specs(productA, productB) {
  return `
    <div class="duo-specs">
      <div><span>Kompozisyon</span><strong>${productA.composition}</strong></div>
      <div><span>Gramaj</span><strong>${productA.weight}</strong></div>
      <div><span>Kompozisyon</span><strong>${productB.composition}</strong></div>
      <div><span>Gramaj</span><strong>${productB.weight}</strong></div>
    </div>
  `;
}

function renderSlide(item) {
  if (item.type === "cover") {
    return `
      <div class="cover-visual"></div><div class="cover-shade"></div>
      <div class="cover-content">
        <span class="micro-label">PREMIUM DENIM · ISTANBUL</span>
        <h1>INDIGO<br><em>IN MOTION.</em></h1>
        <p>Denimsan 2026 kumaş seçkisi. Yüzey, renk ve performansın sinematik keşfi.</p>
      </div>
      <div class="cover-index"><strong>11</strong><span>SELECTED FABRICS</span></div>
    `;
  }

  if (item.type === "manifesto") {
    return `
      <div class="manifesto">
        <div class="manifesto-copy">
          <span>OUR DENIM STORY</span>
          <h2>Güvenilir tedarik.<br>Gerçek denim.</h2>
          <p>2014’ten bu yana güçlü stok yapısı, geniş ürün çeşitliliği ve termin esnekliğiyle markalara stratejik kumaş çözümleri sunuyoruz.</p>
          <div class="manifesto-stats">
            <div><strong>11</strong><span>Seçili kumaş</span></div>
            <div><strong>5–17</strong><span>OZ aralığı</span></div>
            <div><strong>2014</strong><span>İstanbul</span></div>
          </div>
        </div>
        <div class="manifesto-image"></div>
      </div>
    `;
  }

  if (item.type === "duo") {
    const [a, b] = item.products;
    return `
      <div class="duo${item.reverse ? " reverse" : ""}">
        <div class="duo-visual">
          <figure><img src="${a.image}" alt="${a.code} denim kumaş"><figcaption><strong>${a.code}</strong><span>${a.tag}</span></figcaption></figure>
          <figure><img src="${b.image}" alt="${b.code} denim kumaş"><figcaption><strong>${b.code}</strong><span>${b.tag}</span></figcaption></figure>
        </div>
        <div class="duo-info">
          <span class="section-label">SELECTED FABRICS</span>
          <h2>${item.title}</h2>
          <p>${item.copy}</p>
          ${specs(a, b)}
        </div>
      </div>
    `;
  }

  if (item.type === "signature") {
    const p = item.product;
    return `
      <div class="signature">
        <img src="${p.image}" alt="${p.code} denim kumaş">
        <div class="signature-shade"></div>
        <div class="signature-copy">
          <span class="micro-label">SIGNATURE BLACK</span>
          <h2>${p.code}</h2>
          <p>${p.description}</p>
        </div>
        <div class="signature-specs">
          <div><span>Kompozisyon</span><strong>${p.composition}</strong></div>
          <div><span>Renk</span><strong>${p.colour}</strong></div>
          <div><span>En</span><strong>${p.width}</strong></div>
          <div><span>Gramaj</span><strong>${p.weight}</strong></div>
        </div>
      </div>
    `;
  }

  return `
    <div class="contact-visual"></div><div class="contact-shade"></div>
    <div class="contact-layout">
      <div>
        <span class="micro-label">SAMPLE · STOCK · TECHNICAL SHEET</span>
        <h2>Let’s create<br>the next collection.</h2>
        <p>Güncel stok, numune, renk varyantı ve teknik föy talepleriniz için Denimsan satış ekibiyle iletişime geçin.</p>
      </div>
      <div class="contact-card">
        <span>İLETİŞİM & SHOWROOM</span>
        <a href="tel:+905333651726">+90 533 365 17 26</a>
        <a href="mailto:info@denimsan.com">info@denimsan.com</a>
        <address>Mehmet Nesih Özmen, Kasım Sok. Özmen Mah. Kasım Sok No:5/E, Güngören / İstanbul</address>
        <a class="whatsapp" href="https://wa.me/905333651726">WHATSAPP’TAN NUMUNE İSTE</a>
      </div>
    </div>
  `;
}

const stage = document.querySelector("#stage");
const counter = document.querySelector("#counter");
const filmstrip = document.querySelector("#filmstrip");
const playToggle = document.querySelector("#play-toggle");
let current = 0;
let direction = "forward";
let playing = true;
let timer = null;
let touchStart = null;

filmstrip.innerHTML = slides
  .map((slide, index) => `<button type="button" data-slide="${index}" aria-label="${slide.label} bölümünü aç"></button>`)
  .join("");

function render() {
  const oldSlide = document.querySelector("#slide");
  const newSlide = document.createElement("article");
  newSlide.id = "slide";
  newSlide.className = `slide enter-${direction}`;
  newSlide.innerHTML = renderSlide(slides[current]);
  oldSlide.replaceWith(newSlide);
  counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  filmstrip.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.slide) === current);
  });
}

function restartTimer() {
  window.clearInterval(timer);
  timer = playing ? window.setInterval(next, 6200) : null;
}

function next() {
  direction = "forward";
  current = (current + 1) % slides.length;
  render();
  restartTimer();
}

function previous() {
  direction = "back";
  current = (current - 1 + slides.length) % slides.length;
  render();
  restartTimer();
}

function setPlaying(value) {
  playing = value;
  playToggle.classList.toggle("active", playing);
  playToggle.setAttribute("aria-pressed", String(playing));
  playToggle.querySelector("span").textContent = playing ? "Ⅱ" : "▶";
  playToggle.querySelector("b").textContent = playing ? "Durdur" : "Oynat";
  restartTimer();
}

document.querySelector("#next").addEventListener("click", next);
document.querySelector("#previous").addEventListener("click", previous);
playToggle.addEventListener("click", () => setPlaying(!playing));

filmstrip.addEventListener("click", (event) => {
  const button = event.target.closest("[data-slide]");
  if (!button) return;
  const target = Number(button.dataset.slide);
  direction = target > current ? "forward" : "back";
  current = target;
  render();
  restartTimer();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") next();
  if (event.key === "ArrowLeft") previous();
  if (event.key === " ") {
    event.preventDefault();
    setPlaying(!playing);
  }
});

stage.addEventListener("touchstart", (event) => {
  touchStart = event.touches[0]?.clientX ?? null;
}, { passive: true });

stage.addEventListener("touchend", (event) => {
  if (touchStart === null) return;
  const end = event.changedTouches[0]?.clientX ?? touchStart;
  if (end - touchStart < -45) next();
  if (end - touchStart > 45) previous();
  touchStart = null;
}, { passive: true });

render();
restartTimer();
