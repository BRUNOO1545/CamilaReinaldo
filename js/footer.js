const footer = document.getElementById('footer');

document.addEventListener("DOMContentLoaded", () => {
    footer.innerHTML = `
        <div class="footer-slogan-secret" aria-hidden="true">
            <img src="./content/img/apple.gif">
            <h1 class="font-intro">Juan 3:16</h1>
        </div>
        
        <div class="footer-container">
            <img src="./content/img/title.png" style="width: auto; height: 72px; ">
            <img src="./content/img/FADU_UBA_logo.png" width="320px" style="filter: invert(1);">
            <h1 class="font-text" style="color: #fff;">Diseño de imagen y sonido</h1>

            <h1 class="footer-slogan font-slogan" onclick="console.log('Boton clickeado!')">Soli Deo Gloria</h1>
        </div>

        <div class="footer-options">
            <div class="footer-container">
                <h1 class="font-text" style="color: #fff;">Contacto y redes</h1>
            
                <a href="https://www.linkedin.com/in/camila-celeste-reinaldo/" class="font-text" target="_blank">LinkedIn</a>
                <a href="https://wa.me/5491137816827?text=Hola Camila, te queria contactar para hacer una colaboracion." class="font-text" target="_blank">WhatsApp</a>
                <a href="" class="font-text" target="_blank">Instagram</a>
                <a href="" class="font-text" target="_blank">Flickr</a>
                <a href="" class="font-text" target="_blank">TikTok</a>
                <a href="" class="font-text" target="_blank">YouTube</a>
            </div>

            <div class="footer-container">
                <h1 class="font-text" style="color: #fff;">Servicios</h1>
            
                <a href="" class="font-text">Social</a>
                <a href="" class="font-text">Gastronomia</a>
                <a href="" class="font-text">Productos</a>
                <a href="" class="font-text">Artistas</a>
                <a href="" class="font-text">Moda</a>
                <a href="" class="font-text">Fine Art</a>
                <a href="" class="font-text">Audiovisual</a>
                <a href="" class="font-text">Backstage</a>
            </div>

            <div class="footer-container">
                <h1 class="font-text" style="color: #fff;">Más</h1>
            
                <a href="./work.html" class="font-text">Galeria</a>
                <a href="#about-me" class="font-text">Sobre Mí</a>
                <a href="" class="font-text">Contacto</a>
                <a href="./content/pdf/CV_Camila_Reinaldo_Harvard.pdf" target="_blank" rel="noopener" class="font-text">Curriculum Vitae</a>
                <a href="" class="font-text">Politica de privacidad</a>
            </div>
        </div>
    `;
});