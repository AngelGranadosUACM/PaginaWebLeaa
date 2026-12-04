// 1. Seleccionamos los elementos
const menuToggle = document.getElementById('menu-toggle');
const closeMenu = document.getElementById('close-menu');
const sideMenu = document.getElementById('side-menu');
const menuOverlay = document.getElementById('menu-overlay'); // Seleccionamos el nuevo fondo

// 2. Abrir menú (y mostrar fondo)
menuToggle.addEventListener('click', () => {
    sideMenu.classList.add('active');
    menuOverlay.classList.add('active');
});

// 3. Cerrar menú con la 'X' (y ocultar fondo)
closeMenu.addEventListener('click', () => {
    sideMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
});

//  Cerrar menú al hacer clic en el fondo gris
menuOverlay.addEventListener('click', () => {
    sideMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
});








// FUNCIONALIDAD DEL FORMULARIO DE CONTACTO
const formContacto = document.getElementById('formulario-contacto');

// Verificamos si estamos en la página de contacto antes de ejecutar el código
if (formContacto) {
    formContacto.addEventListener('submit', function(evento) {
        //  Evitamos que la página se recargue
        evento.preventDefault();
        
        // Esta parte del codigo la comentamos para usarla cuando estemos en la base de datos despues del MVP
        // EJEMPLO: (No la olvides)const nombre = document.getElementById('nombre').value;
        
        // Mostramos un mensaje de éxito al usuario
        alert('¡Gracias por tu mensaje! En LEAA A.C. nos pondremos en contacto contigo muy pronto.');
        
        // Limpiamos las cajas
        formContacto.reset();
    });
}









/* *******************************************************************LÓGICA DEL CARRUSEL DE PROGRAMAS    */

document.addEventListener('DOMContentLoaded', () => {
    const carrusel = document.getElementById('carrusel-programa');
    if (!carrusel) return;

    const slides = carrusel.querySelectorAll('.carrusel-slide');
    const indicadores = carrusel.querySelectorAll('.indicador');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    let indiceActual = 0;
    let intervaloAuto = null;
    let mouseEncima = false;

    // Variables para detectar el deslizamiento táctil
    let toqueInicioX = 0;
    let toqueInicioY = 0;

    function mostrarSlide(nuevoIndice) {
        if (nuevoIndice >= slides.length) {
            indiceActual = 0;
        } else if (nuevoIndice < 0) {
            indiceActual = slides.length - 1;
        } else {
            indiceActual = nuevoIndice;
        }

        slides.forEach(slide => slide.classList.remove('activo'));
        indicadores.forEach(ind => ind.classList.remove('activo'));

        slides[indiceActual].classList.add('activo');
        if (indicadores[indiceActual]) {
            indicadores[indiceActual].classList.add('activo');
        }
    }

    function detenerAutoPlay() {
        if (intervaloAuto !== null) {
            clearInterval(intervaloAuto);
            intervaloAuto = null;
        }
    }

    function iniciarAutoPlay() {
        detenerAutoPlay();
        if (mouseEncima) return;

        intervaloAuto = setInterval(() => {
            mostrarSlide(indiceActual + 1);
        }, 5000);
    }

    // Controles de flechas
    btnNext.addEventListener('click', () => {
        mostrarSlide(indiceActual + 1);
        iniciarAutoPlay();
    });

    btnPrev.addEventListener('click', () => {
        mostrarSlide(indiceActual - 1);
        iniciarAutoPlay();
    });

    // Controles de puntitos
    indicadores.forEach((indicador) => {
        indicador.addEventListener('click', () => {
            const indiceSeleccionado = parseInt(indicador.getAttribute('data-indice'), 10);
            mostrarSlide(indiceSeleccionado);
            iniciarAutoPlay();
        });
    });

    // Controles táctiles para móvil (Swipe)
    carrusel.addEventListener('touchstart', (e) => {
        toqueInicioX = e.changedTouches[0].clientX;
        toqueInicioY = e.changedTouches[0].clientY;
        detenerAutoPlay();
    }, { passive: true });

    carrusel.addEventListener('touchend', (e) => {
        const toqueFinX = e.changedTouches[0].clientX;
        const toqueFinY = e.changedTouches[0].clientY;

        const diferenciaX = toqueFinX - toqueInicioX;
        const diferenciaY = toqueFinY - toqueInicioY;
        const umbralMinimo = 40; // Píxeles mínimos de arrastre

        // Solo cambia de imagen si el gesto fue claramente horizontal y supera el umbral
        if (Math.abs(diferenciaX) > Math.abs(diferenciaY) && Math.abs(diferenciaX) > umbralMinimo) {
            if (diferenciaX < 0) {
                // Deslizó hacia la izquierda -> siguiente foto
                mostrarSlide(indiceActual + 1);
            } else {
                // Deslizó hacia la derecha -> foto anterior
                mostrarSlide(indiceActual - 1);
            }
        }

        // En pantallas táctiles aseguramos que no quede bloqueado por eventos simulados de mouse
        mouseEncima = false;
        iniciarAutoPlay();
    }, { passive: true });

    // Pausa con cursor en escritorio
    carrusel.addEventListener('mouseenter', () => {
        mouseEncima = true;
        detenerAutoPlay();
    });

    carrusel.addEventListener('mouseleave', () => {
        mouseEncima = false;
        iniciarAutoPlay();
    });

    iniciarAutoPlay();
});














/* **************************************************************LÓGICA DEL FORMULARIO NEWSLETTER   */

document.addEventListener('DOMContentLoaded', () => {
    const formNewsletter = document.getElementById('form-newsletter');
    if (!formNewsletter) return;

    const inputNombre = document.getElementById('nl-nombre');
    const inputCorreo = document.getElementById('nl-correo');
    const checkPrivacidad = document.getElementById('nl-privacidad');
    const cajaMensaje = document.getElementById('newsletter-mensaje');

    function mostrarAlertaNewsletter(texto, tipo) {
        cajaMensaje.textContent = texto;
        cajaMensaje.className = `newsletter-mensaje ${tipo}`;
    }

    formNewsletter.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = inputNombre.value.trim();
        const correo = inputCorreo.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nombre.length < 3) {
            mostrarAlertaNewsletter('Por favor, ingresa tu nombre completo (mínimo 3 caracteres).', 'error');
            inputNombre.focus();
            return;
        }

        if (!emailRegex.test(correo)) {
            mostrarAlertaNewsletter('Por favor, ingresa un correo electrónico válido (ejemplo@dominio.com).', 'error');
            inputCorreo.focus();
            return;
        }

        if (!checkPrivacidad.checked) {
            mostrarAlertaNewsletter('Debes aceptar el Aviso de Privacidad para completar tu suscripción.', 'error');
            checkPrivacidad.focus();
            return;
        }

        mostrarAlertaNewsletter(
            `¡Gracias por suscribirte, ${nombre}! Hemos registrado el correo ${correo} en el NewsLetter de LEAA A.C.`,
            'exito'
        );
        formNewsletter.reset();
    });
});
















/** ****************************************************************LÓGICA DE VENTANA MODAL DE EVENTOS    */

document.addEventListener('DOMContentLoaded', () => {
    const modalEvento = document.getElementById('modal-evento');
    
    // Si no estamos en eventos.html, salimos sin ejecutar nada
    if (!modalEvento) return;

    const botonesAbrir = document.querySelectorAll('.btn-evento-modal');
    const btnCerrar = document.getElementById('modal-cerrar');

    // Elementos internos del modal que se llenan dinámicamente
    const modalFlyerImg = document.getElementById('modal-flyer-img');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalFecha = document.getElementById('modal-fecha');
    const modalHora = document.getElementById('modal-hora');
    const modalLugar = document.getElementById('modal-lugar');
    const modalDescripcion = document.getElementById('modal-descripcion');
    const btnDescargarFlyer = document.getElementById('btn-descargar-flyer');

    function abrirModalEvento(boton) {
        const { titulo, fecha, hora, lugar, descripcion, flyer } = boton.dataset;

        modalTitulo.textContent = titulo || 'Evento LEAA A.C.';
        modalFecha.textContent = fecha || 'Por confirmar';
        modalHora.textContent = hora || 'Por confirmar';
        modalLugar.textContent = lugar || 'Sede por confirmar';
        modalDescripcion.textContent = descripcion || '';

        if (flyer) {
            modalFlyerImg.src = flyer;
            modalFlyerImg.alt = `Flyer de ${titulo || 'evento'}`;
            
            // Prepara también la ruta del botón de descarga (tarea del 14/11/2026)
            if (btnDescargarFlyer) {
                btnDescargarFlyer.href = flyer;
                const nombreArchivo = (titulo || 'flyer-evento')
                    .toLowerCase()
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '')
                    .replace(/[^a-z0-9]+/g, '-');
                btnDescargarFlyer.setAttribute('download', `${nombreArchivo}.jpg`);
            }
        }

        modalEvento.classList.add('abierto');
        modalEvento.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function cerrarModalEvento() {
        modalEvento.classList.remove('abierto');
        modalEvento.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // Asignar evento clic a cada tarjeta
    botonesAbrir.forEach((boton) => {
        boton.addEventListener('click', () => abrirModalEvento(boton));
    });

    // Cerrar con botón X
    btnCerrar.addEventListener('click', cerrarModalEvento);

    // Cerrar al hacer clic fuera de la tarjeta blanca (en el fondo oscuro)
    modalEvento.addEventListener('click', (e) => {
        if (e.target === modalEvento) {
            cerrarModalEvento();
        }
    });

    // Cerrar con la tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalEvento.classList.contains('abierto')) {
            cerrarModalEvento();
        }
    });
});









/* BOTÓN FLOTANTE VOLVER ARRIBA (USABILIDAD)      */

document.addEventListener('DOMContentLoaded', () => {
    const btnArriba = document.createElement('button');
    btnArriba.type = 'button';
    btnArriba.className = 'btn-volver-arriba';
    btnArriba.setAttribute('aria-label', 'Volver al inicio de la página');
    btnArriba.innerHTML = '↑';
    document.body.appendChild(btnArriba);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btnArriba.classList.add('visible');
        } else {
            btnArriba.classList.remove('visible');
        }
    }, { passive: true });

    btnArriba.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});