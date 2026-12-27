const workerURL = 'https://super-pond-390e.bruno-b4f.workers.dev';
 
document.addEventListener('DOMContentLoaded', () => {
 
        const form = document.getElementById('whatsappContact');
 
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            let respondMCP = () => {};

            if (e.agentInvoked) {
                e.respondWith(new Promise(resolve => respondMCP = resolve));
            }
 
            const formData = new FormData(form);
 
            if (!formData.get('cf-turnstile-response')) {
                const advice = 'Espere a que termine la verificación y pruebe de nuevo.';

                respondMCP(advice);
                if (!e.agentInvoked) alert(advice);
                return;
            }
 
            const submitButton = form.querySelector('[type="submit"], button:not([type])');
            if (submitButton) submitButton.disabled = true;
 
            const whatsappWindow = window.open('', '_blank');
            if (whatsappWindow) whatsappWindow.opener = null;
 
            try {
                const response = await fetch(workerURL, { method: 'POST', body: formData });
                if (!response.ok) throw new Error(`El Worker respondió ${response.status}`);
 
                const { url } = await response.json();
 
                if (whatsappWindow) whatsappWindow.location.href = url;
                else window.location.href = url;

                respondMCP('Se abrió WhatsApp. Falta que la persona envíe el mensaje.');
            } catch (error) {
                console.error(error);
                whatsappWindow?.close();
                
                respondMCP('No se pudo preparar la consulta.');
            } finally {
                window.turnstile?.reset();
                if (submitButton) submitButton.disabled = false;
            }
        });
});