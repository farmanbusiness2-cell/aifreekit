/* Local-only image compression, resizing and format conversion. */
(function () {
    'use strict';

    var input = document.getElementById('imgInput');
    var dropZone = document.getElementById('dropZone');
    var results = document.getElementById('imgResult');
    var status = document.getElementById('compressStatus');
    var fileSummary = document.getElementById('fileSummary');
    var quality = document.getElementById('qualityRange');
    var qualityValue = document.getElementById('qualityVal');
    var button = document.getElementById('compressButton');
    var clearButton = document.getElementById('clearButton');
    var selectedFiles = [];
    var objectUrls = [];
    var maxFileBytes = 60 * 1024 * 1024;

    if (!input) return;

    input.addEventListener('change', function () {
        selectedFiles = Array.prototype.slice.call(input.files || []);
        updateFileSummary();
    });
    quality.addEventListener('input', function () {
        qualityValue.textContent = quality.value;
    });

    ['dragenter', 'dragover'].forEach(function (eventName) {
        dropZone.addEventListener(eventName, function (event) {
            event.preventDefault();
            dropZone.classList.add('is-dragging');
        });
    });
    ['dragleave', 'drop'].forEach(function (eventName) {
        dropZone.addEventListener(eventName, function (event) {
            event.preventDefault();
            dropZone.classList.remove('is-dragging');
        });
    });
    dropZone.addEventListener('drop', function (event) {
        selectedFiles = Array.prototype.slice.call((event.dataTransfer && event.dataTransfer.files) || []);
        updateFileSummary();
    });

    function updateFileSummary() {
        var totalBytes = selectedFiles.reduce(function (sum, file) { return sum + file.size; }, 0);
        fileSummary.textContent = selectedFiles.length
            ? selectedFiles.length + (selectedFiles.length === 1 ? ' image selected · ' : ' images selected · ') + formatBytes(totalBytes) + ' total'
            : 'No images selected yet.';
    }

    function formatBytes(bytes) {
        if (!bytes) return '0 B';
        var units = ['B', 'KB', 'MB', 'GB'];
        var index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
        return (bytes / Math.pow(1024, index)).toFixed(index === 0 ? 0 : 1) + ' ' + units[index];
    }

    function revokeOutputUrls() {
        objectUrls.forEach(function (url) { URL.revokeObjectURL(url); });
        objectUrls = [];
    }

    function loadImage(file) {
        return new Promise(function (resolve, reject) {
            var sourceUrl = URL.createObjectURL(file);
            var image = new Image();
            image.onload = function () { resolve({ image: image, sourceUrl: sourceUrl }); };
            image.onerror = function () {
                URL.revokeObjectURL(sourceUrl);
                reject(new Error('This file could not be opened as an image.'));
            };
            image.src = sourceUrl;
        });
    }

    function outputTypeFor(file) {
        var choice = document.getElementById('outputFormat').value;
        if (choice !== 'auto') return choice;
        if (file.type === 'image/png' || file.type === 'image/webp' || file.type === 'image/jpeg') return file.type;
        return 'image/png';
    }

    function targetDimensions(width, height) {
        var maxWidth = Number(document.getElementById('maxWidth').value) || width;
        var maxHeight = Number(document.getElementById('maxHeight').value) || height;
        var keepRatio = document.getElementById('keepRatio').checked;
        var target;
        if (keepRatio) {
            var ratio = Math.min(1, maxWidth / width, maxHeight / height);
            target = { width: Math.max(1, Math.round(width * ratio)), height: Math.max(1, Math.round(height * ratio)) };
        } else {
            target = { width: Math.max(1, Math.round(maxWidth)), height: Math.max(1, Math.round(maxHeight)) };
        }
        // Keep browser memory use reasonable for unusually large photos.
        var maxPixels = 40000000;
        if (target.width * target.height > maxPixels) {
            var safetyScale = Math.sqrt(maxPixels / (target.width * target.height));
            target.width = Math.max(1, Math.floor(target.width * safetyScale));
            target.height = Math.max(1, Math.floor(target.height * safetyScale));
        }
        return target;
    }

    function canvasBlob(canvas, type, qualitySetting) {
        return new Promise(function (resolve, reject) {
            canvas.toBlob(function (blob) {
                if (blob) resolve(blob);
                else reject(new Error('Your browser could not encode this image. Try a different format.'));
            }, type, qualitySetting);
        });
    }

    function extensionFor(type) {
        if (type === 'image/jpeg') return 'jpg';
        if (type === 'image/webp') return 'webp';
        return 'png';
    }

    function safeFilename(name, extension) {
        var baseName = name.replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|]+/g, '-').trim() || 'image';
        return baseName + '-compressed.' + extension;
    }

    function addResult(file, sourceUrl, outputBlob, dimensions, outputType) {
        var outputUrl = URL.createObjectURL(outputBlob);
        objectUrls.push(outputUrl);
        objectUrls.push(sourceUrl);
        var card = document.createElement('article');
        card.className = 'result-card';

        var preview = document.createElement('img');
        preview.src = outputUrl;
        preview.alt = 'Compressed preview of ' + file.name;
        preview.width = dimensions.width;
        preview.height = dimensions.height;
        preview.loading = 'lazy';
        preview.decoding = 'async';

        var info = document.createElement('div');
        info.className = 'result-info';
        var heading = document.createElement('h3');
        heading.textContent = file.name;
        var sizes = document.createElement('p');
        sizes.textContent = formatBytes(file.size) + ' → ' + formatBytes(outputBlob.size) + ' · ' + dimensions.width + ' × ' + dimensions.height + ' px · ' + extensionFor(outputType).toUpperCase();
        var change = file.size ? ((file.size - outputBlob.size) / file.size) * 100 : 0;
        var saving = document.createElement('p');
        saving.className = change >= 0 ? 'saving' : 'larger';
        saving.textContent = change >= 0
            ? change.toFixed(1) + '% smaller'
            : Math.abs(change).toFixed(1) + '% larger — try a lower quality or another format';
        var download = document.createElement('a');
        download.className = 'result-download';
        download.href = outputUrl;
        download.download = safeFilename(file.name, extensionFor(outputType));
        download.textContent = '⬇ Download image';
        info.appendChild(heading);
        info.appendChild(sizes);
        info.appendChild(saving);
        info.appendChild(download);
        card.appendChild(preview);
        card.appendChild(info);
        results.appendChild(card);
    }

    window.compressTheImage = async function compressTheImage() {
        if (!selectedFiles.length) {
            status.textContent = 'Please choose at least one image first.';
            return;
        }
        var accepted = selectedFiles.filter(function (file) { return file.type.indexOf('image/') === 0; });
        if (!accepted.length) {
            status.textContent = 'No supported image files were selected.';
            return;
        }
        revokeOutputUrls();
        results.textContent = '';
        button.disabled = true;
        clearButton.disabled = true;
        button.textContent = 'Compressing…';
        var success = 0;
        for (var i = 0; i < accepted.length; i++) {
            var file = accepted[i];
            status.textContent = 'Processing image ' + (i + 1) + ' of ' + accepted.length + '…';
            if (file.size > maxFileBytes) {
                addError(file.name + ' is over the 60 MB per-image limit.');
                continue;
            }
            var loaded = null;
            try {
                loaded = await loadImage(file);
                var dimensions = targetDimensions(loaded.image.naturalWidth, loaded.image.naturalHeight);
                var canvas = document.createElement('canvas');
                canvas.width = dimensions.width;
                canvas.height = dimensions.height;
                var context = canvas.getContext('2d');
                var outputType = outputTypeFor(file);
                if (outputType === 'image/jpeg') {
                    context.fillStyle = '#ffffff';
                    context.fillRect(0, 0, canvas.width, canvas.height);
                }
                context.drawImage(loaded.image, 0, 0, canvas.width, canvas.height);
                var blob = await canvasBlob(canvas, outputType, Number(quality.value) / 100);
                addResult(file, loaded.sourceUrl, blob, dimensions, blob.type || outputType);
                success++;
            } catch (error) {
                if (loaded && objectUrls.indexOf(loaded.sourceUrl) === -1) URL.revokeObjectURL(loaded.sourceUrl);
                addError(file.name + ': ' + error.message);
            }
        }
        status.textContent = 'Finished: ' + success + ' of ' + accepted.length + ' image' + (accepted.length === 1 ? '' : 's') + ' processed. Files stayed on this device.';
        button.disabled = false;
        clearButton.disabled = false;
        button.textContent = 'Compress selected images';
    };

    function addError(message) {
        var error = document.createElement('p');
        error.className = 'result-error';
        error.textContent = message;
        results.appendChild(error);
    }

    window.clearCompressor = function clearCompressor() {
        revokeOutputUrls();
        selectedFiles = [];
        input.value = '';
        results.textContent = '';
        status.textContent = '';
        updateFileSummary();
    };
})();
