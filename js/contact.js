const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');
const sendButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sendButton.disabled) return;

    const fields = new FormData(contactForm);
    const thankYouPage = fields.get('redirect');
    // Use the API response to confirm acceptance before navigating.
    fields.delete('redirect');
    sendButton.disabled = true;
    contactStatus.textContent = 'Sending your message…';

    try {
        const response = await fetch(contactForm.action, {
            method: contactForm.method,
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(Object.fromEntries(fields))
        });
        const result = await response.json();

        if (response.ok && result.success === true) {
            contactStatus.textContent = 'Message sent.';
            window.location.assign(thankYouPage);
            return;
        }

        contactStatus.textContent = 'Web3Forms could not send your message. Check the form and try again.';
    } catch {
        contactStatus.textContent = 'We couldn’t confirm whether your message was sent.';
    }

    sendButton.disabled = false;
});
