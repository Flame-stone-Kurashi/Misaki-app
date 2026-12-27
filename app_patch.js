// app_patch.js - v2.2.7: 13–16 號場景支援獨立白天、黃昏(_dusk)、夜晚(_evening) 背景圖
function getSceneBackground(sceneId, timeStr) {
  let timeOfDay = 'day';
  if (timeStr) {
    const hour = parseInt(String(timeStr).split(':')[0], 10);
    if (!isNaN(hour)) {
      if (hour >= 16 && hour <= 18) {
        timeOfDay = 'dusk';
      } else if (hour >= 20 || hour < 6) {
        timeOfDay = 'evening';
      }
    } else {
      timeOfDay = timeStr;
    }
  }
  const baseScene = parseInt(sceneId, 10);
  if ([13, 14, 15, 16].includes(baseScene)) {
    if (timeOfDay === 'dusk') return `bg_${baseScene}_dusk.jpg`;
    if (timeOfDay === 'evening') return `bg_${baseScene}_evening.jpg`;
    return `bg_${baseScene}.jpg`;
  }
  if (timeOfDay === 'evening') return `bg_${baseScene}_evening.jpg`;
  return `bg_${baseScene}.jpg`;
}

function updateSceneBackground(sceneId, timeStr) {
  const bgUrl = getSceneBackground(sceneId, timeStr);
  const bgContainer = document.getElementById('scene-bg');
  if (bgContainer) {
    bgContainer.style.backgroundImage = `url("${bgUrl}")`;
    if (timeStr && (timeStr.includes('16:') || timeStr.includes('17:') || timeStr.includes('18:'))) {
      if ([13, 14, 15, 16].includes(parseInt(sceneId, 10))) {
        bgContainer.style.filter = 'none';
      } else {
        bgContainer.style.filter = 'sepia(0.2) saturate(1.4) hue-rotate(-15deg) brightness(0.95)';
      }
    } else {
      bgContainer.style.filter = 'none';
    }
  }
}
