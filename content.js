// Capybara Gatekeeper v2.1 - Content Script (3D Pop-out Style + i18n)

(function() {
  'use strict';

  // --- Inline i18n for content script (cannot import modules) ---
  const CAPYBARA_I18N = {
    en: {
      overlayTitle: '🦫 Time to take a break!',
      overlaySubtitle: "You've been working too long~<br>Look away from the screen and rest your eyes",
      overlayHint: 'The capybara will leave when the timer ends...'
    },
    'zh-TW': {
      overlayTitle: '🦫 休息一下吧！',
      overlaySubtitle: '你已經連續工作太久了～<br>看看遠方，讓眼睛休息一下',
      overlayHint: '水豚會在倒數結束後離開，請好好休息眼睛 👀'
    },
    zh: {
      overlayTitle: '🦫 休息一下吧！',
      overlaySubtitle: '你已经连续工作太久了～<br>看看远方，让眼睛休息一下',
      overlayHint: '水豚会在倒数结束后离开，请好好休息眼睛 👀'
    },
    ja: {
      overlayTitle: '🦫 休憩しましょう！',
      overlaySubtitle: '長時間お仕事お疲れさま～<br>遠くを見て、目を休めてね',
      overlayHint: 'カピバラはタイマーが終わったら帰ります 👀'
    },
    ko: {
      overlayTitle: '🦫 잠깐 쉬어가요!',
      overlaySubtitle: '너무 오래 일했어요~<br>멀리 보면서 눈을 쉬게 해주세요',
      overlayHint: '카피바라는 타이머가 끝나면 떠날 거예요 👀'
    }
  };

  function getLocale() {
    const lang = navigator.language || navigator.userLanguage || 'en';
    if (CAPYBARA_I18N[lang]) return lang;
    const base = lang.split('-')[0];
    if (CAPYBARA_I18N[base]) return base;
    return 'en';
  }

  function t(key) {
    const locale = getLocale();
    return (CAPYBARA_I18N[locale] && CAPYBARA_I18N[locale][key]) || CAPYBARA_I18N['en'][key] || key;
  }
  // --- End i18n ---

  let overlay = null;
  let countdownInterval = null;

  function createOverlay(breakEndTime) {
    if (overlay) return;

    overlay = document.createElement('div');
    overlay.id = 'capybara-gatekeeper-overlay';

    const capybaraImg = chrome.runtime.getURL('images/capybara_block.png');

    overlay.innerHTML = `
      <div class="capybara-backdrop"></div>
      <div class="capybara-timer-container">
        <div class="capybara-timer-box">
          <span id="capybara-countdown">--:--</span>
        </div>
      </div>
      <div class="capybara-message-bubble">
        <div class="capybara-bubble-content">
          <p class="capybara-bubble-title">${t('overlayTitle')}</p>
          <p>${t('overlaySubtitle')}</p>
        </div>
      </div>
      <div class="capybara-image-container">
        <img src="${capybaraImg}" alt="Capybara says rest your eyes!" class="capybara-main-image" />
      </div>
    `;

    document.body.appendChild(overlay);

    // Start countdown
    updateCountdown(breakEndTime);
    countdownInterval = setInterval(() => updateCountdown(breakEndTime), 1000);

    // Animate in
    requestAnimationFrame(() => {
      overlay.classList.add('capybara-visible');
    });
  }

  function updateCountdown(breakEndTime) {
    const now = Date.now();
    const remaining = Math.max(0, breakEndTime - now);

    if (remaining <= 0) {
      removeOverlay();
      return;
    }

    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    const display = `${minutes}:${seconds.toString().padStart(2, '0')}`;

    const countdownEl = document.getElementById('capybara-countdown');
    if (countdownEl) {
      countdownEl.textContent = display;
    }
  }

  function removeOverlay() {
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }

    if (overlay) {
      overlay.classList.remove('capybara-visible');
      overlay.classList.add('capybara-hiding');
      setTimeout(() => {
        if (overlay && overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
        overlay = null;
      }, 600);
    }
  }

  // Listen for messages from background
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'showCapybara') {
      createOverlay(message.breakEndTime);
    } else if (message.action === 'hideCapybara') {
      removeOverlay();
    }
  });

  // Check if we should show overlay on page load
  chrome.runtime.sendMessage({ action: 'checkBreakStatus' }, (response) => {
    if (response && response.isBreaking && response.breakEndTime > Date.now()) {
      createOverlay(response.breakEndTime);
    }
  });

})();
