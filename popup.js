// Capybara Gatekeeper v2.1 - Popup Script (with i18n)

document.addEventListener('DOMContentLoaded', async () => {
  // --- Apply i18n labels ---
  document.getElementById('popupSubtitle').textContent = t('popupSubtitle');
  document.getElementById('labelWorkTime').textContent = t('statusWorkTime');
  document.getElementById('labelUntilBreak').textContent = t('statusUntilBreak');
  document.getElementById('tipTitle').textContent = t('tipTitle');
  document.getElementById('tipContent').textContent = t('tipContent');
  document.getElementById('settingsTitle').textContent = t('settingsTitle');
  document.getElementById('labelEnabled').textContent = t('settingEnabled');
  document.getElementById('labelWorkLimit').textContent = t('settingWorkLimit');
  document.getElementById('labelBreakDuration').textContent = t('settingBreakDuration');
  document.getElementById('saveBtn').textContent = t('btnSave');
  document.getElementById('resetBtn').textContent = t('btnReset');
  document.getElementById('footer').textContent = t('footer');

  const enabledToggle = document.getElementById('enabledToggle');
  const workLimitInput = document.getElementById('workLimit');
  const breakDurationInput = document.getElementById('breakDuration');
  const saveBtn = document.getElementById('saveBtn');
  const resetBtn = document.getElementById('resetBtn');
  const workTimeEl = document.getElementById('workTime');
  const timeUntilBreakEl = document.getElementById('timeUntilBreak');
  const progressFill = document.getElementById('progressFill');
  const statusBar = document.getElementById('statusBar');

  // Load current status
  chrome.runtime.sendMessage({ action: 'getStatus' }, (response) => {
    if (!response) return;

    const settings = response.settings || {};
    const workTime = response.workTime || 0;
    const isBreaking = response.isBreaking || false;
    const breakEndTime = response.breakEndTime || 0;

    // Update settings UI
    enabledToggle.checked = settings.enabled !== false;
    workLimitInput.value = settings.workLimit || 60;
    breakDurationInput.value = settings.breakDuration || 5;

    // Update status display
    const minutesWorked = Math.floor(workTime / 60);
    const limitMinutes = settings.workLimit || 60;
    const minutesLeft = Math.max(0, limitMinutes - minutesWorked);

    workTimeEl.textContent = `${minutesWorked} ${t('minutes')}`;
    timeUntilBreakEl.textContent = `${minutesLeft} ${t('minutes')}`;

    const progress = Math.min((workTime / (limitMinutes * 60)) * 100, 100);
    progressFill.style.width = `${progress}%`;

    if (progress > 80) {
      progressFill.style.background = 'linear-gradient(90deg, #ff9800, #f44336)';
    }

    // Show break status
    if (isBreaking && breakEndTime > Date.now()) {
      statusBar.classList.add('break-active');
      const remaining = Math.ceil((breakEndTime - Date.now()) / 60000);
      workTimeEl.textContent = t('breakActive');
      timeUntilBreakEl.textContent = t('breakRemaining').replace('{n}', remaining);
      progressFill.style.width = '100%';
      progressFill.style.background = 'linear-gradient(90deg, #8B6914, #A0522D)';
    }
  });

  // Save settings
  saveBtn.addEventListener('click', () => {
    const settings = {
      enabled: enabledToggle.checked,
      workLimit: parseInt(workLimitInput.value) || 60,
      breakDuration: parseInt(breakDurationInput.value) || 5
    };

    chrome.runtime.sendMessage({ action: 'updateSettings', settings }, (response) => {
      if (response && response.success) {
        saveBtn.textContent = t('btnSaved');
        saveBtn.style.background = '#6B8E23';
        setTimeout(() => {
          saveBtn.textContent = t('btnSave');
          saveBtn.style.background = '';
        }, 1500);
      }
    });
  });

  // Reset timer
  resetBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'resetTimer' }, (response) => {
      if (response && response.success) {
        const limitMinutes = parseInt(workLimitInput.value) || 60;
        workTimeEl.textContent = `0 ${t('minutes')}`;
        timeUntilBreakEl.textContent = `${limitMinutes} ${t('minutes')}`;
        progressFill.style.width = '0%';
        progressFill.style.background = '';
        resetBtn.textContent = t('btnResetDone');
        setTimeout(() => {
          resetBtn.textContent = t('btnReset');
        }, 1500);
      }
    });
  });
});
