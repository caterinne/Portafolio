/* =========================================================
   LA LÍNEA SE PINTA AL BAJAR
========================================================= */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const rails = document.querySelectorAll('.rail');
    let pending = false;

    const paint = () => {
        pending = false;
        const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
        const front = innerHeight * 0.7;

        rails.forEach(rail => {
            const { top, height } = rail.getBoundingClientRect();
            const progress = atEnd ? 1 : Math.min(1, Math.max(0, (front - top) / height));
            rail.firstElementChild.style.transform = `scaleY(${progress})`;
        });
    };

    const schedule = () => {
        if (pending) return;
        pending = true;
        requestAnimationFrame(paint);
    };

    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    addEventListener('load', schedule);
    paint();
}
