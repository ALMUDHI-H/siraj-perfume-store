(() => {
  "use strict";

  const perfumes = [
    {
      id: "sahar", name: "سَحَر", label: "SAHAR", family: "عنبر زعفراني",
      price: 280, categories: ["men", "luxury"],
      short: "خيوط الزعفران على دفء العنبر.",
      description: "يفتتح سَحَر بنفحة زعفران متبّلة، ثم يكشف عن قلب من الورد الجوري. تستقر رائحته على العنبر الدافئ الذي يمنحه عمقًا يناسب أمسيات الشتاء.",
      notes: ["الزعفران", "الورد الجوري", "العنبر"],
    },
    {
      id: "ward", name: "وَرْد", label: "WARD", family: "زهري وردي",
      price: 240, original: 300, categories: ["women"],
      short: "ورد طائفي يلامس المسك الناعم.",
      description: "تمنح لمسة الليتشي عطر وَرْد بداية ندية، قبل أن تتفتح رائحة الورد الطائفي في قلبه. ويترك المسك الناعم أثرًا خفيفًا يليق بالصباح.",
      notes: ["الليتشي", "الورد الطائفي", "المسك"],
    },
    {
      id: "sidr", name: "سِدْر", label: "SIDR", family: "خشبي أخضر",
      price: 260, categories: ["men"],
      short: "خشب الأرز وتوابل الهيل الأخضر.",
      description: "رائحة خشبية صافية تبدأ بهيل أخضر منعش. يتقدّم الأرز في قلب العطر، وتمنحه جذور نجيل الهند لمسة ترابية تذكّر بهدوء الغابة بعد المطر.",
      notes: ["الهيل الأخضر", "خشب الأرز", "نجيل الهند"],
    },
    {
      id: "layl", name: "لَيْل", label: "LAYL", family: "عود بخوري",
      price: 390, categories: ["men", "women", "luxury"],
      short: "عود داكن تتخلّله نفحات البخور.",
      description: "يلتقي الفلفل الوردي بالعود الغني في تركيبة ذات طابع مسائي. وفي القاعدة يتصاعد البخور بهدوء ليترك خلفه أثرًا خشبيًا دافئًا.",
      notes: ["الفلفل الوردي", "خشب العود", "البخور"],
    },
    {
      id: "misk", name: "مِسْك", label: "MISK", family: "مسكي زهري",
      price: 225, categories: ["women"],
      short: "مسك أبيض تحيط به زهور البرتقال.",
      description: "يأخذ مِسْك خفّته من زهر البرتقال، وملمسه الناعم من السوسن. يجمع المسك الأبيض بين النوتتين ويترك على البشرة أثرًا ناعمًا كالقطن.",
      notes: ["زهر البرتقال", "السوسن", "المسك الأبيض"],
    },
    {
      id: "rimal", name: "رِمال", label: "RIMAL", family: "خشبي كريمي",
      price: 270, original: 360, categories: ["men", "women"],
      short: "صندل كريمي ولمسة فانيلا دافئة.",
      description: "تمنح قشرة البرتقال رِمال افتتاحية مشرقة، ثم يطلّ خشب الصندل بملمسه الكريمي. تلتف حوله الفانيلا في مزيج دافئ مستوحى من لون الكثبان عند الغروب.",
      notes: ["قشر البرتقال", "خشب الصندل", "الفانيلا"],
    },
  ];

  const icons = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    bag: '<path d="M5 8.5h14l1 12H4l1-12Z"/><path d="M8.5 9V6a3.5 3.5 0 0 1 7 0v3"/>',
    check: '<path d="m4.5 12 5 5 10-10"/>',
    arrow: '<path d="M20 12H4m6-6-6 6 6 6"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l.8 13h9.4l.8-13M10 10.5v6M14 10.5v6"/>',
  };
  const icon = (name) => `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
  const arabicNumber = new Intl.NumberFormat("ar-SA-u-nu-arab");
  const number = (value) => arabicNumber.format(value);
  const money = (value) => `${number(value)} <span class="currency">ر.س</span>`;
  const grid = document.getElementById("product-grid");
  const dialog = document.getElementById("shop-dialog");
  const status = document.getElementById("shop-status");
  const storageKey = "siraj.cart.v1";
  const addresses = {
    riyadh: { city: "الرياض", street: "حي الياسمين، شارع الزهور، مبنى ١٢" },
    jeddah: { city: "جدة", street: "حي الروضة، شارع الورد، مبنى ٨" },
    khobar: { city: "الخبر", street: "حي الحزام الذهبي، شارع النخيل، مبنى ٤" },
  };
  const deliveryMethods = {
    standard: { title: "توصيل عادي", detail: "من يومين إلى أربعة أيام عمل", fee: 0 },
    express: { title: "توصيل سريع", detail: "خلال يوم عمل", fee: 25 },
  };
  const paymentMethods = {
    card: { title: "بطاقة تجريبية", detail: "بطاقة العرض المنتهية بـ ٤٢٤٢" },
    cash: { title: "الدفع عند الاستلام", detail: "محاكاة الدفع عند وصول الطلب" },
  };
  const defaultCheckout = { address: "riyadh", delivery: "standard", payment: "card" };
  let checkout = { ...defaultCheckout };
  const maxQuantity = 99;
  let cart = {};
  let useMemoryOnly = false;
  let view = "";
  let returnFocus = null;
  let toastTimer;

  function readCart() {
    if (useMemoryOnly) return cart;
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      const validated = {};
      for (const { id } of perfumes) {
        const quantity = saved?.[id];
        if (Number.isInteger(quantity) && quantity > 0) validated[id] = Math.min(quantity, maxQuantity);
      }
      return validated;
    } catch {
      return cart;
    }
  }

  function quantityTotal() {
    return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  }

  function cartProducts() {
    return perfumes.filter(({ id }) => cart[id]);
  }

  function cartTotal() {
    return cartProducts().reduce((sum, { id, price }) => sum + cart[id] * price, 0);
  }

  function updateBadge() {
    const count = number(quantityTotal());
    document.querySelectorAll("[data-cart-count]").forEach((badge) => { badge.textContent = count; });
    document.querySelectorAll("[data-cart-open]").forEach((button) => {
      button.setAttribute("aria-label", `فتح سلة المشتريات، عدد القطع ${count}`);
    });
  }

  function saveCart() {
    if (!useMemoryOnly) {
      try { localStorage.setItem(storageKey, JSON.stringify(cart)); } catch { useMemoryOnly = true; }
    }
    updateBadge();
  }

  function notify(message) {
    if (!status) return;
    clearTimeout(toastTimer);
    status.textContent = message;
    status.classList.add("is-visible");
    toastTimer = setTimeout(() => {
      status.classList.remove("is-visible");
      status.textContent = "";
    }, 2700);
  }

  function prices(perfume) {
    const previous = perfume.original
      ? ` <del class="old-price" aria-label="السعر السابق ${number(perfume.original)} ريال">${money(perfume.original)}</del>`
      : "";
    return `<span class="current-price">${money(perfume.price)}</span>${previous}`;
  }

  function discount(perfume) {
    return perfume.original ? Math.round(100 * (1 - perfume.price / perfume.original)) : 0;
  }

  function card(perfume) {
    const { id, name, label, short } = perfume;
    const saving = discount(perfume);
    return `<article class="product-card" data-product="${id}">
      <div class="product-visual">
        <button type="button" class="product-link" data-product-open="${id}" aria-label="اكتشف عطر ${name}">
          <img src="assets/${id}.webp" alt="زجاجة عطر ${name} من دار سِراج" loading="lazy" decoding="async">
        </button>
        ${saving ? `<span class="product-badge">خصم ${number(saving)}٪</span>` : ""}
        <button type="button" class="product-add" data-add="${id}" aria-label="أضف عطر ${name} إلى السلة" title="أضف إلى السلة">${icon("plus")}</button>
      </div>
      <div class="product-info">
        <span class="product-kicker" lang="en" dir="ltr">${label}</span>
        <h3 class="product-name"><button type="button" data-product-open="${id}">${name}</button></h3>
        <p class="product-description">${short}</p>
        <div class="product-price">${prices(perfume)}</div>
      </div>
    </article>`;
  }

  function filterProducts(category) {
    const visible = perfumes.filter((perfume) => category === "all" ||
      (category === "offers" ? perfume.original : perfume.categories.includes(category)));
    if (!visible.length) return;
    grid.innerHTML = visible.map(card).join("");
    document.querySelectorAll("[data-filter]").forEach((control) => {
      const active = control.dataset.filter === category;
      control.classList.toggle("is-active", active);
      if (control.tagName === "BUTTON") control.setAttribute("aria-pressed", String(active));
    });
    const count = document.getElementById("product-count");
    if (count) count.textContent = visible.length === 2 ? "عطران" : `${number(visible.length)} عطور`;
  }

  function present(kind, markup, focusSelector) {
    if (!dialog.open) returnFocus = document.activeElement;
    view = kind;
    dialog.dataset.view = kind;
    dialog.innerHTML = `<div class="dialog-content">
      <button type="button" class="dialog-close" data-dialog-close aria-label="إغلاق">${icon("close")}</button>
      ${markup}
    </div>`;
    if (!dialog.open) {
      document.body.classList.add("shop-modal-open");
      dialog.showModal();
    }
    dialog.scrollTop = 0;
    const focusNode = (focusSelector && dialog.querySelector(focusSelector)) || dialog.querySelector("#dialog-title");
    focusNode?.focus({ preventScroll: true });
  }

  function heading(title) {
    return `<div class="dialog-head"><h2 id="dialog-title" tabindex="-1">${title}</h2></div>`;
  }

  function productDetails(perfume) {
    const noteLabels = ["المقدّمة", "القلب", "القاعدة"];
    present("product", `<div class="detail-layout">
      <img class="detail-image" src="assets/${perfume.id}.webp" alt="زجاجة عطر ${perfume.name} من سِراج">
      <div class="detail-info">
        <span class="product-kicker" lang="en" dir="ltr">${perfume.label}</span>
        ${heading(perfume.name)}
        <p class="detail-meta">${perfume.family} · أو دو بارفان · ١٠٠ مل</p>
        <p class="detail-description">${perfume.description}</p>
        <dl class="notes-list">${perfume.notes.map((note, index) => `<div><dt>${noteLabels[index]}</dt><dd>${note}</dd></div>`).join("")}</dl>
        <div class="product-price">${prices(perfume)}</div>
        <button type="button" class="primary-action" data-add="${perfume.id}">${icon("bag")} أضف إلى السلة</button>
      </div>
    </div>`);
  }

  function cartLine(perfume) {
    const { id, name, price } = perfume;
    const quantity = cart[id];
    return `<li class="cart-line">
      <img class="cart-thumb" src="assets/${id}.webp" alt="">
      <div class="cart-line-info"><h3>${name}</h3><p>١٠٠ مل · ${money(price)}</p>
        <div class="quantity-control" role="group" aria-label="كمية عطر ${name}">
          <button type="button" data-quantity="increase" data-id="${id}" aria-label="زيادة كمية ${name}" ${quantity >= maxQuantity ? "disabled" : ""}>${icon("plus")}</button>
          <span aria-label="الكمية ${number(quantity)}">${number(quantity)}</span>
          <button type="button" data-quantity="decrease" data-id="${id}" aria-label="تقليل كمية ${name}" ${quantity === 1 ? "disabled" : ""}>${icon("minus")}</button>
        </div>
      </div>
      <div class="cart-line-end"><strong>${money(price * quantity)}</strong>
        <button type="button" class="remove-item" data-remove="${id}" aria-label="حذف عطر ${name} من السلة" title="حذف العطر">${icon("trash")}</button>
      </div>
    </li>`;
  }

  function showCart(focusSelector) {
    const products = cartProducts();
    if (!products.length) {
      present("cart", `${heading("سلة المشتريات")}<div class="cart-empty">${icon("bag")}
        <h3>سلتك فارغة</h3><p>اكتشف عطور الدار وأضف عطرك المفضّل.</p>
        <a class="primary-action" href="#collection" data-browse>تصفّح العطور ${icon("arrow")}</a>
      </div>`);
      return;
    }
    present("cart", `${heading("سلة المشتريات")}
      <ul class="cart-lines">${products.map(cartLine).join("")}</ul>
      <div class="cart-summary"><span>مجموع العطور</span><strong>${money(cartTotal())}</strong></div>
      <button type="button" class="primary-action" data-checkout>إتمام الطلب ${icon("arrow")}</button>
      <button type="button" class="secondary-action" data-dialog-close>متابعة التصفح</button>`, focusSelector);
  }

  function checkoutSteps(current) {
    const steps = ["التوصيل والدفع", "مراجعة الطلب"];
    return `<ol class="checkout-steps" aria-label="مراحل إتمام الطلب">${steps.map((label, i) =>
      `<li ${i === current ? 'aria-current="step"' : ""}>${label}</li>`).join("")}</ol>`;
  }

  function deliveryCost(fee) {
    return fee ? money(fee) : "مجاني";
  }

  function orderTotals() {
    const subtotal = cartTotal();
    const fee = deliveryMethods[checkout.delivery].fee;
    return `<div><dt>مجموع العطور</dt><dd>${money(subtotal)}</dd></div>
      <div><dt>التوصيل</dt><dd>${deliveryCost(fee)}</dd></div>
      <div><dt>إجمالي الطلب</dt><dd>${money(subtotal + fee)}</dd></div>`;
  }

  function orderLines() {
    return `<ul class="checkout-summary" aria-label="العطور المطلوبة">${cartProducts().map(({ id, name, price }) =>
      `<li><span>${name} <small>× ${number(cart[id])}</small></span><strong>${money(price * cart[id])}</strong></li>`
    ).join("")}</ul>`;
  }

  function choiceGroup(name, label, options) {
    return `<fieldset><legend>${label}</legend><div class="option-grid">${Object.entries(options).map(([value, method]) =>
      `<label class="choice"><input type="radio" name="${name}" value="${value}" ${checkout[name] === value ? "checked" : ""}>
        <span><strong>${method.title}</strong><small>${method.detail}${name === "delivery" ? " · " + deliveryCost(method.fee) : ""}</small></span>
      </label>`
    ).join("")}</div></fieldset>`;
  }

  function showCheckout() {
    if (!quantityTotal()) return showCart();
    present("checkout", `${heading("إتمام الطلب")}${checkoutSteps(0)}
      <p class="checkout-note">جرّب الشراء بعنوان وبطاقة افتراضيين. الدفع والتوصيل للمحاكاة فقط.</p>
      <form id="checkout-form" class="checkout-form">
        <fieldset><legend>عنوان التوصيل</legend>
          <label for="delivery-address">اختر عنوانًا تجريبيًا</label>
          <select id="delivery-address" name="address" aria-describedby="address-preview">${Object.entries(addresses).map(([id, address]) =>
            `<option value="${id}" ${checkout.address === id ? "selected" : ""}>${address.city}</option>`).join("")}</select>
          <p class="address-preview" id="address-preview">${addresses[checkout.address].street}</p>
        </fieldset>
        ${choiceGroup("delivery", "طريقة التوصيل", deliveryMethods)}
        ${choiceGroup("payment", "طريقة الدفع", paymentMethods)}
        <dl class="checkout-totals" aria-live="polite">${orderTotals()}</dl>
        <button type="submit" class="primary-action">مراجعة الطلب ${icon("arrow")}</button>
      </form>
      <button type="button" class="secondary-action" data-cart-open>العودة إلى السلة</button>`);
  }

  function readCheckoutChoices(form) {
    const { address, delivery, payment } = form.elements;
    if (Object.hasOwn(addresses, address.value) && Object.hasOwn(deliveryMethods, delivery.value) &&
        Object.hasOwn(paymentMethods, payment.value)) {
      checkout = { address: address.value, delivery: delivery.value, payment: payment.value };
    }
  }

  function reviewOrder() {
    if (!quantityTotal()) return showCart();
    const address = addresses[checkout.address];
    const delivery = deliveryMethods[checkout.delivery];
    const payment = paymentMethods[checkout.payment];
    present("review", `${heading("مراجعة الطلب")}${checkoutSteps(1)}
      <div class="review-block"><h3>التوصيل إلى ${address.city}</h3><p>${address.street}</p>
        <p>${delivery.title} · ${delivery.detail}</p></div>
      <div class="review-block"><h3>طريقة الدفع</h3><p>${payment.title}${checkout.payment === "card" ? " · ٤٢٤٢" : ""}</p></div>
      ${orderLines()}<dl class="checkout-totals">${orderTotals()}</dl>
      <button type="button" class="primary-action" data-confirm>تأكيد الطلب التجريبي ${icon("check")}</button>
      <button type="button" class="secondary-action" data-edit-checkout>تعديل التوصيل والدفع</button>`);
  }

  function confirmOrder() {
    if (view !== "review" || !quantityTotal()) return;
    const latest = readCart();
    if (perfumes.some(({ id }) => cart[id] !== latest[id])) {
      cart = latest;
      updateBadge();
      reviewOrder();
      return;
    }
    const reference = "SJ-" + crypto.randomUUID().slice(0, 8).toUpperCase();
    const count = quantityTotal();
    const address = addresses[checkout.address];
    const delivery = deliveryMethods[checkout.delivery];
    const lines = orderLines();
    const totals = orderTotals();
    const paymentTitle = paymentMethods[checkout.payment].title;
    cart = {};
    saveCart();
    checkout = { ...defaultCheckout };
    present("success", `<div class="order-success">
      <span class="success-icon">${icon("check")}</span>${heading("تم تأكيد طلبك التجريبي")}
      <p>شكرًا لاختيارك سِراج. هذا إيصال طلبك التجريبي.</p>
      <dl class="order-receipt">
        <div><dt>رقم الطلب</dt><dd dir="ltr">${reference}</dd></div>
        <div><dt>عدد القطع</dt><dd>${number(count)}</dd></div>
        <div><dt>التوصيل</dt><dd>${address.city} · ${delivery.title}</dd></div>
        <div><dt>طريقة الدفع</dt><dd>${paymentTitle}</dd></div>
      </dl>
      ${lines}<dl class="checkout-totals">${totals}</dl>
      <a class="primary-action" href="#collection" data-browse>العودة إلى المجموعة ${icon("arrow")}</a>
    </div>`);
  }

  dialog.addEventListener("change", (event) => {
    const form = event.target.closest("#checkout-form");
    if (!form) return;
    readCheckoutChoices(form);
    form.querySelector(".address-preview").textContent = addresses[checkout.address].street;
    if (event.target.name === "delivery") form.querySelector(".checkout-totals").innerHTML = orderTotals();
  });

  dialog.addEventListener("submit", (event) => {
    if (event.target.id !== "checkout-form") return;
    event.preventDefault();
    readCheckoutChoices(event.target);
    reviewOrder();
  });

  document.addEventListener("click", (event) => {
    const control = event.target.closest("button, a");
    if (!control) {
      if (event.target === dialog) dialog.close();
      return;
    }
    if (control.hasAttribute("data-filter")) {
      filterProducts(control.dataset.filter);
    } else if (control.hasAttribute("data-product-open")) {
      const perfume = perfumes.find(({ id }) => id === control.dataset.productOpen);
      if (perfume) productDetails(perfume);
    } else if (control.hasAttribute("data-add")) {
      const perfume = perfumes.find(({ id }) => id === control.dataset.add);
      if (!perfume) return;
      cart = readCart();
      if ((cart[perfume.id] || 0) >= maxQuantity) {
        if (dialog.open) showCart();
        notify("بلغت الحد الأقصى من هذا العطر.");
        return;
      }
      cart[perfume.id] = (cart[perfume.id] || 0) + 1;
      saveCart();
      if (dialog.open) showCart();
      else notify(`أُضيف عطر ${perfume.name} إلى السلة`);
    } else if (control.hasAttribute("data-cart-open")) {
      cart = readCart();
      updateBadge();
      showCart();
    } else if (control.hasAttribute("data-quantity") || control.hasAttribute("data-remove")) {
      cart = readCart();
      const id = control.dataset.id || control.dataset.remove;
      if (cart[id]) {
        if (control.hasAttribute("data-remove")) delete cart[id];
        else cart[id] = Math.min(maxQuantity, Math.max(1, cart[id] + (control.dataset.quantity === "increase" ? 1 : -1)));
        saveCart();
      }
      const nextFocus = control.dataset.quantity ? `[data-id="${id}"][data-quantity="${control.dataset.quantity}"]:not(:disabled)` : "";
      showCart(nextFocus);
    } else if (control.hasAttribute("data-checkout") || control.hasAttribute("data-edit-checkout")) {
      showCheckout();
    } else if (control.hasAttribute("data-confirm")) {
      confirmOrder();
    } else if (control.hasAttribute("data-dialog-close") || control.hasAttribute("data-browse")) {
      const browsing = control.hasAttribute("data-browse");
      dialog.close();
      if (browsing) {
        returnFocus = null;
        filterProducts("all");
        requestAnimationFrame(() => {
          const collection = document.getElementById("collection");
          if (collection) {
            collection.setAttribute("tabindex", "-1");
            collection.focus({ preventScroll: true });
          }
        });
      }
    }
  });

  dialog.addEventListener("close", () => {
    document.body.classList.remove("shop-modal-open");
    view = "";
    if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  });

  window.addEventListener("storage", (event) => {
    if (event.key !== storageKey && event.key !== null) return;
    cart = readCart();
    updateBadge();
    if (dialog.open && view === "cart") showCart();
    if (dialog.open && view === "checkout") showCheckout();
    if (dialog.open && view === "review") reviewOrder();
  });

  cart = readCart();
  updateBadge();
  filterProducts("all");
})();
