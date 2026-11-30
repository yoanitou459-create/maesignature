const parallaxBackgrounds = document.querySelectorAll(
    ".banner_section .parallax_background, .client_section .parallax_background, .blog_section .parallax_background"
);

if (
    parallaxBackgrounds.length > 0 &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    let updateScheduled = false;

    const updateParallax = () => {
        parallaxBackgrounds.forEach((background) => {
            const section = background.parentElement;
            const bounds = section.getBoundingClientRect();
            const distanceFromCenter =
                bounds.top + bounds.height / 2 - window.innerHeight / 2;
            const maxOffset = Math.min(140, Math.max(30, bounds.height * 0.18));
            const offset = Math.max(
                -maxOffset,
                Math.min(maxOffset, distanceFromCenter * -0.3)
            );

            background.style.setProperty("--parallax-offset", `${offset.toFixed(1)}px`);
        });
        updateScheduled = false;
    };

    const scheduleParallaxUpdate = () => {
        if (updateScheduled) {
            return;
        }

        updateScheduled = true;
        window.requestAnimationFrame(updateParallax);
    };

    window.addEventListener("scroll", scheduleParallaxUpdate, { passive: true });
    window.addEventListener("resize", scheduleParallaxUpdate);
    updateParallax();
}
