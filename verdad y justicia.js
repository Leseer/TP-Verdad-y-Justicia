document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM cargado correctamente");

    // Lógica del buscador
    const buscador = document.getElementById('buscador');
    const tarjetas = document.querySelectorAll('.tarjeta');

    if (buscador) {
        buscador.addEventListener('input', () => {
            const texto = buscador.value.toLowerCase();
            tarjetas.forEach(tarjeta => {
                const contenido = tarjeta.textContent.toLowerCase();
                tarjeta.style.display = contenido.includes(texto) ? 'block' : 'none';
            });
        });
    }

    // Lógica del formulario
    const formulario = document.getElementById('adhesionForm');
    if (formulario) {
        formulario.addEventListener('submit', (event) => {
            event.preventDefault();
            let esValido = true;

            const campos = [
                { id: 'nombre', errorId: 'error-nombre', condicion: val => val.trim() !== '' },
                { id: 'dni', errorId: 'error-dni', condicion: val => /^\d{7,8}$/.test(val.trim()) },
                { id: 'fechaNacimiento', errorId: 'error-fecha', condicion: val => val !== '' },
                { id: 'email', errorId: 'error-email', condicion: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) },
                { id: 'telefono', errorId: 'error-telefono', condicion: val => val.trim() !== '' },
                { id: 'localidad', errorId: 'error-localidad', condicion: val => val.trim() !== '' }
            ];

            campos.forEach(campoObj => {
                const campo = document.getElementById(campoObj.id);
                const spanError = document.getElementById(campoObj.errorId);
                
                if (campo && !campoObj.condicion(campo.value)) {
                    campo.classList.add('invalid');
                    if (spanError) spanError.style.display = 'block';
                    esValido = false;
                } else if (campo) {
                    campo.classList.remove('invalid');
                    if (spanError) spanError.style.display = 'none';
                }
            });

            if (esValido) {
                const msg = document.getElementById('successMessage');
                if (msg) {
                    msg.style.display = 'block';
                    formulario.reset();
                    setTimeout(() => { msg.style.display = 'none'; }, 5000);
                }
            }
        });
    }

    // Lógica del generador
    const entradaTexto = document.getElementById('texto-tarjeta');
    const espejoTexto = document.getElementById('espejo-texto');
    const botonGenerar = document.getElementById('boton-generar');

    if (entradaTexto && espejoTexto) {
        entradaTexto.addEventListener('input', () => {
            espejoTexto.textContent = entradaTexto.value || "Escribí una frase por la memoria...";
        });
    }

    if (botonGenerar) {
        botonGenerar.addEventListener('click', () => {
            alert('Tarjeta procesada');
        });
    }
});