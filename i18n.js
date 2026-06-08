// Capybara Gatekeeper - Internationalization (i18n)

const CAPYBARA_I18N = {
  en: {
    // Overlay
    overlayTitle: '🦫 Time to take a break!',
    overlaySubtitle: "You've been working too long~\nLook away from the screen and rest your eyes",
    overlayHint: 'The capybara will leave when the timer ends...',
    // Popup
    popupSubtitle: 'Eye protection — Work 1 hour, rest 5 minutes',
    statusWorkTime: 'Continuous work time',
    statusUntilBreak: 'Until next break',
    minutes: 'min',
    tipTitle: '👀 Eye Care Tip',
    tipContent: 'Look at something far away, close your eyes, or stand up and stretch!',
    settingsTitle: '⚙️ Settings',
    settingEnabled: 'Enable eye protection',
    settingWorkLimit: 'Work limit (min)',
    settingBreakDuration: 'Break duration (min)',
    btnSave: 'Save Settings',
    btnReset: 'Reset Timer',
    btnSaved: '✓ Saved!',
    btnResetDone: '✓ Reset!',
    breakActive: '🦫 On break!',
    breakRemaining: '{n} min left',
    footer: 'Capybara Gatekeeper v2.1 — Protect your eyes, chill like a capybara 🌿'
  },
  'zh-TW': {
    overlayTitle: '🦫 休息一下吧！',
    overlaySubtitle: '你已經連續工作太久了～\n看看遠方，讓眼睛休息一下',
    overlayHint: '水豚會在倒數結束後離開，請好好休息眼睛 👀',
    popupSubtitle: '護眼小幫手 — 工作一小時，休息五分鐘',
    statusWorkTime: '連續工作時間',
    statusUntilBreak: '距離下次休息',
    minutes: '分鐘',
    tipTitle: '👀 護眼小提醒',
    tipContent: '休息時請看看遠方、閉眼放鬆、或起來走動伸展一下！',
    settingsTitle: '⚙️ 設定',
    settingEnabled: '啟用護眼提醒',
    settingWorkLimit: '工作上限（分鐘）',
    settingBreakDuration: '休息時間（分鐘）',
    btnSave: '儲存設定',
    btnReset: '重設計時器',
    btnSaved: '✓ 已儲存！',
    btnResetDone: '✓ 已重設！',
    breakActive: '🦫 休息中！',
    breakRemaining: '剩餘 {n} 分鐘',
    footer: 'Capybara Gatekeeper v2.1 — 保護眼睛，像水豚一樣放鬆 🌿'
  },
  zh: {
    overlayTitle: '🦫 休息一下吧！',
    overlaySubtitle: '你已经连续工作太久了～\n看看远方，让眼睛休息一下',
    overlayHint: '水豚会在倒数结束后离开，请好好休息眼睛 👀',
    popupSubtitle: '护眼小帮手 — 工作一小时，休息五分钟',
    statusWorkTime: '连续工作时间',
    statusUntilBreak: '距离下次休息',
    minutes: '分钟',
    tipTitle: '👀 护眼小提醒',
    tipContent: '休息时请看看远方、闭眼放松、或起来走动伸展一下！',
    settingsTitle: '⚙️ 设置',
    settingEnabled: '启用护眼提醒',
    settingWorkLimit: '工作上限（分钟）',
    settingBreakDuration: '休息时间（分钟）',
    btnSave: '保存设置',
    btnReset: '重置计时器',
    btnSaved: '✓ 已保存！',
    btnResetDone: '✓ 已重置！',
    breakActive: '🦫 休息中！',
    breakRemaining: '剩余 {n} 分钟',
    footer: 'Capybara Gatekeeper v2.1 — 保护眼睛，像水豚一样放松 🌿'
  },
  ja: {
    overlayTitle: '🦫 休憩しましょう！',
    overlaySubtitle: '長時間お仕事お疲れさま～\n遠くを見て、目を休めてね',
    overlayHint: 'カピバラはタイマーが終わったら帰ります 👀',
    popupSubtitle: '目の保護 — 1時間作業、5分休憩',
    statusWorkTime: '連続作業時間',
    statusUntilBreak: '次の休憩まで',
    minutes: '分',
    tipTitle: '👀 目のケアヒント',
    tipContent: '遠くを見たり、目を閉じたり、立ち上がってストレッチしましょう！',
    settingsTitle: '⚙️ 設定',
    settingEnabled: '目の保護を有効にする',
    settingWorkLimit: '作業上限（分）',
    settingBreakDuration: '休憩時間（分）',
    btnSave: '設定を保存',
    btnReset: 'タイマーをリセット',
    btnSaved: '✓ 保存しました！',
    btnResetDone: '✓ リセット！',
    breakActive: '🦫 休憩中！',
    breakRemaining: '残り {n} 分',
    footer: 'Capybara Gatekeeper v2.1 — 目を守って、カピバラのようにリラックス 🌿'
  },
  ko: {
    overlayTitle: '🦫 잠깐 쉬어가요!',
    overlaySubtitle: '너무 오래 일했어요~\n멀리 보면서 눈을 쉬게 해주세요',
    overlayHint: '카피바라는 타이머가 끝나면 떠날 거예요 👀',
    popupSubtitle: '눈 보호 — 1시간 일하고, 5분 쉬기',
    statusWorkTime: '연속 작업 시간',
    statusUntilBreak: '다음 휴식까지',
    minutes: '분',
    tipTitle: '👀 눈 건강 팁',
    tipContent: '멀리 보기, 눈 감기, 일어나서 스트레칭하기!',
    settingsTitle: '⚙️ 설정',
    settingEnabled: '눈 보호 알림 켜기',
    settingWorkLimit: '작업 제한 (분)',
    settingBreakDuration: '휴식 시간 (분)',
    btnSave: '설정 저장',
    btnReset: '타이머 초기화',
    btnSaved: '✓ 저장됨!',
    btnResetDone: '✓ 초기화!',
    breakActive: '🦫 휴식 중!',
    breakRemaining: '{n}분 남음',
    footer: 'Capybara Gatekeeper v2.1 — 눈을 보호하고, 카피바라처럼 릴렉스 🌿'
  }
};

function getLocale() {
  const lang = navigator.language || navigator.userLanguage || 'en';
  // Check exact match first (e.g. zh-TW)
  if (CAPYBARA_I18N[lang]) return lang;
  // Check base language (e.g. zh, en, ja, ko)
  const base = lang.split('-')[0];
  if (CAPYBARA_I18N[base]) return base;
  // Default to English
  return 'en';
}

function t(key) {
  const locale = getLocale();
  return CAPYBARA_I18N[locale][key] || CAPYBARA_I18N['en'][key] || key;
}
