window.onload = function() {
    console.log("JavaScript cargado correctamente");

    //  1. SALUDO DINÁMICO 
    const mensaje = document.getElementById("mensaje-bienvenida");
    if (mensaje) {
        const hora = new Date().getHours();
        mensaje.textContent = (hora < 12) ? "¡Günaydın!" : (hora < 18) ? "¡Tünaydın!" : "¡İyi akşamlar!";
    }

 
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('revelar-info');
                // Si es móvil, mostramos el texto automáticamente
                const info = entrada.target.querySelector('.info-inicio');
                if (window.innerWidth <= 768 && info) info.style.display = 'block';
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.card-inicio, .card').forEach(card => {
        observador.observe(card);
    });

    // --- 3. EFECTO MOUSEOVER (Solo para PC) ---
    const tarjetasInicio = document.querySelectorAll('.card-inicio');
    tarjetasInicio.forEach((tarjeta) => {
        const info = tarjeta.querySelector('.info-inicio');
        if (info && window.innerWidth > 768) { // Solo si es pantalla grande
            tarjeta.addEventListener('mouseenter', () => { info.style.display = 'block'; });
            tarjeta.addEventListener('mouseleave', () => { info.style.display = 'none'; });
        }
    });



    //  3. CARRUSEL (Inicio/Lugares)
    const fotosEstambul = ['Imagenes/estambul1.jpg', 'Imagenes/estambul2.jpg', 'Imagenes/estambul3.jpg'];
    iniciarCarruselSimple('img-estambul', fotosEstambul);

    const fotosCapadocia = ['Imagenes/capadocia1.jpg', 'Imagenes/capadocia2.jpg'];
    iniciarCarruselSimple('img-capadocia', fotosCapadocia);

    //  4. CARRUSEL (Detalles) 
    const track = document.querySelector('.carrusel-track');
    if (track) {
        let indice = 0;
        const imagenes = track.querySelectorAll('.carrusel-item');
        
        setInterval(() => {
            indice++;
            if (indice >= imagenes.length) {
                indice = 0;
            }
            const desplazamiento = indice * -100; 
            track.style.transform = `translateX(${desplazamiento}%)`;
            console.log("Desplazando track a: " + desplazamiento + "%");
        }, 2000); 
    }
}


function iniciarCarruselSimple(id, lista) {
    const img = document.getElementById(id);
    if (!img || lista.length === 0) return;
    let i = 0;
    setInterval(() => {
        i = (i + 1) % lista.length;
        img.style.opacity = "0";
        setTimeout(() => {
            img.src = lista[i];
            img.style.opacity = "1";
        }, 500);
    }, 3000);
}



const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {

            entrada.target.classList.add('revelar-info');
        } else {

            entrada.target.classList.remove('revelar-info');
        }
    });
}, { threshold: 0.6 }); 


document.querySelectorAll('.tarjeta-interactiva').forEach(tarjeta => {
    observador.observe(tarjeta);
});