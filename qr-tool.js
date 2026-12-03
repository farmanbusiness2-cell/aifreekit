/* QR Code rendering helper. QRCode is bundled locally; entered data never leaves this page. */
(function (global) {
    'use strict';

    global.renderAIFreeKitQr = function (target, text, downloadName) {
        target.textContent = '';
        var host = document.createElement('div');
        host.className = 'qr-render-host';
        target.appendChild(host);
        try {
            new QRCode(host, {
                text: text,
                width: 250,
                height: 250,
                colorDark: '#111827',
                colorLight: '#ffffff',
                correctLevel: QRCode.CorrectLevel.M
            });
            var canvas = host.querySelector('canvas');
            var generatedImage = host.querySelector('img');
            var dataUrl = canvas ? canvas.toDataURL('image/png') : (generatedImage && generatedImage.src);
            if (!dataUrl) throw new Error('Your browser could not render this QR code.');

            target.textContent = '';
            var preview = document.createElement('img');
            preview.src = dataUrl;
            preview.width = 250;
            preview.height = 250;
            preview.alt = 'Generated QR code image';
            preview.decoding = 'async';
            preview.className = 'qr-local-preview';
            var download = document.createElement('a');
            download.href = dataUrl;
            download.download = downloadName || 'aifreekit-qr-code.png';
            download.className = 'qr-local-download';
            download.textContent = '⬇️ Download QR code';
            var privacyNote = document.createElement('p');
            privacyNote.className = 'qr-local-note';
            privacyNote.textContent = 'Generated locally in your browser — your text or link is not sent to a QR service.';
            target.appendChild(preview);
            target.appendChild(download);
            target.appendChild(privacyNote);
            return true;
        } catch (error) {
            target.textContent = '';
            var message = document.createElement('p');
            message.className = 'qr-local-error';
            message.setAttribute('role', 'status');
            message.textContent = error.message || 'Could not create a QR code. Try shorter text.';
            target.appendChild(message);
            return false;
        }
    };
})(window);
