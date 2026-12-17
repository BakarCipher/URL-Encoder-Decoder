/**
 * BAKAR_CIPHER URL TOOL - Main Application Logic
 * Author: Malik Abubakar Ali
 * Date: 2026
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const inputText = document.getElementById('input-text');
  const outputText = document.getElementById('output-text');
  
  const modeEncodeBtn = document.getElementById('mode-encode-btn');
  const modeDecodeBtn = document.getElementById('mode-decode-btn');
  const liveModeCheckbox = document.getElementById('live-mode-checkbox');
  
  const inputClearBtn = document.getElementById('input-clear-btn');
  const outputCopyBtn = document.getElementById('output-copy-btn');
  
  const inputCharCount = document.getElementById('input-char-count');
  const inputLineCount = document.getElementById('input-line-count');
  const outputCharCount = document.getElementById('output-char-count');
  const outputLineCount = document.getElementById('output-line-count');
  
  const encodeBtn = document.getElementById('encode-btn');
  const decodeBtn = document.getElementById('decode-btn');
  const swapBtn = document.getElementById('swap-btn');
  const clearBtn = document.getElementById('clear-btn');
  const copyBtn = document.getElementById('copy-btn');
  
  const themeToggle = document.getElementById('theme-toggle');
  const statusDisplay = document.getElementById('status-display');
  const statusDot = document.querySelector('.status-dot');
  
  const errorConsole = document.getElementById('error-console');
  const errorMsgBody = document.getElementById('error-msg-body');
  const toastStack = document.getElementById('toast-stack');
  const outputSecurityBadge = document.getElementById('output-security-badge');
  const matrixCanvas = document.getElementById('matrix-canvas');

  // --- App State ---
  let appState = {
    mode: 'encode', // 'encode' | 'decode'
    liveConversion: true,
    theme: 'dark', // 'dark' | 'light'
  };

  // --- Initialize Theme ---
  const savedTheme = localStorage.getItem('bakar_cipher_theme');
  if (savedTheme) {
    appState.theme = savedTheme;
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    appState.theme = 'light';
  }
  
  if (appState.theme === 'light') {
    document.body.classList.add('light-theme');
  }
  
  // Set initial mode state on body element
  document.body.setAttribute('data-current-mode', appState.mode);

  // --- Toast Manager ---
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    // Create inner icons using SVG
    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 6 9 17l-5-5"></path>
        </svg>
      `;
    } else if (type === 'error') {
      iconSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="m15 9-6 6M9 9l6 6"></path>
        </svg>
      `;
    } else {
      iconSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 8v4M12 16h.01"></path>
        </svg>
      `;
    }

    toast.innerHTML = `
      <span class="toast-icon">${iconSvg}</span>
      <span class="toast-message">${message}</span>
    `;
    
    toastStack.appendChild(toast);
    
    // Auto remove toast
    setTimeout(() => {
      toast.classList.add('toast-fade-out');
      toast.addEventListener('transitionend', () => {
        toast.remove();
      });
    }, 3000);
  }

  // --- Character and Line Counter Helper ---
  function updateCounters(textarea, charCounter, lineCounter) {
    const text = textarea.value;
    charCounter.textContent = text.length;
    
    const lines = text ? text.split('\n').length : 0;
    lineCounter.textContent = lines;
  }

  // --- Error Display Actions ---
  function showDecodeError(message) {
    errorMsgBody.textContent = `[!] EXCEPTION DETECTED: ${message}`;
    errorConsole.classList.add('visible');
    statusDisplay.textContent = 'SYS_STATUS: EXCEPTION_DETECTED';
    statusDot.classList.add('warning');
    statusDot.classList.add('blinking');
  }

  function clearDecodeError() {
    errorConsole.classList.remove('visible');
    statusDisplay.textContent = 'SECURE_CONNECTION // ACTIVE';
    statusDot.classList.remove('warning');
    statusDot.classList.remove('blinking');
  }

  // --- Core Processing Functions ---
  function performConversion() {
    const input = inputText.value;
    
    if (!input) {
      outputText.value = '';
      updateCounters(outputText, outputCharCount, outputLineCount);
      clearDecodeError();
      return;
    }

    if (appState.mode === 'encode') {
      try {
        const encoded = encodeURIComponent(input);
        outputText.value = encoded;
        clearDecodeError();
      } catch (err) {
        showDecodeError(err.message);
        outputText.value = '';
      }
    } else {
      try {
        // Validation: Verify if there are raw percent symbols not followed by hex codes
        // JavaScript's decodeURIComponent throws URIError on bad percent characters.
        // We will catch it.
        const decoded = decodeURIComponent(input);
        outputText.value = decoded;
        clearDecodeError();
      } catch (err) {
        let hint = err.message;
        if (input.match(/%[^0-9a-fA-F]/g) || input.match(/%[0-9a-fA-F](?![0-9a-fA-F])/g) || input.endsWith('%')) {
          hint += ' (Invalid or incomplete percent-encoded sequence found)';
        }
        showDecodeError(hint);
        outputText.value = '';
      }
    }
    
    updateCounters(outputText, outputCharCount, outputLineCount);
  }

  function handleInputTextChange() {
    updateCounters(inputText, inputCharCount, inputLineCount);
    if (appState.liveConversion) {
      performConversion();
    }
  }

  // --- App Control Settings ---
  function setMode(newMode) {
    if (appState.mode === newMode) return;
    
    appState.mode = newMode;
    document.body.setAttribute('data-current-mode', newMode);
    
    if (newMode === 'encode') {
      modeEncodeBtn.classList.add('active');
      modeDecodeBtn.classList.remove('active');
      outputSecurityBadge.textContent = 'ENCODED';
      outputSecurityBadge.style.color = 'var(--accent-cyan)';
      outputSecurityBadge.style.borderColor = 'rgba(0, 240, 255, 0.15)';
      outputSecurityBadge.style.background = 'rgba(0, 240, 255, 0.08)';
    } else {
      modeEncodeBtn.classList.remove('active');
      modeDecodeBtn.classList.add('active');
      outputSecurityBadge.textContent = 'DECODED';
      outputSecurityBadge.style.color = 'var(--accent-pink)';
      outputSecurityBadge.style.borderColor = 'rgba(255, 0, 127, 0.15)';
      outputSecurityBadge.style.background = 'rgba(255, 0, 127, 0.08)';
    }
    
    clearDecodeError();
    performConversion();
  }

  function swapStreams() {
    const inputVal = inputText.value;
    const outputVal = outputText.value;
    
    if (!inputVal && !outputVal) {
      showToast('No data to swap.', 'warning');
      return;
    }
    
    // Load output value as new input
    inputText.value = outputVal;
    
    // Switch Mode
    const targetMode = appState.mode === 'encode' ? 'decode' : 'encode';
    setMode(targetMode);
    
    // In case live mode is off, manually trigger once
    performConversion();
    
    updateCounters(inputText, inputCharCount, inputLineCount);
    updateCounters(outputText, outputCharCount, outputLineCount);
    
    showToast('Streams swapped and mode switched.');
  }

  function clearAllFields() {
    inputText.value = '';
    outputText.value = '';
    
    updateCounters(inputText, inputCharCount, inputLineCount);
    updateCounters(outputText, outputCharCount, outputLineCount);
    clearDecodeError();
    inputText.focus();
    
    showToast('All fields cleared.');
  }

  function copyToClipboard() {
    const text = outputText.value;
    if (!text) {
      showToast('Output is empty. Nothing to copy.', 'warning');
      return;
    }
    
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text)
        .then(() => {
          showToast('Data copied to system clipboard.');
        })
        .catch(() => {
          fallbackCopyToClipboard(text);
        });
    } else {
      fallbackCopyToClipboard(text);
    }
  }

  function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      document.execCommand('copy');
      showToast('Data copied to system clipboard.');
    } catch (err) {
      showToast('Clipboard copy failed. Please copy manually.', 'error');
    }
    
    document.body.removeChild(textArea);
  }

  // --- Event Listeners ---
  inputText.addEventListener('input', handleInputTextChange);
  
  modeEncodeBtn.addEventListener('click', () => setMode('encode'));
  modeDecodeBtn.addEventListener('click', () => setMode('decode'));
  
  liveModeCheckbox.addEventListener('change', (e) => {
    appState.liveConversion = e.target.checked;
    if (appState.liveConversion) {
      performConversion();
    }
  });

  inputClearBtn.addEventListener('click', () => {
    inputText.value = '';
    updateCounters(inputText, inputCharCount, inputLineCount);
    if (appState.liveConversion) {
      performConversion();
    } else {
      outputText.value = '';
      updateCounters(outputText, outputCharCount, outputLineCount);
    }
    clearDecodeError();
    inputText.focus();
  });

  outputCopyBtn.addEventListener('click', copyToClipboard);
  copyBtn.addEventListener('click', copyToClipboard);

  encodeBtn.addEventListener('click', () => {
    if (appState.mode !== 'encode') {
      setMode('encode');
    } else {
      performConversion();
    }
  });

  decodeBtn.addEventListener('click', () => {
    if (appState.mode !== 'decode') {
      setMode('decode');
    } else {
      performConversion();
    }
  });

  swapBtn.addEventListener('click', swapStreams);
  clearBtn.addEventListener('click', clearAllFields);

  // --- Theme Switcher Logic ---
  themeToggle.addEventListener('click', () => {
    if (appState.theme === 'dark') {
      appState.theme = 'light';
      document.body.classList.add('light-theme');
    } else {
      appState.theme = 'dark';
      document.body.classList.remove('light-theme');
    }
    localStorage.setItem('bakar_cipher_theme', appState.theme);
    showToast(`Theme switched to ${appState.theme.toUpperCase()} mode.`);
  });

  // --- Performance-Optimized Canvas Matrix Animation ---
  const ctx = matrixCanvas.getContext('2d');
  
  let animationFrameId;
  let cols = 0;
  let yPos = [];
  
  // Custom tech & URL characters for rain drops
  const matrixChars = '01%&=?/+-xabcdefXABCDEF'.split('');
  
  function resizeCanvas() {
    matrixCanvas.width = window.innerWidth;
    matrixCanvas.height = window.innerHeight;
    
    // Columns spacing
    cols = Math.floor(matrixCanvas.width / 20) + 1;
    
    // Maintain or reset y-positions list
    const oldYPos = [...yPos];
    yPos = Array(cols).fill(0).map((_, idx) => {
      return oldYPos[idx] !== undefined ? oldYPos[idx] : Math.random() * -500;
    });
  }

  let lastTime = 0;
  const fpsInterval = 1000 / 30; // Caps animation loop at 30 FPS to preserve resources

  function drawMatrix(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const elapsed = timestamp - lastTime;
    
    animationFrameId = requestAnimationFrame(drawMatrix);
    
    if (elapsed > fpsInterval) {
      lastTime = timestamp - (elapsed % fpsInterval);
      
      // If we are in light theme, clear canvas completely and skip drawing rain drops
      if (appState.theme === 'light') {
        ctx.clearRect(0, 0, matrixCanvas.width, matrixCanvas.height);
        return;
      }
      
      // Fade trail effect
      ctx.fillStyle = 'rgba(6, 9, 19, 0.08)';
      ctx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
      
      // Select active accent color with low opacity for grid drops
      const activeColor = appState.mode === 'encode' 
        ? 'rgba(0, 240, 255, 0.12)'  // Cyber Cyan
        : 'rgba(255, 0, 127, 0.12)'; // Cyber Pink
      
      ctx.fillStyle = activeColor;
      ctx.font = '14px "Share Tech Mono"';
      
      for (let i = 0; i < cols; i++) {
        // Random char
        const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        const x = i * 20;
        const y = yPos[i];
        
        ctx.fillText(char, x, y);
        
        if (y > matrixCanvas.height + Math.random() * 10000) {
          yPos[i] = 0;
        } else {
          yPos[i] = y + 15;
        }
      }
    }
  }

  // Bind resize events
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  
  // Start animation loop
  animationFrameId = requestAnimationFrame(drawMatrix);

  // Stop drawing animation when tab is not focused/active
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      cancelAnimationFrame(animationFrameId);
    } else {
      animationFrameId = requestAnimationFrame(drawMatrix);
    }
  });
});
