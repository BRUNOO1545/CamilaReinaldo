const nav = document.getElementById('nav');
const footer = document.getElementById('footer');
const floatingButton = document.getElementById('floatingButton');

document.addEventListener("DOMContentLoaded", () => {
    const currentURL = window.location.pathname;
    const firstWord = currentURL.endsWith('/') || currentURL.endsWith('/index.html');
    const baseURL = firstWord ? '' : './index.html';

    //#region Nav

    if (nav) {
        nav.innerHTML = `
            <img src="./content/img/title.png" style="width: auto; height: 52px; margin-left: 12px; clip-path: polygon(3% 22%, 6% 6%, 100% 0, 100% 100%, 13% 100%, 3% 80%);">
            
            <!-- <h1 class="nav-menu-name font-name" onclick="window.location.href = './index.html'">Camila Reinaldo</h1> -->

            <ul class="nav-menu-container font-text-alt">
                <li><a href="${baseURL}#home">INICIO</a></li>
                <li><a href="${baseURL}#about-me">SOBRE MI</a></li>
                <li><a href="${baseURL}#work">GALERIA</a></li>
                <li><a href="${baseURL}#contact">CONTACTO</a></li>
            </ul>

            <button class="nav-menu-hamburger" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-menu">
                <img src="./content/img/ui_hamburger.svg" alt="">
            </button>
        `;
    }

    //#endregion

    //#region Floating button

    if (floatingButton) {
        const whatsappMessage = new URLSearchParams({
            text: "Hola Camila, te queria contactar para hacer una colaboración."
        });

        floatingButton.innerHTML = `
            <a href="https://wa.me/5491137816827?${whatsappMessage}" target="_blank">
                <img src="./content/img/ui_whatsapp.svg" alt="WhatsApp contact icon">
            </a>
        `;
    }

    //#endregion

    //#region Footer

    if (footer) {
        footer.innerHTML = `
            <div class="footer-slogan-secret hidden" aria-hidden="true" inert>
                <img src="./content/img/apple.gif" id="secretAppleLogo">
                <h1 class="font-intro">Juan 3:16</h1>
            </div>
            
            <div class="footer-container">
                <img src="./content/img/title.png" style="width: auto; height: 72px; ">
                <img src="./content/img/FADU_UBA_logo.png" width="320px" style="filter: invert(1);">
                <h1 class="font-text" style="color: #fff;">Diseño de imagen y sonido</h1>

                <h1 class="footer-slogan font-slogan" id="sloganButton">Soli Deo Gloria</h1>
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
                    <a href="${baseURL}#about-me" class="font-text">Sobre Mí</a>
                    <a href="" class="font-text">Contacto</a>
                    <a href="./content/pdf/CV_Camila_Reinaldo_Harvard.pdf" target="_blank" rel="noopener" class="font-text">Curriculum Vitae</a>
                    <a href="" class="font-text">Politica de privacidad</a>
                </div>
            </div>
        `;

        const secretButton = footer.querySelector('#sloganButton');
        const secretApple = footer.querySelector('.footer-slogan-secret');
        const secretAppleImg = footer.querySelector('#secretAppleLogo');
        let secretActivated = false;

        secretButton.addEventListener('click', () => {
            if (secretActivated) return;

            secretApple.classList.remove('hidden');
            secretActivated = true;
            secretAppleImg.src = `./content/img/apple.gif`;

            setTimeout(() => {
                secretApple.classList.add('hidden');
                secretActivated = false;
            }, 2000);
        });
    }

    //#endregion
});