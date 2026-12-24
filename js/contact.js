const workNumber = '5491137816827';

document.addEventListener("DOMContentLoaded", () => {

        const form = document.getElementById('whatsappContact');

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(form) ;
            const formObject = Object.fromEntries(formData.entries());

            const additionalDetails = (formObject.extradetails) ? `Te dejo estos detalles adicionales: ${formObject.extradetails}` : "";

            const whatsappMessage = new URLSearchParams({
                text: `Hola Camila, soy ${formObject.name} y te queria contactar por ${formObject.motive}. La sesión durará ${formObject.duration}. ${additionalDetails}`
            });

            window.open(`https://wa.me/${workNumber}?${whatsappMessage}`, '_blank', 'noopener,noreferrer');
        });
});