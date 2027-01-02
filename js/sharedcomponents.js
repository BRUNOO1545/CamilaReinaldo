const nav = document.getElementById('nav');
const footer = document.getElementById('footer');
const floatingButton = document.getElementById('floatingButton');

document.addEventListener("DOMContentLoaded", () => {
    const currentURL = window.location.pathname;
    const firstWord = currentURL.endsWith('/') || currentURL.endsWith('/index.html');
    const baseURL = firstWord ? '' : '/index.html';

    //#region Nav

    if (nav) {
        nav.innerHTML = `
            <a href="/index.html" style="margin: 0; padding: 0; margin-left: 12px;" alt="Inicio">
                <img src="/content/img/title.png" style="width: auto; height: 52px; margin-top: 4px;" alt="Nav logo">
            </a>
            
            <ul class="nav-menu-container font-text">
                <li><a href="${baseURL}#home">INICIO</a></li>
                <li><a href="/about.html">SOBRE MI</a></li>
                <li><a href="/work.html">GALERIA</a></li>
                <li><a href="/contact.html">CONTACTO</a></li>
            </ul>

            <button class="nav-menu-hamburger" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-menu">
                <img src="/content/img/ui_hamburger.svg" alt="Menu icon">
            </button>
        `;
    }

    //#endregion

    //#region Floating button

    if (floatingButton) {
        floatingButton.innerHTML = `
            <a href="/contact.html">
                <img src="/content/img/ui_whatsapp.svg" alt="WhatsApp contact icon">
            </a>
        `;
    }

    //#endregion

    //#region Footer
    const galleryURL = '/work.html';

    if (footer) {
        footer.innerHTML = `
            <div class="footer-main-container">
                <div class="footer-slogan-secret hidden" aria-hidden="true" inert>
                    <img id="secretAppleLogo" alt="">
                    <h2 class="font-intro">Juan 3:16</h2>
                </div>
                
                <div class="footer-container">
                    <img src="/content/img/title.png" style="width: auto; height: 72px;" alt="Footer logo">
                    <img src="/content/img/FADU_UBA_logo.png" width="320px" style="filter: invert(1);" alt="Footer FADU-UBA logo">
                    <h2 class="font-text" style="color: #fff;">Diseño de imagen y sonido</h2>

                    <h2 class="footer-slogan font-slogan" id="sloganButton">Soli Deo Gloria</h2>
                </div>

                <div class="footer-options">
                    <div class="footer-container">
                        <h2 class="font-text" style="color: #fff;">Contacto y redes</h2>
                    
                        <a href="https://www.linkedin.com/in/camila-celeste-reinaldo/" class="font-text" target="_blank">LinkedIn</a>
                        <a href="/contact.html" class="font-text">WhatsApp</a>
                        <a href="https://www.instagram.com/camilaareinaldo/" class="font-text" target="_blank">Instagram</a>
                        <a href="https://www.flickr.com/photos/135686053@N08/" class="font-text" target="_blank">Flickr</a>
                        <a href="https://www.tiktok.com/@cieloazulproducci" class="font-text" target="_blank">TikTok</a>
                        <a href="https://www.youtube.com/@CamilaCelesteReinaldo" class="font-text" target="_blank">YouTube</a>
                    </div>

                    <div class="footer-container">
                        <h2 class="font-text" style="color: #fff;">Servicios</h2>
                    
                        <a href="${galleryURL}?filter=social" class="font-text">Social</a>
                        <a href="${galleryURL}?filter=gastronomia" class="font-text">Gastronomia</a>
                        <a href="${galleryURL}?filter=productos" class="font-text">Productos</a>
                        <a href="${galleryURL}?filter=artistas" class="font-text">Artistas</a>
                        <a href="${galleryURL}?filter=moda" class="font-text">Moda</a>
                        <a href="${galleryURL}?filter=fine%20art" class="font-text">Fine Art</a>
                        <a href="${galleryURL}?filter=audiovisual" class="font-text">Audiovisual</a>
                        <a href="${galleryURL}?filter=backstage" class="font-text">Backstage</a>
                    </div>

                    <div class="footer-container">
                        <h2 class="font-text" style="color: #fff;">Más</h2>
                    
                        <a href="/work.html" class="font-text">Galeria</a>
                        <a href="${baseURL}#about-me" class="font-text">Sobre Mí</a>
                        <a href="/contact.html" class="font-text">Contacto</a>
                        <a href="/content/pdf/CV_Camila_Reinaldo_Harvard.pdf" target="_blank" rel="noopener" class="font-text">Curriculum Vitae</a>
                        <a href="/contact.html#faq" class="font-text">Preguntas frecuentes</a>
                        <a href="" class="font-text">Politica de privacidad</a>
                    </div>
                </div>
            </div>
            
            <div class="footer-additional">
                <h2 class="font-text">Camila Reinaldo 2027</h2>
                <h2 class="font-text">Developed by <a href="https://github.com/BRUNOO1545/" target="_blank">Bruno Suarez</a></h2>
            </div>
        `;

        const secretButton = footer.querySelector('#sloganButton');
        const secretApple = footer.querySelector('.footer-slogan-secret');
        const secretAppleImg = footer.querySelector('#secretAppleLogo');
        let secretActivated = false;

        secretButton.addEventListener('click', () => {
            if (secretActivated) return;
            secretActivated = true;

            secretAppleImg.onload = () => {
                secretApple.classList.remove('hidden');
                setTimeout(() => {
                    secretApple.classList.add('hidden');
                    secretActivated = false;
                }, 2000);
            };
            secretAppleImg.onerror = () => { secretActivated = false; };
            secretAppleImg.src = '/content/img/apple.gif';
        });
    }

    //#endregion
});