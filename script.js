/* =================================================================
   EDIT HERE: PERSONAL INFORMATION, LINKS AND PHOTO
================================================================== */
const PROFILE = {
  name: "Pashtana Habib",
  photo: "image.jpg", // e.g. "my-photo.jpg" (put the file next to index.html)
  major: "Computer Science",
  university: "Woman Online University",
  semester: "2",
  attendanceNo: "39",
  social: {
    Instagram: "https://www.instagram.com/yas.habib.2029?fqnt=MWp5cTNsMHY3MjV3dw==",
    X: "https://x.com/pashtanahabib",
  },
};

/* =================================================================
   EDIT HERE: PRODUCTS (names, prices, descriptions, options)
================================================================== */
const CURRENCY = "AFN";
const PRODUCTS = [
  {
    name: "Running Shoes",
    price: 3200,
    art: "shoe",
    rating: "4.6 (128 reviews)",
    optionLabel: "Size",
    options: ["39", "40", "41", "42", "43"],
    desc: "Lightweight, breathable running shoes with a soft cushioned sole for everyday comfort.",
  },
  {
    name: "Classic Backpack",
    price: 1800,
    art: "bag",
    rating: "4.5 (96 reviews)",
    optionLabel: "Color",
    options: ["Navy", "Black", "Gray"],
    desc: "A durable everyday backpack with a padded laptop pocket and water-resistant fabric.",
  },
  {
    name: "Wireless Headphones",
    price: 2500,
    art: "headphones",
    rating: "4.7 (210 reviews)",
    optionLabel: "Color",
    options: ["Navy", "Black", "White"],
    desc: "Comfortable over-ear headphones with clear sound and long battery life.",
  },
  {
    name: "Smart Watch",
    price: 4500,
    art: "watch",
    rating: "4.4 (74 reviews)",
    optionLabel: "Strap",
    options: ["Small", "Medium", "Large"],
    desc: "Track your steps, sleep and notifications with a bright, easy-to-read display.",
  },
];

/* =================================================================
   EDIT HERE: TIMELINE STAGES
================================================================== */
const STAGES = [
  {
    title: "Requirement Gathering",
    icon: "bi-clipboard-check",
    short: "جمع‌آوری نیازهای اصلی کاربران و صاحب فروشگاه.",
    text: "در این مرحله مشخص می‌شود که سیستم چه کارهایی باید انجام دهد. معلومات از طریق مصاحبه، پرسش‌نامه و بررسی فروشگاه‌های مشابه جمع‌آوری می‌شود.",
    points: [
      "نیاز مشتری: جستجوی محصول، دیدن قیمت و خرید آسان",
      "نیاز فروشنده: نمایش محصولات و دریافت سفارش",
      "در این مدل لازم نیست همهٔ نیازها از اول کامل باشند",
    ],
  },
  {
    title: "Quick Design",
    icon: "bi-vector-pen",
    short: "طراحی سریع و ساده از صفحات و ظاهر سیستم.",
    text: "یک طرح ابتدایی از رابط کاربری کشیده می‌شود. تمرکز بر چیزهایی است که کاربر می‌بیند، نه بر جزئیات داخلی سیستم.",
    points: [
      "طرح اولیه (Wireframe) صفحهٔ اصلی، ورود، محصول و تماس",
      "تعیین رنگ‌ها، منو و چیدمان",
      "ترسیم مسیر حرکت کاربر از دیدن محصول تا سبد خرید",
    ],
  },
  {
    title: "Building Prototype",
    icon: "bi-tools",
    short: "ساخت نمونهٔ قابل کلیک از فروشگاه.",
    text: "بر اساس طرح سریع، نمونه‌ای ساخته می‌شود که کاربر بتواند آن را ببیند و امتحان کند. ممکن است دیتابیس و پرداخت واقعی نداشته باشد.",
    points: [
      "استفاده از HTML، CSS و JavaScript",
      "استفاده از معلومات ساختگی برای محصولات",
      "هدف سرعت و روشن ساختن ایده است، نه محصول کامل",
    ],
  },
  {
    title: "User Evaluation",
    icon: "bi-people",
    short: "امتحان نمونه توسط کاربران و گرفتن نظر آن‌ها.",
    text: "کاربران با نمونه کار می‌کنند و می‌گویند چه چیزی خوب است، چه چیزی گیج‌کننده است و چه چیزی کم است.",
    points: [
      "آیا دکمهٔ Add to Cart به آسانی پیدا می‌شود؟",
      "آیا فورم ورود و تماس ساده است؟",
      "ثبت همهٔ پیشنهادها برای مرحلهٔ بعد",
    ],
  },
  {
    title: "Refinement and Final Development",
    icon: "bi-rocket-takeoff",
    short: "اصلاح نمونه و ساخت نسخهٔ نهایی.",
    text: "بر اساس بازخورد، نمونه اصلاح و دوباره ارزیابی می‌شود. پس از تأیید کاربر، سیستم نهایی ساخته، آزمایش و نشر می‌شود.",
    points: [
      "ساخت Backend، دیتابیس و سیستم پرداخت",
      "آزمایش امنیت و کارایی",
      "نشر وب‌سایت و نگهداری دوامدار",
    ],
  },
];

/* =================================================================
   MODAL CONTENT — EDIT DARI EXPLANATIONS HERE
   key = data-info value in the HTML : [English name, Dari explanation]
================================================================== */
const MODAL_CONTENT = {
  "page.home": [
    "Home Page",
    "صفحهٔ اصلی اولین صفحه‌ای است که کاربر می‌بیند. وظیفهٔ آن معرفی فروشگاه، نشان دادن محصولات منتخب و رساندن سریع کاربر به بخش‌های دیگر است. اجزای اصلی آن لوگو، منو، جستجو، سبد خرید، بنر، کارت‌های محصول و پاورقی می‌باشند.",
  ],
  "page.login": [
    "Login / Registration Page",
    "در این صفحه کاربر وارد حساب خود می‌شود یا حساب جدید می‌سازد. حساب کاربری برای ذخیرهٔ آدرس، دیدن سفارش‌های قبلی و خرید سریع‌تر استفاده می‌شود. در نمونهٔ اولیه، تصدیق هویت واقعی وجود ندارد.",
  ],
  "page.details": [
    "Product Details Page",
    "این صفحه معلومات کامل یک محصول را نشان می‌دهد: تصویر، نام، قیمت، امتیاز، توضیحات، انتخاب‌ها و تعداد. هدف آن کمک به مشتری برای تصمیم‌گیری پیش از خرید است.",
  ],
  "page.contact": [
    "Contact Us Page",
    "از این صفحه مشتری می‌تواند سؤال، شکایت یا پیشنهاد خود را بفرستد. فورم تماس و معلومات ارتباطی، اعتماد مشتری به فروشگاه را بیشتر می‌کند.",
  ],

  "nav.logo": [
    "ShopEasy Logo",
    "لوگو هویت فروشگاه را معرفی می‌کند و باعث می‌شود کاربر آن را به یاد بسپارد. در بیشتر وب‌سایت‌ها کلیک روی لوگو کاربر را به صفحهٔ اصلی برمی‌گرداند.",
  ],
  "nav.home": [
    "Home Link",
    "این لینک کاربر را از هر صفحه به صفحهٔ اصلی می‌برد.",
  ],
  "nav.products": [
    "Products Link",
    "این لینک کاربر را به بخش محصولات می‌برد. در این نمونه، صفحهٔ جزئیات محصول باز می‌شود.",
  ],
  "nav.contact": [
    "Contact Link",
    "این لینک صفحهٔ «تماس با ما» را باز می‌کند تا مشتری بتواند با فروشگاه ارتباط بگیرد.",
  ],
  "nav.login": [
    "Login Link",
    "این لینک کاربر را به صفحهٔ ورود و ثبت‌نام می‌برد.",
  ],
  "nav.search": [
    "Search Bar",
    "مشتری نام محصول را می‌نویسد و کلید Enter را می‌زند. سیستم نام محصولات را با متن جستجو مقایسه کرده و تنها موارد مطابق را نشان می‌دهد. در سیستم واقعی، این جستجو در دیتابیس انجام می‌شود.",
  ],
  "nav.cart": [
    "Shopping Cart",
    "سبد خرید محصولاتی را که مشتری انتخاب کرده نگه می‌دارد. عدد روی آیکن تعداد اقلام را نشان می‌دهد. در سیستم کامل، از همین‌جا پرداخت آغاز می‌شود.",
  ],
  "nav.footer": [
    "Footer",
    "پاورقی در پایین همهٔ صفحات قرار دارد و حق نشر و لینک‌های مهم مانند درباره ما، حریم خصوصی و مرکز کمک را نشان می‌دهد.",
  ],

  "home.banner": [
    "Hero Banner",
    "بنر بزرگ توجه کاربر را جلب می‌کند و پیام اصلی، تخفیف‌ها یا محصولات جدید را معرفی می‌کند.",
  ],
  "home.shopNow": [
    "Shop Now Button",
    "این یک دکمهٔ دعوت به عمل (Call to Action) است که کاربر را مستقیم به محصولات می‌برد.",
  ],
  "home.featured": [
    "Featured Products",
    "محصولات منتخب، پرفروش یا جدید در این بخش نمایش داده می‌شوند تا مشتری بدون جستجو آن‌ها را ببیند.",
  ],
  "home.product": [
    "Product Card",
    "کارت محصول یک پیش‌نمایش کوتاه شامل تصویر، نام و قیمت است. با کلیک روی آن، صفحهٔ جزئیات همان محصول باز می‌شود.",
  ],
  "home.add": [
    "Add to Cart Button",
    "این دکمه محصول را بدون رفتن به صفحهٔ دیگر به سبد خرید اضافه می‌کند و شمارندهٔ سبد را بالا می‌برد.",
  ],

  "login.email": [
    "Email Input",
    "کاربر آدرس ایمیل خود را وارد می‌کند. ایمیل شناسهٔ حساب است و سیستم شکل درست آن (مثلاً داشتن @) را بررسی می‌کند.",
  ],
  "login.password": [
    "Password Input",
    "رمز عبور برای حفاظت از حساب است. حروف آن پنهان نمایش داده می‌شوند. در سیستم واقعی، رمز باید به شکل رمزنگاری‌شده (Hash) ذخیره شود.",
  ],
  "login.remember": [
    "Remember Me",
    "اگر انتخاب شود، کاربر در همان دستگاه برای مدتی وارد باقی می‌ماند. در دستگاه عمومی نباید از آن استفاده کرد.",
  ],
  "login.forgot": [
    "Forgot Password",
    "اگر کاربر رمز خود را فراموش کند، با این لینک می‌تواند از طریق ایمیل رمز جدید بسازد.",
  ],
  "login.button": [
    "Login / Register Button",
    "این دکمه معلومات فورم را بررسی و ارسال می‌کند. در نمونه، تنها یک پیام نمایشی نشان داده می‌شود.",
  ],
  "login.register": [
    "Registration Link",
    "کاربرانی که حساب ندارند با این لینک به فورم ثبت‌نام می‌روند.",
  ],

  "details.image": [
    "Product Image",
    "تصویر بزرگ به مشتری کمک می‌کند ظاهر محصول را بهتر ببیند. در سیستم کامل می‌توان چند تصویر و بزرگ‌نمایی داشت.",
  ],
  "details.name": [
    "Product Name",
    "نام روشن و دقیق، محصول را معرفی می‌کند و در جستجو نیز استفاده می‌شود.",
  ],
  "details.rating": [
    "Product Rating",
    "امتیاز و تعداد نظرها تجربهٔ خریداران قبلی را نشان می‌دهد و به تصمیم‌گیری کمک می‌کند. اعداد این نمونه ساختگی‌اند.",
  ],
  "details.price": [
    "Product Price",
    "قیمت محصول باید واضح و همراه با واحد پول نمایش داده شود.",
  ],
  "details.description": [
    "Product Description",
    "توضیحات، ویژگی‌ها و فایده‌های محصول را بیان می‌کند.",
  ],
  "details.options": [
    "Size / Options",
    "مشتری اندازه، رنگ یا نوع دلخواه خود را انتخاب می‌کند. گزینهٔ انتخاب‌شده با رنگ تیره مشخص می‌شود.",
  ],
  "details.quantity": [
    "Quantity Selector",
    "با دکمه‌های + و − تعداد محصول تعیین می‌شود. حداقل آن ۱ و در این نمونه حداکثر آن ۱۰ است.",
  ],
  "details.add": [
    "Add to Cart Button",
    "محصول را با گزینه و تعداد انتخاب‌شده به سبد خرید اضافه می‌کند.",
  ],

  "contact.name": [
    "Name Field",
    "مشتری نام خود را می‌نویسد تا فروشگاه بداند با چه کسی صحبت می‌کند. این خانه الزامی است.",
  ],
  "contact.email": [
    "Email Field",
    "پاسخ فروشگاه به این ایمیل فرستاده می‌شود؛ بنابراین باید شکل درست داشته باشد.",
  ],
  "contact.subject": [
    "Subject Field",
    "موضوع کوتاه پیام کمک می‌کند که پیام به بخش درست رسیدگی شود.",
  ],
  "contact.message": [
    "Message Field",
    "متن کامل سؤال یا پیشنهاد در این خانه نوشته می‌شود و باید حداقل ۱۰ حرف باشد.",
  ],
  "contact.send": [
    "Send Message Button",
    "پیش از ارسال، همهٔ خانه‌ها بررسی می‌شوند. اگر درست باشند، پیام موفقیت نشان داده می‌شود. چون Backend وجود ندارد، پیام واقعاً ارسال نمی‌شود.",
  ],
  "contact.address": [
    "Store Address",
    "آدرس محل فروشگاه برای مراجعهٔ حضوری و افزایش اعتماد مشتری است. معلومات این نمونه ساختگی است.",
  ],
  "contact.phone": [
    "Phone Number",
    "شمارهٔ تماس برای کمک فوری به مشتریان است. این شماره نمونه‌ای است.",
  ],
  "contact.mail": [
    "Support Email",
    "ایمیل پشتیبانی برای پیام‌های رسمی و پیگیری سفارش‌ها استفاده می‌شود.",
  ],
  "contact.social": [
    "Social Media Icons",
    "این آیکن‌ها کاربران را به صفحات اجتماعی فروشگاه وصل می‌کنند تا از خبرها و تخفیف‌ها آگاه شوند.",
  ],
};

/* =================================================================
   JAVASCRIPT FUNCTIONALITY
================================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n) => `${CURRENCY} ${n.toLocaleString("en-US")}`;
document.documentElement.classList.add("js");

/* Simple built-in illustrations: no external image can break */
const svg = (inner) =>
  `<svg viewBox="0 0 120 100" aria-hidden="true">${inner}</svg>`;
const ART = {
  shoe: svg(
    '<path d="M12 62c0-14 3-28 10-28 6 0 9 10 19 9l12-7 17 17c8 7 24 7 36 12 7 3 6 11 4 13H14c-3 0-2-10-2-16z" fill="#2f6bff"/><path d="M12 74h99c0 6-4 9-9 9H20c-6 0-8-3-8-9z" fill="#0d1b3e"/><path d="M52 44l-7 8m15-1l-7 8m15-2l-6 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  ),
  bag: svg(
    '<path d="M45 24c0-18 30-18 30 0" fill="none" stroke="#0d1b3e" stroke-width="6"/><rect x="28" y="22" width="64" height="72" rx="22" fill="#2f6bff"/><rect x="38" y="58" width="44" height="28" rx="8" fill="#0d1b3e"/><path d="M46 68h28" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
  ),
  headphones: svg(
    '<path d="M24 62V52a36 36 0 0172 0v10" fill="none" stroke="#0d1b3e" stroke-width="8"/><rect x="16" y="52" width="24" height="38" rx="11" fill="#2f6bff"/><rect x="80" y="52" width="24" height="38" rx="11" fill="#2f6bff"/>',
  ),
  watch: svg(
    '<rect x="44" y="4" width="32" height="92" rx="9" fill="#0d1b3e"/><rect x="32" y="24" width="56" height="52" rx="16" fill="#2f6bff"/><rect x="38" y="30" width="44" height="40" rx="11" fill="#fff"/><path d="M60 38v13l10 6" fill="none" stroke="#0d1b3e" stroke-width="4" stroke-linecap="round"/>',
  ),
};
const AVATAR =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#eaf1ff"/><circle cx="50" cy="39" r="18" fill="#0d1b3e"/><path d="M16 100c2-24 17-36 34-36s32 12 34 36z" fill="#2f6bff"/></svg>',
  );

/* ---------- Profile ---------- */
const avatar = $("#avatar");
avatar.onerror = () => {
  avatar.onerror = null;
  avatar.src = AVATAR;
};
avatar.src = PROFILE.photo || AVATAR;
$("#pName").textContent = PROFILE.name;
$("#footName").textContent = PROFILE.name;
$("#pInfo").innerHTML = [
  ["Major", PROFILE.major],
  ["University", PROFILE.university],
  ["Semester", PROFILE.semester],
  ["Attendance No.", PROFILE.attendanceNo],
]
  .map(([k, v]) => `<div><small>${k}</small><span>${v}</span></div>`)
  .join("");
const ICONS = {
  Instagram: "bi-instagram",
  X: "bi-twitter-x",
  WhatsApp: "bi-whatsapp",
  GitHub: "bi-github",
};
$("#pSocial").innerHTML = Object.entries(PROFILE.social)
  .map(
    ([k, url]) =>
      `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${k}" title="${k}"><i class="bi ${ICONS[k]}"></i></a>`,
  )
  .join("");
$$(".year").forEach((e) => (e.textContent = new Date().getFullYear()));

/* ---------- Toast ---------- */
let toastTimer;
function toast(message) {
  const t = $("#toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
}

/* ---------- Reusable modal ---------- */
const modal = $("#modal"),
  demoBtn = $("#mDemo");
let demoFn = null,
  opener = null;

function openModal({ kind, title, text, points, demo, demoLabel }) {
  opener = document.activeElement;
  $("#mKind").textContent = kind || "Element";
  $("#mTitle").textContent = title;
  $("#mBody").innerHTML =
    `<p>${text}</p>` +
    (points ? `<ul>${points.map((p) => `<li>${p}</li>`).join("")}</ul>` : "");
  demoFn = demo || null;
  demoBtn.hidden = !demo;
  demoBtn.textContent = demoLabel || "اجرای نمایشی";
  modal.showModal();
  document.body.style.overflow = "hidden";
}
function closeModal() {
  if (modal.open) modal.close();
}
modal.addEventListener("close", () => {
  document.body.style.overflow = "";
  opener?.focus?.({ preventScroll: true });
});
modal.addEventListener("click", (e) => {
  if (e.target.closest("[data-close]")) return closeModal();
  if (e.target === modal) {
    // click on the backdrop
    const r = modal.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      closeModal();
  }
});
demoBtn.addEventListener("click", () => {
  const fn = demoFn;
  closeModal();
  fn?.();
});

/* ---------- Timeline ---------- */
$("#timeline").innerHTML = STAGES.map(
  (s, i) => `
  <div class="stage"><button type="button" data-stage="${i}" aria-haspopup="dialog">
    <span class="dot"><i class="bi ${s.icon}"></i></span>
    <span class="stage-card"><small>STAGE ${i + 1}</small><h3>${s.title}</h3>
      <p class="fa" lang="fa">${s.short}</p><em>View details <i class="bi bi-arrow-up-right"></i></em></span>
  </button></div>`,
).join("");
$("#timeline").addEventListener("click", (e) => {
  const b = e.target.closest("[data-stage]");
  if (!b) return;
  const s = STAGES[b.dataset.stage];
  openModal({
    kind: `Stage ${+b.dataset.stage + 1}`,
    title: s.title,
    text: s.text,
    points: s.points,
  });
});

/* =================================================================
   PROTOTYPE PAGE INTERACTIONS
================================================================== */
const mock = $("#mock"),
  toggle = $("#explainToggle");
let page = "home",
  current = 0,
  size = "",
  qty = 1,
  cart = [],
  registering = false;

$("#heroArt").innerHTML = ART.bag;
$("#products").innerHTML = PRODUCTS.map(
  (p, i) => `
  <div class="product" data-info="home.product" data-action="view" data-id="${i}" tabindex="0" role="button">
    <div class="pic">${ART[p.art]}</div>
    <div class="body"><h5>${p.name}</h5><span class="price">${money(p.price)}</span>
      <button type="button" class="add" data-info="home.add" data-action="addHome" data-id="${i}">Add to Cart</button></div>
  </div>`,
).join("");

function showProduct(i) {
  const p = PRODUCTS[i];
  current = i;
  qty = 1;
  size = p.options[0];
  $("#dImage").innerHTML = ART[p.art];
  $("#dName").textContent = p.name;
  $("#dRating").textContent = p.rating;
  $("#dPrice").textContent = money(p.price);
  $("#dDesc").textContent = p.desc;
  $("#qty").textContent = qty;
  $("#dOptions").setAttribute("aria-label", p.optionLabel);
  $("#dOptions").innerHTML = p.options
    .map(
      (o, n) =>
        `<button type="button" class="${n ? "" : "on"}" aria-pressed="${!n}" data-action="option" data-value="${o}">${o}</button>`,
    )
    .join("");
}

const PAGE_NAMES = {
  home: "Home Page",
  login: "Login / Registration Page",
  details: "Product Details Page",
  contact: "Contact Us Page",
};
function goTo(name) {
  page = name;
  Object.keys(PAGE_NAMES).forEach((k) => ($("#page-" + k).hidden = k !== name));
  $$("[data-tab]").forEach((t) =>
    t.setAttribute("aria-selected", t.dataset.tab === name),
  );
  $$(".s-links button").forEach((b) =>
    b.classList.toggle("on", b.dataset.go === name),
  );
  $("#pageTitle").textContent = PAGE_NAMES[name];
  $("#url").textContent = "https://www.shopeasy.example/" + name;
}
$$("[data-tab]").forEach((t) =>
  t.addEventListener("click", () => goTo(t.dataset.tab)),
);
$("#aboutPage").addEventListener("click", () => {
  const [title, text] = MODAL_CONTENT["page." + page];
  openModal({ kind: "Page Overview", title, text });
});

function addToCart(i, amount, option) {
  cart.push({ id: i, amount, option });
  $("#cartCount").textContent = cart.reduce((n, x) => n + x.amount, 0);
  toast(
    `Added ${amount} × ${PRODUCTS[i].name}${option ? ` (${option})` : ""} to your cart.`,
  );
}

const ACTIONS = {
  view: (el) => {
    showProduct(+el.dataset.id);
    goTo("details");
  },
  addHome: (el) => addToCart(+el.dataset.id, 1),
  addDetail: () => addToCart(current, qty, size),
  option: (el) => {
    size = el.dataset.value;
    $$("#dOptions button").forEach((b) => {
      b.classList.toggle("on", b === el);
      b.setAttribute("aria-pressed", b === el);
    });
  },
  plus: () => {
    qty = Math.min(10, qty + 1);
    $("#qty").textContent = qty;
  },
  minus: () => {
    qty = Math.max(1, qty - 1);
    $("#qty").textContent = qty;
  },
  cart: () => {
    if (!cart.length) return toast("Your cart is empty.");
    const total = cart.reduce((n, x) => n + PRODUCTS[x.id].price * x.amount, 0);
    const count = cart.reduce((n, x) => n + x.amount, 0);
    toast(`Cart: ${count} item(s), total ${money(total)} (Demo)`);
  },
  shopNow: () => {
    $("#products").scrollIntoView({ block: "center" });
  },
  forgot: () =>
    toast("Demo: a password reset link would be sent to your email."),
  swap: () => {
    registering = !registering;
    $("#authTitle").textContent = registering
      ? "Create account"
      : "Welcome back";
    $("#authSub").textContent = registering
      ? "Register for a new ShopEasy account."
      : "Log in to your ShopEasy account.";
    $("#authButton").textContent = registering ? "Register" : "Login";
    $("#swapText").textContent = registering
      ? "Already have an account?"
      : "New to ShopEasy?";
    $("#swap").textContent = registering ? "Login" : "Register";
  },
  social: (el) =>
    toast(
      `Demo: this would open ShopEasy on ${el.getAttribute("aria-label")}.`,
    ),
};

/* ---------- Form validation ---------- */
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function validate(rules) {
  let firstBad = null;
  rules.forEach(([id, test, message]) => {
    const input = $("#" + id),
      field = input.closest(".field"),
      ok = test(input.value.trim());
    field.classList.toggle("bad", !ok);
    input.setAttribute("aria-invalid", !ok);
    $(".err", field).textContent = ok ? "" : message;
    if (!ok && !firstBad) firstBad = input;
  });
  firstBad?.focus();
  return !firstBad;
}
function authDemo() {
  const ok = validate([
    ["email", isEmail, "Please enter a valid email address."],
    [
      "password",
      (v) => v.length >= 6,
      "Password must be at least 6 characters.",
    ],
  ]);
  if (ok) {
    toast(
      registering
        ? "Demo: registration successful. No real account was created."
        : "Demo: login successful. No real authentication was performed.",
    );
    $("#authForm").reset();
  }
}
function contactDemo() {
  $("#success").hidden = true;
  const ok = validate([
    ["cName", (v) => v.length >= 2, "Please enter your name."],
    ["cEmail", isEmail, "Please enter a valid email address."],
    ["cSubject", (v) => v.length >= 3, "Please enter a subject."],
    [
      "cMessage",
      (v) => v.length >= 10,
      "Message must be at least 10 characters.",
    ],
  ]);
  if (ok) {
    $("#contactForm").reset();
    $("#success").hidden = false;
  }
}
$("#authForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!toggle.checked) authDemo();
});
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!toggle.checked) contactDemo();
});
$("#searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (toggle.checked) return;
  const q = $("#search").value.trim().toLowerCase();
  goTo("home");
  let found = 0;
  $$(".product").forEach((card) => {
    const match = PRODUCTS[card.dataset.id].name.toLowerCase().includes(q);
    card.hidden = !match;
    if (match) found++;
  });
  toast(q ? `${found} product(s) found.` : "Showing all products.");
});
$("#search").addEventListener("input", (e) => {
  if (!e.target.value) $$(".product").forEach((c) => (c.hidden = false));
});

/* Demo button offered inside the modal for elements that do something */
function demoFor(key, el) {
  if (key === "login.button")
    return {
      demo: () => {
        setExplain(false);
        authDemo();
      },
    };
  if (key === "contact.send")
    return {
      demo: () => {
        setExplain(false);
        contactDemo();
      },
    };
  if (el.dataset.go)
    return {
      demo: () => goTo(el.dataset.go),
      demoLabel: "باز کردن صفحه",
    };
  if (el.dataset.action) return { demo: () => ACTIONS[el.dataset.action](el) };
  if (key === "details.quantity")
    return { demo: () => ACTIONS.plus(), demoLabel: "افزودن یک عدد" };
  if (el.matches(".field, .s-search, .check, .options"))
    return {
      demo: () => {
        setExplain(false);
        $("input, textarea, button", el)?.focus();
      },
      demoLabel: "امتحان کردن",
    };
  return {};
}

function explain(el) {
  const key = el.dataset.info,
    entry = MODAL_CONTENT[key];
  if (!entry) return;
  openModal({ title: entry[0], text: entry[1], ...demoFor(key, el) });
}

/* One listener handles the whole prototype */
mock.addEventListener("click", (e) => {
  if (toggle.checked) {
    // Explain Mode
    const el = e.target.closest("[data-info]");
    if (el) {
      e.preventDefault();
      explain(el);
    }
    return;
  }
  const el = e.target.closest("[data-go], [data-action]"); // Try Mode
  if (!el) return;
  if (el.dataset.go) goTo(el.dataset.go);
  else ACTIONS[el.dataset.action](el);
});
mock.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const t = e.target;
  if (t.matches("button")) return; // buttons already click
  if (t.matches("input, textarea")) {
    if (toggle.checked && e.key === "Enter") {
      e.preventDefault();
      explain(t.closest("[data-info]"));
    }
    return;
  }
  if (t.hasAttribute("tabindex")) {
    e.preventDefault();
    t.click();
  }
});

function setExplain(on) {
  toggle.checked = on;
  mock.classList.toggle("explain", on);
  $$("input:not([type=checkbox]), textarea", mock).forEach(
    (i) => (i.readOnly = on),
  );
  $("#modeHint").textContent = on
    ? "حالت توضیح فعال است: روی هر عنصر کلیک کنید تا وظیفهٔ آن را بخوانید. برای امتحان کردن فورم‌ها و دکمه‌ها این حالت را خاموش کنید."
    : "حالت امتحان فعال است: می‌توانید بنویسید و دکمه‌ها را استفاده کنید. برای دیدن توضیحات، Explain Mode را دوباره روشن کنید.";
}
toggle.addEventListener("change", () => setExplain(toggle.checked));

showProduct(0);
goTo("home");
setExplain(true);

/* ---------- Navigation: mobile menu, active link, reveal ---------- */
const menu = $("#menu"),
  burger = $("#burger");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.innerHTML = `<i class="bi ${open ? "bi-x-lg" : "bi-list"}"></i>`;
}
burger.addEventListener("click", () =>
  setMenu(!menu.classList.contains("open")),
);
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

const sections = $$("main > section");
function spy() {
  let id = sections[0].id;
  sections.forEach((s) => {
    if (s.getBoundingClientRect().top <= 140) id = s.id;
  });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4)
    id = sections.at(-1).id;
  $$("a", menu).forEach((a) => {
    const on = a.hash === "#" + id;
    a.classList.toggle("active", on);
    on
      ? a.setAttribute("aria-current", "true")
      : a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", spy, { passive: true });
spy();

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (list) =>
      list.forEach((x) => {
        if (x.isIntersecting) {
          x.target.classList.add("in");
          io.unobserve(x.target);
        }
      }),
    { threshold: 0.08 },
  );
  $$(".reveal").forEach((el) => io.observe(el));
} else $$(".reveal").forEach((el) => el.classList.add("in"));
