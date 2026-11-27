    // ===== Configuración =====
    // Número con código de país, sin +.
    const WHATSAPP_NUMERO = "34600000000";
    const WHATSAPP_MENSAJE = "Hola, vi tu página sobre Lady Di.";
    // Pega aquí cualquier URL de YouTube (watch, youtu.be, shorts o embed).
    const VIDEO_URL = "https://www.youtube.com/watch?v=AfkHHAUVW8c";

    // ===== Botón de WhatsApp =====
    const boton = document.getElementById("btn-whatsapp");
    if (boton) {
    boton.href = "https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(WHATSAPP_MENSAJE);
    }

    // ===== Video de YouTube =====
    function obtenerIdYoutube(url) {
    const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
    return m ? m[1] : null;
    }

    const contenedor = document.getElementById("contenedor-video");
    const idVideo = VIDEO_URL ? obtenerIdYoutube(VIDEO_URL) : null;
    if (contenedor && idVideo) {
    if (location.protocol === "file:") {
        // Abierto como archivo local: YouTube bloquea el reproductor (error 153).
        // Se muestra la miniatura con un enlace que abre el video en YouTube.
        const enlace = document.createElement("a");
        enlace.href = "https://www.youtube.com/watch?v=" + idVideo;
        enlace.target = "_blank";
        enlace.rel = "noopener";
        enlace.className = "video-enlace";
        enlace.innerHTML = '<img src="https://img.youtube.com/vi/' + idVideo + '/hqdefault.jpg" alt="Ver video en YouTube"><span>▶ Ver en YouTube</span>';
        contenedor.replaceChildren(enlace);
    } else {
        const iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube.com/embed/" + idVideo;
        iframe.title = "Video de YouTube";
        iframe.allow = "accelerometer; encrypted-media; picture-in-picture; fullscreen";
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = "strict-origin-when-cross-origin";
        contenedor.replaceChildren(iframe);
    }
    }