(() => {
    "use strict";

    const REDIRECT = "https://cdn.mcq.cl/403";
    const THRESHOLD = 220;

    let detections = 0;

    // Evitar bucles en la pagina 403.
    if (
        location.hostname === "cdn.mcq.cl" &&
        /^\/403(?:\.html)?\/?$/.test(location.pathname)
    ) return;

    const redirect = () => {
        location.replace(REDIRECT);
    };

    // Bloquear clic derecho.
    document.addEventListener("contextmenu", e => {
        e.preventDefault();
    }, true);

    // Bloquear arrastre de imagenes.
    document.addEventListener("dragstart", e => {
        if (e.target instanceof Element &&
            e.target.closest("img")) {
            e.preventDefault();
        }
    }, true);

    // Detectar atajos de inspeccion.
    document.addEventListener("keydown", e => {
        const key = e.key.toLowerCase();
        const ctrl = e.ctrlKey || e.metaKey;

        if (
            key === "f12" ||
            (ctrl && key === "u") ||
            (ctrl && e.shiftKey &&
                ["i", "j", "c"].includes(key)) ||
            (e.metaKey && e.altKey &&
                ["i", "j", "c", "u"].includes(key))
        ) {
            e.preventDefault();
            redirect();
        }
    }, true);

    // Detectar posibles inspectores abiertos.
    function detect() {
        if (!matchMedia("(pointer: fine)").matches) return;

        const width = window.outerWidth - window.innerWidth;
        const height = window.outerHeight - window.innerHeight;

        detections = (
            width > THRESHOLD || height > THRESHOLD
        ) ? detections + 1 : 0;

        if (detections >= 3) redirect();
    }

    detect();
    setInterval(detect, 500);

})();
