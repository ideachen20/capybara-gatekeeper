// Capybara Gatekeeper v2 - Eye Protection Mode
// Tracks continuous work time and forces breaks to protect your eyes

const DEFAULT_SETTINGS = {
  workLimit: 60,        // minutes of continuous work before break
  breakDuration: 5,     // minutes of forced break
  enabled: true
};

// Initialize settings on install
chrome.runtime.onInstalled.addListener(async () => {
  const data = await chrome.storage.local.get('settings');
  if (!data.settings) {
    await chrome.storage.local.set({
      settings: DEFAULT_SETTINGS,
      workTime: 0,          // seconds of continuous work
      isBreaking: false,
      breakEndTime: 0,
      lastTickTime: Date.now()
    });
  }
});

// Check if browser is actively being used
async function isBrowserActive() {
  try {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    return tabs.length > 0;
  } catch {
    return false;
  }
}

// Main tracking loop
async function tick() {
  const data = await chrome.storage.local.get(['settings', 'workTime', 'isBreaking', 'breakEndTime', 'lastTickTime']);
  const settings = data.settings || DEFAULT_SETTINGS;

  if (!settings.enabled) return;

  // If currently on break, check if break is over
  if (data.isBreaking) {
    if (Date.now() >= data.breakEndTime) {
      await endBreak();
    }
    return;
  }

  // Track work time
  const active = await isBrowserActive();
  if (active) {
    const now = Date.now();
    const lastTick = data.lastTickTime || now;
    const elapsed = Math.min((now - lastTick) / 1000, 10); // max 10 seconds per tick to handle sleep/suspend

    const newWorkTime = (data.workTime || 0) + elapsed;
    await chrome.storage.local.set({
      workTime: newWorkTime,
      lastTickTime: now
    });

    // Check if work limit reached
    const limitSeconds = settings.workLimit * 60;
    if (newWorkTime >= limitSeconds) {
      await triggerBreak(settings.breakDuration);
    }
  } else {
    await chrome.storage.local.set({ lastTickTime: Date.now() });
  }
}

async function triggerBreak(breakMinutes) {
  const breakEndTime = Date.now() + breakMinutes * 60 * 1000;
  await chrome.storage.local.set({
    isBreaking: true,
    breakEndTime: breakEndTime,
    workTime: 0  // reset work timer
  });

  // Notify ALL open tabs to show capybara
  const tabs = await chrome.tabs.query({});
  for (const tab of tabs) {
    try {
      await chrome.tabs.sendMessage(tab.id, {
        action: 'showCapybara',
        breakEndTime: breakEndTime
      });
    } catch (e) {
      // Content script might not be loaded on some pages (chrome://, etc.)
    }
  }

  // Set alarm to end break
  chrome.alarms.create('breakEnd', { delayInMinutes: breakMinutes });
}

async function endBreak() {
  await chrome.storage.local.set({
    isBreaking: false,
    breakEndTime: 0,
    workTime: 0,
    lastTickTime: Date.now()
  });

  // Notify all tabs to hide capybara
  const tabs = await chrome.tabs.query({});
  for (const tab of tabs) {
    try {
      await chrome.tabs.sendMessage(tab.id, { action: 'hideCapybara' });
    } catch (e) {}
  }
}

// Handle alarm
chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'breakEnd') {
    await endBreak();
  }
});

// Run tick every 3 seconds
setInterval(tick, 3000);

// Also handle when a new tab is opened during break - show capybara immediately
chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete') {
    const data = await chrome.storage.local.get(['isBreaking', 'breakEndTime']);
    if (data.isBreaking && data.breakEndTime > Date.now()) {
      try {
        await chrome.tabs.sendMessage(tabId, {
          action: 'showCapybara',
          breakEndTime: data.breakEndTime
        });
      } catch (e) {}
    }
  }
});

// Listen for messages from popup or content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'getStatus') {
    chrome.storage.local.get(['settings', 'workTime', 'isBreaking', 'breakEndTime']).then(data => {
      sendResponse(data);
    });
    return true;
  }

  if (message.action === 'updateSettings') {
    chrome.storage.local.set({ settings: message.settings }).then(() => {
      sendResponse({ success: true });
    });
    return true;
  }

  if (message.action === 'resetTimer') {
    chrome.storage.local.set({ workTime: 0, lastTickTime: Date.now() }).then(() => {
      sendResponse({ success: true });
    });
    return true;
  }

  if (message.action === 'checkBreakStatus') {
    chrome.storage.local.get(['isBreaking', 'breakEndTime']).then(data => {
      sendResponse(data);
    });
    return true;
  }
});
