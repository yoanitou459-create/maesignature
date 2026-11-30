document.querySelectorAll('#catalogue .image_main').forEach((card) => {
    const modelName = card.querySelector('.seemore_text').textContent.trim();
    const details = document.createElement('div');
    const price = document.createElement('p');
    const messageLink = document.createElement('a');
    const messageUrl = new URL('https://wa.me/212674475091');

    details.className = 'catalogue_details';
    price.className = 'catalogue_price';
    price.textContent = 'Prix : 200 MAD';

    messageUrl.searchParams.set(
        'text',
        `Bonjour, je souhaite commander le ${modelName} du catalogue.`
    );
    messageLink.className = 'catalogue_whatsapp';
    messageLink.href = messageUrl.toString();
    messageLink.target = '_blank';
    messageLink.rel = 'noopener noreferrer';
    messageLink.textContent = 'Envoyer un message';
    messageLink.setAttribute('aria-label', `Envoyer un message WhatsApp pour ${modelName}`);

    details.append(price, messageLink);
    card.parentElement.append(details);
});
