// Referencias a los elementos del generador e historial
const passwordDisplay = document.getElementById('password-display');
const copyBtn = document.getElementById('copy-btn');
const generateBtn = document.getElementById('generate-btn');
const lengthInput = document.getElementById('length');
const uppercaseCheck = document.getElementById('uppercase');
const lowercaseCheck = document.getElementById('lowercase');
const numbersCheck = document.getElementById('numbers');
const symbolsCheck = document.getElementById('symbols');
const historyContainer = document.getElementById('history-container');
const clearHistoryBtn = document.getElementById('clear-history-btn');

// Referencias a métricas y Sandbox
const auditLen = document.getElementById('audit-len');
const auditDiv = document.getElementById('audit-div');
const auditHomo = document.getElementById('audit-homo');
const auditClassification = document.getElementById('audit-classification');
const statGenerated = document.getElementById('stat-generated');
const statCurrentStrength = document.getElementById('stat-current-strength');
const sandboxInput = document.getElementById('sandbox-input');
const sandboxBar = document.getElementById('sandbox-bar');
const tipsContainer = document.getElementById('tips-container');

// Referencias al modal de confirmación
const globalModal = document.getElementById('global-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalCustomContent = document.getElementById('modal-custom-content');
const modalConfirmAction = document.getElementById('modal-confirm-action');

// Conjuntos de caracteres disponibles
const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const symbolChars = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

// Claves de almacenamiento local para historial y preferencias del generador
const HISTORY_STORAGE_KEY = 'passwordGenerator_history_v1';
const SETTINGS_STORAGE_KEY = 'passwordGenerator_settings_v1';

// Estado inicial: recupera el historial guardado en localStorage
let passwordHistory = loadHistoryFromStorage();
let pendingAction = null;

// Lee y valida el historial desde localStorage
function loadHistoryFromStorage() {
    try {
        const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

// Guarda el array actual de contraseñas en localStorage
function saveHistoryToStorage() {
    try {
        localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(passwordHistory));
    } catch {
        // Ignorar si el almacenamiento está lleno o bloqueado
    }
}

// Normaliza la longitud dentro del rango permitido (8-30)
function normalizeLength(value) {
    const num = parseInt(value, 10);
    if (isNaN(num) || num < 8) return 8;
    if (num > 30) return 30;
    return num;
}

// Recupera y aplica los ajustes guardados (longitud y checkboxes)
function loadSettingsFromStorage() {
    try {
        const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
        if (!raw) return;
        const settings = JSON.parse(raw);
        if (!settings || typeof settings !== 'object') return;

        if (settings.length !== undefined) lengthInput.value = normalizeLength(settings.length);
        if (typeof settings.uppercase === 'boolean') uppercaseCheck.checked = settings.uppercase;
        if (typeof settings.lowercase === 'boolean') lowercaseCheck.checked = settings.lowercase;
        if (typeof settings.numbers === 'boolean') numbersCheck.checked = settings.numbers;
        if (typeof settings.symbols === 'boolean') symbolsCheck.checked = settings.symbols;
    } catch {
        // Ignorar si los datos guardados están corruptos
    }
}

// Guarda la configuración actual del generador en localStorage
function saveSettingsToStorage() {
    try {
        const settings = {
            length: normalizeLength(lengthInput.value),
            uppercase: uppercaseCheck.checked,
            lowercase: lowercaseCheck.checked,
            numbers: numbersCheck.checked,
            symbols: symbolsCheck.checked
        };
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
        // Ignorar si el almacenamiento está lleno o bloqueado
    }
}

// Alterna entre modo oscuro y modo claro cambiando el atributo data-theme
function toggleTheme() {
    const currentTheme = document.body.getAttribute('data-theme');
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');

    if (currentTheme === 'light') {
        document.body.removeAttribute('data-theme');
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Modo Oscuro';
    } else {
        document.body.setAttribute('data-theme', 'light');
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Modo Claro';
    }
}

// Cambia la pestaña visible (Generador / Historial)
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    if (event) event.target.classList.add('active');
}

// Genera una contraseña aleatoria según la longitud y casillas marcadas
function generatePassword() {
    const length = normalizeLength(lengthInput.value);
    lengthInput.value = length;

    let allowedChars = '';
    let password = '';

    if (uppercaseCheck.checked) allowedChars += uppercaseChars;
    if (lowercaseCheck.checked) allowedChars += lowercaseChars;
    if (numbersCheck.checked) allowedChars += numberChars;
    if (symbolsCheck.checked) allowedChars += symbolChars;

    if (allowedChars === '') { passwordDisplay.textContent = 'Selecciona una opción'; return; }

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }
    passwordDisplay.textContent = password;
}

// Evalúa la seguridad (longitud, diversidad, mezcla homogénea y secuencias comunes)
function analyzePasswordExtended(password) {
    const length = password.length;
    if (length === 0) return { total: 0, lenScore: 0, divScore: 0, homoScore: 0, text: 'Vacía', colorClass: 'danger', hexColor: '#ef4444' };

    const lowerPassword = password.toLowerCase();
    const commonSequences = ['1234', 'abcd', 'qwerty', 'asdf', 'zxcv', 'password', 'contraseña'];
    let hasPatternRisk = commonSequences.some(seq => lowerPassword.includes(seq)) || /(.)\1\1\1/.test(lowerPassword);

    // Longitud: hasta 40 pts
    let lenScore = 0;
    if (length >= 8 && length <= 11) lenScore = 15;
    else if (length >= 12 && length <= 15) lenScore = 30;
    else if (length > 15) lenScore = 40;

    // Diversidad de tipos de caracteres: hasta 40 pts
    let hasUpper = /[A-Z]/.test(password);
    let hasLower = /[a-z]/.test(password);
    let hasNum = /[0-9]/.test(password);
    let hasSym = /[^A-Za-z0-9]/.test(password);
    
    let typesCount = [hasUpper, hasLower, hasNum, hasSym].filter(Boolean).length;
    let divScore = 0;
    if (typesCount === 1) divScore = 10;
    else if (typesCount === 2) divScore = 20;
    else if (typesCount === 3) divScore = 32;
    else if (typesCount === 4) divScore = 40;

    // Mezcla homogénea entre primera y segunda mitad: hasta 20 pts
    const halfIndex = Math.ceil(length / 2);
    const firstHalf = password.substring(0, halfIndex);
    const secondHalf = password.substring(halfIndex);

    let firstHalfTypes = [/[A-Z]/.test(firstHalf), /[a-z]/.test(firstHalf), /[0-9]/.test(firstHalf), /[^A-Za-z0-9]/.test(firstHalf)].filter(Boolean).length;
    let secondHalfTypes = [/[A-Z]/.test(secondHalf), /[a-z]/.test(secondHalf), /[0-9]/.test(secondHalf), /[^A-Za-z0-9]/.test(secondHalf)].filter(Boolean).length;

    let homoScore = 0;
    if (length >= 10 && firstHalfTypes >= 2 && secondHalfTypes >= 2) homoScore = 20;
    else if (length >= 8 && (firstHalfTypes >= 1 && secondHalfTypes >= 1) && typesCount >= 2) homoScore = 10;

    // Penalización si detecta patrones predecibles o repeticiones
    let total = lenScore + divScore + homoScore;
    if (hasPatternRisk) total = Math.max(total - 35, 10);
    total = Math.min(total, 100);

    // Clasificación textual y color asociado
    let text = 'Insegura'; let colorClass = 'danger'; let hexColor = '#ef4444';
    if (total >= 35 && total <= 55) { text = 'Débil'; colorClass = 'warn'; hexColor = '#f59e0b'; }
    else if (total > 55 && total <= 78) { text = 'Buena'; colorClass = 'warn'; hexColor = '#eab308'; }
    else if (total > 78) { text = 'Excelente'; colorClass = 'success'; hexColor = '#10b981'; }

    return { total, lenScore, divScore, homoScore, text, colorClass, hexColor };
}

// Crea e inserta la barra de fortaleza degradada debajo del visor principal
const resultContainer = document.querySelector('.result-container');
const strengthContainer = document.createElement('div');
strengthContainer.className = 'strength-container';
const strengthBar = document.createElement('div');
strengthBar.className = 'strength-bar-gradient';
strengthContainer.appendChild(strengthBar);
resultContainer.parentNode.insertBefore(strengthContainer, resultContainer.nextSibling);

// Actualiza barra central, panel de auditoría, fuerza e historial
function updateMainStrengthAndMetrics() {
    const password = passwordDisplay.textContent;
    
    // Resetea los valores si no hay una contraseña válida generada
    if (password === 'Haz clic en Generar' || password === 'Selecciona una opción' || password === '') {
        strengthBar.style.width = '0%';
        auditLen.textContent = '0 pts'; auditDiv.textContent = '0 pts'; auditHomo.textContent = '0 pts';
        auditClassification.textContent = 'Ninguna'; auditClassification.className = 'audit-val';
        statCurrentStrength.textContent = '0%';
        return;
    }

    const analysis = analyzePasswordExtended(password);
    strengthBar.style.width = analysis.total + '%';

    auditLen.textContent = `${analysis.lenScore} pts`;
    auditDiv.textContent = `${analysis.divScore} pts`;
    auditHomo.textContent = `${analysis.homoScore} pts`;
    auditClassification.textContent = analysis.text;
    auditClassification.className = `audit-val ${analysis.colorClass}`;
    statCurrentStrength.textContent = `${analysis.total}%`;

    // Añade la clave al historial y persiste en localStorage si es nueva
    if (passwordHistory.length === 0 || passwordHistory[0].password !== password) {
        passwordHistory.unshift({ password, score: analysis.total });
        saveHistoryToStorage();
        renderHistory();
        statGenerated.textContent = passwordHistory.length;
    }
}

// Evalúa en tiempo real lo escrito en el Sandbox (barra sólida + recomendación)
sandboxInput.addEventListener('input', () => {
    const currentVal = sandboxInput.value;
    const analysis = analyzePasswordExtended(currentVal);
    sandboxBar.style.width = analysis.total + '%';
    sandboxBar.style.backgroundColor = analysis.hexColor;
    
    if (analysis.total === 0) tipsContainer.textContent = "Introduce caracteres en el campo de pruebas para evaluar su fortaleza en tiempo real.";
    else if (analysis.text === 'Excelente') tipsContainer.textContent = "✨ ¡Perfecta! Cumple con todos los estándares criptográficos modernos.";
    else tipsContainer.textContent = "🔒 Intenta añadir más tipos de caracteres u optimizar la longitud.";
});

// Dibuja la lista de contraseñas guardadas en la pestaña Historial
function renderHistory() {
    if (passwordHistory.length === 0) {
        historyContainer.innerHTML = '<div class="empty-history">No se han generado credenciales en esta sesión.</div>';
        clearHistoryBtn.style.display = 'none';
        return;
    }

    clearHistoryBtn.style.display = 'block';
    historyContainer.innerHTML = '';

    passwordHistory.forEach((item, index) => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';

        const info = document.createElement('div');
        info.className = 'history-info';

        const dot = document.createElement('div');
        dot.className = 'status-dot';
        let dotColor = '#ef4444';
        if (item.score > 35 && item.score <= 78) dotColor = '#eab308';
        if (item.score > 78) dotColor = '#10b981';
        dot.style.backgroundColor = dotColor;

        const pwdText = document.createElement('span');
        pwdText.className = 'pwd-text';
        pwdText.textContent = item.password; // Seguro ante <, >, " y '
        pwdText.title = item.password;

        info.append(dot, pwdText);

        const actions = document.createElement('div');
        actions.className = 'history-actions';

        const copyActionBtn = document.createElement('button');
        copyActionBtn.className = 'icon-btn';
        copyActionBtn.textContent = '📋';
        copyActionBtn.title = 'Copiar';
        copyActionBtn.addEventListener('click', () => {
            copyDirect(passwordHistory[index].password, copyActionBtn);
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'icon-btn';
        deleteBtn.textContent = '🗑️';
        deleteBtn.title = 'Eliminar';
        deleteBtn.style.filter = 'grayscale(1) sepia(1) hue-rotate(-50deg) saturate(4)';
        deleteBtn.addEventListener('click', () => promptDeleteSingle(index));

        actions.append(copyActionBtn, deleteBtn);
        historyItem.append(info, actions);
        historyContainer.appendChild(historyItem);
    });
}

// Copia texto al portapapeles y muestra un breve feedback visual
function copyDirect(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        const icon = btn.textContent; btn.textContent = '✅';
        setTimeout(() => { btn.textContent = icon; }, 1500);
    });
}

// Funciones de apertura y cierre del modal de confirmación
function openModal(title, description, onConfirm) {
    modalTitle.textContent = title; 
    modalDesc.textContent = description;
    modalCustomContent.innerHTML = "";
    modalConfirmAction.style.display = 'inline-block';
    globalModal.classList.add('active'); 
    pendingAction = onConfirm;
}

function closeModal() { globalModal.classList.remove('active'); pendingAction = null; }
modalConfirmAction.addEventListener('click', () => { if (pendingAction) pendingAction(); closeModal(); });

// Pide confirmación para borrar un registro concreto y actualiza localStorage
function promptDeleteSingle(index) {
    openModal('¿Eliminar credencial?', 'Esta contraseña será removida permanentemente del historial.', () => {
        passwordHistory.splice(index, 1); 
        saveHistoryToStorage();
        renderHistory(); 
        statGenerated.textContent = passwordHistory.length;
    });
}

// Pide confirmación para vaciar todo el historial y limpia localStorage
function promptClearAll() {
    openModal('¿Vaciar todo el historial?', 'Se borrarán de forma irreversible todos los registros acumulados.', () => {
        passwordHistory = []; 
        saveHistoryToStorage();
        renderHistory(); 
        statGenerated.textContent = 0;
    });
}

// Guarda automáticamente cualquier cambio en los ajustes del generador
[uppercaseCheck, lowercaseCheck, numbersCheck, symbolsCheck].forEach(checkbox => {
    checkbox.addEventListener('change', saveSettingsToStorage);
});
lengthInput.addEventListener('change', () => {
    lengthInput.value = normalizeLength(lengthInput.value);
    saveSettingsToStorage();
});

// Eventos principales de los botones Generar y Copiar
generateBtn.addEventListener('click', () => {
    saveSettingsToStorage();
    generatePassword();
    setTimeout(updateMainStrengthAndMetrics, 50);
});
copyBtn.addEventListener('click', () => copyDirect(passwordDisplay.textContent, copyBtn));

// Inicializa ajustes, contador e historial en pantalla al cargar la página
loadSettingsFromStorage();
statGenerated.textContent = passwordHistory.length;
renderHistory();