(() => {
  const pages = ["index.html", "about.html", "gallery.html", "blog.html", "contact.html"];
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const currentPageIndex = pages.indexOf(currentPage);
  const ignoredPageSwipeTargets =
    "a, button, input, textarea, select, [contenteditable='true'], .carousel, .owl-carousel, .slick-slider";
  const swipeThreshold = 70;
  const swipeMaxDuration = 750;

  if (
    currentPage === "index.html" &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    const revealTargets = document.querySelectorAll(
      ".banner_section, " +
        ".gallery_section, " +
        ".blog_section, " +
        ".about_section, " +
        ".contact_section, " +
        ".client_section"
    );

    if ("IntersectionObserver" in window && revealTargets.length > 0) {
      document.documentElement.classList.add("home-reveals-ready");

      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );

      revealTargets.forEach((target, index) => {
        target.classList.add("home-reveal");

        if (index === 0) {
          window.requestAnimationFrame(() => target.classList.add("is-visible"));
        } else {
          revealObserver.observe(target);
        }
      });
    }
  }

  document.querySelectorAll(".carousel").forEach((carousel) => {
    let touchStart = null;

    carousel.addEventListener(
      "touchstart",
      (event) => {
        const target = event.target;
        if (
          event.touches.length !== 1 ||
          target.closest("a, button, input, textarea, select, [contenteditable='true']")
        ) {
          touchStart = null;
          return;
        }

        touchStart = {
          x: event.touches[0].clientX,
          y: event.touches[0].clientY,
          time: Date.now(),
        };
      },
      { passive: true }
    );

    carousel.addEventListener(
      "touchend",
      (event) => {
        if (!touchStart || event.changedTouches.length !== 1) {
          touchStart = null;
          return;
        }

        const deltaX = event.changedTouches[0].clientX - touchStart.x;
        const deltaY = event.changedTouches[0].clientY - touchStart.y;
        const duration = Date.now() - touchStart.time;
        touchStart = null;

        if (
          Math.abs(deltaX) < swipeThreshold ||
          Math.abs(deltaX) < Math.abs(deltaY) * 1.3 ||
          duration > swipeMaxDuration
        ) {
          return;
        }

        const $carousel = window.jQuery?.(carousel);
        if ($carousel?.carousel) {
          $carousel.carousel(deltaX < 0 ? "next" : "prev");
        }
      },
      { passive: true }
    );

    carousel.addEventListener("touchcancel", () => {
      touchStart = null;
    });
  });

  if (currentPageIndex === -1) {
    return;
  }

  let pageTouchStart = null;

  document.addEventListener(
    "touchstart",
    (event) => {
      const target = event.target;
      if (
        event.touches.length !== 1 ||
        target.closest(ignoredPageSwipeTargets)
      ) {
        pageTouchStart = null;
        return;
      }

      pageTouchStart = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
        time: Date.now(),
      };
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (event) => {
      if (!pageTouchStart || event.changedTouches.length !== 1) {
        pageTouchStart = null;
        return;
      }

      const deltaX = event.changedTouches[0].clientX - pageTouchStart.x;
      const deltaY = event.changedTouches[0].clientY - pageTouchStart.y;
      const duration = Date.now() - pageTouchStart.time;
      pageTouchStart = null;

      if (
        Math.abs(deltaX) < swipeThreshold ||
        Math.abs(deltaX) < Math.abs(deltaY) * 1.3 ||
        duration > swipeMaxDuration
      ) {
        return;
      }

      const destinationIndex = currentPageIndex + (deltaX < 0 ? 1 : -1);
      if (destinationIndex >= 0 && destinationIndex < pages.length) {
        window.location.assign(pages[destinationIndex]);
      }
    },
    { passive: true }
  );

  document.addEventListener("touchcancel", () => {
    pageTouchStart = null;
  });
})();
