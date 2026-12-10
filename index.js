const STORAGE_CARS_KEY = "fozilov_cars_fleet_v1";
const STORAGE_BOOKINGS_KEY = "fozilov_cars_bookings_v1";
const STORAGE_LANG_KEY = "fozilov_cars_lang_v1";

const DEFAULT_CARS = [
  {
    id: "cobalt",
    model: "Chevrolet Cobalt",
    fuel: "Benzin / Metan",
    gear: "Avtomat (AT)",
    prices: { hour: 45000, day: 320000, month: 6800000 },
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "gentra",
    model: "Chevrolet Lacetti (Gentra)",
    fuel: "Benzin / Metan",
    gear: "Avtomat (AT)",
    prices: { hour: 42000, day: 300000, month: 6500000 },
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "onix",
    model: "Chevrolet Onix",
    fuel: "Benzin",
    gear: "Avtomat (AT)",
    prices: { hour: 55000, day: 390000, month: 8200000 },
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "tracker",
    model: "Chevrolet Tracker 2",
    fuel: "Benzin",
    gear: "Avtomat (AT)",
    prices: { hour: 75000, day: 520000, month: 11000000 },
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "malibu",
    model: "Chevrolet Malibu 2",
    fuel: "Benzin",
    gear: "Avtomat (AT)",
    prices: { hour: 95000, day: 680000, month: 14500000 },
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "tahoe",
    model: "Chevrolet Tahoe",
    fuel: "Benzin",
    gear: "Avtomat (AT)",
    prices: { hour: 180000, day: 1350000, month: 28000000 },
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80"
  }
];

const I18N = {
  uz: {
    navFleet: "Avtopark",
    heroTitle: "Fozilov Cars — Qulay va ishonchli avtoijara",
    heroSubtitle: "GM Uzbekistan avtomobillarini 1 soat, 1 kun yoki 1 oyga tezkor rasmiylashtiring.",
    fleetHeading: "Avtopark",
    hourShort: "1 soat",
    dayShort: "1 kun",
    monthShort: "1 oy",
    unitHour: "soat",
    unitDay: "kun",
    unitMonth: "oy",
    bookBtn: "Bron qilish",
    bookingModalTitle: "Avtomobilni bron qilish",
    labelTariff: "Ijara tarifi",
    labelDuration: "Muddat davomiyligi",
    labelCustomerName: "Ismingiz",
    labelCustomerPhone: "Telefon raqamingiz",
    labelTotal: "Jami summa:",
    confirmBookingBtn: "Bronni tasdiqlash",
    bookingSaved: "Bron muvaffaqiyatli rasmiylashtirildi!",
    adminLoginTitle: "Admin panelga kirish",
    labelLogin: "Login",
    labelPassword: "Parol",
    adminLoginSubmit: "Kirish",
    wrongCredentials: "Login yoki parol noto‘g‘ri!",
    adminPanelTitle: "Admin panel — Boshqaruv",
    adminCarFormTitle: "Yangi mashina qo‘shish / Tahrirlash",
    labelCarModel: "Model nomi",
    labelCarFuel: "Yoqilg‘i",
    labelCarGear: "Uzatmalar qutisi",
    labelPriceHour: "1 soat (UZS)",
    labelPriceDay: "1 kun (UZS)",
    labelPriceMonth: "1 oy (UZS)",
    labelUploadFile: "Qurilmadan rasm yuklash",
    labelImageUrl: "Yoki rasm havolasi (URL)",
    previewPlaceholderText: "Rasm ko‘rinishi",
    saveCarBtn: "Saqlash",
    resetCarFormBtn: "Tozalash",
    adminFleetListTitle: "Mavjud mashinalar",
    adminBookingsTitle: "Bronlar ro‘yxati",
    editBtn: "Tahrir",
    deleteBtn: "O‘chirish",
    approveBtn: "Tasdiqlash",
    statusPending: "Kutilmoqda",
    statusApproved: "Tasdiqlangan",
    noBookings: "Hozircha bronlar yo‘q."
  },
  ru: {
    navFleet: "Автопарк",
    heroTitle: "Fozilov Cars — Удобная и надёжная аренда авто",
    heroSubtitle: "Оформляйте автомобили GM Uzbekistan на 1 час, 1 день или 1 месяц.",
    fleetHeading: "Автопарк",
    hourShort: "1 час",
    dayShort: "1 день",
    monthShort: "1 месяц",
    unitHour: "час(а)",
    unitDay: "дн.",
    unitMonth: "мес.",
    bookBtn: "Забронировать",
    bookingModalTitle: "Бронирование автомобиля",
    labelTariff: "Тариф аренды",
    labelDuration: "Срок аренды",
    labelCustomerName: "Ваше имя",
    labelCustomerPhone: "Номер телефона",
    labelTotal: "Итого:",
    confirmBookingBtn: "Подтвердить бронь",
    bookingSaved: "Бронь успешно оформлена!",
    adminLoginTitle: "Вход в админ панель",
    labelLogin: "Логин",
    labelPassword: "Пароль",
    adminLoginSubmit: "Войти",
    wrongCredentials: "Неверный логин или пароль!",
    adminPanelTitle: "Админ панель — Управление",
    adminCarFormTitle: "Добавить / Изменить авто",
    labelCarModel: "Модель",
    labelCarFuel: "Топливо",
    labelCarGear: "Коробка передач",
    labelPriceHour: "1 час (UZS)",
    labelPriceDay: "1 день (UZS)",
    labelPriceMonth: "1 месяц (UZS)",
    labelUploadFile: "Загрузить фото с устройства",
    labelImageUrl: "Или ссылка на фото (URL)",
    previewPlaceholderText: "Предпросмотр фото",
    saveCarBtn: "Сохранить",
    resetCarFormBtn: "Очистить",
    adminFleetListTitle: "Автомобили в парке",
    adminBookingsTitle: "Список броней",
    editBtn: "Изм.",
    deleteBtn: "Удалить",
    approveBtn: "Подтв.",
    statusPending: "Ожидает",
    statusApproved: "Подтверждено",
    noBookings: "Броней пока нет."
  },
  en: {
    navFleet: "Fleet",
    heroTitle: "Fozilov Cars — Reliable & Flexible Car Rental",
    heroSubtitle: "Rent GM Uzbekistan vehicles by the hour, day, or month.",
    fleetHeading: "Our Fleet",
    hourShort: "1 hour",
    dayShort: "1 day",
    monthShort: "1 month",
    unitHour: "hour(s)",
    unitDay: "day(s)",
    unitMonth: "month(s)",
    bookBtn: "Book Now",
    bookingModalTitle: "Book a Vehicle",
    labelTariff: "Rental Tariff",
    labelDuration: "Rental Duration",
    labelCustomerName: "Your Name",
    labelCustomerPhone: "Phone Number",
    labelTotal: "Total:",
    confirmBookingBtn: "Confirm Booking",
    bookingSaved: "Booking confirmed!",
    adminLoginTitle: "Admin Panel Login",
    labelLogin: "Login",
    labelPassword: "Password",
    adminLoginSubmit: "Sign In",
    wrongCredentials: "Invalid login or password!",
    adminPanelTitle: "Admin Panel — Management",
    adminCarFormTitle: "Add / Edit Vehicle",
    labelCarModel: "Model Name",
    labelCarFuel: "Fuel Type",
    labelCarGear: "Transmission",
    labelPriceHour: "1 Hour (UZS)",
    labelPriceDay: "1 Day (UZS)",
    labelPriceMonth: "1 Month (UZS)",
    labelUploadFile: "Upload photo from device",
    labelImageUrl: "Or photo URL",
    previewPlaceholderText: "Image preview",
    saveCarBtn: "Save",
    resetCarFormBtn: "Clear",
    adminFleetListTitle: "Fleet Vehicles",
    adminBookingsTitle: "Bookings List",
    editBtn: "Edit",
    deleteBtn: "Delete",
    approveBtn: "Approve",
    statusPending: "Pending",
    statusApproved: "Approved",
    noBookings: "No bookings yet."
  }
};

let currentLang = localStorage.getItem(STORAGE_LANG_KEY) || "uz";
let cars = loadCars();
let bookings = loadBookings();

const cardState = {};
function ensureCardState(carId) {
  if (!cardState[carId]) {
    cardState[carId] = { tariff: "day", qty: 1 };
  }
  return cardState[carId];
}

let activeBooking = { carId: null, tariff: "day", qty: 1 };
let pendingAdminImageData = "";

// Intro Splash Screen Dismissal
function hideIntroOverlay() {
  const overlay = document.getElementById("introOverlay");
  if (!overlay || overlay.classList.contains("hide")) return;
  overlay.classList.add("hide");
  overlay.setAttribute("aria-hidden", "true");
}

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(hideIntroOverlay, 2100);
});

document.getElementById("introOverlay").addEventListener("click", hideIntroOverlay);

function loadCars() {
  try {
    const raw = localStorage.getItem(STORAGE_CARS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (e) {
    console.error(e);
  }
  localStorage.setItem(STORAGE_CARS_KEY, JSON.stringify(DEFAULT_CARS));
  return [...DEFAULT_CARS];
}

function saveCars() {
  localStorage.setItem(STORAGE_CARS_KEY, JSON.stringify(cars));
}

function loadBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_BOOKINGS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveBookings() {
  localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
}

function formatMoney(amount) {
  return Number(amount || 0).toLocaleString("en-US").replace(/,/g, " ") + " UZS";
}

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.uz[key] || key;
}

function getUnitLabel(tariff) {
  if (tariff === "hour") return t("unitHour");
  if (tariff === "month") return t("unitMonth");
  return t("unitDay");
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === currentLang);
  });

  const textIds = [
    "navFleet", "heroTitle", "heroSubtitle", "fleetHeading",
    "bookingModalTitle", "labelTariff", "labelDuration", "labelCustomerName",
    "labelCustomerPhone", "labelTotal", "confirmBookingBtn", "adminLoginTitle",
    "labelLogin", "labelPassword", "adminLoginSubmit", "adminPanelTitle",
    "adminCarFormTitle", "labelCarModel", "labelCarFuel", "labelCarGear",
    "labelPriceHour", "labelPriceDay", "labelPriceMonth", "labelUploadFile",
    "labelImageUrl", "previewPlaceholderText", "saveCarBtn", "resetCarFormBtn",
    "adminFleetListTitle", "adminBookingsTitle"
  ];

  textIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el && I18N[currentLang][id]) el.textContent = I18N[currentLang][id];
  });

  document.getElementById("tariffHourBtn").textContent = t("hourShort");
  document.getElementById("tariffDayBtn").textContent = t("dayShort");
  document.getElementById("tariffMonthBtn").textContent = t("monthShort");

  renderFleet();
  updateBookingModalUI();
  renderAdminLists();
}

function renderFleet() {
  const grid = document.getElementById("carGrid");
  grid.innerHTML = "";

  cars.forEach((car) => {
    const st = ensureCardState(car.id);
    const unitPrice = car.prices[st.tariff] || 0;
    const totalPrice = unitPrice * st.qty;

    const card = document.createElement("article");
    card.className = "car-card";
    card.innerHTML = `
      <div class="car-img-wrap">
        <img src="${car.image}" alt="${car.model}" />
      </div>
      <div class="car-body">
        <div class="car-title">${car.model}</div>
        <div class="car-meta">${car.fuel} &bull; ${car.gear}</div>

        <div class="rates-summary">
          <div class="rate-item"><span>${t("hourShort")}</span><strong>${formatMoney(car.prices.hour)}</strong></div>
          <div class="rate-item"><span>${t("dayShort")}</span><strong>${formatMoney(car.prices.day)}</strong></div>
          <div class="rate-item"><span>${t("monthShort")}</span><strong>${formatMoney(car.prices.month)}</strong></div>
        </div>

        <div class="tariff-group">
          <button type="button" class="tariff-btn ${st.tariff === "hour" ? "active" : ""}" data-car="${car.id}" data-tariff="hour">${t("hourShort")}</button>
          <button type="button" class="tariff-btn ${st.tariff === "day" ? "active" : ""}" data-car="${car.id}" data-tariff="day">${t("dayShort")}</button>
          <button type="button" class="tariff-btn ${st.tariff === "month" ? "active" : ""}" data-car="${car.id}" data-tariff="month">${t("monthShort")}</button>
        </div>

        <div class="card-stepper">
          <button type="button" class="stepper-btn card-dec" data-car="${car.id}">-</button>
          <strong>${st.qty} ${getUnitLabel(st.tariff)}</strong>
          <button type="button" class="stepper-btn card-inc" data-car="${car.id}">+</button>
        </div>

        <div class="live-price-row">
          <span class="muted">${t("labelTotal")}</span>
          <span class="live-price">${formatMoney(totalPrice)}</span>
        </div>

        <button type="button" class="btn btn-primary full-width open-book-btn" data-car="${car.id}">${t("bookBtn")}</button>
      </div>
    `;

    card.querySelectorAll(".tariff-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.tariff = btn.dataset.tariff;
        renderFleet();
      });
    });

    card.querySelector(".card-dec").addEventListener("click", () => {
      if (st.qty > 1) {
        st.qty -= 1;
        renderFleet();
      }
    });

    card.querySelector(".card-inc").addEventListener("click", () => {
      st.qty += 1;
      renderFleet();
    });

    card.querySelector(".open-book-btn").addEventListener("click", () => {
      openBookingModal(car.id, st.tariff, st.qty);
    });

    grid.appendChild(card);
  });
}

// Booking Modal Logic
function openBookingModal(carId, tariff, qty) {
  const car = cars.find((c) => c.id === carId);
  if (!car) return;
  activeBooking = { carId, tariff, qty };
  document.getElementById("bookingSuccessMsg").textContent = "";
  document.getElementById("bookingForm").reset();
  updateBookingModalUI();
  document.getElementById("bookingModal").classList.add("open");
}

function updateBookingModalUI() {
  const car = cars.find((c) => c.id === activeBooking.carId);
  if (!car) return;

  document.getElementById("bookingCarImg").src = car.image;
  document.getElementById("bookingCarImg").alt = car.model;
  document.getElementById("bookingCarName").textContent = car.model;
  document.getElementById("bookingCarSpecs").textContent = `${car.fuel} • ${car.gear}`;

  document.querySelectorAll("#bookingTariffGroup .tariff-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tariff === activeBooking.tariff);
  });

  document.getElementById("durationDisplay").textContent =
    `${activeBooking.qty} ${getUnitLabel(activeBooking.tariff)}`;

  const total = (car.prices[activeBooking.tariff] || 0) * activeBooking.qty;
  document.getElementById("bookingTotalPrice").textContent = formatMoney(total);
}

document.querySelectorAll("#bookingTariffGroup .tariff-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeBooking.tariff = btn.dataset.tariff;
    updateBookingModalUI();
  });
});

document.getElementById("decreaseQtyBtn").addEventListener("click", () => {
  if (activeBooking.qty > 1) {
    activeBooking.qty -= 1;
    updateBookingModalUI();
  }
});

document.getElementById("increaseQtyBtn").addEventListener("click", () => {
  activeBooking.qty += 1;
  updateBookingModalUI();
});

document.getElementById("closeBookingModal").addEventListener("click", () => {
  document.getElementById("bookingModal").classList.remove("open");
});

document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const car = cars.find((c) => c.id === activeBooking.carId);
  if (!car) return;

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const total = (car.prices[activeBooking.tariff] || 0) * activeBooking.qty;

  bookings.unshift({
    id: "bk_" + Date.now(),
    carModel: car.model,
    tariff: activeBooking.tariff,
    qty: activeBooking.qty,
    total,
    name,
    phone,
    status: "pending",
    createdAt: new Date().toLocaleString()
  });

  saveBookings();
  renderAdminLists();
  document.getElementById("bookingSuccessMsg").textContent = t("bookingSaved");
});

// Double-Click Logo -> Open Admin Login Modal
const brandLogoBtn = document.getElementById("brandLogoBtn");
brandLogoBtn.addEventListener("dblclick", () => {
  brandLogoBtn.classList.remove("pulse");
  void brandLogoBtn.offsetWidth;
  brandLogoBtn.classList.add("pulse");

  document.getElementById("adminLoginError").textContent = "";
  document.getElementById("adminLoginForm").reset();
  document.getElementById("adminLoginModal").classList.add("open");
});

document.getElementById("closeAdminLoginModal").addEventListener("click", () => {
  document.getElementById("adminLoginModal").classList.remove("open");
});

document.getElementById("adminLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const login = document.getElementById("adminLoginInput").value.trim();
  const pass = document.getElementById("adminPasswordInput").value.trim();

  if (login === "fozilov" && pass === "123") {
    document.getElementById("adminLoginModal").classList.remove("open");
    resetAdminCarForm();
    renderAdminLists();
    document.getElementById("adminPanelModal").classList.add("open");
  } else {
    document.getElementById("adminLoginError").textContent = t("wrongCredentials");
  }
});

document.getElementById("closeAdminPanelModal").addEventListener("click", () => {
  document.getElementById("adminPanelModal").classList.remove("open");
});

// Admin Image Upload (File -> Base64) & URL Preview
function setAdminPreview(src) {
  const img = document.getElementById("adminCarImagePreview");
  const placeholder = document.getElementById("previewPlaceholderText");
  if (src) {
    img.src = src;
    img.classList.add("visible");
    placeholder.style.display = "none";
  } else {
    img.src = "";
    img.classList.remove("visible");
    placeholder.style.display = "inline";
  }
}

document.getElementById("carImageFileInput").addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    pendingAdminImageData = reader.result;
    document.getElementById("carImageUrlInput").value = "";
    setAdminPreview(pendingAdminImageData);
  };
  reader.readAsDataURL(file);
});

document.getElementById("carImageUrlInput").addEventListener("input", (e) => {
  const url = e.target.value.trim();
  pendingAdminImageData = "";
  setAdminPreview(url);
});

function resetAdminCarForm() {
  document.getElementById("adminCarForm").reset();
  document.getElementById("editCarId").value = "";
  pendingAdminImageData = "";
  setAdminPreview("");
}

document.getElementById("resetCarFormBtn").addEventListener("click", resetAdminCarForm);

document.getElementById("adminCarForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const editId = document.getElementById("editCarId").value.trim();
  const model = document.getElementById("carModelInput").value.trim();
  const fuel = document.getElementById("carFuelInput").value.trim();
  const gear = document.getElementById("carGearInput").value.trim();
  const hourPrice = Number(document.getElementById("priceHourInput").value);
  const dayPrice = Number(document.getElementById("priceDayInput").value);
  const monthPrice = Number(document.getElementById("priceMonthInput").value);
  const urlInput = document.getElementById("carImageUrlInput").value.trim();

  const existingCar = editId ? cars.find((c) => c.id === editId) : null;
  const finalImage =
    pendingAdminImageData ||
    urlInput ||
    (existingCar ? existingCar.image : DEFAULT_CARS[0].image);

  if (existingCar) {
    existingCar.model = model;
    existingCar.fuel = fuel;
    existingCar.gear = gear;
    existingCar.prices = { hour: hourPrice, day: dayPrice, month: monthPrice };
    existingCar.image = finalImage;
  } else {
    cars.unshift({
      id: "car_" + Date.now(),
      model,
      fuel,
      gear,
      prices: { hour: hourPrice, day: dayPrice, month: monthPrice },
      image: finalImage
    });
  }

  saveCars();
  renderFleet();
  renderAdminLists();
  resetAdminCarForm();
});

function renderAdminLists() {
  const carsContainer = document.getElementById("adminCarsList");
  carsContainer.innerHTML = "";

  cars.forEach((car) => {
    const row = document.createElement("div");
    row.className = "list-item";
    row.innerHTML = `
      <div class="list-item-info">
        <strong>${car.model}</strong><br />
        <span class="muted">${formatMoney(car.prices.hour)} / ${formatMoney(car.prices.day)} / ${formatMoney(car.prices.month)}</span>
      </div>
      <div class="list-item-actions">
        <button type="button" class="btn btn-outline edit-car-btn">${t("editBtn")}</button>
        <button type="button" class="btn btn-danger del-car-btn">${t("deleteBtn")}</button>
      </div>
    `;

    row.querySelector(".edit-car-btn").addEventListener("click", () => {
      document.getElementById("editCarId").value = car.id;
      document.getElementById("carModelInput").value = car.model;
      document.getElementById("carFuelInput").value = car.fuel;
      document.getElementById("carGearInput").value = car.gear;
      document.getElementById("priceHourInput").value = car.prices.hour;
      document.getElementById("priceDayInput").value = car.prices.day;
      document.getElementById("priceMonthInput").value = car.prices.month;
      pendingAdminImageData = car.image.startsWith("data:") ? car.image : "";
      document.getElementById("carImageUrlInput").value = car.image.startsWith("data:") ? "" : car.image;
      setAdminPreview(car.image);
    });

    row.querySelector(".del-car-btn").addEventListener("click", () => {
      cars = cars.filter((c) => c.id !== car.id);
      saveCars();
      renderFleet();
      renderAdminLists();
    });

    carsContainer.appendChild(row);
  });

  const bookingsContainer = document.getElementById("adminBookingsList");
  bookingsContainer.innerHTML = "";

  if (!bookings.length) {
    bookingsContainer.innerHTML = `<p class="muted">${t("noBookings")}</p>`;
    return;
  }

  bookings.forEach((bk) => {
    const statusLabel = bk.status === "approved" ? t("statusApproved") : t("statusPending");
    const row = document.createElement("div");
    row.className = "list-item";
    row.innerHTML = `
      <div class="list-item-info">
        <strong>${bk.carModel}</strong> (${bk.qty} ${getUnitLabel(bk.tariff)}) — <strong>${formatMoney(bk.total)}</strong><br />
        <span class="muted">${bk.name} (${bk.phone}) • ${statusLabel}</span>
      </div>
      <div class="list-item-actions">
        ${bk.status !== "approved" ? `<button type="button" class="btn btn-success approve-bk-btn">${t("approveBtn")}</button>` : ""}
        <button type="button" class="btn btn-danger del-bk-btn">${t("deleteBtn")}</button>
      </div>
    `;

    const approveBtn = row.querySelector(".approve-bk-btn");
    if (approveBtn) {
      approveBtn.addEventListener("click", () => {
        bk.status = "approved";
        saveBookings();
        renderAdminLists();
      });
    }

    row.querySelector(".del-bk-btn").addEventListener("click", () => {
      bookings = bookings.filter((item) => item.id !== bk.id);
      saveBookings();
      renderAdminLists();
    });

    bookingsContainer.appendChild(row);
  });
}

// Language Buttons
document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentLang = btn.dataset.lang;
    localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    applyLanguage();
  });
});

// Initial Render
applyLanguage();