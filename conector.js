async function cargarComponente(id, archivo) {
    try {
        const respuesta = await fetch(archivo);
        if (!respuesta.ok) {
            throw new Error('Error al cargar ' + archivo);
        }
        document.getElementById(id).innerHTML = await respuesta.text();
    } catch (error) {
        console.error(error);
    }
}

cargarComponente('header', 'componentes/header.html');
cargarComponente('main', 'componentes/main.html');
cargarComponente('footer', 'componentes/footer.html');
