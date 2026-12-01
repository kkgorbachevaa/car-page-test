// Смена цвета автомобиля

const carPhoto = document.querySelector(".car-overview__photo img");
const colorPicker = document.querySelector(".car-overview__colors");

const carPhotos = {
  white: {
    src: "./assets/soueast-s06-white.png",
    alt: "Белый SOUEAST S06",
  },
  gray: {
    src: "./assets/soueast-s06-gray.png",
    alt: "Серый SOUEAST S06",
  },
  "dark-green": {
    src: "./assets/soueast-s06-green.png",
    alt: "Тёмно-зелёный SOUEAST S06",
  },
};

function updateCarPhoto() {
  const selectedColor = colorPicker.querySelector(
    'input[name="car-color"]:checked',
  );
  const photo = carPhotos[selectedColor.value];

  carPhoto.src = photo.src;
  carPhoto.alt = photo.alt;
}

colorPicker.addEventListener("change", updateCarPhoto);
updateCarPhoto();

// Вкладки комплектаций и характеристик

const carTabs = Array.from(document.querySelectorAll(".car-tabs__tab"));

function selectCarTab(selectedTab) {
  for (const tab of carTabs) {
    const isSelected = tab === selectedTab;
    const panelId = tab.getAttribute("aria-controls");
    const panel = document.getElementById(panelId);

    tab.setAttribute("aria-selected", String(isSelected));
    tab.tabIndex = isSelected ? 0 : -1;
    panel.hidden = !isSelected;
  }

  selectedTab.focus();
}

carTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectCarTab(tab));

  tab.addEventListener("keydown", (event) => {
    const firstTab = carTabs[0];
    const lastTab = carTabs[carTabs.length - 1];
    let nextTab;

    switch (event.key) {
      case "ArrowLeft":
        nextTab = carTabs[index - 1] ?? lastTab;
        break;
      case "ArrowRight":
        nextTab = carTabs[index + 1] ?? firstTab;
        break;
      case "Home":
        nextTab = firstTab;
        break;
      case "End":
        nextTab = lastTab;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectCarTab(nextTab);
  });
});

// Раскрытие оснащения комплектации

document.querySelectorAll(".car-trims__version").forEach((button) => {
  const equipment = document.getElementById(
    button.getAttribute("aria-controls"),
  );

  if (!equipment?.firstElementChild) return;

  button.addEventListener("click", () => {
    const willExpand = equipment.hidden;

    equipment.hidden = !willExpand;
    button.setAttribute("aria-expanded", String(willExpand));
  });
});

// Тестовая форма

const carOfferForm = document.querySelector(".car-offer__form");

carOfferForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  carOfferForm.querySelector(".car-offer__status").textContent =
    "Поля заполнены. Это тестовая форма.";
});

// Сворачивание описания на мобильных

const carSalesToggle = document.querySelector(".car-sales__toggle");
const carSalesMore = document.getElementById("car-sales-more");

if (carSalesToggle && carSalesMore) {
  carSalesToggle.hidden = false;

  carSalesToggle.addEventListener("click", () => {
    const willExpand = carSalesToggle.getAttribute("aria-expanded") === "false";

    carSalesMore.classList.toggle("max-lg:hidden", !willExpand);
    carSalesToggle.setAttribute("aria-expanded", String(willExpand));
    carSalesToggle.textContent = willExpand ? "Свернуть" : "Показать все";
  });
}

// Мобильное меню

const mobileMenuToggle = document.querySelector(".site-header__menu-toggle");
const siteNavigation = document.getElementById("site-navigation");

if (mobileMenuToggle && siteNavigation) {
  const desktopHeader = window.matchMedia("(min-width: 80rem)");

  function isMobileMenuOpen() {
    return mobileMenuToggle.getAttribute("aria-expanded") === "true";
  }

  function setMobileMenuOpen(isOpen) {
    mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    siteNavigation.classList.toggle("hidden", !isOpen);
  }

  mobileMenuToggle.addEventListener("click", () => {
    setMobileMenuOpen(!isMobileMenuOpen());
  });

  siteNavigation.addEventListener("click", (event) => {
    if (isMobileMenuOpen() && event.target.closest("a")) {
      setMobileMenuOpen(false);
      mobileMenuToggle.focus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMobileMenuOpen()) {
      setMobileMenuOpen(false);
      mobileMenuToggle.focus();
    }
  });

  desktopHeader.addEventListener("change", (event) => {
    if (event.matches) setMobileMenuOpen(false);
  });
}
