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
const sandboxSaveBtn = document.getElementById('sandbox-save-btn');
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

// Claves de almacenamiento local
const HISTORY_STORAGE_KEY = 'passwordGenerator_history_v1';
const SETTINGS_STORAGE_KEY = 'passwordGenerator_settings_v1';
const LANG_STORAGE_KEY = 'passwordGenerator_lang_v1';

// Diccionario ES / EN
const TRANSLATIONS = {
    es: {
        pageTitle: 'Suite de Seguridad y Auditoría de Credenciales',
        langFlag: '🇪🇸',
        langCode: 'ES',
        themeDark: 'Modo Oscuro',
        themeLight: 'Modo Claro',
        auditTitle: 'Auditoría de Métricas',
        auditLength: 'Longitud (L):',
        auditDiversity: 'Diversidad tipos:',
        auditHomogeneity: 'Mezcla Homogénea:',
        auditClassification: 'Clasificación:',
        classificationNone: 'Ninguna',
        classificationEmpty: 'Vacía',
        classificationInsecure: 'Insegura',
        classificationWeak: 'Débil',
        classificationGood: 'Buena',
        classificationExcellent: 'Excelente',
        ptsSuffix: 'pts',
        statGenerated: 'Generadas',
        statStrength: 'Fuerza',
        tabGenerator: 'Generador',
        tabHistory: 'Historial',
        generatorHeading: 'Generación de Claves Seguras',
        clickToGenerate: 'Haz clic en Generar',
        selectOption: 'Selecciona una opción',
        copyTitle: 'Copiar al portapapeles',
        noteItemTitle: 'Nota / Cuenta',
        notePlaceholder: 'Ej.: correo principal, banco, GitHub...',
        copyItemTitle: 'Copiar',
        deleteItemTitle: 'Eliminar',
        lengthLabel: 'Longitud de caracteres (8-30):',
        optUppercase: 'Permitir letras mayúsculas (A-Z)',
        optLowercase: 'Permitir letras minúsculas (a-z)',
        optNumbers: 'Permitir caracteres numéricos (0-9)',
        optSymbols: 'Permitir símbolos especiales (!@#$)',
        generateBtn: 'Generar contraseña',
        historyHeading: 'Historial de Registros',
        clearAllBtn: 'Vaciar todo',
        emptyHistory: 'No se han generado credenciales en esta sesión.',
        sandboxTitle: 'Probador Manual (Sandbox)',
        sandboxPlaceholder: 'Escribe una contraseña...',
        sandboxSaveBtn: 'Guardar en historial',
        sandboxSaved: '✅ Guardada en historial',
        sandboxEmptyWarning: 'Escribe una contraseña primero',
        sandboxMinLengthWarning: 'Mínimo 8 caracteres',
        tipsTitle: 'Recomendación',
        tipsDefault: 'Introduce caracteres en el campo de pruebas para evaluar su fortaleza en tiempo real.',
        tipsExcellent: '✨ ¡Perfecta! Cumple con todos los estándares criptográficos modernos.',
        tipsImprove: '🔒 Intenta añadir más tipos de caracteres u optimizar la longitud.',
        modalConfirmTitle: 'Confirmación',
        modalClose: 'Cerrar',
        modalConfirm: 'Confirmar',
        duplicateTitle: 'Contraseña ya en el historial',
        duplicateDesc: 'Esta contraseña ya aparece registrada. ¿Quieres guardarla repetida de todos modos?',
        duplicateConfirm: 'Guardar repetida',
        deleteSingleTitle: '¿Eliminar credencial?',
        deleteSingleDesc: 'Esta contraseña será removida permanentemente del historial.',
        clearAllTitle: '¿Vaciar todo el historial?',
        clearAllDesc: 'Se borrarán de forma irreversible todos los registros acumulados.'
    },
    en: {
        pageTitle: 'Security & Credential Audit Suite',
        langFlag: '🇬🇧',
        langCode: 'EN',
        themeDark: 'Dark Mode',
        themeLight: 'Light Mode',
        auditTitle: 'Metrics Audit',
        auditLength: 'Length (L):',
        auditDiversity: 'Char diversity:',
        auditHomogeneity: 'Even Mix:',
        auditClassification: 'Rating:',
        classificationNone: 'None',
        classificationEmpty: 'Empty',
        classificationInsecure: 'Insecure',
        classificationWeak: 'Weak',
        classificationGood: 'Good',
        classificationExcellent: 'Excellent',
        ptsSuffix: 'pts',
        statGenerated: 'Generated',
        statStrength: 'Strength',
        tabGenerator: 'Generator',
        tabHistory: 'History',
        generatorHeading: 'Secure Password Generation',
        clickToGenerate: 'Click Generate',
        selectOption: 'Select an option',
        copyTitle: 'Copy to clipboard',
        noteItemTitle: 'Note / Account',
        notePlaceholder: 'E.g.: primary email, bank, GitHub...',
        copyItemTitle: 'Copy',
        deleteItemTitle: 'Delete',
        lengthLabel: 'Character length (8-30):',
        optUppercase: 'Allow uppercase letters (A-Z)',
        optLowercase: 'Allow lowercase letters (a-z)',
        optNumbers: 'Allow numeric characters (0-9)',
        optSymbols: 'Allow special symbols (!@#$)',
        generateBtn: 'Generate password',
        historyHeading: 'Record History',
        clearAllBtn: 'Clear all',
        emptyHistory: 'No credentials have been generated in this session.',
        sandboxTitle: 'Manual Tester (Sandbox)',
        sandboxPlaceholder: 'Type a password...',
        sandboxSaveBtn: 'Save to history',
        sandboxSaved: '✅ Saved to history',
        sandboxEmptyWarning: 'Type a password first',
        sandboxMinLengthWarning: 'At least 8 characters',
        tipsTitle: 'Recommendation',
        tipsDefault: 'Type characters in the test field to evaluate its strength in real time.',
        tipsExcellent: '✨ Perfect! Meets modern cryptographic standards.',
        tipsImprove: '🔒 Try adding more character types or optimizing length.',
        modalConfirmTitle: 'Confirmation',
        modalClose: 'Close',
        modalConfirm: 'Confirm',
        duplicateTitle: 'Password already in history',
        duplicateDesc: 'This password is already in your history. Do you want to save a duplicate anyway?',
        duplicateConfirm: 'Save duplicate',
        deleteSingleTitle: 'Delete credential?',
        deleteSingleDesc: 'This password will be permanently removed from history.',
        clearAllTitle: 'Clear entire history?',
        clearAllDesc: 'All stored records will be permanently deleted.'
    }
};

const SANDBOX_MIN_LENGTH = 8;
const SANDBOX_MAX_LENGTH = 30;

let currentLang = loadLanguageFromStorage();
let lastGeneratedAnalysis = null;
let passwordHistory = loadHistoryFromStorage();
let expandedNoteIndex = null;
let pendingAction = null;
let sandboxFeedbackTimeout = null;

function loadLanguageFromStorage() {
    try {
        const saved = localStorage.getItem(LANG_STORAGE_KEY);
        return saved === 'en' ? 'en' : 'es';
    } catch {
        return 'es';
    }
}

function saveLanguageToStorage(lang) {
    try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
        // Ignorar si el almacenamiento está lleno o bloqueado
    }
}

function getClassificationLabel(key, lang = currentLang) {
    const dict = TRANSLATIONS[lang];
    const map = {
        none: dict.classificationNone,
        empty: dict.classificationEmpty,
        danger: dict.classificationInsecure,
        warn: dict.classificationWeak,
        good: dict.classificationGood,
        success: dict.classificationExcellent
    };
    return map[key] || dict.classificationNone;
}

function updateThemeButtonLabel() {
    const isLight = document.body.getAttribute('data-theme') === 'light';
    const themeIcon = document.getElementById('theme-icon');
    const themeText = document.getElementById('theme-text');
    const dict = TRANSLATIONS[currentLang];

    if (isLight) {
        themeIcon.textContent = '☀️';
        themeText.textContent = dict.themeLight;
    } else {
        themeIcon.textContent = '🌙';
        themeText.textContent = dict.themeDark;
    }
}

function updateSandboxFeedback() {
    const currentVal = sandboxInput.value;
    const analysis = analyzePasswordExtended(currentVal);
    const dict = TRANSLATIONS[currentLang];

    sandboxBar.style.width = analysis.total + '%';
    sandboxBar.style.backgroundColor = analysis.hexColor;

    if (analysis.total === 0) tipsContainer.textContent = dict.tipsDefault;
    else if (analysis.ratingKey === 'success') tipsContainer.textContent = dict.tipsExcellent;
    else tipsContainer.textContent = dict.tipsImprove;
}

function applyLanguage() {
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    document.getElementById('lang-flag').textContent = dict.langFlag;
    document.getElementById('lang-text').textContent = dict.langCode;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        if (el.id === 'sandbox-save-btn' && sandboxFeedbackTimeout !== null) return;
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) el.placeholder = dict[key];
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (dict[key] !== undefined) el.title = dict[key];
    });

    updateThemeButtonLabel();

    if (passwordDisplay.dataset.state === 'empty') {
        passwordDisplay.textContent = dict.selectOption;
    } else if (passwordDisplay.dataset.state === 'initial') {
        passwordDisplay.textContent = dict.clickToGenerate;
    }

    if (lastGeneratedAnalysis) {
        auditLen.textContent = `${lastGeneratedAnalysis.lenScore} ${dict.ptsSuffix}`;
        auditDiv.textContent = `${lastGeneratedAnalysis.divScore} ${dict.ptsSuffix}`;
        auditHomo.textContent = `${lastGeneratedAnalysis.homoScore} ${dict.ptsSuffix}`;
        auditClassification.textContent = getClassificationLabel(lastGeneratedAnalysis.ratingKey);
        auditClassification.className = `audit-val ${lastGeneratedAnalysis.colorClass}`;
        statCurrentStrength.textContent = `${lastGeneratedAnalysis.total}%`;
    } else {
        auditClassification.textContent = dict.classificationNone;
    }

    updateSandboxFeedback();
    renderHistory();
}

function toggleLanguage() {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    saveLanguageToStorage(currentLang);
    applyLanguage();
}

// Lee, normaliza y valida el historial desde localStorage
function loadHistoryFromStorage() {
    try {
        const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed.map(item => ({
            password: String(item.password ?? ''),
            score: Number(item.score) || 0,
            note: typeof item.note === 'string' ? item.note : ''
        }));
    } catch {
        return [];
    }
}

// Guarda el array actual de contraseñas (incluidas sus notas) en localStorage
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
    if (currentTheme === 'light') {
        document.body.removeAttribute('data-theme');
    } else {
        document.body.setAttribute('data-theme', 'light');
    }
    updateThemeButtonLabel();
}

// Cambia la pestaña visible (Generador / Historial)
function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    if (typeof event !== 'undefined' && event && event.target) event.target.classList.add('active');
}

// Genera una contraseña garantizando al menos un carácter por cada opción marcada
function generatePassword() {
    const dict = TRANSLATIONS[currentLang];
    const length = normalizeLength(lengthInput.value);
    lengthInput.value = length;

    const selectedPools = [];
    if (uppercaseCheck.checked) selectedPools.push(uppercaseChars);
    if (lowercaseCheck.checked) selectedPools.push(lowercaseChars);
    if (numbersCheck.checked) selectedPools.push(numberChars);
    if (symbolsCheck.checked) selectedPools.push(symbolChars);

    if (selectedPools.length === 0) {
        passwordDisplay.dataset.state = 'empty';
        passwordDisplay.textContent = dict.selectOption;
        return;
    }

    const allowedChars = selectedPools.join('');
    const passwordChars = [];

    // 1. Asegura al menos un carácter de cada categoría seleccionada
    selectedPools.forEach(pool => {
        const randomIndex = Math.floor(Math.random() * pool.length);
        passwordChars.push(pool[randomIndex]);
    });

    // 2. Rellena el resto hasta alcanzar la longitud deseada
    while (passwordChars.length < length) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        passwordChars.push(allowedChars[randomIndex]);
    }

    // 3. Mezcla el resultado con Fisher-Yates para evitar posiciones fijas
    for (let i = passwordChars.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [passwordChars[i], passwordChars[j]] = [passwordChars[j], passwordChars[i]];
    }

    passwordDisplay.dataset.state = 'generated';
    passwordDisplay.textContent = passwordChars.join('');
}

// Evalúa la seguridad con heurísticas generales (sin listas de palabras)
function analyzePasswordExtended(password) {
    const length = password.length;
    if (length === 0) {
        return { total: 0, lenScore: 0, divScore: 0, homoScore: 0, ratingKey: 'empty', colorClass: 'danger', hexColor: '#ef4444' };
    }

    const spaceCount = (password.match(/\s/g) || []).length;
    const words = password.trim().split(/\s+/).filter(Boolean);
    const hasSentenceStructure = spaceCount >= 2 && words.length >= 3;
    const sentenceCaseMatches = (password.match(/(?:^|\s)[A-ZÁÉÍÓÚÜÑ][a-záéíóúüñ]{2,}/g) || []).length;
    const looksLikePhrase = hasSentenceStructure || (spaceCount >= 1 && sentenceCaseMatches >= 2);

    const uniqueCharsCount = new Set(password).size;
    const uniqueRatio = uniqueCharsCount / length;
    const hasLongRun = /(.)\1\1\1/.test(password);

    // Longitud: hasta 40 pts
    let lenScore = 0;
    if (length >= 8 && length <= 11) lenScore = 15;
    else if (length >= 12 && length <= 15) lenScore = 30;
    else if (length > 15) lenScore = 40;

    // Diversidad de tipos de caracteres: hasta 40 pts
    const hasUpper = /[A-ZÁÉÍÓÚÜÑ]/.test(password);
    const hasLower = /[a-záéíóúüñ]/.test(password);
    const hasNum = /[0-9]/.test(password);
    const hasSym = /[^A-Za-z0-9\s]/.test(password);

    const typesCount = [hasUpper, hasLower, hasNum, hasSym].filter(Boolean).length;
    let divScore = 0;
    if (typesCount === 1) divScore = 10;
    else if (typesCount === 2) divScore = 20;
    else if (typesCount === 3) divScore = 32;
    else if (typesCount === 4) divScore = 40;

    // Mezcla homogénea entre mitades: hasta 20 pts
    const halfIndex = Math.ceil(length / 2);
    const firstHalf = password.substring(0, halfIndex);
    const secondHalf = password.substring(halfIndex);

    const firstHalfTypes = [/[A-ZÁÉÍÓÚÜÑ]/.test(firstHalf), /[a-záéíóúüñ]/.test(firstHalf), /[0-9]/.test(firstHalf), /[^A-Za-z0-9\s]/.test(firstHalf)].filter(Boolean).length;
    const secondHalfTypes = [/[A-ZÁÉÍÓÚÜÑ]/.test(secondHalf), /[a-záéíóúüñ]/.test(secondHalf), /[0-9]/.test(secondHalf), /[^A-Za-z0-9\s]/.test(secondHalf)].filter(Boolean).length;

    let homoScore = 0;
    if (length >= 10 && firstHalfTypes >= 2 && secondHalfTypes >= 2) homoScore = 20;
    else if (length >= 8 && (firstHalfTypes >= 1 && secondHalfTypes >= 1) && typesCount >= 2) homoScore = 10;

    let total = lenScore + divScore + homoScore;

    // Penalizaciones estructurales generales
    if (hasLongRun) total -= 30;
    if (uniqueRatio < 0.55) total -= 20;
    else if (uniqueRatio < 0.7) total -= 10;

    if (looksLikePhrase) total -= 35;
    else if (spaceCount > 0) total -= 12;

    // Sin dígitos ni símbolos, no debería alcanzar calificación "Excelente"
    if (!hasNum && !hasSym) total = Math.min(total, 72);

    total = Math.max(Math.min(total, 100), length > 0 ? 10 : 0);

    let ratingKey = 'danger';
    let colorClass = 'danger';
    let hexColor = '#ef4444';
    if (total >= 35 && total <= 55) { ratingKey = 'warn'; colorClass = 'warn'; hexColor = '#f59e0b'; }
    else if (total > 55 && total <= 78) { ratingKey = 'good'; colorClass = 'warn'; hexColor = '#eab308'; }
    else if (total > 78) { ratingKey = 'success'; colorClass = 'success'; hexColor = '#10b981'; }

    return { total, lenScore, divScore, homoScore, ratingKey, colorClass, hexColor };
}

// Crea e inserta la barra de fortaleza degradada debajo del visor principal
const resultContainer = document.querySelector('.result-container');
const strengthContainer = document.createElement('div');
strengthContainer.className = 'strength-container';
const strengthBar = document.createElement('div');
strengthBar.className = 'strength-bar-gradient';
strengthContainer.appendChild(strengthBar);
resultContainer.parentNode.insertBefore(strengthContainer, resultContainer.nextSibling);

// Refleja un análisis en el panel izquierdo de auditoría y en la barra central
function applyAuditMetrics(analysis) {
    const dict = TRANSLATIONS[currentLang];
    lastGeneratedAnalysis = analysis;

    if (!analysis) {
        strengthBar.style.width = '0%';
        auditLen.textContent = `0 ${dict.ptsSuffix}`;
        auditDiv.textContent = `0 ${dict.ptsSuffix}`;
        auditHomo.textContent = `0 ${dict.ptsSuffix}`;
        auditClassification.textContent = dict.classificationNone;
        auditClassification.className = 'audit-val';
        statCurrentStrength.textContent = '0%';
        return;
    }

    strengthBar.style.width = analysis.total + '%';
    auditLen.textContent = `${analysis.lenScore} ${dict.ptsSuffix}`;
    auditDiv.textContent = `${analysis.divScore} ${dict.ptsSuffix}`;
    auditHomo.textContent = `${analysis.homoScore} ${dict.ptsSuffix}`;
    auditClassification.textContent = getClassificationLabel(analysis.ratingKey);
    auditClassification.className = `audit-val ${analysis.colorClass}`;
    statCurrentStrength.textContent = `${analysis.total}%`;
}

// Inserta una contraseña al inicio del historial, actualiza índices de notas y persiste
function insertHistoryEntry(password, score) {
    passwordHistory.unshift({ password, score, note: '' });
    if (expandedNoteIndex !== null) expandedNoteIndex += 1;
    saveHistoryToStorage();
    renderHistory();
    statGenerated.textContent = passwordHistory.length;
}

// Actualiza barra central, panel de auditoría, fuerza e historial
function updateMainStrengthAndMetrics() {
    const state = passwordDisplay.dataset.state || 'initial';
    const password = passwordDisplay.textContent;

    if (state !== 'generated' || password === '') {
        applyAuditMetrics(null);
        return;
    }

    const analysis = analyzePasswordExtended(password);
    applyAuditMetrics(analysis);

    if (passwordHistory.length === 0 || passwordHistory[0].password !== password) {
        insertHistoryEntry(password, analysis.total);
    }
}

function setSandboxButtonFeedback(message) {
    sandboxSaveBtn.textContent = message;
    clearTimeout(sandboxFeedbackTimeout);
    sandboxFeedbackTimeout = setTimeout(() => {
        sandboxFeedbackTimeout = null;
        sandboxSaveBtn.textContent = TRANSLATIONS[currentLang].sandboxSaveBtn;
    }, 1500);
}

function clampSandboxInputLength() {
    sandboxInput.maxLength = SANDBOX_MAX_LENGTH;
    if (sandboxInput.value.length > SANDBOX_MAX_LENGTH) {
        sandboxInput.value = sandboxInput.value.slice(0, SANDBOX_MAX_LENGTH);
    }
}

sandboxInput.addEventListener('input', () => {
    clampSandboxInputLength();
    updateSandboxFeedback();
});

sandboxSaveBtn.addEventListener('click', (event) => {
    event.preventDefault();
    clampSandboxInputLength();

    const dict = TRANSLATIONS[currentLang];
    const value = sandboxInput.value;

    if (!value || value.trim() === '') {
        setSandboxButtonFeedback(dict.sandboxEmptyWarning);
        return;
    }

    if (value.length < SANDBOX_MIN_LENGTH) {
        setSandboxButtonFeedback(dict.sandboxMinLengthWarning);
        return;
    }

    const analysis = analyzePasswordExtended(value);
    applyAuditMetrics(analysis);

    const alreadyExists = passwordHistory.some(item => item.password === value);
    if (alreadyExists) {
        openModal(dict.duplicateTitle, dict.duplicateDesc, () => {
            insertHistoryEntry(value, analysis.total);
            setSandboxButtonFeedback(dict.sandboxSaved);
        }, {
            confirmLabel: dict.duplicateConfirm,
            confirmColor: '#0284c7',
            previewText: value
        });
        return;
    }

    insertHistoryEntry(value, analysis.total);
    setSandboxButtonFeedback(dict.sandboxSaved);
});

// Abre o cierra el cuadro editable de nota en la entrada indicada
function toggleNotePanel(index) {
    expandedNoteIndex = expandedNoteIndex === index ? null : index;
    renderHistory();
    if (expandedNoteIndex !== null) {
        const textarea = historyContainer.querySelector(`textarea[data-note-index="${expandedNoteIndex}"]`);
        if (textarea) textarea.focus();
    }
}

// Dibuja la lista de contraseñas guardadas con botón y panel desplegable de notas
function renderHistory() {
    const dict = TRANSLATIONS[currentLang];

    if (passwordHistory.length === 0) {
        expandedNoteIndex = null;
        historyContainer.innerHTML = `<div class="empty-history">${dict.emptyHistory}</div>`;
        clearHistoryBtn.style.display = 'none';
        return;
    }

    clearHistoryBtn.style.display = 'block';
    historyContainer.innerHTML = '';

    passwordHistory.forEach((item, index) => {
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';

        const row = document.createElement('div');
        row.className = 'history-row';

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
        pwdText.textContent = item.password;
        pwdText.title = item.note ? `${item.password} — ${item.note}` : item.password;

        info.append(dot, pwdText);

        const actions = document.createElement('div');
        actions.className = 'history-actions';

        const isOpen = expandedNoteIndex === index;
        const noteBtn = document.createElement('button');
        noteBtn.className = 'icon-btn';
        if (item.note && item.note.trim() !== '') noteBtn.classList.add('has-note');
        if (isOpen) noteBtn.classList.add('active-note');
        noteBtn.textContent = '📝';
        noteBtn.title = item.note ? `${dict.noteItemTitle}: ${item.note}` : dict.noteItemTitle;
        noteBtn.addEventListener('click', () => toggleNotePanel(index));

        const copyActionBtn = document.createElement('button');
        copyActionBtn.className = 'icon-btn';
        copyActionBtn.textContent = '📋';
        copyActionBtn.title = dict.copyItemTitle;
        copyActionBtn.addEventListener('click', () => {
            copyDirect(passwordHistory[index].password, copyActionBtn);
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'icon-btn';
        deleteBtn.textContent = '🗑️';
        deleteBtn.title = dict.deleteItemTitle;
        deleteBtn.style.filter = 'grayscale(1) sepia(1) hue-rotate(-50deg) saturate(4)';
        deleteBtn.addEventListener('click', () => promptDeleteSingle(index));

        actions.append(noteBtn, copyActionBtn, deleteBtn);
        row.append(info, actions);
        historyItem.appendChild(row);

        if (isOpen) {
            const notePanel = document.createElement('div');
            notePanel.className = 'history-note-panel';

            const textarea = document.createElement('textarea');
            textarea.className = 'history-note-input';
            textarea.dataset.noteIndex = String(index);
            textarea.placeholder = dict.notePlaceholder;
            textarea.value = item.note || '';
            textarea.addEventListener('input', () => {
                passwordHistory[index].note = textarea.value;
                noteBtn.classList.toggle('has-note', textarea.value.trim() !== '');
                noteBtn.title = textarea.value.trim()
                    ? `${dict.noteItemTitle}: ${textarea.value.trim()}`
                    : dict.noteItemTitle;
                saveHistoryToStorage();
            });

            notePanel.appendChild(textarea);
            historyItem.appendChild(notePanel);
        }

        historyContainer.appendChild(historyItem);
    });
}

// Copia texto al portapapeles y muestra un breve feedback visual
function copyDirect(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        const icon = btn.textContent;
        btn.textContent = '✅';
        setTimeout(() => { btn.textContent = icon; }, 1500);
    });
}

// Funciones de apertura y cierre del modal de confirmación
function openModal(title, description, onConfirm, options = {}) {
    const dict = TRANSLATIONS[currentLang];
    modalTitle.textContent = title;
    modalDesc.textContent = description;
    modalCustomContent.innerHTML = '';

    if (options.previewText !== undefined) {
        const preview = document.createElement('div');
        preview.style.cssText = 'margin-top: 12px; padding: 10px 12px; border-radius: 8px; background: var(--bg-input); border: 1px solid var(--border-color); font-family: "SF Mono", Consolas, monospace; font-size: 0.9rem; color: #38bdf8; word-break: break-all;';
        preview.textContent = options.previewText;
        modalCustomContent.appendChild(preview);
    }

    modalConfirmAction.textContent = options.confirmLabel || dict.modalConfirm;
    modalConfirmAction.style.backgroundColor = options.confirmColor || '#ef4444';
    modalConfirmAction.style.display = 'inline-block';
    globalModal.classList.add('active');
    pendingAction = onConfirm;
}

function closeModal() {
    globalModal.classList.remove('active');
    pendingAction = null;
}

modalConfirmAction.addEventListener('click', () => {
    if (pendingAction) pendingAction();
    closeModal();
});

// Pide confirmación para borrar un registro concreto y actualiza localStorage
function promptDeleteSingle(index) {
    const dict = TRANSLATIONS[currentLang];
    openModal(dict.deleteSingleTitle, dict.deleteSingleDesc, () => {
        passwordHistory.splice(index, 1);
        if (expandedNoteIndex === index) expandedNoteIndex = null;
        else if (expandedNoteIndex !== null && expandedNoteIndex > index) expandedNoteIndex -= 1;
        saveHistoryToStorage();
        renderHistory();
        statGenerated.textContent = passwordHistory.length;
    });
}

// Pide confirmación para vaciar todo el historial y limpia localStorage
function promptClearAll() {
    const dict = TRANSLATIONS[currentLang];
    openModal(dict.clearAllTitle, dict.clearAllDesc, () => {
        passwordHistory = [];
        expandedNoteIndex = null;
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
    updateMainStrengthAndMetrics();
});
copyBtn.addEventListener('click', () => {
    if (passwordDisplay.dataset.state === 'generated') {
        copyDirect(passwordDisplay.textContent, copyBtn);
    }
});

// Inicializa ajustes, idioma, contador e historial en pantalla al cargar la página
passwordDisplay.dataset.state = 'initial';
clampSandboxInputLength();
loadSettingsFromStorage();
statGenerated.textContent = passwordHistory.length;
applyLanguage();