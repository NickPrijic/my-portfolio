// SVG Icons (Windows 98 style)
const svgIcons = {
  folder: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 12V40H44V16H24L20 12H4Z" fill="#FFC400"/>
    <path d="M4 12H20L24 16H44V40H4V12Z" stroke="#996600" stroke-width="1"/>
    <path d="M4 12V40H44V16H24L20 12H4Z" fill="url(#folderGrad)"/>
    <defs><linearGradient id="folderGrad" x1="24" y1="12" x2="24" y2="40">
      <stop offset="0%" stop-color="#FFE57F"/><stop offset="100%" stop-color="#FFC400"/>
    </linearGradient></defs>
  </svg>`,

  github: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="40" height="40" rx="8" fill="#24292e"/>
    <path d="M24 12C17.4 12 12 17.4 12 24C12 29.3 15.4 33.8 20.2 35.4C20.8 35.5 21 35.1 21 34.8V32.3C17.4 33 16.7 30.5 16.7 30.5C16.2 29.2 15.4 28.8 15.4 28.8C14.3 28 15.5 28 15.5 28C16.7 28.1 17.3 29.3 17.3 29.3C18.4 31.1 20.2 30.6 21 30.3C21.1 29.5 21.4 28.9 21.8 28.6C19 28.3 16 27.1 16 22.5C16 21.3 16.4 20.3 17.3 19.5C17.2 19.2 16.7 18 17.4 16.5C17.4 16.5 18.4 16.2 21 17.7C21.9 17.4 22.9 17.3 24 17.3C25 17.3 26.1 17.4 27 17.7C29.6 16.2 30.6 16.5 30.6 16.5C31.3 18 30.8 19.2 30.7 19.5C31.5 20.3 32 21.3 32 22.5C32 27.1 29 28.3 26.2 28.6C26.7 29 27.1 29.8 27.1 31V34.8C27.1 35.1 27.3 35.5 27.9 35.4C32.6 33.8 36 29.3 36 24C36 17.4 30.6 12 24 12Z" fill="white"/>
  </svg>`,

  linkedin: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="40" height="40" rx="4" fill="#0077B5"/>
    <path d="M14 20H18V34H14V20Z" fill="white"/>
    <path d="M16 18C17.7 18 19 16.7 19 15C19 13.3 17.7 12 16 12C14.3 12 13 13.3 13 15C13 16.7 14.3 18 16 18Z" fill="white"/>
    <path d="M21 20H25V22C25.7 20.8 27.3 19.5 29.8 19.5C34.3 19.5 35 22.3 35 26V34H31V27C31 25 31 23 28.5 23C26 23 25.5 24.8 25.5 26.5V34H21V20Z" fill="white"/>
  </svg>`,

  twitter: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="40" height="40" rx="4" fill="#000000"/>
    <path d="M27.3 14H31.2L23.8 22.5L32.5 34H25.8L20.3 26.6L14 34H10.1L18 24.9L9.7 14H16.6L21.6 20.8L27.3 14ZM26 31.5H28L16.3 16.5H14.1L26 31.5Z" fill="white"/>
  </svg>`,

  myspace: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="40" height="40" rx="4" fill="#003399"/>
    <circle cx="24" cy="18" r="8" fill="white"/>
    <path d="M12 42C12 34 17 28 24 28C31 28 36 34 36 42" fill="white"/>
    <rect x="6" y="6" width="36" height="36" rx="2" stroke="#FF6600" stroke-width="2" fill="none"/>
  </svg>`,

  thoughts: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 8H40V40H8V8Z" fill="#FFFDE7"/>
    <path d="M8 8H40V40H8V8Z" stroke="#FBC02D" stroke-width="2"/>
    <rect x="10" y="8" width="2" height="32" fill="#FBC02D"/>
    <line x1="14" y1="14" x2="36" y2="14" stroke="#808080" stroke-width="1"/>
    <line x1="14" y1="20" x2="36" y2="20" stroke="#808080" stroke-width="1"/>
    <line x1="14" y1="26" x2="36" y2="26" stroke="#808080" stroke-width="1"/>
    <line x1="14" y1="32" x2="30" y2="32" stroke="#808080" stroke-width="1"/>
  </svg>`,

  // RollerCoaster Tycoon inspired icon (roller coaster track)
  rct: `<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="40" height="40" rx="4" fill="#2E7D32"/>
    <path d="M8 36 Q14 10 24 28 Q34 46 40 20" stroke="#F44336" stroke-width="3" fill="none"/>
    <path d="M8 36 Q14 10 24 28 Q34 46 40 20" stroke="#FFEB3B" stroke-width="1" fill="none" stroke-dasharray="4 2"/>
    <circle cx="12" cy="24" r="3" fill="#2196F3"/>
    <circle cx="24" cy="28" r="3" fill="#2196F3"/>
    <circle cx="36" cy="24" r="3" fill="#2196F3"/>
    <rect x="10" y="32" width="4" height="8" fill="#795548"/>
    <rect x="22" y="28" width="4" height="12" fill="#795548"/>
    <rect x="34" y="24" width="4" height="16" fill="#795548"/>
  </svg>`,

  // Windows 98 4-color flag logo for Start button
  windowsLogo: `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="6" height="6" fill="#FF0000"/>
    <rect x="9" y="1" width="6" height="6" fill="#00FF00"/>
    <rect x="1" y="9" width="6" height="6" fill="#0000FF"/>
    <rect x="9" y="9" width="6" height="6" fill="#FFFF00"/>
  </svg>`,

  // Quick Launch: Show Desktop icon
  showDesktop: `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="1" width="14" height="10" fill="#008080" stroke="#000" stroke-width="1"/>
    <rect x="3" y="3" width="4" height="3" fill="#C0C0C0" stroke="#000080" stroke-width="0.5"/>
    <rect x="5" y="11" width="6" height="4" fill="#C0C0C0" stroke="#808080" stroke-width="0.5"/>
  </svg>`,

  // Quick Launch: Internet Explorer icon
  internetExplorer: `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="8" cy="8" r="7" fill="#0078D7"/>
    <ellipse cx="8" cy="8" rx="6" ry="3" fill="none" stroke="white" stroke-width="1.5"/>
    <path d="M3 5 Q8 2 13 5" fill="none" stroke="#FFD700" stroke-width="1.5"/>
    <text x="8" y="11" text-anchor="middle" font-size="7" fill="white" font-weight="bold" font-family="Arial">e</text>
  </svg>`,

  // Quick Launch: Outlook Express icon (envelope)
  outlookExpress: `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="3" width="14" height="10" fill="#FFFFCC" stroke="#808080" stroke-width="1"/>
    <polygon points="1,3 8,9 15,3" fill="#000080"/>
    <line x1="1" y1="13" x2="6" y2="8" stroke="#808080" stroke-width="0.5"/>
    <line x1="15" y1="13" x2="10" y2="8" stroke="#808080" stroke-width="0.5"/>
  </svg>`,

  // System Tray: Volume icon
  volumeIcon: `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="2,6 5,6 9,3 9,13 5,10 2,10" fill="#000"/>
    <path d="M11,5 Q14,8 11,11" stroke="#000" fill="none" stroke-width="1.5"/>
    <path d="M12,3 Q16,8 12,13" stroke="#000" fill="none" stroke-width="1"/>
  </svg>`,

  // System Tray: Network icon (two computers)
  networkIcon: `<svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1" y="7" width="5" height="4" fill="#C0C0C0" stroke="#000" stroke-width="0.5"/>
    <rect x="10" y="7" width="5" height="4" fill="#C0C0C0" stroke="#000" stroke-width="0.5"/>
    <rect x="2" y="8" width="3" height="2" fill="#000080"/>
    <rect x="11" y="8" width="3" height="2" fill="#000080"/>
    <line x1="3.5" y1="7" x2="3.5" y2="4" stroke="#000" stroke-width="1"/>
    <line x1="12.5" y1="7" x2="12.5" y2="4" stroke="#000" stroke-width="1"/>
    <line x1="3.5" y1="4" x2="12.5" y2="4" stroke="#000" stroke-width="1"/>
    <rect x="1" y="11" width="5" height="2" fill="#C0C0C0" stroke="#808080" stroke-width="0.5"/>
    <rect x="10" y="11" width="5" height="2" fill="#C0C0C0" stroke="#808080" stroke-width="0.5"/>
  </svg>`
};

// PNG icon mapping for authentic Windows 98 icons
const pngIcons = {
  thoughts: 'assets/icons/windows98-icons/png/notepad-0.png',
  myspace: 'assets/icons/windows98-icons/png/user_card.png',
  rct: 'assets/icons/RCT.ico',
  starcraft: 'assets/icons/StarCraft.png',
  limewire: 'assets/icons/LimeWire.jpeg',
  github: 'assets/icons/windows98-icons/png/html-0.png',
  linkedin: 'assets/icons/windows98-icons/png/html-0.png',
  twitter: 'assets/icons/windows98-icons/png/html-0.png',
};

// Icon configuration
const icons = [
  { id: 'thoughts', type: 'folder', label: 'Thoughts', icon: 'thoughts' },
  { id: 'myspace', type: 'folder', label: 'MySpace', icon: 'myspace' },
  { id: 'rct', type: 'video-game', label: 'RollerCoaster Tycoon', icon: 'rct', video: 'assets/video/rct-loading.mp4' },
  { id: 'starcraft', type: 'video-game', label: 'StarCraft', icon: 'starcraft', video: 'assets/video/starcraft-loading.mp4' },
  { id: 'limewire', type: 'easter-egg', label: 'LimeWire', icon: 'limewire' },
  { id: 'linkedin', type: 'social', label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/nicholasprijic/', shortcut: true },
  { id: 'twitter', type: 'social', label: 'X', icon: 'twitter', url: 'https://x.com/NickPrijic', shortcut: true },
];

// State
const openWindows = new Map();
let currentMobileView = null;

// Mobile detection
function isMobile() {
  return window.innerWidth <= 768;
}

// Object dispatch pattern for icon handlers
const iconHandlers = {
  folder: (icon) => openFolderWindow(icon),
  social: (icon) => window.open(icon.url, '_blank', 'noopener'),
  game: (icon) => showGameLoadingScreen(icon),
  'video-game': (icon) => openRCTVideoWindow(icon),
  'easter-egg': () => launchLimeWireEasterEgg(),
};

// Game loading screen
function showGameLoadingScreen(icon) {
  // Create loading overlay
  const overlay = document.createElement('div');
  overlay.className = 'loading-overlay';
  // Use PNG icon if available, fallback to SVG
  const iconHtml = pngIcons[icon.icon]
    ? `<img src="${pngIcons[icon.icon]}" alt="${icon.label}" style="width: 48px; height: 48px;">`
    : svgIcons[icon.icon];
  overlay.innerHTML = `
    <div class="loading-dialog window">
      <div class="title-bar">
        <div class="title-bar-text">Loading ${icon.label}...</div>
      </div>
      <div class="window-body loading-body">
        <div class="loading-icon">${iconHtml}</div>
        <p class="loading-text">Loading ${icon.label}</p>
        <p class="loading-subtext">Please wait while the game initializes...</p>
        <div class="loading-progress">
          <div class="loading-progress-bar"></div>
        </div>
        <p class="loading-tip">Tip: This is a decorative loading screen!</p>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Animate progress bar
  const progressBar = overlay.querySelector('.loading-progress-bar');
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) {
      progress = 100;
      progressBar.style.width = '100%';
      clearInterval(interval);

      // Show completion message briefly, then close
      const loadingText = overlay.querySelector('.loading-text');
      const subtext = overlay.querySelector('.loading-subtext');
      loadingText.textContent = 'Game loaded!';
      subtext.textContent = 'Just kidding - this is just a portfolio :)';

      setTimeout(() => {
        overlay.classList.add('fade-out');
        setTimeout(() => overlay.remove(), 300);
      }, 1500);
    } else {
      progressBar.style.width = progress + '%';
    }
  }, 200);

  // Allow clicking overlay to close
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      clearInterval(interval);
      overlay.classList.add('fade-out');
      setTimeout(() => overlay.remove(), 300);
    }
  });
}

// RCT video loading screen
function openRCTVideoWindow(icon) {
  if (isMobile()) {
    openRCTMobileView(icon);
    return;
  }

  // If window already open, focus it
  if (openWindows.has(icon.id)) {
    openWindows.get(icon.id).focus();
    return;
  }

  const offset = (openWindows.size % 5) * 30;
  const iconSvg = svgIcons[icon.icon];
  const iconDataUri = iconSvg ? svgToDataUri(iconSvg) : (pngIcons[icon.icon] || null);

  const container = document.createElement('div');
  container.className = 'rct-video-container';
  container.innerHTML = `
    <video
      class="rct-video"
      preload="none"
      loop
      playsinline
      src="${icon.video}"
    ></video>
  `;

  const video = container.querySelector('video');

  const win = new WinBox({
    title: icon.label,
    icon: iconDataUri,
    width: Math.min(640, window.innerWidth - 40),
    height: Math.min(480, window.innerHeight - 80),
    x: 100 + offset,
    y: 50 + offset,
    class: ['window-98'],
    mount: container,
    onclose: function() {
      video.pause();
      video.removeAttribute('src');
      video.load();
      openWindows.delete(icon.id);
      updateTaskbar();
      return false;
    },
    onfocus: function() {
      updateTaskbar();
    }
  });

  openWindows.set(icon.id, win);
  updateTaskbar();

  // Play — user click satisfies autoplay policy
  startVideoFromTap(video, container);
}

// Called synchronously from the click/tap handler so mobile browsers treat
// play() as user-initiated. Unmuted, playsinline. If play() still rejects
// (iOS Low Power Mode, data saver, etc.) show a Win98 tap-to-play button.
function startVideoFromTap(video, container) {
  video.muted = false;
  video.playsInline = true;
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');
  video.volume = 0.08;
  const p = video.play();
  if (p && typeof p.catch === 'function') {
    p.catch(err => {
      console.warn('Video playback failed:', err);
      showTapToPlay(video, container);
    });
  }
}

function showTapToPlay(video, container) {
  if (container.querySelector('.video-tap-to-play')) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'video-tap-to-play';
  btn.textContent = '\u25B6 Tap to play';
  btn.addEventListener('click', () => {
    video.muted = false;
    video.play().then(() => btn.remove()).catch(err => {
      console.warn('Video playback failed again:', err);
    });
  });
  container.appendChild(btn);
}

function openRCTMobileView(icon) {
  const mobileView = document.getElementById('mobile-view');
  const mobileTitle = document.getElementById('mobile-title');
  const mobileContent = document.getElementById('mobile-content');

  mobileTitle.textContent = icon.label;
  currentMobileView = icon.id;

  mobileContent.innerHTML = `
    <div class="window-content rct-video-container">
      <video
        class="rct-video"
        preload="none"
        loop
        playsinline
        src="${icon.video}"
      ></video>
    </div>
  `;

  mobileView.classList.add('active', 'video-mode');

  const video = mobileContent.querySelector('video');
  startVideoFromTap(video, mobileContent.querySelector('.rct-video-container'));
}

// LimeWire easter egg - fake virus sequence
function launchLimeWireEasterEgg() {
  // Reduced motion: skip chaos
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    alert('Nice try! LimeWire is not available on this computer.');
    return;
  }

  // Mobile: phone takeover sequence
  if (isMobile()) {
    launchMobileVirusSequence();
    return;
  }

  const virusMessages = [
    { title: 'Error', text: 'A fatal exception 0E has occurred at 0028:C0034B03' },
    { title: 'Warning', text: 'Trojan.Win32.FakeAV detected in C:\\WINDOWS\\system32' },
    { title: 'Critical Error', text: 'System32 has been deleted' },
    { title: 'Norton AntiVirus', text: 'WARNING: 47 threats detected. Unable to quarantine.' },
    { title: 'Error', text: 'Formatting C:\\ drive... 23% complete' },
    { title: 'DANGER', text: 'Your personal files are being uploaded to the internet' },
    { title: 'Windows Protection Error', text: 'Registry has been corrupted. Restart required.' },
    { title: 'Error', text: 'explorer.exe has performed an illegal operation' },
    { title: 'Warning', text: 'Your IP address has been logged: 127.0.0.1' },
    { title: 'Critical Error', text: 'All passwords have been compromised' },
    { title: 'System Error', text: 'Not enough memory to display this error' },
    { title: 'Fatal Error', text: 'Keyboard not found. Press F1 to continue.' },
    { title: 'Error', text: 'Task failed successfully' },
    { title: 'Warning', text: 'Would you like to install 17 toolbars?' },
    { title: 'System Alert', text: 'Windows has detected that your computer is a computer' },
    { title: 'Error', text: 'Cannot delete file: It is being used by another error' },
    { title: 'Critical Error', text: 'CPU overheating. Please blow on screen.' },
    { title: 'Warning', text: 'Your wallpaper has been reported as suspicious' },
    { title: 'Fatal Error', text: 'An error occurred while displaying the previous error' },
    { title: 'VIRUS ALERT', text: 'bonzi_buddy.exe is requesting administrator access' },
  ];

  // Phase 1: Download dialog
  const overlay = document.createElement('div');
  overlay.className = 'loading-overlay';
  overlay.innerHTML = `
    <div class="loading-dialog window">
      <div class="title-bar">
        <div class="title-bar-text">LimeWire - Downloading...</div>
      </div>
      <div class="window-body loading-body">
        <div class="loading-icon"><img src="assets/icons/LimeWire.jpeg" alt="LimeWire" style="width: 48px; height: 48px;"></div>
        <p class="loading-text">Downloading faulty.exe from LimeWire...</p>
        <p class="loading-subtext">totally_safe_file.exe (2.4 MB)</p>
        <div class="loading-progress">
          <div class="loading-progress-bar"></div>
        </div>
        <p class="loading-tip">Tip: Always trust files from strangers on the internet!</p>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Animate download progress
  const progressBar = overlay.querySelector('.loading-progress-bar');
  let progress = 0;
  const downloadInterval = setInterval(() => {
    progress += Math.random() * 20 + 10;
    if (progress >= 100) {
      progress = 100;
      progressBar.style.width = '100%';
      clearInterval(downloadInterval);

      // Show "running" message
      overlay.querySelector('.loading-text').textContent = 'Running faulty.exe...';
      overlay.querySelector('.loading-subtext').textContent = 'This was a terrible idea.';

      // Phase 2: Start spawning error windows after brief pause
      setTimeout(() => {
        overlay.classList.add('fade-out');
        setTimeout(() => overlay.remove(), 300);
        spawnVirusWindows(virusMessages);
      }, 1000);
    } else {
      progressBar.style.width = progress + '%';
    }
  }, 150);
}

function spawnVirusWindows(messages) {
  const errorWindows = [];
  const shuffled = [...messages].sort(() => Math.random() - 0.5);
  const count = 15 + Math.floor(Math.random() * 11); // 15-25

  let spawned = 0;
  const spawnInterval = setInterval(() => {
    if (spawned >= count) {
      clearInterval(spawnInterval);
      // Phase 3: BSOD after 1 second
      setTimeout(() => showBSOD(errorWindows), 1000);
      return;
    }

    const msg = shuffled[spawned % shuffled.length];
    const win = document.createElement('div');
    win.className = 'virus-error-window window';
    win.style.left = Math.random() * (window.innerWidth - 300) + 'px';
    win.style.top = Math.random() * (window.innerHeight - 150) + 'px';

    win.innerHTML = `
      <div class="title-bar">
        <div class="title-bar-text">${msg.title}</div>
        <div class="title-bar-controls">
          <button aria-label="Close" disabled></button>
        </div>
      </div>
      <div class="window-body">
        <div style="display: flex; align-items: center; gap: 12px;">
          <span style="font-size: 32px;">⚠️</span>
          <p style="margin: 0; font-size: 12px;">${msg.text}</p>
        </div>
        <div style="text-align: center; margin-top: 12px;">
          <button disabled style="min-width: 75px;">OK</button>
        </div>
      </div>
    `;

    document.body.appendChild(win);
    errorWindows.push(win);
    spawned++;
  }, 200);
}

function showBSOD(errorWindows) {
  // Remove all error windows
  errorWindows.forEach(win => win.remove());

  // Create BSOD
  const bsod = document.createElement('div');
  bsod.className = 'bsod-overlay';
  bsod.innerHTML = `<div class="bsod-text">Windows

A fatal exception 0E has occurred at 0028:C0034B03 in VXD VMM(01) +
00010E36. The current application will be terminated.

*  Press any key to terminate the current application.
*  Press CTRL+ALT+DEL again to restart your computer. You will
   lose any unsaved information in all applications.

                        Press any key to continue _</div>`;

  document.body.appendChild(bsod);

  // Dismiss on keypress, click, or timeout
  const dismiss = () => {
    bsod.classList.add('bsod-fade-out');
    setTimeout(() => bsod.remove(), 500);
    document.removeEventListener('keydown', dismiss);
  };

  document.addEventListener('keydown', dismiss);
  bsod.addEventListener('click', dismiss);
  setTimeout(dismiss, 4000);
}

// Mobile LimeWire easter egg - fake phone takeover
function launchMobileVirusSequence() {
  const mobileWarnings = [
    { icon: '📸', text: 'faulty.exe has accessed your camera...' },
    { icon: '📍', text: 'Uploading GPS location to remote server...' },
    { icon: '📇', text: 'Reading contacts... 847 entries found.' },
    { icon: '🔋', text: 'Battery drain detected: 43% per minute' },
    { icon: '🔑', text: 'Extracting saved passwords... 12 found.' },
    { icon: '📤', text: 'Sending browser history to print queue...' },
    { icon: '🎤', text: 'Microphone activated. Listening...' },
    { icon: '💀', text: 'Installing BonziBuddy Mobile Edition...' },
  ];

  // Phase 1: Download dialog (reuse overlay pattern)
  const overlay = document.createElement('div');
  overlay.className = 'loading-overlay';
  overlay.innerHTML = `
    <div class="loading-dialog window">
      <div class="title-bar">
        <div class="title-bar-text">LimeWire - Downloading...</div>
      </div>
      <div class="window-body loading-body">
        <div class="loading-icon"><img src="assets/icons/LimeWire.jpeg" alt="LimeWire" style="width: 48px; height: 48px;"></div>
        <p class="loading-text">Downloading faulty.exe from LimeWire...</p>
        <p class="loading-subtext">totally_safe_file.exe (2.4 MB)</p>
        <div class="loading-progress">
          <div class="loading-progress-bar"></div>
        </div>
        <p class="loading-tip">Tip: Always trust files from strangers on the internet!</p>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const progressBar = overlay.querySelector('.loading-progress-bar');
  let progress = 0;
  const downloadInterval = setInterval(() => {
    progress += Math.random() * 25 + 15;
    if (progress >= 100) {
      progress = 100;
      progressBar.style.width = '100%';
      clearInterval(downloadInterval);
      overlay.querySelector('.loading-text').textContent = 'Running faulty.exe...';
      overlay.querySelector('.loading-subtext').textContent = 'This was a terrible idea.';
      setTimeout(() => {
        overlay.classList.add('fade-out');
        setTimeout(() => overlay.remove(), 300);
        showMobileWarnings(mobileWarnings);
      }, 800);
    } else {
      progressBar.style.width = progress + '%';
    }
  }, 150);
}

function showMobileWarnings(warnings) {
  const container = document.createElement('div');
  container.className = 'mobile-virus-overlay';
  document.body.appendChild(container);

  // Show warnings one at a time, stacking them
  let idx = 0;
  const warningInterval = setInterval(() => {
    if (idx >= warnings.length) {
      clearInterval(warningInterval);
      // Trigger mobile crash screen after last warning
      setTimeout(() => showMobileCrash(container), 800);
      return;
    }

    const w = warnings[idx];
    const el = document.createElement('div');
    el.className = 'mobile-virus-warning';
    el.innerHTML = `<span class="mobile-virus-icon">${w.icon}</span> ${w.text}`;
    container.appendChild(el);
    // Trigger animation
    requestAnimationFrame(() => el.classList.add('visible'));

    // Vibrate if available (short buzz for each warning)
    if (navigator.vibrate) navigator.vibrate(50);

    idx++;
  }, 600);
}

function showMobileCrash(warningContainer) {
  // Flash screen white briefly
  warningContainer.classList.add('mobile-virus-flash');

  setTimeout(() => {
    // Replace with black crash screen
    warningContainer.innerHTML = '';
    warningContainer.classList.remove('mobile-virus-flash');
    warningContainer.classList.add('mobile-virus-crash');

    // Show fake reboot text line by line
    const lines = [
      'KERNEL PANIC - not synced: faulty.exe',
      '',
      'Process faulty.exe (pid: 31337)',
      'Stack: 0x0000DEAD 0xBAADF00D 0xCAFEBABE',
      '',
      'Rebooting in 3 seconds...',
    ];

    let lineIdx = 0;
    const lineInterval = setInterval(() => {
      if (lineIdx >= lines.length) {
        clearInterval(lineInterval);
        // "Reboot" - fade to black then remove
        setTimeout(() => {
          warningContainer.classList.add('mobile-virus-reboot');
          setTimeout(() => warningContainer.remove(), 600);
        }, 2000);
        return;
      }
      const span = document.createElement('div');
      span.className = 'mobile-crash-line';
      span.textContent = lines[lineIdx];
      warningContainer.appendChild(span);
      lineIdx++;
    }, 300);
  }, 200);
}

function handleIconClick(icon) {
  const handler = iconHandlers[icon.type];
  handler ? handler(icon) : console.warn(`Unknown icon type: ${icon.type}`);
}

// Window management - routes to mobile or desktop
function openFolderWindow(icon) {
  if (isMobile()) {
    openMobileView(icon);
  } else {
    openDesktopWindow(icon);
  }
}

// Mobile full-screen view
function openMobileView(icon, options = {}) {
  const mobileView = document.getElementById('mobile-view');
  const mobileTitle = document.getElementById('mobile-title');
  const mobileContent = document.getElementById('mobile-content');

  mobileTitle.textContent = icon.label;
  currentMobileView = icon.id;

  // Create content container
  const contentEl = document.createElement('div');
  contentEl.className = 'window-content';
  mobileContent.innerHTML = '';
  mobileContent.appendChild(contentEl);
  mobileView.classList.remove('video-mode');

  // Load content
  loadMobileContent(contentEl, icon.id, options);

  // Show mobile view
  mobileView.classList.add('active');
}

function closeMobileView() {
  const mobileView = document.getElementById('mobile-view');
  // Pause and release any playing video
  const video = mobileView.querySelector('video');
  if (video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  mobileView.classList.remove('active', 'video-mode');
  currentMobileView = null;
  // Cancel any in-flight Thoughts load so a late response cannot write into the
  // closed view or restore #/thoughts/<slug> and reopen it.
  nextThoughtsRender();
  currentPostSlug = null;
  thoughtsPostRendered = false;
  clearUrlHash();
}

async function loadMobileContent(container, id, options = {}) {
  switch (id) {
    case 'thoughts':
      if (options.thoughtsRoute) {
        await showThoughtsRoute(container, options.thoughtsRoute, true);
      } else {
        await loadThoughtsContent(container, true);
      }
      break;
    case 'myspace':
      await loadMyspaceContent(container);
      break;
    default:
      container.innerHTML = '<p>Content not found.</p>';
  }
}

// Convert SVG string to data URI for WinBox icon
function svgToDataUri(svgString) {
  const encoded = encodeURIComponent(svgString)
    .replace(/'/g, '%27')
    .replace(/"/g, '%22');
  return `data:image/svg+xml,${encoded}`;
}

// Desktop window (WinBox)
function openDesktopWindow(icon, options = {}) {
  // If window already open, focus it
  if (openWindows.has(icon.id)) {
    openWindows.get(icon.id).focus();
    return;
  }

  // Calculate cascade position
  const offset = (openWindows.size % 5) * 30;

  // Calculate window dimensions based on content type
  const isMyspace = icon.id === 'myspace';
  const isThoughts = icon.id === 'thoughts';

  let defaultWidth, defaultHeight;
  if (isThoughts) {
    // Thoughts: 85% width, 80% height (min 500x400)
    defaultWidth = Math.max(500, Math.floor(window.innerWidth * 0.85));
    defaultHeight = Math.max(400, Math.floor(window.innerHeight * 0.8));
  } else if (isMyspace) {
    defaultWidth = 750;
    defaultHeight = 500;
  } else {
    defaultWidth = 500;
    defaultHeight = 400;
  }

  // Get icon SVG for title bar
  const iconSvg = svgIcons[icon.icon];
  const iconDataUri = iconSvg ? svgToDataUri(iconSvg) : null;

  const win = new WinBox({
    title: icon.label,
    icon: iconDataUri,
    width: Math.min(defaultWidth, window.innerWidth - 40),
    height: Math.min(defaultHeight, window.innerHeight - 80),
    x: 100 + offset,
    y: 50 + offset,
    class: ['window-98'],
    onclose: function() {
      openWindows.delete(icon.id);
      if (icon.id === 'thoughts') {
        // Cancel in-flight Thoughts loads and drop #/thoughts/<slug>, so
        // reopening Thoughts from the icon shows the list at a clean URL.
        nextThoughtsRender();
        currentPostSlug = null;
        thoughtsPostRendered = false;
        clearUrlHash();
      }
      updateTaskbar();
      return false;
    },
    onfocus: function() {
      updateTaskbar();
    }
  });

  openWindows.set(icon.id, win);
  updateTaskbar();
  loadWindowContent(win, icon.id, options);
}

// Taskbar management
function updateTaskbar() {
  const taskbarEl = document.getElementById('open-windows');
  taskbarEl.innerHTML = '';

  openWindows.forEach((win, id) => {
    const icon = icons.find(i => i.id === id);
    const btn = document.createElement('button');
    btn.className = 'taskbar-button';
    btn.textContent = icon ? icon.label : id;
    btn.onclick = () => win.focus();
    taskbarEl.appendChild(btn);
  });
}

// Content loading
async function loadWindowContent(win, id, options = {}) {
  const contentEl = document.createElement('div');
  contentEl.className = 'window-content';

  // Add thoughts-specific class for typography
  if (id === 'thoughts') {
    contentEl.classList.add('thoughts-content');
  }

  // Mount before the async load so a deep-linked post can render into this
  // container immediately, instead of waiting for the index fetch to finish.
  win.body.innerHTML = '';
  win.body.appendChild(contentEl);

  switch (id) {
    case 'thoughts':
      if (options.thoughtsRoute) {
        await showThoughtsRoute(contentEl, options.thoughtsRoute, false);
      } else {
        await loadThoughtsContent(contentEl);
      }
      break;
    case 'myspace':
      await loadMyspaceContent(contentEl);
      break;
    default:
      contentEl.innerHTML = '<p>Content not found.</p>';
  }
}

// Sanity.io configuration
const sanityConfig = {
  projectId: 'yj5sya5j',
  dataset: 'production',
  apiVersion: '2024-01-01',
};

// Escape text for safe HTML interpolation
function escapeHtml(value) {
  if (value == null) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Allow only https: URLs or root-relative paths (/..., never //..., backslashes, or control chars)
function sanitizeMediaUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return null;
  if (/[\x00-\x1f\x7f\\]/.test(rawUrl)) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/')) {
    if (trimmed.startsWith('//')) return null;
    try {
      const parsed = new URL(trimmed, 'https://example.invalid');
      return parsed.origin === 'https://example.invalid' ? trimmed : null;
    } catch {
      return null;
    }
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.href : null;
  } catch {
    return null;
  }
}

function sanitizeLinkUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return null;
  if (/[\x00-\x1f\x7f\\]/.test(rawUrl)) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    return (parsed.protocol === 'https:' || parsed.protocol === 'mailto:') ? parsed.href : null;
  } catch {
    return null;
  }
}

function sanityFileRefToUrl(ref) {
  if (typeof ref !== 'string') return null;
  const match = /^file-([a-zA-Z0-9_-]+)-([a-zA-Z0-9]+)$/.exec(ref);
  if (!match) return null;
  const [, id, ext] = match;
  return `https://cdn.sanity.io/files/${sanityConfig.projectId}/${sanityConfig.dataset}/${id}.${ext}`;
}

function sanityImageRefToUrl(ref) {
  if (typeof ref !== 'string') return null;
  const match = /^image-([a-zA-Z0-9_-]+)-(\d+x\d+)-([a-zA-Z0-9]+)$/.exec(ref);
  if (!match) return null;
  const [, id, dimensions, format] = match;
  return `https://cdn.sanity.io/images/${sanityConfig.projectId}/${sanityConfig.dataset}/${id}-${dimensions}.${format}`;
}

function sanitizeVideoMimeType(mimeType) {
  if (typeof mimeType !== 'string') return null;
  const trimmed = mimeType.trim().toLowerCase();
  return /^video\/(mp4|webm|ogg|quicktime)$/.test(trimmed) ? trimmed : null;
}

// Fetch from Sanity API
async function sanityFetch(query, params = null) {
  let url = `https://${sanityConfig.projectId}.api.sanity.io/v${sanityConfig.apiVersion}/data/query/${sanityConfig.dataset}?query=${encodeURIComponent(query)}`;
  if (params && typeof params === 'object') {
    for (const [key, value] of Object.entries(params)) {
      url += `&%24${encodeURIComponent(key)}=${encodeURIComponent(JSON.stringify(value))}`;
    }
  }
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Sanity query failed: ${response.status}`);
  }
  const data = await response.json();
  return data.result;
}

// Render a Portable Text span with all inline marks and link annotations
function renderPortableTextSpan(child, markDefs) {
  if (!child || typeof child !== 'object') return '';
  let text = escapeHtml(child.text || '');
  const marks = Array.isArray(child.marks) ? child.marks : [];
  const defs = Array.isArray(markDefs) ? markDefs : [];

  for (const mark of marks) {
    if (mark === 'strong') {
      text = `<strong>${text}</strong>`;
    } else if (mark === 'em') {
      text = `<em>${text}</em>`;
    } else if (mark === 'code') {
      text = `<code>${text}</code>`;
    } else if (typeof mark === 'string') {
      const def = defs.find(d => d && d._key === mark && d._type === 'link');
      const safeHref = def ? sanitizeLinkUrl(def.href) : null;
      if (safeHref) {
        text = `<a href="${escapeHtml(safeHref)}" target="_blank" rel="noopener noreferrer">${text}</a>`;
      }
    }
  }
  return text;
}

// Convert Sanity Portable Text to HTML
function portableTextToHtml(blocks) {
  if (!blocks || !Array.isArray(blocks)) return '';

  const htmlParts = [];
  let openList = null; // 'ol' | 'ul' | null

  const closeList = () => {
    if (openList) {
      htmlParts.push(`</${openList}>`);
      openList = null;
    }
  };

  for (const block of blocks) {
    if (!block || typeof block !== 'object') continue;

    if (block._type === 'block') {
      const children = (block.children || [])
        .map(child => renderPortableTextSpan(child, block.markDefs))
        .join('');

      if (block.listItem === 'number' || block.listItem === 'bullet') {
        const listTag = block.listItem === 'number' ? 'ol' : 'ul';
        if (openList !== listTag) {
          closeList();
          htmlParts.push(`<${listTag} class="post-body-list">`);
          openList = listTag;
        }
        htmlParts.push(`<li>${children}</li>`);
        continue;
      }

      closeList();
      switch (block.style) {
        case 'h1': htmlParts.push(`<h1>${children}</h1>`); break;
        case 'h2': htmlParts.push(`<h2>${children}</h2>`); break;
        case 'h3': htmlParts.push(`<h3>${children}</h3>`); break;
        case 'h4': htmlParts.push(`<h4>${children}</h4>`); break;
        case 'blockquote': htmlParts.push(`<blockquote>${children}</blockquote>`); break;
        default: htmlParts.push(`<p>${children}</p>`); break;
      }
      continue;
    }

    closeList();

    if (block._type === 'divider') {
      htmlParts.push('<hr class="post-divider">');
      continue;
    }

    if (block._type === 'image' && block.asset) {
      const imageUrl = sanitizeMediaUrl(sanityImageRefToUrl(block.asset._ref));
      if (!imageUrl) continue;
      htmlParts.push(`<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(block.alt || '')}" loading="lazy">`);
      continue;
    }

    if (block._type === 'video') {
      const rawUrl = block.url
        || sanityFileRefToUrl(block.file?.asset?._ref)
        || sanityFileRefToUrl(block.asset?._ref);
      const safeUrl = sanitizeMediaUrl(rawUrl);
      if (!safeUrl) continue;

      const safeMimeType = sanitizeVideoMimeType(block.mimeType);
      const rawPosterUrl = block.posterUrl || sanityImageRefToUrl(block.poster?.asset?._ref);
      const safePosterUrl = sanitizeMediaUrl(rawPosterUrl);
      const caption = typeof block.caption === 'string' ? block.caption.trim() : '';

      const posterAttr = safePosterUrl ? ` poster="${escapeHtml(safePosterUrl)}"` : '';
      const typeAttr = safeMimeType ? ` type="${escapeHtml(safeMimeType)}"` : '';
      const captionHtml = caption
        ? `<figcaption class="post-video-caption">${escapeHtml(caption)}</figcaption>`
        : '';

      htmlParts.push(`<figure class="post-video-figure"><div class="post-video-frame"><video class="post-video" controls playsinline preload="metadata"${posterAttr}><source src="${escapeHtml(safeUrl)}"${typeAttr}></video></div>${captionHtml}</figure>`);
    }
  }

  closeList();
  return htmlParts.join('');
}

// Format date for display
function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Thoughts (Blog) content
let currentPostSlug = null;
let cachedPosts = null;
// Monotonic navigation token. Every Thoughts view change (index, post, not-found)
// takes the next value; an async Sanity response may write only if its token is
// still the latest, so an older in-flight fetch can never overwrite a newer view.
let thoughtsRenderSeq = 0;
// True only after the current post slug has finished rendering (post, not-found,
// or error). False while that slug is still loading or the list is showing.
let thoughtsPostRendered = false;

function nextThoughtsRender() {
  thoughtsRenderSeq += 1;
  return thoughtsRenderSeq;
}

function isThoughtsDeepLink(hash) {
  return typeof hash === 'string' && hash.startsWith('#/thoughts/');
}

// Parse "#/thoughts/<slug>". Returns null when the hash is not a Thoughts post
// route, otherwise { ok, slug }. Malformed percent-encoding, empty slugs, and
// slugs containing "/" are reported as not ok instead of throwing.
function parseThoughtsRoute(hash) {
  if (!isThoughtsDeepLink(hash)) return null;
  const raw = hash.slice('#/thoughts/'.length);
  let decoded;
  try {
    decoded = decodeURIComponent(raw);
  } catch (e) {
    return { ok: false, slug: '' };
  }
  const slug = decoded.trim();
  if (!slug || slug.includes('/')) return { ok: false, slug: '' };
  return { ok: true, slug };
}

// Remove the hash without leaving a stray "#" and without firing hashchange.
function clearUrlHash() {
  if (window.location.hash || window.location.href.endsWith('#')) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
}

function setThoughtsPostHash(slug) {
  const next = '#/thoughts/' + encodeURIComponent(slug);
  if (window.location.hash !== next) {
    window.location.hash = '/thoughts/' + encodeURIComponent(slug);
  }
}

function thoughtsBackButtonHtml() {
  return '<button type="button" class="back-button" onclick="goBackToList(this)">← Back to Thoughts</button>';
}

async function loadThoughtsContent(container, forMobile = false) {
  const seq = nextThoughtsRender();
  currentPostSlug = null;
  thoughtsPostRendered = false;
  try {
    const query = `*[_type == "post"] | order(publishedAt desc) {
      _id,
      title,
      "slug": slug.current,
      publishedAt,
      "author": author->name,
      "mainImage": mainImage.asset._ref
    }`;
    const posts = await sanityFetch(query);
    if (seq !== thoughtsRenderSeq) return;
    cachedPosts = posts;
    renderPostList(container, posts, forMobile);
  } catch (error) {
    if (seq !== thoughtsRenderSeq) return;
    container.innerHTML = `
      <h1>Thoughts</h1>
      <p>A collection of writings and ideas.</p>
      <p><em>Unable to load posts. Please try again later.</em></p>
    `;
  }
}

function renderPostList(container, posts, forMobile = false) {
  if (!posts || posts.length === 0) {
    container.innerHTML = `
      <h1>Thoughts</h1>
      <p>A collection of writings and ideas.</p>
      <p><em>No posts yet. Check back soon!</em></p>
    `;
    return;
  }

  container.innerHTML = `
    <h1>Thoughts</h1>
    <ul class="post-list">
      ${posts.map(post => `
        <li class="post-item" data-slug="${escapeHtml(post.slug)}">
          <div class="post-title">${escapeHtml(post.title)}</div>
          <div class="post-date">${escapeHtml(formatDate(post.publishedAt))}</div>
        </li>
      `).join('')}
    </ul>
  `;

  container.querySelectorAll('.post-item').forEach(item => {
    item.onclick = () => loadPost(container, item.dataset.slug, posts, forMobile);
  });
}

function renderPostNotFound(container, forMobile = false) {
  // Static copy only: never interpolate the requested slug.
  container.innerHTML = `
    ${thoughtsBackButtonHtml()}
    <p class="post-not-found">Post not found.</p>
    <p><em>This post may have moved or the link is invalid.</em></p>
  `;
  // Sentinel keeps the mobile back button on the "return to list" path.
  currentPostSlug = currentPostSlug || '__not-found__';
  thoughtsPostRendered = true;
}

function renderPostError(container) {
  container.innerHTML = `
    ${thoughtsBackButtonHtml()}
    <p>Error loading post.</p>
  `;
  currentPostSlug = currentPostSlug || '__error__';
  thoughtsPostRendered = true;
}

async function showThoughtsRoute(container, route, forMobile = false) {
  if (!route || !route.ok) {
    nextThoughtsRender();
    thoughtsPostRendered = false;
    renderPostNotFound(container, forMobile);
    return;
  }
  await loadPost(container, route.slug, cachedPosts, forMobile);
}

async function loadPost(container, slug, posts, forMobile = false) {
  const seq = nextThoughtsRender();
  // Mark the post as the current view immediately, so Back/close while the
  // fetch is still in flight is treated as leaving a post, not as "no post".
  currentPostSlug = slug || '__loading__';
  thoughtsPostRendered = false;
  try {
    const query = `*[_type == "post" && slug.current == $slug][0] {
      title,
      body[] {
        ...,
        _type == "video" => {
          ...,
          "url": file.asset->url,
          "mimeType": file.asset->mimeType,
          "posterUrl": poster.asset->url
        }
      },
      publishedAt,
      "author": author->name,
      "mainImage": mainImage.asset._ref
    }`;
    const post = await sanityFetch(query, { slug });
    if (seq !== thoughtsRenderSeq) return;

    if (!post) {
      renderPostNotFound(container, forMobile);
      currentPostSlug = slug || '__not-found__';
      thoughtsPostRendered = true;
      return;
    }

    const bodyHtml = portableTextToHtml(post.body);
    let mainImageHtml = '';

    if (post.mainImage) {
      const imageUrl = sanitizeMediaUrl(sanityImageRefToUrl(post.mainImage));
      if (imageUrl) {
        mainImageHtml = `<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(post.title)}" class="post-main-image" loading="lazy">`;
      }
    }

    const articleContent = `
      <h1>${escapeHtml(post.title)}</h1>
      <div class="post-meta">
        ${post.author ? `<span class="post-author">By ${escapeHtml(post.author)}</span>` : ''}
        ${post.publishedAt ? `<span class="post-date">${escapeHtml(formatDate(post.publishedAt))}</span>` : ''}
      </div>
      ${mainImageHtml}
      ${bodyHtml}
    `;

    if (forMobile) {
      container.innerHTML = `<article>${articleContent}</article>`;
    } else {
      container.innerHTML = `
        <button type="button" class="back-button" onclick="goBackToList(this)">← Back to list</button>
        <article>${articleContent}</article>
      `;
    }

    currentPostSlug = slug;
    thoughtsPostRendered = true;
    setThoughtsPostHash(slug);
  } catch (error) {
    if (seq !== thoughtsRenderSeq) return;
    renderPostError(container);
    currentPostSlug = slug || '__error__';
    thoughtsPostRendered = true;
  }
}

function goBackToList(btn) {
  const container = btn.closest('.window-content');
  currentPostSlug = null;
  thoughtsPostRendered = false;
  if (container) loadThoughtsContent(container, isMobile());
  else nextThoughtsRender();
  clearUrlHash();
}

// MySpace profile content
async function loadMyspaceContent(container) {
  try {
    const response = await fetch('content/myspace/profile.html');
    const html = await response.text();
    container.innerHTML = html;

    // Calculate age dynamically
    const ageEl = container.querySelector('#myspace-age');
    if (ageEl) {
      const birthday = new Date(1994, 7, 14); // August 14, 1994
      const today = new Date();
      let age = today.getFullYear() - birthday.getFullYear();
      const monthDiff = today.getMonth() - birthday.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthday.getDate())) {
        age--;
      }
      ageEl.textContent = `${age} years old`;
    }

    // Populate blog section with Sanity posts
    const blogContainer = container.querySelector('#myspace-blog-entries');
    if (blogContainer) {
      const query = `*[_type == "post"] | order(publishedAt desc) [0...5] {
        title,
        "slug": slug.current
      }`;
      const posts = await sanityFetch(query);
      if (posts && posts.length > 0) {
        blogContainer.innerHTML = posts.map(post =>
          `<div class="blog-entry">${post.title} <span class="view-more">(<a href="#/thoughts/${post.slug}">view more</a>)</span></div>`
        ).join('');
      } else {
        blogContainer.innerHTML = '<div class="blog-entry"><em>No blog entries yet.</em></div>';
      }
    }
  } catch (error) {
    container.innerHTML = `
      <div class="myspace-profile">
        <header class="myspace-header">
          <div class="myspace-photo-container photo-fallback">
            <div class="photo-fallback-text">N</div>
          </div>
          <div class="myspace-info">
            <h1 class="myspace-name">Nicholas</h1>
            <p class="myspace-tagline">"Building things for the web"</p>
          </div>
        </header>
        <section class="myspace-section">
          <h2 class="myspace-section-title">About Me</h2>
          <div class="myspace-section-content">
            <p>Welcome to my profile!</p>
          </div>
        </section>
      </div>
    `;
  }
}

// Hash routing for direct links to blog posts
function getThoughtsContainer() {
  if (isMobile()) {
    if (currentMobileView !== 'thoughts') return null;
    return document.querySelector('#mobile-content .window-content');
  }
  const win = openWindows.get('thoughts');
  if (!win) return null;
  return win.body.querySelector('.window-content');
}

function openThoughtsDeepLink(route) {
  const thoughtsIcon = icons.find(i => i.id === 'thoughts');
  if (!thoughtsIcon || !route) return;

  if (isMobile()) {
    if (currentMobileView !== 'thoughts') {
      // Open Thoughts directly on the post; skip the index fetch entirely.
      openMobileView(thoughtsIcon, { thoughtsRoute: route });
      return;
    }
  } else if (!openWindows.has('thoughts')) {
    openDesktopWindow(thoughtsIcon, { thoughtsRoute: route });
    return;
  } else {
    openWindows.get('thoughts').focus();
  }

  // Same slug already rendered: focus only. Do not refetch, which would bump
  // the render token and could race with Back/Forward.
  if (route.ok && thoughtsPostRendered && currentPostSlug === route.slug) {
    return;
  }

  const container = getThoughtsContainer();
  if (container) showThoughtsRoute(container, route, isMobile());
}

function showThoughtsListFromHash() {
  // Browser Back to an empty hash while a post (or not-found state) is showing,
  // including while that post is still loading.
  if (!currentPostSlug) return;
  const container = getThoughtsContainer();
  // Invalidate the in-flight post even if the Thoughts container is gone.
  // loadThoughtsContent bumps the token again when the container exists.
  nextThoughtsRender();
  currentPostSlug = null;
  thoughtsPostRendered = false;
  if (container) loadThoughtsContent(container, isMobile());
}

function handleHashChange() {
  const hash = window.location.hash;
  const route = parseThoughtsRoute(hash);
  if (route) {
    openThoughtsDeepLink(route);
    return;
  }
  if (!hash || hash === '#') {
    showThoughtsListFromHash();
  }
}

// Initialize desktop icons
function initIcons() {
  const grid = document.getElementById('icon-grid');
  grid.setAttribute('role', 'list');
  grid.setAttribute('aria-label', 'Desktop icons');

  icons.forEach(icon => {
    const el = document.createElement('button');
    el.className = 'desktop-icon';
    el.setAttribute('role', 'listitem');
    el.setAttribute('aria-label', getIconAriaLabel(icon));
    // Use PNG icons if available, fallback to SVG
    // Shortcuts use the brand SVG plus the Win98 shortcut arrow overlay
    const iconHtml = (pngIcons[icon.icon] && !icon.shortcut)
      ? `<img src="${pngIcons[icon.icon]}" alt="${icon.label}" style="width: 32px; height: 32px;">`
      : svgIcons[icon.icon];
    if (icon.shortcut) el.classList.add('shortcut');
    const arrow = icon.shortcut ? '<i class="shortcut-arrow" aria-hidden="true"></i>' : '';
    el.innerHTML = `<span class="icon-img">${iconHtml}${arrow}</span><span>${icon.label}</span>`;
    el.onclick = () => handleIconClick(icon);
    el.title = icon.label;
    grid.appendChild(el);
  });
}

// Generate accessible labels for icons
function getIconAriaLabel(icon) {
  switch (icon.type) {
    case 'folder':
      return `Open ${icon.label} folder`;
    case 'social':
      return `Open ${icon.label} profile in new tab`;
    case 'game':
      return `Launch ${icon.label} (decorative)`;
    case 'easter-egg':
      return `Open ${icon.label}`;
    default:
      return icon.label;
  }
}

// Keyboard support
function initKeyboard() {
  document.addEventListener('keydown', (e) => {
    // Escape - close windows/overlays
    if (e.key === 'Escape') {
      // Close loading overlay if present
      const overlay = document.querySelector('.loading-overlay');
      if (overlay) {
        overlay.classList.add('fade-out');
        setTimeout(() => overlay.remove(), 300);
        return;
      }
      // Close mobile view if open
      if (currentMobileView) {
        closeMobileView();
        return;
      }
      // Close topmost window
      const windows = Array.from(openWindows.values());
      if (windows.length > 0) {
        windows[windows.length - 1].close();
      }
    }

    // Enter - activate focused icon
    if (e.key === 'Enter') {
      const focused = document.activeElement;
      if (focused && focused.classList.contains('desktop-icon')) {
        focused.click();
      }
    }
  });
}

// Initialize mobile back button
function initMobileBackButton() {
  const backBtn = document.getElementById('mobile-back-btn');
  backBtn.addEventListener('click', () => {
    // Check if viewing a blog post - go back to list first
    if (currentMobileView === 'thoughts' && currentPostSlug) {
      const container = document.querySelector('#mobile-content .window-content');
      if (container) {
        currentPostSlug = null;
        thoughtsPostRendered = false;
        loadThoughtsContent(container, true);
        clearUrlHash();
        return;
      }
    }
    // Otherwise close the mobile view
    closeMobileView();
  });
}

// Handle window resize (switch between mobile/desktop)
function initResizeHandler() {
  let wasMobile = isMobile();

  window.addEventListener('resize', () => {
    const nowMobile = isMobile();

    // If switching from mobile to desktop, close mobile view
    if (wasMobile && !nowMobile && currentMobileView) {
      closeMobileView();
    }

    // If switching from desktop to mobile, close all windows
    if (!wasMobile && nowMobile) {
      openWindows.forEach((win) => win.close());
      openWindows.clear();
      updateTaskbar();
    }

    wasMobile = nowMobile;
  });
}

// Fun facts data
const funFacts = [
  "☕ Coffee order: Oat milk latte",
  "🎮 First game: RollerCoaster Tycoon",
  "💻 First OS: Windows 95",
  "🎵 Coding music: Lo-fi beats",
  "🌮 Favorite food: Tacos",
  "⌨️ Favorite editor: VS Code",
  "🐈 Pet status: Cat person",
  "📚 Currently reading: Too many tabs",
];

// Clock
function updateClock() {
  const clockEl = document.getElementById('clock-time');
  if (!clockEl) return;
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}

function initClock() {
  updateClock();
  setInterval(updateClock, 60000); // Update every minute
}

// Close all popups
function closeAllPopups() {
  const startMenu = document.getElementById('start-menu');
  const funFactsPopup = document.getElementById('fun-facts-popup');
  const startButton = document.getElementById('start-button');

  if (startMenu) startMenu.hidden = true;
  if (funFactsPopup) funFactsPopup.hidden = true;
  if (startButton) {
    startButton.classList.remove('active');
    startButton.setAttribute('aria-expanded', 'false');
  }
}

// Start Menu
function toggleStartMenu() {
  const menu = document.getElementById('start-menu');
  const button = document.getElementById('start-button');
  const isHidden = menu.hidden;

  closeAllPopups();

  if (isHidden) {
    menu.hidden = false;
    button.classList.add('active');
    button.setAttribute('aria-expanded', 'true');
  }
}

function handleStartMenuAction(action) {
  closeAllPopups();

  switch (action) {
    case 'about':
      // Open About/Thoughts window
      const aboutIcon = icons.find(i => i.id === 'thoughts');
      if (aboutIcon) handleIconClick(aboutIcon);
      break;
    case 'contact':
      // Contact links handled via social profiles
      break;
    case 'x':
      window.open('https://x.com/NickPrijic', '_blank', 'noopener');
      break;
    case 'linkedin':
      window.open('https://www.linkedin.com/in/nicholasprijic/', '_blank', 'noopener');
      break;
    case 'source':
      window.open('https://github.com/NickPrijic/my-portfolio', '_blank', 'noopener');
      break;
    case 'shutdown':
      alert('Thanks for visiting! 👋');
      break;
  }
}

// Fun Facts
function showRandomFact() {
  const popup = document.getElementById('fun-facts-popup');
  const textEl = document.getElementById('fun-fact-text');

  closeAllPopups();

  const randomFact = funFacts[Math.floor(Math.random() * funFacts.length)];
  textEl.textContent = randomFact;
  popup.hidden = false;
}

// Show Desktop state
let windowsMinimizedByShowDesktop = [];

// Toggle Show Desktop - minimize/restore all windows
function toggleShowDesktop() {
  if (windowsMinimizedByShowDesktop.length > 0) {
    // Restore all previously minimized windows
    windowsMinimizedByShowDesktop.forEach(winbox => {
      if (winbox && winbox.restore) {
        winbox.restore();
      }
    });
    windowsMinimizedByShowDesktop = [];
  } else {
    // Minimize all open windows
    openWindows.forEach((winbox) => {
      if (winbox && !winbox.min) {
        windowsMinimizedByShowDesktop.push(winbox);
        winbox.minimize();
      }
    });
  }
}

// Initialize Quick Launch bar
function initQuickLaunch() {
  // Start button Windows logo - using authentic Windows 98 icon
  const startLogoContainer = document.getElementById('start-logo-container');
  if (startLogoContainer) {
    startLogoContainer.innerHTML = '<img src="assets/icons/windows98-icons/png/windows_slanted-0.png" alt="Windows" style="width: 16px; height: 16px;">';
  }

  // Quick Launch icons - social links
  const githubBtn = document.getElementById('github-btn');
  const twitterBtn = document.getElementById('twitter-btn');
  const linkedinBtn = document.getElementById('linkedin-btn');

  if (githubBtn) {
    githubBtn.innerHTML = svgIcons.github;
    githubBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      window.open('https://github.com/NickPrijic', '_blank', 'noopener');
    });
  }

  if (twitterBtn) {
    twitterBtn.innerHTML = svgIcons.twitter;
    twitterBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      window.open('https://x.com/NickPrijic', '_blank', 'noopener');
    });
  }

  if (linkedinBtn) {
    linkedinBtn.innerHTML = svgIcons.linkedin;
    linkedinBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      window.open('https://www.linkedin.com/in/nicholasprijic/', '_blank', 'noopener');
    });
  }

  // System Tray icons - using authentic Windows 98 PNG icons
  const volumeIcon = document.getElementById('volume-icon');
  const networkIcon = document.getElementById('network-icon');

  if (volumeIcon) {
    volumeIcon.innerHTML = '<img src="assets/icons/windows98-icons/png/loudspeaker_rays_green-0.png" alt="Volume" style="width: 16px; height: 16px;">';
  }

  if (networkIcon) {
    networkIcon.innerHTML = '<img src="assets/icons/windows98-icons/png/entire_network_globe-0.png" alt="Network" style="width: 16px; height: 16px;">';
  }
}

// Initialize taskbar (Start menu, clock, fun facts)
function initTaskbar() {
  const startButton = document.getElementById('start-button');
  const startMenu = document.getElementById('start-menu');
  const clock = document.getElementById('taskbar-clock');

  // Start button click
  if (startButton) {
    startButton.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleStartMenu();
    });
  }

  // Start menu item clicks
  if (startMenu) {
    startMenu.addEventListener('click', (e) => {
      const item = e.target.closest('.menu-item');
      if (item) {
        handleStartMenuAction(item.dataset.action);
      }
    });
  }

  // Clock click
  if (clock) {
    clock.addEventListener('click', (e) => {
      e.stopPropagation();
      showRandomFact();
    });

    // Keyboard support for clock
    clock.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        showRandomFact();
      }
    });
  }

  // Click outside to close popups
  document.addEventListener('click', closeAllPopups);

  // Initialize clock
  initClock();
}

// Boot screen management
function shouldShowBootScreen() {
  // Skip for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }

  // Skip if already seen this session
  try {
    return !sessionStorage.getItem('bootScreenSeen');
  } catch (e) {
    return true; // Show if storage unavailable
  }
}

function markBootScreenSeen() {
  try {
    sessionStorage.setItem('bootScreenSeen', 'true');
  } catch (e) {
    // Ignore storage errors
  }
}

function hideBootScreen() {
  const bootScreen = document.getElementById('boot-screen');
  if (!bootScreen || bootScreen.classList.contains('hidden')) return;

  markBootScreenSeen();
  bootScreen.setAttribute('aria-label', 'Portfolio ready');
  bootScreen.classList.add('hidden');

  // Remove from DOM after animation, focus desktop, and open MySpace
  setTimeout(() => {
    bootScreen.remove();
    document.getElementById('desktop').focus();
    openMySpaceOnLoad();
  }, 300);
}

// Open MySpace window automatically on first load
function openMySpaceOnLoad() {
  if (isMobile()) return;
  const myspaceIcon = icons.find(i => i.id === 'myspace');
  if (myspaceIcon) handleIconClick(myspaceIcon);
}

function initBootScreen(skipForDeepLink = false) {
  const bootScreen = document.getElementById('boot-screen');

  // A direct Thoughts post link lands straight on the post: no boot screen and
  // no desktop MySpace auto-open.
  if (skipForDeepLink) {
    if (bootScreen) {
      bootScreen.classList.add('instant-hide');
      bootScreen.remove();
    }
    markBootScreenSeen();
    return;
  }

  if (!shouldShowBootScreen()) {
    // Instantly hide without animation
    if (bootScreen) {
      bootScreen.classList.add('instant-hide');
      bootScreen.remove();
    }
    // Still open MySpace when boot screen is skipped
    openMySpaceOnLoad();
    return;
  }

  // Skip on click anywhere
  bootScreen.addEventListener('click', hideBootScreen);

  // Skip on any keypress
  const keyHandler = (e) => {
    hideBootScreen();
    document.removeEventListener('keydown', keyHandler);
  };
  document.addEventListener('keydown', keyHandler);

  // Skip on touch (mobile)
  bootScreen.addEventListener('touchstart', hideBootScreen, { passive: true });

  // Auto-hide after animation completes (4s progress + buffer)
  setTimeout(hideBootScreen, 4200);
}

// Initialize app
function init() {
  const initialRoute = parseThoughtsRoute(window.location.hash);
  initBootScreen(Boolean(initialRoute));
  initIcons();
  initQuickLaunch();
  initTaskbar();
  initKeyboard();
  initMobileBackButton();
  initResizeHandler();
  // Clear any leftover non-Thoughts hash on fresh load so windows don't auto-open.
  // Keep #/thoughts/<slug> so a cold deep link can open the post.
  if (window.location.hash && !initialRoute) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  window.addEventListener('hashchange', handleHashChange);
  if (initialRoute) handleHashChange();
}

init();
