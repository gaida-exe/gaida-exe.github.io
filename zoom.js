// click an image to see it large; click again or press Esc to close
const dialog = document.createElement('dialog');
dialog.className = 'zoom';
const big = dialog.appendChild(document.createElement('img'));
document.body.appendChild(dialog);
dialog.onclick = () => dialog.close();

document.querySelector('.panel').addEventListener('click', event => {
	const image = event.target.closest('img');
	// ctrl/shift click still opens the file in a new tab
	if (!image || event.ctrlKey || event.metaKey || event.shiftKey) return;
	event.preventDefault();
	big.src = image.currentSrc || image.src;
	big.alt = image.alt;
	dialog.showModal();
});
