function openImageInNewWindow(imageUrl) {
    const newWin = window.open('', '_blank', 'width=800,height=600');
    const imageName = imageUrl.split('/').pop();
    newWin.document.title = imageName;
    const body = newWin.document.body;
    body.style.margin = '0';
    body.style.display = 'flex';
    body.style.justifyContent = 'center';
    body.style.alignItems = 'center';
    body.style.background = '#0b1825ff';

    const img = newWin.document.createElement('img');
    img.src = imageUrl;
    img.style.maxWidth = '100%';
    img.style.maxHeight = '100%';
    body.appendChild(img);
}
