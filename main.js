(() => {
  // Главный слайдер
  const slides = [...document.querySelectorAll(".hero-slide")];
  const currentLabel = document.getElementById("current-slide");
  const progress = document.getElementById("slider-progress-bar");
  const arrows = document.querySelectorAll(".slider-arrow");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const interval = Number(window.SITE_CONFIG?.sliderInterval) || 6000;
  let activeIndex = 0;
  let timer = null;
  let touchStartX = 0;

  function showSlide(index) {
    if (!slides.length) return;

    activeIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === activeIndex);
      slide.setAttribute("aria-hidden", String(i !== activeIndex));
    });

    if (currentLabel) {
      currentLabel.textContent = String(activeIndex + 1).padStart(2, "0");
    }

    if (progress) {
      progress.style.width =
        `${((activeIndex + 1) / slides.length) * 100}%`;
    }
  }

  function stopTimer() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }

  function startTimer() {
    stopTimer();

    if (!reducedMotion && slides.length > 1) {
      timer = window.setInterval(() => {
        showSlide(activeIndex + 1);
      }, interval);
    }
  }

  function changeSlide(direction) {
    showSlide(activeIndex + direction);
    startTimer();
  }

  arrows.forEach(button => {
    button.addEventListener("click", () => {
      changeSlide(button.dataset.direction === "prev" ? -1 : 1);
    });
  });

  const hero = document.querySelector(".hero");

  hero?.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  hero?.addEventListener("touchend", event => {
    const delta = event.changedTouches[0].clientX - touchStartX;

    if (Math.abs(delta) > 45) {
      changeSlide(delta < 0 ? 1 : -1);
    }
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopTimer();
    } else {
      startTimer();
    }
  });

  showSlide(0);
  startTimer();

  // Мобильное меню
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");

  function closeMenu() {
    nav?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Открыть меню");
  }

  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";

    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute(
      "aria-label",
      open ? "Закрыть меню" : "Открыть меню"
    );

    nav?.classList.toggle("is-open", open);
  });

  nav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });

  // Кнопка записи
  const booking = document.getElementById("booking-button");
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("is-visible");

    window.clearTimeout(toastTimer);

    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3600);
  }

  booking?.addEventListener("click", event => {
    const url = window.SITE_CONFIG?.dikidiUrl?.trim();

    if (url) {
      booking.href = url;
      booking.target = "_blank";
      booking.rel = "noopener noreferrer";
    } else {
      event.preventDefault();
      showToast(
        "Ссылка Dikidi пока не подключена. Её можно добавить в js/config.js."
      );
    }
  });

  // Каталог услуг из материалов DIKIDI
  const services = [
    {
      category: "depilation",
      name: "Депиляция 1 зона",
      price: "500 ₽",
      duration: "30 мин",
      symbol: "✧"
    },
    {
      category: "combo",
      name: "Комбо 1+1: ламинирование ресниц + ламинирование бровей",
      price: "5 000 ₽",
      duration: "1 ч 30 мин",
      symbol: "✦"
    },
    {
      category: "cosmetology",
      name: "Биоревитализация",
      price: "от 6 000 ₽",
      duration: "40 мин",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Ботулинотерапия (инъекции)",
      price: "от 300 ₽",
      duration: "30 мин",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Дарсонваль (как самостоятельная процедура)",
      price: "от 1 200 ₽",
      duration: "20 мин",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Дарсонваль (как дополнительная процедура)",
      price: "600 ₽",
      duration: "15 мин",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Инфузионная терапия (индивидуально)",
      price: "от 2 500 ₽",
      duration: "1 ч",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Консультация косметолога",
      price: "1 200 ₽",
      duration: "20 мин",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Контурная пластика губ",
      price: "от 8 500 ₽",
      duration: "1 ч",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Лечение гипергидроза подмышек",
      price: "от 10 000 ₽",
      duration: "30 мин",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Липолитики",
      price: "от 3 000 ₽",
      duration: "30 мин",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Мезотерапия",
      price: "от 5 000 ₽",
      duration: "1 ч",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Наружная интимная пластика",
      price: "от 20 000 ₽",
      duration: "1 ч",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Пилинг Джесснера",
      price: "5 000 ₽",
      duration: "1 ч",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Пилинг ретиноевый",
      price: "5 000 ₽",
      duration: "1 ч",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Подтяжка мезонитями",
      price: "от 9 000 ₽",
      duration: "1 ч",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Удаление родинок, папиллом и образований",
      price: "от 1 500 ₽",
      duration: "30 мин",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Чистка лица комбинированная",
      price: "4 500 ₽",
      duration: "1 ч 30 мин",
      symbol: "✧"
    },
    {
      category: "cosmetology",
      name: "Чистка лица элементарная",
      price: "от 1 500 ₽",
      duration: "30 мин",
      symbol: "✧"
    },
    {
      category: "lamination",
      name: "Комплекс: ламинирование + ботокс + окрашивание ресниц",
      price: "3 000 ₽",
      duration: "1 ч 30 мин",
      symbol: "✦"
    },
    {
      category: "lamination",
      name: "Окрашивание ресниц",
      price: "1 000 ₽",
      duration: "30 мин",
      symbol: "✦"
    },
    {
      category: "piercing",
      name: "Пирсинг классический",
      price: "3 000 ₽",
      duration: "1 ч",
      symbol: "◇"
    },
    {
      category: "plasma",
      name: "Плазмолифтинг (2 пробирки)",
      price: "5 000 ₽",
      duration: "1 ч",
      symbol: "✧"
    }
  ];

  const servicesGrid = document.getElementById("services-grid");
  const serviceSearch = document.getElementById("service-search");
  const serviceFilters = document.getElementById("service-filters");

  let activeCategory = "all";

  function renderServices() {
    if (!servicesGrid) return;

    const query = (serviceSearch?.value || "")
      .trim()
      .toLocaleLowerCase("ru");

    const visible = services.filter(service => {
      const matchesCategory =
        activeCategory === "all" ||
        service.category === activeCategory;

      const matchesSearch =
        service.name.toLocaleLowerCase("ru").includes(query);

      return matchesCategory && matchesSearch;
    });

    servicesGrid.innerHTML = visible.length
      ? visible.map(service => `
        <article class="service-card">
          <div class="service-card-top">
            <span class="service-symbol" aria-hidden="true">
              ${service.symbol}
            </span>
            <h3 class="service-name">${service.name}</h3>
          </div>

          <div class="service-meta">
            <strong>${service.price}</strong>
            <span class="dot">•</span>
            <span>${service.duration}</span>
          </div>

          <a
            class="service-book"
            href="${window.SITE_CONFIG?.dikidiUrl || "https://dikidi.net/1683791"}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Записаться <span aria-hidden="true">↗</span>
          </a>
        </article>
      `).join("")
      : `
        <p class="services-empty">
          По вашему запросу ничего не найдено.
          Попробуйте изменить поисковую фразу или категорию.
        </p>
      `;
  }

  serviceSearch?.addEventListener("input", renderServices);

  serviceFilters?.querySelectorAll(".service-filter").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category || "all";

      serviceFilters.querySelectorAll(".service-filter").forEach(item => {
        item.classList.toggle("is-active", item === button);
      });

      renderServices();
    });
  });

  renderServices();

  // Текущий год в подвале
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
})();
