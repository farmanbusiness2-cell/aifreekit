// ==========================================
// AIFREEKIT - 12 FREE AI TOOLS
// 100% English Version
// ==========================================

var toolsGrid = document.getElementById('toolsGrid');
var staticToolCards = toolsGrid ? toolsGrid.innerHTML : '';
var modal = document.getElementById('toolModal');
var modalTitle = document.getElementById('modalTitle');
var modalBody = document.getElementById('modalBody');
var closeBtn = document.getElementById('closeBtn');

var tools = [
    { id: 'drawing', icon: '🎨', name: 'Drawing Board' },
    { id: 'qr', icon: '📱', name: 'QR Code Generator' },
    { id: 'image', icon: '🖼️', name: 'Image Compressor' },
    { id: 'age', icon: '🎂', name: 'Age Calculator' },
    { id: 'emi', icon: '🧮', name: 'EMI Calculator' },
    { id: 'password', icon: '🔐', name: 'Password Generator' },
    { id: 'word', icon: '✍️', name: 'Word Counter' },
    { id: 'color', icon: '🎨', name: 'Color Picker' },
    { id: 'unit', icon: '📏', name: 'Unit Converter' },
    { id: 'text', icon: '🔤', name: 'Text Case Converter' },
    { id: 'time', icon: '⏰', name: 'Time Zone' },
    { id: 'emoji', icon: '😀', name: 'Emoji Copy' },
    { id: 'pdf', icon: '📄', name: 'PDF Viewer' },
    { id: 'caption', icon: '✍️', name: 'Caption Generator' },
    { id: 'bio', icon: '📝', name: 'Bio Generator' },
    { id: 'hashtag', icon: '#️⃣', name: 'Hashtag Generator' },
    { id: 'font', icon: '🔤', name: 'Stylish Fonts' }
];

function renderTools(list) {
    if (!list) list = tools;
    if (!toolsGrid) return;
    var html = '';
    var dedicatedPageIds = ['qr', 'image', 'age', 'emi', 'password', 'word'];
    for (var i = 0; i < list.length; i++) {
        // Dedicated tool pages are already real, crawlable anchors in index.html.
        if (dedicatedPageIds.indexOf(list[i].id) !== -1) continue;
        html += '<button type="button" class="tool-card" onclick="openTool(\'' + list[i].id + '\')">';
        html += '<span class="tool-icon" aria-hidden="true">' + list[i].icon + '</span>';
        html += '<span class="tool-name">' + list[i].name + '</span>';
        html += '</button>';
    }
    toolsGrid.innerHTML = staticToolCards + html;
}

var homeSearchInput = document.getElementById('searchInput');
if (homeSearchInput) homeSearchInput.addEventListener('input', function(e) {
    var query = e.target.value.toLowerCase();
    var filtered = [];
    for (var i = 0; i < tools.length; i++) {
        if (tools[i].name.toLowerCase().indexOf(query) !== -1) {
            filtered.push(tools[i]);
        }
    }
    renderTools(filtered);
});

function openTool(toolId) {
    var tool = null;
    for (var i = 0; i < tools.length; i++) {
        if (tools[i].id === toolId) tool = tools[i];
    }
    if (!tool) return;
    modalTitle.textContent = tool.icon + ' ' + tool.name;
    modalBody.innerHTML = '';
    modal.classList.add('active');
    modal.style.display = 'flex';
    if (toolId === 'qr') loadQR();
    else if (toolId === 'image') loadImage();
    else if (toolId === 'age') loadAge();
    else if (toolId === 'emi') loadEMI();
    else if (toolId === 'password') loadPassword();
    else if (toolId === 'word') loadWord();
    else if (toolId === 'color') loadColor();
    else if (toolId === 'unit') loadUnit();
    else if (toolId === 'text') loadText();
    else if (toolId === 'time') loadTime();
    else if (toolId === 'emoji') loadEmoji();
    else if (toolId === 'pdf') loadPDF();
    else if (toolId === 'drawing') loadDrawing();
    else if (toolId === 'caption') loadCaption();
    else if (toolId === 'bio') loadBio();
    else if (toolId === 'hashtag') loadHashtag();
    else if (toolId === 'font') loadFont();
  }

  function closeModal() {
    var modal = document.getElementById('toolModal');
    if (modal) {
        modal.classList.remove('active');
        modal.style.display = 'none'; /* Ye line button ko kaam karwayegi */
    }
    var modalBody = document.getElementById('modalBody');
    if (modalBody) {
        modalBody.innerHTML = '';
    }
  }
 if (closeBtn) {
    // Click event for computer
    closeBtn.onclick = function(e) {
        if(e) e.preventDefault();
        closeModal();
    };
    
    // Touch event for mobile phones
    closeBtn.ontouchstart = function(e) {
        if(e) e.preventDefault();
        closeModal();
    };
 }
modal.onclick = function(e) {
    if (e.target === modal) closeModal();
};

// ==========================================
// TOOL 1: QR CODE GENERATOR
// ==========================================
function loadQR() {
     modalBody.innerHTML = '<input type="text" id="qrInput" placeholder="Enter link or text...">' +
    '<button onclick="generateQR()">Generate QR Code</button>' +
    '<div id="qrResult" style="text-align:center;margin-top:15px;" aria-live="polite"></div>' +
    '<a href="qr-code-generator.html" style="display:block; text-align:center; margin-top:15px; color:#00d4ff; font-weight:bold; text-decoration:none;">Read Full Guide &rarr;</a>';
}

function generateQR() {
    var text = document.getElementById('qrInput').value.trim();
    var result = document.getElementById('qrResult');
    if (!text) {
        result.innerHTML = '<p style="color:#ff4757;">⚠️ Please enter something!</p>';
        return;
    }
    renderAIFreeKitQr(result, text, 'aifreekit-qr-code.png');
}

// ==========================================
// TOOL 2: IMAGE COMPRESSOR
// ==========================================
function loadImage() {
    modalBody.innerHTML = '<input type="file" id="imgInput" accept="image/*">' +
        '<label style="font-size:0.85rem;color:#aaa;display:block;margin-top:10px;">Quality: <span id="qv">70</span>%</label>' +
        '<input type="range" id="qr2" min="10" max="100" value="70" oninput="document.getElementById(\'qv\').textContent=this.value">' +
        '<button onclick="compressImage()">Compress Image</button>' +
        '<div id="imgResult" style="text-align:center;margin-top:15px;"></div>';
}

function compressImage() {
    var fileInput = document.getElementById('imgInput');
    var quality = document.getElementById('qr2').value / 100;
    var result = document.getElementById('imgResult');
    if (!fileInput.files[0]) {
        result.innerHTML = '<p style="color:#ff4757;">⚠️ Please select an image!</p>';
        return;
    }
    var file = fileInput.files[0];
    var reader = new FileReader();
    reader.onload = function(e) {
        var img = new Image();
        img.onload = function() {
            var canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            canvas.getContext('2d').drawImage(img, 0, 0);
            canvas.toBlob(function(blob) {
                var url = URL.createObjectURL(blob);
                var oldKb = (file.size / 1024).toFixed(1);
                var newKb = (blob.size / 1024).toFixed(1);
                result.innerHTML = '<p style="color:#00ff88;font-size:0.9rem;">✅ ' + oldKb + ' KB → ' + newKb + ' KB</p>' +
                    '<a href="' + url + '" download="compressed.jpg" style="display:inline-block;margin-top:10px;padding:10px 20px;background:linear-gradient(135deg,#00d4ff,#a855f7);color:white;text-decoration:none;border-radius:10px;font-weight:600;">⬇️ Download</a>';
            }, 'image/jpeg', quality);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// ==========================================
// TOOL 3: AGE CALCULATOR
// ==========================================
function loadAge() {
    modalBody.innerHTML = '<label for="dobInput" style="font-size:0.85rem;color:#aaa;">Date of birth</label>' +
        '<input type="date" id="dobInput" aria-label="Date of birth">' +
        '<button onclick="calculateAge()">Calculate Age</button>' +
        '<div id="ageResult" style="margin-top:15px;"></div>';
}

function calculateAge() {
    var dob = document.getElementById('dobInput').value;
    var result = document.getElementById('ageResult');
    if (!dob) {
        result.innerHTML = '<p style="color:#ff4757;">⚠️ Please select a date!</p>';
        return;
    }
    try {
        var age = AIFreeKitCalculators.calculateAge(dob);
        result.innerHTML = '<div style="background:#0f0f1a;padding:15px;border-radius:10px;text-align:center;">' +
            '<p style="font-size:1.5rem;color:#00d4ff;font-weight:bold;">' + age.years + ' years, ' + age.months + ' months, ' + age.days + ' days</p>' +
            '<p style="color:#aaa;font-size:0.85rem;margin-top:10px;">Total Days: <b style="color:#fff;">' + age.totalDays.toLocaleString() + '</b></p>' +
            '</div>';
    } catch (error) {
        result.innerHTML = '<p style="color:#ff4757;">⚠️ ' + error.message + '</p>';
    }
}

// ==========================================
// TOOL 4: EMI CALCULATOR
// ==========================================
function loadEMI() {
    modalBody.innerHTML = '<input type="number" id="loanAmount" min="0.01" step="any" placeholder="Loan Amount">' +
        '<input type="number" id="interestRate" min="0" step="any" placeholder="Interest Rate (% per year)">' +
        '<input type="number" id="loanTenure" min="1" step="1" placeholder="Tenure (months)">' +
        '<select id="loanCurrency" aria-label="Currency"><option value="PKR">PKR</option><option value="USD">USD</option><option value="INR">INR</option><option value="GBP">GBP</option><option value="EUR">EUR</option></select>' +
        '<button onclick="calculateEMI()">Calculate EMI</button>' +
        '<div id="emiResult" style="margin-top:15px;"></div>';
}

function calculateEMI() {
    var result = document.getElementById('emiResult');
    try {
        var values = AIFreeKitCalculators.calculateEmi(
            document.getElementById('loanAmount').value,
            document.getElementById('interestRate').value,
            document.getElementById('loanTenure').value
        );
        var currency = document.getElementById('loanCurrency').value;
        result.innerHTML = '<div style="background:#0f0f1a;padding:15px;border-radius:10px;text-align:center;">' +
            '<p style="color:#aaa;font-size:0.85rem;">Monthly EMI</p>' +
            '<p style="font-size:1.8rem;color:#00ff88;font-weight:bold;">' + AIFreeKitCalculators.formatCurrency(values.emi, currency) + '</p>' +
            '<p style="color:#aaa;font-size:0.85rem;margin-top:10px;">Interest: <b style="color:#ff6b9d;">' + AIFreeKitCalculators.formatCurrency(values.totalInterest, currency) + '</b></p>' +
            '<p style="color:#aaa;font-size:0.85rem;">Total: <b style="color:#fff;">' + AIFreeKitCalculators.formatCurrency(values.totalPayment, currency) + '</b></p>' +
            '</div>';
    } catch (error) {
        result.innerHTML = '<p style="color:#ff4757;">⚠️ ' + error.message + '</p>';
    }
}

// ==========================================
// TOOL 5: PASSWORD GENERATOR
// ==========================================
function loadPassword() {
    modalBody.innerHTML = '<label style="font-size:0.85rem;color:#aaa;">Length: <span id="lv">16</span></label>' +
        '<input type="range" id="passLen" min="8" max="50" value="16" oninput="document.getElementById(\'lv\').textContent=this.value">' +
        '<button onclick="generatePassword()">Generate Password</button>' +
        '<div id="passResult" style="margin-top:15px;"></div>';
}


function generatePassword() {
    var length = Number(document.getElementById('passLen').value);
    var result = document.getElementById('passResult');
    try {
        var password = AIFreeKitPasswords.generate(length);
        result.innerHTML = '<div style="background:#0f0f1a;padding:15px;border-radius:10px;text-align:center;word-break:break-all;">' +
            '<p id="generatedPassword" style="font-family:monospace;color:#00ff88;font-weight:bold;"></p></div>' +
            '<button onclick="copyGeneratedPassword()">📋 Copy</button>';
        document.getElementById('generatedPassword').textContent = password;
    } catch (error) {
        result.textContent = error.message;
    }
}

function copyGeneratedPassword() {
    var password = document.getElementById('generatedPassword').textContent;
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
        var unavailable = document.createElement('p');
        unavailable.textContent = 'Clipboard access is unavailable. Select and copy the password manually.';
        document.getElementById('passResult').appendChild(unavailable);
        return;
    }
    navigator.clipboard.writeText(password).then(function () {
        var button = document.querySelector('#passResult button');
        if (button) button.textContent = '✅ Copied!';
    }).catch(function () {
        var result = document.getElementById('passResult');
        var note = document.createElement('p');
        note.textContent = 'Clipboard access was blocked. Select and copy the password manually.';
        result.appendChild(note);
    });
}

// ==========================================
// TOOL 6: WORD COUNTER
// ==========================================
function loadWord() {
    modalBody.innerHTML = '<textarea id="wordInput" rows="6" placeholder="Enter your text here..." oninput="countWords()" style="width:100%;padding:12px;border-radius:10px;border:2px solid #2a2a4a;background:#0f0f1a;color:#fff;"></textarea>' +
        '<div style="background:#0f0f1a;padding:15px;border-radius:10px;margin-top:10px;">' +
        '<p style="color:#aaa;font-size:0.85rem;">Words: <b style="color:#00d4ff;" id="wCount">0</b></p>' +
        '<p style="color:#aaa;font-size:0.85rem;">Characters: <b style="color:#00d4ff;" id="cCount">0</b></p>' +
        '</div>';
}

function countWords() {
    var text = document.getElementById('wordInput').value;
    var words = text.trim() ? text.trim().split(/\s+/).length : 0;
    document.getElementById('wCount').textContent = words;
    document.getElementById('cCount').textContent = text.length;
}

// ==========================================
// TOOL 7: COLOR PICKER
// ==========================================
function loadColor() {
    modalBody.innerHTML = '<input type="color" id="colorInput" value="#00d4ff" style="height:60px;cursor:pointer;width:100%;" oninput="showColor()">' +
        '<div id="colorResult" style="margin-top:15px;"></div>';
    showColor();
}

function showColor() {
    var color = document.getElementById('colorInput').value;
    var r = parseInt(color.slice(1,3), 16);
    var g = parseInt(color.slice(3,5), 16);
    var b = parseInt(color.slice(5,7), 16);
    document.getElementById('colorResult').innerHTML = '<div style="background:' + color + ';height:80px;border-radius:10px;"></div>' +
        '<div style="background:#0f0f1a;padding:15px;border-radius:10px;margin-top:10px;text-align:center;">' +
        '<p style="color:#00d4ff;font-weight:bold;">' + color.toUpperCase() + '</p>' +
        '<p style="color:#aaa;font-size:0.85rem;">RGB: ' + r + ', ' + g + ', ' + b + '</p>' +
        '<button onclick="navigator.clipboard.writeText(\'' + color + '\');this.textContent=\'✅ Copied!\'">📋 Copy</button></div>';
}

// ==========================================
// TOOL 8: UNIT CONVERTER
// ==========================================
function loadUnit() {
    modalBody.innerHTML = '<select id="unitType" onchange="updateUnits()" style="width:100%;padding:12px;border-radius:10px;border:2px solid #2a2a4a;background:#0f0f1a;color:#fff;">' +
        '<option value="length">📏 Length</option>' +
        '<option value="weight">⚖️ Weight</option>' +
        '</select>' +
        '<input type="number" id="unitValue" placeholder="Enter value..." oninput="convertUnit()">' +
        '<div style="display:flex;gap:10px;margin-top:10px;">' +
        '<select id="fromUnit" onchange="convertUnit()" style="flex:1;padding:10px;border-radius:10px;border:2px solid #2a2a4a;background:#0f0f1a;color:#fff;"></select>' +
        '<select id="toUnit" onchange="convertUnit()" style="flex:1;padding:10px;border-radius:10px;border:2px solid #2a2a4a;background:#0f0f1a;color:#fff;"></select>' +
        '</div>' +
        '<div id="unitResult" style="margin-top:15px;"></div>';
    updateUnits();
}

var unitData = {
    length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mile: 1609.34, foot: 0.3048, inch: 0.0254 },
    weight: { kg: 1, g: 0.001, mg: 0.000001, pound: 0.453592, ounce: 0.0283495 }
};

function updateUnits() {
    var type = document.getElementById('unitType').value;
    var units = Object.keys(unitData[type]);
    var opts = '';
    for (var i = 0; i < units.length; i++) {
        opts += '<option value="' + units[i] + '">' + units[i].toUpperCase() + '</option>';
    }
    document.getElementById('fromUnit').innerHTML = opts;
    document.getElementById('toUnit').innerHTML = opts;
    document.getElementById('toUnit').selectedIndex = 1;
}

function convertUnit() {
    var type = document.getElementById('unitType').value;
    var val = parseFloat(document.getElementById('unitValue').value);
    var from = document.getElementById('fromUnit').value;
    var to = document.getElementById('toUnit').value;
    var result = document.getElementById('unitResult');
    if (isNaN(val)) { result.innerHTML = ''; return; }
    var converted = val * unitData[type][from] / unitData[type][to];
    result.innerHTML = '<div style="background:#0f0f1a;padding:15px;border-radius:10px;text-align:center;">' +
        '<p style="color:#aaa;font-size:0.85rem;">' + val + ' ' + from.toUpperCase() + ' =</p>' +
        '<p style="font-size:1.5rem;color:#00ff88;font-weight:bold;">' + converted.toFixed(4) + ' ' + to.toUpperCase() + '</p></div>';
}

// ==========================================
// TOOL 9: TEXT CASE CONVERTER
// ==========================================
function loadText() {
    modalBody.innerHTML = '<textarea id="caseInput" rows="4" placeholder="Enter your text here..." style="width:100%;padding:12px;border-radius:10px;border:2px solid #2a2a4a;background:#0f0f1a;color:#fff;"></textarea>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;">' +
        '<button onclick="changeCase(\'upper\')">UPPERCASE</button>' +
        '<button onclick="changeCase(\'lower\')">lowercase</button>' +
        '<button onclick="changeCase(\'title\')">Title Case</button>' +
        '<button onclick="changeCase(\'sentence\')">Sentence case</button></div>';
}

function changeCase(type) {
    var input = document.getElementById('caseInput');
    var text = input.value;
    if (type === 'upper') {
        text = text.toUpperCase();
    } else if (type === 'lower') {
        text = text.toLowerCase();
    } else if (type === 'title') {
        text = text.replace(/\w\S*/g, function(w) { return w.charAt(0).toUpperCase() + w.substr(1).toLowerCase(); });
    } else if (type === 'sentence') {
        text = text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
    }
    input.value = text;
}

// ==========================================
// TOOL 10: TIME ZONE
// ==========================================
function loadTime() {
    var zones = [
        { n: '🇮🇳 India', tz: 'Asia/Kolkata' },
        { n: '🇵🇰 Pakistan', tz: 'Asia/Karachi' },
        { n: '🇺🇸 New York', tz: 'America/New_York' },
        { n: '🇬🇧 London', tz: 'Europe/London' },
        { n: '🇦🇪 Dubai', tz: 'Asia/Dubai' },
        { n: '🇯🇵 Tokyo', tz: 'Asia/Tokyo' }
    ];
    var html = '';
    for (var i = 0; i < zones.length; i++) {
        html += '<div style="background:#0f0f1a;padding:10px 15px;border-radius:10px;margin:5px 0;display:flex;justify-content:space-between;">' +
            '<span style="color:#aaa;">' + zones[i].n + '</span>' +
            '<span style="color:#00d4ff;font-weight:bold;" id="tz' + i + '">--:--</span></div>';
    }
    modalBody.innerHTML = html;
    updateTimes(zones);
}

function updateTimes(zones) {
    for (var i = 0; i < zones.length; i++) {
        var el = document.getElementById('tz' + i);
        if (el) el.textContent = new Date().toLocaleTimeString('en-US', { timeZone: zones[i].tz, hour12: false });
    }
}

// ==========================================
// TOOL 11: EMOJI COPY
// ==========================================
function loadEmoji() {
    var emojis = ['😀','😂','🥰','😎','🤔','😴','😭','😡','🥳','🤩','😇','🤗','😱','🤯','😈','👻','💀','🤖','❤️','💛','💚','💙','💜','🖤','👍','👎','👏','🙏','💪','✌️','🤝','👋','✨','🔥','⭐','💯','🎉','🎁','🏆','⚡','💎','🌟','🌈'];
    var html = '<p style="color:#aaa;font-size:0.85rem;margin-bottom:10px;">Click on any emoji to copy it!</p>';
    html += '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;">';
    for (var i = 0; i < emojis.length; i++) {
        html += '<span onclick="copyEmoji(\'' + emojis[i] + '\')" style="font-size:1.5rem;cursor:pointer;text-align:center;padding:5px;border-radius:8px;background:#0f0f1a;">' + emojis[i] + '</span>';
    }
    html += '</div><div id="emojiResult" style="text-align:center;margin-top:10px;color:#00ff88;min-height:20px;"></div>';
    modalBody.innerHTML = html;
}

function copyEmoji(e) {
    navigator.clipboard.writeText(e);
    var r = document.getElementById('emojiResult');
    r.textContent = '✅ ' + e + ' copied!';
    setTimeout(function() { r.textContent = ''; }, 1500);
}

// ==========================================
// TOOL 12: PDF VIEWER
// ==========================================
function loadPDF() {
    modalBody.innerHTML = '<p style="color:#aaa;font-size:0.85rem;margin-bottom:10px;">Select a PDF file to view it</p>' +
        '<input type="file" id="pdfInput" accept="application/pdf">' +
        '<button onclick="handlePDF()">Open PDF</button>' +
        '<div id="pdfResult" style="margin-top:15px;"></div>';
}

function handlePDF() {
    var file = document.getElementById('pdfInput').files[0];
    var result = document.getElementById('pdfResult');
    if (!file) {
        result.innerHTML = '<p style="color:#ff4757;">⚠️ Please select a PDF!</p>';
        return;
    }
    var url = URL.createObjectURL(file);
    result.innerHTML = '<embed src="' + url + '" type="application/pdf" width="100%" height="400px" style="border-radius:10px;">';
}

// ==========================================
// START
// ==========================================
renderTools(tools);
// ==========================================
// TOOL 13: CAPTION GENERATOR
// ==========================================
function loadCaption() {
    modalBody.innerHTML = '<input type="text" id="capInput" placeholder="Enter topic (e.g., travel, food, love)">' +
        '<button onclick="generateCaption()">Generate Caption</button>' +
        '<div id="capResult" style="margin-top:15px;"></div>';
}

function generateCaption() {
    var topic = document.getElementById('capInput').value.trim() || 'life';
    var captions = [
        "Living for the moments that take my breath away. ✨ #" + topic,
        "Making memories I'll never forget. 💫 #" + topic,
        "Good vibes only. ✌️ #" + topic,
        "Chasing dreams and " + topic + ".",
        "Just me and my thoughts. 🌙",
        "Creating my own sunshine today. ☀️ #" + topic,
        "This is what " + topic + " looks like for me.",
        "Happiness is a choice. 😊",
        "Life is better when you're laughing.",
        "No caption needed, but here I am. 💁‍♂️"
    ];
    var randomCap = captions[Math.floor(Math.random() * captions.length)];
    document.getElementById('capResult').innerHTML = '<div style="background:#0f0f1a;padding:15px;border-radius:10px;text-align:center;">' +
        '<p style="color:#00ff88;font-size:1rem;">' + randomCap + '</p></div>' +
        '<button onclick="navigator.clipboard.writeText(\'' + randomCap + '\');this.textContent=\'✅ Copied!\'">📋 Copy Caption</button>';
}

// ==========================================
// TOOL 14: BIO GENERATOR
// ==========================================
var bioGenerationNumber = 0;

function loadBio() {
    bioGenerationNumber = 0;
    modalBody.innerHTML = `
        <section class="bio-generator" aria-label="Social profile bio builder">
            <p class="bio-lead">Build a profile bio that sounds like you. Mix your details, platform, tone and call to action—then compare three ready-to-copy versions.</p>
            <div class="bio-form-grid">
                <label class="bio-field">Name or display name <span>optional</span>
                    <input type="text" id="bioName" maxlength="40" placeholder="e.g. Ayesha Khan" autocomplete="name">
                </label>
                <label class="bio-field">What do you do?
                    <input type="text" id="bioJob" maxlength="50" placeholder="e.g. Photographer, Student, Coach">
                </label>
                <label class="bio-field">Your niche or topic
                    <input type="text" id="bioNiche" maxlength="50" placeholder="e.g. travel, skincare, design">
                </label>
                <label class="bio-field">Location <span>optional</span>
                    <input type="text" id="bioLocation" maxlength="35" placeholder="e.g. Lahore, Pakistan">
                </label>
                <label class="bio-field">Platform
                    <select id="bioPlatform" onchange="updateBioPlatformHint()">
                        <option value="instagram">Instagram · 150 chars</option>
                        <option value="tiktok">TikTok · 80 chars</option>
                        <option value="x">X · 160 chars</option>
                        <option value="youtube">YouTube · 1,000 chars</option>
                        <option value="linkedin">LinkedIn · 220 chars</option>
                        <option value="facebook">Facebook · 101 chars</option>
                        <option value="threads">Threads · 150 chars</option>
                        <option value="pinterest">Pinterest · 160 chars</option>
                    </select>
                </label>
                <label class="bio-field">Writing style
                    <select id="bioStyle">
                        <option value="creator">Creator</option>
                        <option value="professional">Professional</option>
                        <option value="minimal">Minimalist</option>
                        <option value="aesthetic">Aesthetic</option>
                        <option value="playful">Playful</option>
                        <option value="motivational">Motivational</option>
                        <option value="entrepreneur">Entrepreneur</option>
                        <option value="storyteller">Storyteller</option>
                    </select>
                </label>
                <label class="bio-field">What should visitors do?
                    <select id="bioGoal">
                        <option value="follow">Follow along</option>
                        <option value="work">Ask about working together</option>
                        <option value="portfolio">See my work</option>
                        <option value="message">Say hello in DMs</option>
                        <option value="subscribe">Subscribe for updates</option>
                        <option value="shop">Explore my shop</option>
                    </select>
                </label>
                <label class="bio-field">Link or username <span>optional</span>
                    <input type="text" id="bioLink" maxlength="60" placeholder="e.g. yoursite.com or @yourhandle">
                </label>
                <label class="bio-field bio-wide">Custom call to action <span>optional</span>
                    <input type="text" id="bioCustomCta" maxlength="55" placeholder="e.g. New work every Friday ↓">
                </label>
            </div>
            <div class="bio-options" role="group" aria-label="Bio extras">
                <label><input type="checkbox" id="bioUseEmoji" checked> Add a few emojis</label>
                <label><input type="checkbox" id="bioUseHashtag"> Add one topic hashtag</label>
            </div>
            <p class="bio-platform-hint" id="bioPlatformHint" aria-live="polite">Instagram bios have a 150-character limit. Counts are approximate.</p>
            <div class="bio-actions">
                <button type="button" class="bio-generate-button" onclick="generateBio()">✨ Create 3 bio ideas</button>
                <button type="button" class="bio-secondary-button" onclick="copyAllBios()">Copy all options</button>
            </div>
            <p class="bio-status" id="bioStatus" role="status" aria-live="polite"></p>
            <div id="bioResult" class="bio-results" aria-live="polite">
                <div class="bio-empty-state"><span aria-hidden="true">✍️</span><strong>Your bio ideas will appear here</strong><p>Fill in a role or topic, choose a style, and create three options to compare.</p></div>
            </div>
        </section>`;
}

function updateBioPlatformHint() {
    var platform = document.getElementById('bioPlatform').value;
    var limits = { instagram: 150, tiktok: 80, x: 160, youtube: 1000, linkedin: 220, facebook: 101, threads: 150, pinterest: 160 };
    var label = document.querySelector('#bioPlatform option:checked');
    var hint = document.getElementById('bioPlatformHint');
    if (hint) hint.textContent = (label ? label.textContent.split(' · ')[0] : 'This platform') + ' bios have a ' + limits[platform] + '-character limit. Counts are approximate.';
}

function generateBio() {
    var profile = {
        name: document.getElementById('bioName').value.trim(),
        job: document.getElementById('bioJob').value.trim(),
        niche: document.getElementById('bioNiche').value.trim(),
        location: document.getElementById('bioLocation').value.trim(),
        link: document.getElementById('bioLink').value.trim(),
        cta: document.getElementById('bioCustomCta').value.trim(),
        goal: document.getElementById('bioGoal').value,
        style: document.getElementById('bioStyle').value,
        platform: document.getElementById('bioPlatform').value,
        emojis: document.getElementById('bioUseEmoji').checked,
        hashtag: document.getElementById('bioUseHashtag').checked
    };
    if (!profile.job && !profile.niche && !profile.name) {
        document.getElementById('bioStatus').textContent = 'Add your name, what you do, or a topic so the bio feels personal.';
        document.getElementById('bioJob').focus();
        return;
    }

    var limits = { instagram: 150, tiktok: 80, x: 160, youtube: 1000, linkedin: 220, facebook: 101, threads: 150, pinterest: 160 };
    var maxLength = limits[profile.platform] || 150;
    var subject = profile.niche || profile.job || 'new ideas';
    var role = profile.job || 'Creator';
    var hooks = {
        creator: [
            'Creating ' + subject + ' and sharing what I learn.',
            'Ideas, process and stories from ' + subject + '.',
            'Making things around ' + subject + ', one post at a time.'
        ],
        professional: [
            role + ' focused on ' + subject + '.',
            'Turning ' + subject + ' into thoughtful, useful work.',
            'Helping people move forward with ' + subject + '.'
        ],
        minimal: [role + ' · ' + subject, 'Less noise. More ' + subject + '.', 'Here for the work and the little things.'],
        aesthetic: [
            'A little corner for ' + subject + ' and everyday moments.',
            'Finding beauty in the everyday and ' + subject + '.',
            'A softer take on ' + subject + '.'
        ],
        playful: [
            'Making ' + subject + ' a little more fun.',
            'Here for good ideas, bad puns and ' + subject + '.',
            'Part-time ' + role + ', full-time fan of ' + subject + '.'
        ],
        motivational: [
            'Learning, building and growing through ' + subject + '.',
            'Curious today. Better tomorrow.',
            'Small steps, big plans, lots of ' + subject + '.'
        ],
        entrepreneur: [
            'Building with purpose in ' + subject + '.',
            'Ideas to impact—one step at a time.',
            'Helping turn ' + subject + ' ideas into action.'
        ],
        storyteller: [
            'Stories, lessons and moments from ' + subject + '.',
            'Sharing the journey, not just the highlights.',
            'Real-life notes on ' + subject + ' and everything around it.'
        ]
    };
    var hooksForStyle = hooks[profile.style] || hooks.creator;
    var goalLines = {
        follow: ['Follow along for more.', 'More ideas here—come say hi.', 'Join me for the next chapter.'],
        work: ['Open to thoughtful collaborations.', 'Let’s make something useful together.', 'Available for selected projects.'],
        portfolio: ['A few things I’ve made ↓', 'See the latest work below.', 'Explore what I’m creating.'],
        message: ['My DMs are open.', 'Questions or ideas? Say hello.', 'Let’s connect in the DMs.'],
        subscribe: ['Fresh notes and updates below.', 'Subscribe for the next update.', 'New ideas, delivered now and then.'],
        shop: ['Find your next favourite below.', 'Browse the collection ↓', 'Made with care—shop here.']
    };
    var emojiByStyle = { creator: '✨', professional: '💼', minimal: '✦', aesthetic: '🌿', playful: '😄', motivational: '🚀', entrepreneur: '⚡', storyteller: '📖' };
    var topicTag = subject.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 24);
    var result = document.getElementById('bioResult');
    result.textContent = '';
    bioGenerationNumber++;
    window.bioGeneratedOptions = [];

    for (var i = 0; i < 3; i++) {
        var rotation = (bioGenerationNumber + i - 1) % hooksForStyle.length;
        var hook = hooksForStyle[rotation];
        var leading = profile.name ? (profile.emojis ? emojiByStyle[profile.style] + ' ' : '') + profile.name + (profile.job ? ' · ' + profile.job : '') : (profile.emojis ? emojiByStyle[profile.style] + ' ' : '') + (profile.job || 'Creative mind');
        var core = [leading, hook];
        var optional = [];
        if (profile.location) optional.push((profile.emojis ? '📍 ' : '') + profile.location);
        var ctaList = goalLines[profile.goal] || goalLines.follow;
        optional.push(profile.cta || ctaList[rotation]);
        if (profile.link) optional.push((profile.emojis ? '🔗 ' : '') + profile.link);
        if (profile.hashtag && topicTag) optional.push('#' + topicTag);
        var allLines = core.concat(optional);
        while (allLines.length > core.length && bioCharacterCount(allLines.join('\n')) > maxLength) allLines.pop();
        var bioText = allLines.join('\n');
        if (bioCharacterCount(bioText) > maxLength) bioText = bioFitText(bioText, maxLength);
        window.bioGeneratedOptions.push(bioText);

        var card = document.createElement('article');
        card.className = 'bio-card';
        var cardHead = document.createElement('div');
        cardHead.className = 'bio-card-head';
        var title = document.createElement('strong');
        title.textContent = ['Option A', 'Option B', 'Option C'][i];
        var counter = document.createElement('span');
        counter.className = 'bio-counter';
        counter.textContent = bioCharacterCount(bioText) + ' / ' + maxLength + ' chars';
        var preview = document.createElement('p');
        preview.className = 'bio-preview';
        preview.textContent = bioText;
        var copy = document.createElement('button');
        copy.type = 'button';
        copy.className = 'bio-copy-button';
        copy.textContent = '📋 Copy this bio';
        copy.addEventListener('click', function (text, button) {
            return function () { copyBioText(text, button); };
        }(bioText, copy));
        cardHead.appendChild(title);
        cardHead.appendChild(counter);
        card.appendChild(cardHead);
        card.appendChild(preview);
        card.appendChild(copy);
        result.appendChild(card);
    }
    document.getElementById('bioStatus').textContent = 'Three ' + profile.style + ' bio ideas are ready for ' + profile.platform + '.';
}

function bioCharacterCount(text) {
    return Array.from(text).length;
}

function bioFitText(text, maxLength) {
    var points = Array.from(text);
    return points.slice(0, Math.max(0, maxLength - 1)).join('').trimEnd() + '…';
}

async function copyBioText(text, button) {
    var status = document.getElementById('bioStatus');
    try {
        await navigator.clipboard.writeText(text);
        button.textContent = '✅ Copied';
        if (status) status.textContent = 'Bio copied to clipboard.';
    } catch (error) {
        var temporary = document.createElement('textarea');
        temporary.value = text;
        temporary.setAttribute('readonly', '');
        temporary.style.position = 'fixed';
        temporary.style.opacity = '0';
        document.body.appendChild(temporary);
        temporary.select();
        var copied = document.execCommand('copy');
        temporary.remove();
        button.textContent = copied ? '✅ Copied' : 'Copy failed';
        if (status) status.textContent = copied ? 'Bio copied to clipboard.' : 'Clipboard access was blocked by the browser.';
    }
    setTimeout(function () { button.textContent = '📋 Copy this bio'; }, 1600);
}

async function copyAllBios() {
    var options = window.bioGeneratedOptions || [];
    if (!options.length) {
        document.getElementById('bioStatus').textContent = 'Create your bio ideas first, then you can copy them together.';
        return;
    }
    var button = document.querySelector('.bio-secondary-button');
    await copyBioText(options.join('\n\n---\n\n'), button);
    if (button) setTimeout(function () { button.textContent = 'Copy all options'; }, 1600);
}

// ==========================================
// TOOL 15: HASHTAG GENERATOR
// ==========================================
function loadHashtag() {
    modalBody.innerHTML = '<input type="text" id="hashInput" placeholder="Enter keyword (e.g., fashion, travel)">' +
        '<button onclick="generateHashtag()">Generate Hashtags</button>' +
        '<div id="hashResult" style="margin-top:15px;"></div>';
}

function generateHashtag() {
    var keyword = document.getElementById('hashInput').value.trim().toLowerCase().replace(/\s+/g, '') || 'instagood';
    var tags = [
        "#" + keyword, "#" + keyword + "life", "#" + keyword + "lover", 
        "#" + keyword + "daily", "#" + keyword + "gram", "#" + keyword + "vibes",
        "#" + keyword + "photography", "#instagood", "#viral", "#trending",
        "#explorepage", "#foryou", "#fyp", "#love", "#photooftheday"
    ];
    var hashText = tags.join(' ');
    document.getElementById('hashResult').innerHTML = '<div style="background:#0f0f1a;padding:15px;border-radius:10px;line-height:1.6;color:#00d4ff;">' + hashText + '</div>' +
        '<button onclick="navigator.clipboard.writeText(\'' + hashText + '\');this.textContent=\'✅ Copied!\'">📋 Copy Hashtags</button>';
}

// ==========================================
// TOOL 16: STYLISH FONTS GENERATOR
// ==========================================
function loadFont() {
    modalBody.innerHTML = '<input type="text" id="fontInput" placeholder="Enter text..." oninput="generateFonts()">' +
        '<div id="fontResult" style="margin-top:15px;display:flex;flex-direction:column;gap:10px;"></div>';
    generateFonts();
}

function generateFonts() {
    var text = document.getElementById('fontInput').value || 'AIFreeKit';
    var fonts = [
        text.replace(/[a-zA-Z]/g, function(c) { return String.fromCharCode(c.charCodeAt(0) + (c >= 'a' && c <= 'z' ? 119737 : 119743)); }),
        text.replace(/[a-zA-Z]/g, function(c) { return String.fromCharCode(c.charCodeAt(0) + (c >= 'a' && c <= 'z' ? 119951 : 119957)); }),
        text.replace(/[a-zA-Z]/g, function(c) { return String.fromCharCode(c.charCodeAt(0) + (c >= 'a' && c <= 'z' ? 120017 : 120023)); }),
        text.split('').join(' '),
        text.toUpperCase() + ' ™',
        '✨ ' + text + ' ✨',
        '🔥 ' + text + ' 🔥'
    ];
    var html = '';
    for (var i = 0; i < fonts.length; i++) {
        html += '<div style="background:#0f0f1a;padding:10px;border-radius:10px;display:flex;justify-content:space-between;align-items:center;">' +
            '<span style="color:#00d4ff;font-size:1.1rem;">' + fonts[i] + '</span>' +
            '<button onclick="navigator.clipboard.writeText(\'' + fonts[i] + '\');this.textContent=\'✅\';setTimeout(()=>this.textContent=\'Copy\',1500)" style="width:auto;padding:5px 10px;font-size:0.8rem;margin:0;">Copy</button>' +
            '</div>';
    }
    document.getElementById('fontResult').innerHTML = html;
}

// ==========================================
// START
// ==========================================

// ==========================================
// SIDEBAR MENU FUNCTIONALITY
// ==========================================

function toggleMenu() {
    var menu = document.getElementById('sideMenu');
    if (menu) {
        menu.classList.toggle('active');
        if (menu.classList.contains('active')) {
            loadMenuTools(); // Menu khulte hi tools load karo
        }
    }
}

// Menu mein tools add karne ka function
function loadMenuTools() {
    var menuList = document.getElementById('menuList');
    if (!menuList) return;
    
    // Agar pehle se tools add hain (duplicate na ho)
    if (document.getElementById('menuToolsGroup')) return;

    var group = document.createElement('div');
    group.id = 'menuToolsGroup';
    
    // Har tool ke liye link banao (Abhi ke liye home page pe #hash use kar rahe hain)
    tools.forEach(function(tool) {
        var li = document.createElement('li');
        // Yahan hum link change karenge jab sabke pages ban jayenge
         if (tool.id === 'qr') {
    li.innerHTML = '<a href="qr-code-generator.html" class="menu-tool-link">' + tool.icon + ' ' + tool.name + '</a>';
} else if (tool.id === 'password') {
    li.innerHTML = '<a href="password-generator.html" class="menu-tool-link">' + tool.icon + ' ' + tool.name + '</a>';
 } else if (tool.id === 'age') {
    li.innerHTML = '<a href="age-calculator.html" class="menu-tool-link">' + tool.icon + ' ' + tool.name + '</a>';
 } else if (tool.id === 'emi') {
    li.innerHTML = '<a href="emi-calculator.html" class="menu-tool-link">' + tool.icon + ' ' + tool.name + '</a>';
 } else if (tool.id === 'image') {
    li.innerHTML = '<a href="image-compressor.html" class="menu-tool-link">' + tool.icon + ' ' + tool.name + '</a>';
 } else if (tool.id === 'word') {
    li.innerHTML = '<a href="word-counter.html" class="menu-tool-link">' + tool.icon + ' ' + tool.name + '</a>';
} else {
    li.innerHTML = '<a href="javascript:void(0);" class="menu-tool-link" onclick="openToolFromMenu(\'' + tool.id + '\')">' + tool.icon + ' ' + tool.name + '</a>';
         }
        group.appendChild(li);
    });
    
    // "All Tools" category ke theek baad group ko add karo
    var categories = document.querySelectorAll('.menu-category');
    if (categories.length > 0) {
        categories[0].insertAdjacentElement('afterend', group);
    }
}

// Menu ke andar search karne ka function
function searchMenuTools() {
    var input = document.getElementById('menuSearchInput').value.toLowerCase();
    var links = document.querySelectorAll('.menu-tool-link');
    
     for (var i = 0; i < links.length; i++) {
    var text = links[i].textContent.toLowerCase();
    if (text.indexOf(input) !== -1) {
        links[i].style.display = 'block';
    } else {
        links[i].style.display = 'none';
    }
     }
}

 function openToolFromMenu(toolId) {
    // 1. Force close the menu properly
    var menu = document.getElementById('sideMenu');
    if (menu) {
        menu.classList.remove('active');
    }
    
    // 2. Open the tool instantly
    openTool(toolId);
 }
// ===== FORCE CLOSE BUTTON (100% WORKING) =====
function forceCloseModal() {
    var modal = document.getElementById('toolModal');
    if (modal) {
        modal.style.display = 'none'; // Sabse powerful hide
        modal.classList.remove('active');
    }
    var modalBody = document.getElementById('modalBody');
    if (modalBody) {
        modalBody.innerHTML = '';
    }
}
// ==========================================
// TOOL 17: DRAWING BOARD (Canvas)
// ==========================================
var drawingTemplates = ["images/00823857d6acfed4ee3d27c94009faec.jpg", "images/07b655258fe4db768c562d4383c742f9.jpg", "images/0eea8414e14aacb3c677f3068bbc6cef.jpg", "images/165d52c59c89d437628f11b8759af694.jpg", "images/171db2816c3b628ef4aee1a8e66a9531.jpg", "images/182760034e16e418de9a69d75f06268a.jpg", "images/1faaffc64e56dc1da7809e681932bc89.jpg", "images/218e3cd2ed8c9f90fb247fa332e96088.jpg", "images/236dc5f259d4f20f5806c07f623de870.jpg", "images/264a8b550470ca2ae39c4dccf00d40d3.jpg", "images/2c2d3674edc1df665f89c27a9bb4beef.jpg", "images/2e71b40a6b13dc8d1e43c3c6cbd3f180.jpg", "images/3333b9c45b1556f0051d5dd69a548af7.jpg", "images/3a99b5ac051fea273365a89abd23fd2e.jpg", "images/57eafb637b2af8d9f8cdf8fe3a7d3f34.jpg", "images/5b1e073bf8ae3fdb267cbd63e9ae1cf2.jpg", "images/6d73e026658ed0991ceb0ffee8efbebf.jpg", "images/70293ea8a8f1da9c126d7ad98709eca1.jpg", "images/742e613c4118382bfe240465b2fa47b1.jpg", "images/76f692f15961e8f29dce17454f62a4a7.jpg", "images/775265ac9d40c613490330e8fbcd01e9.jpg", "images/78e3873cc6d05ff48d2fa138772098e5.jpg", "images/80a9cfedcec978f4821aa9c234f3438b.jpg", "images/85a411f38e894d3913202a3734dcca44.jpg", "images/916484639d0d79d8e1d11e8aa8ca785f.jpg", "images/9702540d7ee880ed96923997a61ca982.jpg", "images/Batman.png", "images/a020d2ab6a5d0083cf59195ec14c6518.jpg", "images/a140c624f49739143396fd1942e98a50.jpg", "images/a1dc7a3b7e152f6a17e7a6d9258950a8.jpg", "images/a23aeb993a271c1a04a302c09380e7e2.jpg", "images/a50a4a55aaf5df0885720d2ba6f4d39e.jpg", "images/ace4e15195214b6a5f3ebda10e158a84.jpg", "images/af2184b4305697d5b8df6329d9c1acd2.jpg", "images/b182c19b5ed06af558755b200c7c509b.jpg", "images/b25d93faff63f207460772740d4a9915.jpg", "images/bd1e5f1760e00231c0ed8cb52c8bdd8d.jpg", "images/c11e9c12b8c56adbfe11d6cd2ba17c40.jpg", "images/c4687f53dd3e28b14cc093a75e85920f.jpg", "images/c62df7258e4ea7184b5b6b7bb878a345.jpg", "images/c903a7e8f6c106b44a6af8152acff3b5.jpg", "images/d230bd65b5108fd2f88a4351144d7b54.jpg", "images/d286d1aac3617b5fb31e3b47c2490e9c.jpg", "images/d517328b9674e082d4d766754163b77e.jpg", "images/d6e7ca6a2a071906f1075114ed8d6965.jpg", "images/ec6f1a8b6cba6cdb69bfcb207c0a5435.jpg", "images/f3dabd8cc3c342dcf3b99d2e9cbb2ea1.jpg", "images/f6dc43ec0dd1e5b7ba7d9325fc93ec9a.jpg", "images/f8bf7e1a8be4d8390b7f22963dd01318.jpg", "images/fffc01ef395fd5f358070312e6050f4f.jpg"];
var isEraser = false;
var activeSticker = null;

function loadDrawing() {
    isEraser = false;
    activeSticker = null;
    modalBody.innerHTML = `
        <section class="drawing-workbench" aria-label="Drawing board controls">
            <div class="drawing-tool-row">
                <label class="drawing-control-label" for="drawingColor">Brush color</label>
                <input type="color" id="drawingColor" value="#00d4ff" aria-label="Choose brush color">
                <div class="drawing-swatches" aria-label="Quick colors">
                    <button type="button" class="drawing-swatch" style="--swatch:#111827" aria-label="Use black" onclick="setDrawingColor('#111827')"></button>
                    <button type="button" class="drawing-swatch" style="--swatch:#ffffff" aria-label="Use white" onclick="setDrawingColor('#ffffff')"></button>
                    <button type="button" class="drawing-swatch" style="--swatch:#ff4d6d" aria-label="Use pink" onclick="setDrawingColor('#ff4d6d')"></button>
                    <button type="button" class="drawing-swatch" style="--swatch:#ffd166" aria-label="Use yellow" onclick="setDrawingColor('#ffd166')"></button>
                    <button type="button" class="drawing-swatch" style="--swatch:#06d6a0" aria-label="Use green" onclick="setDrawingColor('#06d6a0')"></button>
                    <button type="button" class="drawing-swatch" style="--swatch:#7b61ff" aria-label="Use purple" onclick="setDrawingColor('#7b61ff')"></button>
                </div>
            </div>
            <div class="drawing-tool-row drawing-settings">
                <label class="drawing-setting" for="brushStyle">Brush
                    <select id="brushStyle">
                        <option value="pen">Smooth pen</option>
                        <option value="marker">Soft marker</option>
                        <option value="glow">Neon glow</option>
                        <option value="dashed">Dashed line</option>
                        <option value="spray">Spray paint</option>
                    </select>
                </label>
                <label class="drawing-setting drawing-size-setting" for="brushSize">Size <span id="brushSizeValue">8</span>
                    <input type="range" id="brushSize" min="2" max="36" value="8" oninput="document.getElementById('brushSizeValue').textContent=this.value">
                </label>
                <button type="button" id="eraserBtn" class="drawing-action" aria-pressed="false" onclick="toggleEraser()">🧽 Eraser</button>
                <button type="button" class="drawing-action drawing-clear" onclick="clearCanvas()">↺ Clear drawing</button>
            </div>
            <div class="drawing-templates">
                <div class="drawing-section-heading">
                    <strong>Choose a background</strong>
                    <span id="templateCount"></span>
                </div>
                <div class="template-gallery" id="templateGrid" role="group" aria-label="Background image choices"></div>
            </div>
            <div class="drawing-stickers">
                <strong id="stickerHeading">Stickers</strong>
                <div class="sticker-tray" id="stickerTray" role="group" aria-labelledby="stickerHeading"></div>
                <p class="drawing-help" id="drawingStatus" aria-live="polite">Draw with your mouse or finger. Choose a sticker, then tap the canvas to place it.</p>
            </div>
        </section>
        <div class="drawing-stage" aria-label="Drawing canvas area">
            <img id="bgImage" src="" width="800" height="400" loading="lazy" decoding="async" alt="Selected drawing board background template" style="display: none;">
            <canvas id="drawCanvas" aria-label="Drawing canvas. Use a mouse or touchscreen to draw."></canvas>
        </div>
        <div class="drawing-download-row">
            <button type="button" onclick="downloadDrawing()" class="drawing-download">⬇️ Download drawing</button>
        </div>
    `;
    renderDrawingTemplates();
    renderDrawingStickers();
    setTimeout(initDrawingCanvas, 60);
}

function renderDrawingTemplates() {
    var grid = document.getElementById('templateGrid');
    var count = document.getElementById('templateCount');
    if (!grid) return;
    if (count) count.textContent = drawingTemplates.length + ' picture choices';

    var blank = document.createElement('button');
    blank.type = 'button';
    blank.className = 'template-option template-blank is-selected';
    blank.setAttribute('aria-label', 'Use a blank white canvas');
    blank.setAttribute('aria-pressed', 'true');
    blank.innerHTML = '<span aria-hidden="true">＋</span><span>Blank</span>';
    blank.addEventListener('click', function () { changeBackground('none'); });
    grid.appendChild(blank);

    drawingTemplates.forEach(function (src, index) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'template-option';
        button.setAttribute('aria-label', 'Use background picture ' + (index + 1));
        button.setAttribute('aria-pressed', 'false');
        var image = document.createElement('img');
        image.src = src;
        image.alt = '';
        image.width = 88;
        image.height = 56;
        image.loading = 'lazy';
        image.decoding = 'async';
        image.addEventListener('error', function () {
            button.disabled = true;
            button.title = 'This picture could not be loaded';
            button.classList.add('template-unavailable');
        });
        var label = document.createElement('span');
        label.textContent = 'Picture ' + (index + 1);
        button.appendChild(image);
        button.appendChild(label);
        button.addEventListener('click', function () { changeBackground(src); });
        grid.appendChild(button);
    });
}

function renderDrawingStickers() {
    var tray = document.getElementById('stickerTray');
    if (!tray) return;
    var stickers = [
        ['⭐', 'Star'], ['❤️', 'Heart'], ['🌈', 'Rainbow'], ['🌸', 'Blossom'], ['🦋', 'Butterfly'],
        ['☀️', 'Sun'], ['🌙', 'Moon'], ['☁️', 'Cloud'], ['🌳', 'Tree'], ['🐱', 'Cat'],
        ['🐶', 'Dog'], ['🐰', 'Rabbit'], ['🎈', 'Balloon'], ['🎨', 'Art palette'], ['🎀', 'Bow'],
        ['🍓', 'Strawberry'], ['🍀', 'Clover'], ['⚡', 'Lightning'], ['👑', 'Crown'], ['💖', 'Sparkling heart'],
        ['🌼', 'Daisy'], ['🐻', 'Bear'], ['🧁', 'Cupcake'], ['🚀', 'Rocket'], ['🎵', 'Music note']
    ];
    stickers.forEach(function (item) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'sticker-button';
        button.textContent = item[0];
        button.title = item[1];
        button.setAttribute('aria-label', 'Choose ' + item[1] + ' sticker');
        button.setAttribute('aria-pressed', 'false');
        button.addEventListener('click', function () { selectDrawingSticker(item[0], button); });
        tray.appendChild(button);
    });
}

function selectDrawingSticker(sticker, button) {
    var wasSelected = activeSticker === sticker;
    activeSticker = wasSelected ? null : sticker;
    document.querySelectorAll('.sticker-button').forEach(function (item) {
        var selected = item === button && !wasSelected;
        item.classList.toggle('is-selected', selected);
        item.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    var status = document.getElementById('drawingStatus');
    if (status) status.textContent = activeSticker ? 'Sticker selected — tap or click anywhere on the canvas to place it.' : 'Draw with your mouse or finger. Choose a sticker, then tap the canvas to place it.';
}

function changeBackground(imageName) {
    var bgImg = document.getElementById('bgImage');
    var status = document.getElementById('drawingStatus');
    var buttons = document.querySelectorAll('.template-option');
    buttons.forEach(function (button) {
        var selected = imageName === 'none' ? button.classList.contains('template-blank') : button.getAttribute('aria-label') === 'Use background picture ' + (drawingTemplates.indexOf(imageName) + 1);
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    if (imageName === 'none') {
        bgImg.removeAttribute('src');
        bgImg.style.display = 'none';
        if (status && !activeSticker) status.textContent = 'Blank canvas selected. Draw with your mouse or finger, or add a sticker.';
        return;
    }
    bgImg.onload = function () { bgImg.style.display = 'block'; };
    bgImg.onerror = function () {
        bgImg.style.display = 'none';
        if (status) status.textContent = 'That background could not be loaded. Please choose another picture.';
    };
    bgImg.src = imageName;
    if (status && !activeSticker) status.textContent = 'Background selected. Start drawing or add stickers.';
}

function setDrawingColor(color) {
    var colorInput = document.getElementById('drawingColor');
    if (colorInput) colorInput.value = color;
}

function initDrawingCanvas() {
    var canvas = document.getElementById('drawCanvas');
    if (!canvas) return;
    var rect = canvas.getBoundingClientRect();
    var pixelRatio = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.round(rect.width * pixelRatio);
    canvas.height = Math.round(rect.height * pixelRatio);
    var ctx = canvas.getContext('2d');
    ctx.scale(pixelRatio, pixelRatio);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    var drawing = false;
    var lastPoint = null;
    canvas.addEventListener('pointerdown', function (event) {
        event.preventDefault();
        var point = getCanvasPoint(event, canvas);
        if (activeSticker) {
            stampDrawingSticker(ctx, activeSticker, point.x, point.y);
            activeSticker = null;
            document.querySelectorAll('.sticker-button').forEach(function (button) {
                button.classList.remove('is-selected');
                button.setAttribute('aria-pressed', 'false');
            });
            var status = document.getElementById('drawingStatus');
            if (status) status.textContent = 'Sticker added. Keep drawing or choose another sticker.';
            return;
        }
        drawing = true;
        lastPoint = point;
        if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
        drawBrushMark(ctx, point, point);
    });
    canvas.addEventListener('pointermove', function (event) {
        if (!drawing) return;
        event.preventDefault();
        var point = getCanvasPoint(event, canvas);
        drawBrushMark(ctx, lastPoint, point);
        lastPoint = point;
    });
    function stopDrawing() { drawing = false; lastPoint = null; }
    canvas.addEventListener('pointerup', stopDrawing);
    canvas.addEventListener('pointercancel', stopDrawing);
    canvas.addEventListener('lostpointercapture', stopDrawing);
}

function getCanvasPoint(event, canvas) {
    var rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

function drawBrushMark(ctx, from, to) {
    var color = document.getElementById('drawingColor').value;
    var size = Number(document.getElementById('brushSize').value) || 8;
    var style = isEraser ? 'pen' : document.getElementById('brushStyle').value;
    ctx.save();
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = isEraser ? size * 2 : size;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (style === 'marker') { ctx.globalAlpha = 0.32; ctx.lineWidth = size * 2; ctx.lineCap = 'square'; }
    if (style === 'glow') { ctx.shadowColor = color; ctx.shadowBlur = size * 1.8; }
    if (style === 'dashed') ctx.setLineDash([size * 2.2, size * 1.4]);
    if (style === 'spray') {
        var radius = size * 1.8;
        for (var i = 0; i < 24; i++) {
            var angle = Math.random() * Math.PI * 2;
            var distance = Math.random() * radius;
            ctx.beginPath();
            ctx.arc(to.x + Math.cos(angle) * distance, to.y + Math.sin(angle) * distance, Math.max(1, size / 8), 0, Math.PI * 2);
            ctx.fill();
        }
    } else {
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
    }
    ctx.restore();
}

function stampDrawingSticker(ctx, sticker, x, y) {
    var size = Number(document.getElementById('brushSize').value) || 8;
    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = Math.max(32, size * 4.5) + 'px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    ctx.fillText(sticker, x, y);
    ctx.restore();
}

function toggleEraser() {
    isEraser = !isEraser;
    var button = document.getElementById('eraserBtn');
    if (button) {
        button.classList.toggle('is-active', isEraser);
        button.setAttribute('aria-pressed', isEraser ? 'true' : 'false');
        button.textContent = isEraser ? '✏️ Pen' : '🧽 Eraser';
    }
    var status = document.getElementById('drawingStatus');
    if (status) status.textContent = isEraser ? 'Eraser selected — drag over your drawing to erase.' : 'Pen selected — choose a brush and color to draw.';
}

function clearCanvas() {
    var canvas = document.getElementById('drawCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
    activeSticker = null;
    document.querySelectorAll('.sticker-button').forEach(function (button) {
        button.classList.remove('is-selected');
        button.setAttribute('aria-pressed', 'false');
    });
    var status = document.getElementById('drawingStatus');
    if (status) status.textContent = 'Drawing cleared. Your selected background stays in place.';
}

function downloadDrawing() {
    var artCanvas = document.getElementById('drawCanvas');
    if (!artCanvas) return;
    var exportCanvas = document.createElement('canvas');
    exportCanvas.width = artCanvas.width;
    exportCanvas.height = artCanvas.height;
    var ctx = exportCanvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    var bg = document.getElementById('bgImage');
    if (bg && bg.complete && bg.naturalWidth > 0) {
        var scale = Math.min(exportCanvas.width / bg.naturalWidth, exportCanvas.height / bg.naturalHeight);
        var width = bg.naturalWidth * scale;
        var height = bg.naturalHeight * scale;
        ctx.drawImage(bg, (exportCanvas.width - width) / 2, (exportCanvas.height - height) / 2, width, height);
    }
    ctx.drawImage(artCanvas, 0, 0);
    var link = document.createElement('a');
    link.download = 'AIFreeKit-Drawing.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
}

console.log('AIFreeKit ready!');
