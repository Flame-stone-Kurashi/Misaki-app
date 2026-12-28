Misaki App v2.2.0 — 完整 8 個自由切換場景整合包
===================================================

包含檔案：
1. index.html          — 已升至版本 2.2.0，載入 free_scenes.js + vocab patch + voice matcher
2. sw.js               — 已升至 misaki-app-cache-v2.2.0，快取清單已同步
3. app.js              — 已整合：
   - 獨立 windowless 無窗室內判斷（自由切換場景不套用黃昏濾鏡／夜景圖）
   - 地點彈窗雙分頁：「🗺️ 主線地點 (12)」vs「🏪 自由切換 (8)」
   - 自由切換不推進 2 小時遊戲時間，並內建營業時間檢查與重訪問候
   - 若專屬背景圖 bg_free_*.jpg 尚未上傳，會自動回退至現有室內背景圖（bg_6.jpg / bg_8.jpg / bg_4.jpg）
4. free_scenes.js      — 8 個自由切換場景資料定義（餐飲 3＋購物 5）
5. free_scenes_vocab_patch.js   — 32 條 MISAKI_VOCAB_DICT 擴充詞條
6. free_scenes_voice_matcher.js — 流暢模式語音判定函式

部署方式：直接將以上 6 個檔案覆蓋上 GitHub Pages Repo 即可。

本次修改：
- 地點彈窗分頁「主線地點」改為「景點及其它」
- 地點彈窗分頁「自由切換」改為「購物及餐廳」

v2.2.0 修改：
- 將木系咖啡店(2)、居酒屋(6)、便利店(7)、藥妝店(8) 移入「購物及餐廳」分頁，並從「景點及其它」分頁隱藏（採用純分流方案 A，保留全部任務與熱門話題掛鉤）。
- 新增 8 個自由切換場景統一改為切換時推進 +2 小時（22:00 切換走換日過場），並按推進後的時段檢查營業時間。

v2.2.0 修改：
- locations.js 與 brain.js：全面刪去「迪士尼」，「世界市集」改為「市集」，日文「ワールドバザール」改為「マーケット」(māketto)。
- app.js：
  - 每個場景按鈕標題後方統一加上「（切換 +2 小時）」。
  - 圖 3 移除「⭐ 常用店舖與餐廳」分類標題，將居酒屋／木系咖啡店併入「餐飲專門店」、便利店／藥妝店併入「購物實用區」。
  - 圖 4 居酒屋第 2 輪盲聽全敗時，完全隱藏綠色語音面板（刪除「尷尬微笑點頭／未聽清楚發音」列）。

v2.2.0 修改：
- 移除「餐飲專門店」與「購物實用區」分類標題後方的「（切換 +2 小時）」。
- 將所有場景名稱後方的「（切換 +2 小時）」改為「（+2H）」。

v2.2.0 修改：
- 移除所有場景按鈕名稱後方的「（+2H）」。
- 取消所有「購物及餐廳」場景的營業時間限制（改為全日開放，不再顯示休息中或營業時間字串）。

v2.2.0 修改：
- sw.js 的 OPTIONAL_MEDIA_ASSETS 補入 8 張自由切換場景圖片（bg_free_unagi.jpg、bg_free_sushi.jpg、bg_free_ramen.jpg、bg_free_apparel.jpg、bg_free_shoe.jpg、bg_free_souvenir.jpg、bg_free_electronics.jpg、bg_free_anime.jpg），並統一升至 v2.2.0。

v2.2.0 修改：
- 修正 crossfadeBackground 在快速切換（如動漫玩具店 → 電器店）時的殘留 onload 競態與解碼時序，改為先預載並 decode 再觸發雙層淡入淡出。

v2.2.0 修改：
- 主舞台背景 [bgImgA, bgImgB] error 回退統一經 crossfadeBackground() 處理，並加入 bgFallbackTriedSet 防重入保護。
- 劇情彈窗 CG 圖片 onerror 回退統一經 crossfadeStoryEpisodeImage() 處理，避免缺圖硬切。

v2.2.0 修改：
- 修正 enterFreeScene() 於 22:00 換日後未保留原自由切換場景（會隨機/錯誤跳回舊主線場景）的問題，改為傳入 destFreeSceneKey 並以 skipTimeAdvance: true 原地 10:00 醒返。
- 修正換日道別對白目的地名稱錯配，改為優先使用自由切換場景標題。
- 修正 isTrendingTopicsScene()，進入自由切換場景時隱藏「🔥 熱門話題」按鈕。
- 強化 triggerNextDayMorningArrival() 的 stageBlackoutCurtain 顯示與重繪觸發，確保黑幕過場穩定淡入淡出。

v2.2.0 修改：
- free_scenes.js 為全部 8 個自由切換場景補齊各 6 條自然粵語「我想說…」專屬對白選項（dialogueChoices）。
- app.js 嘅 openDialoguePickerDanmaku() 優先讀取 activeFreeSceneKey 對應嘅 dialogueChoices，唔再跌返去主題樂園（9 號場景）；若將來有自由切換場景未填選項則暫時留空顯示提示。

v2.2.0 修改：
- 換日喚醒自由切換場景時加入 suppressOpeningTurn: true，避免先閃出 openingTurn 再被 morningTurn 秒蓋。
- switchScene() 統一清除 activeFreeSceneKey，避免從 8 個新場景切返主線時殘留狀態。
- isCafeRainQuestEligibleForMorningAsk() 限制為非自由切換場景且 activeBgIndex === 2（木系咖啡店），防止於手信店等場景 10:00 跨場景彈出咖啡店詢問。
- triggerNextDayMorningArrival() 強化 stageBlackoutCurtain 的 opacity 與 display 控制，確保換日黑幕穩定遮罩與淡出。

v2.2.0 修改：
- 修正 v2.1.39/v2.1.40 打包時 free_scenes.js 未成功寫入 dialogueChoices 的問題，新增 window.MISAKI_FREE_SCENE_CHOICES 並自動掛載到 MISAKI_FREE_SCENES 各場景。
- app.js 讀取「我想說…」選項時同步回退檢查 window.MISAKI_FREE_SCENE_CHOICES[activeFreeSceneKey]。

v2.2.0 修改：
- 修正 free_scenes.js 中 window.MISAKI_FREE_SCENE_CHOICES 的鍵名（改為 unagi_shop / sushi_shop / ramen_shop / apparel_shop / shoe_shop / souvenir_shop / electronics_shop / anime_toy_shop，與 MISAKI_FREE_SCENES 完全對齊）並強制掛載到各場景 dialogueChoices。
- app.js 讀取自由切換場景選項時同步加上去 `_shop` 容錯回退。

v2.2.0 修改：
- free_scenes.js 為全部 8 個自由切換場景（各 6 條，共 48 條）補齊專屬完整 `replyTurn`（含 emotion、cantonese_chat、japanese_demo、romaji、kana_units、cantonese_meaning）。
- app.js 嘅 openDialoguePickerDanmaku() 點擊自由切換場景選項後改為直通 `presentVnTurn(opt.replyTurn, false, false)`，唔再經 handlePlayerAction() 嘅主線 vnEpisodes 模糊搜尋，徹底解決答非所問（撞去機場／居酒屋／藥妝店）問題。

v2.2.0 修改：
- 修正換日 10:00 喚醒自由切換場景時未補播該舖頭對白的問題（如電器店不再殘留池袋問東口對白）。
- 放寬 isCafeRainQuestEligibleForMorningAsk() 場景限制，完成居酒屋任務後翌日 10:00 在任何場景均可彈出限定甜品任務詢問。
- index.html 與 app.js 為地點選擇彈窗（圖 3）及劇情回顧彈窗（圖 4）加入 Flex 固定頂部標題列與獨立捲動區，向下滑動時紅框內容保持置頂。

v2.2.0 修改：
- 修正 v2.1.44 誤用不存在的選擇器（#locationPickerBackdrop / #storyReviewBackdrop）的問題，改為對應實際的 #scenePickerBackdrop 及 #storyReplayModal。
- 新增固定容器 #scenePickerTabBar 於 #scenePickerList 上方，將「景點及其它 / 購物及餐廳」分頁列移出捲動區，向下滑動時標題、副標及分頁列會一齊置頂。
- #storyReplayModal 的標題與副標固定於 .modal-box 頂部，僅 #storyReplayList 獨立捲動。

v2.2.0 修改：
- 修正拒絕木系咖啡店限定甜品任務（cafe_rain_later）後停在婉拒對白、未補播當前場景開場白／重訪白的問題。現在會先播放婉拒對白，再自動接續補播當前自由切換場景（revisitTurn / openingTurn）或主線場景（openingTurn）的對白，與主線流程一致。

v2.2.0 修改：
- 移除木系咖啡店雨天任務（cafe_rain_quest_v1）結局徽章中的「2A」及「2B」字樣（改為「結局（照顧食藥）」與「結局（203 室無人）」）。

v2.2.0 修改：
- 修正完成木系咖啡店雨天任務 A 結局（cr_ch2_2a_care）後按「完結」仍會跌入 B 結局（cr_ch2_2b_door）的問題。

v2.2.0 修改：
- 修正 Misaki 立繪講話時切換開合口圖片造成的跳動／閃爍：CSS 停用 .char-sprite 與 .story-ep-sprite 的 transition 並啟用 backface-visibility 鎖定；stepMouth() 加入預載與同圖略過判斷。

v2.2.0 修改：
- 還原 stepMouth() 同步切換開合口圖片（移除 v2.1.49 的 new Image() 非同步預載延遲），恢復場景內 Misaki 講話時的口部動作。
- 保留 CSS 防閃跳設定（transition: none !important 與 backface-visibility: hidden）及 openSrc === closedSrc 防呆判斷。

v2.2.0 修改：
- 修正新 8 個自由切換場景點擊「我想說…」選項時呼叫 `presentVnTurn(opt.replyTurn, false, false)`（shouldAutoPlay=false）導致唔自動播語音及冇口部動作的問題，改為 `true` 與主線一致。

v2.2.0 修改：
- 在 advanceGameHourByTwo() 及初始化檢查加入 `!activeFreeSceneKey` 隔離，修正身處 8 個自由切換場景（如電器店）踏入 20:00 時誤播「手作工坊閉店」對白的問題。
- 在 renderLayers() 加入自由切換場景優先判斷，避免重繪時背景圖或 sceneTag 跌回主線 activeBgIndex。
- 在重設任務按鈕（池袋／藥妝店／警崗／居酒屋／手作工坊）補上 `!activeFreeSceneKey` 隔離，並補齊 `cr_ch2_2b_door` 的分支結局對稱守衛。

v2.2.0 修改：
- 清理 switchScene() 內 activeFreeSceneKey 的重複賦值，統一重設為 ''。
- 清理 index.html 殘留的舊版號 query string（統一更新為 ?v=2.2.0）。
- 版號與 Service Worker 快取同步更新至 版本 2.2.0（misaki-app-cache-v2.2.0）。

v2.2.0 修改：
- buildMisakiLlmSystemPrompt() 優先讀取自由切換場景標題，避免 AI 對話誤報主線地點。
- 收藏紀錄與選項回退加入自由切換場景優先判斷。
- 清理 index.html 殘留的舊版號字串，並同步升至 版本 2.2.0（misaki-app-cache-v2.2.0）。

v2.2.0 修改：
- 封死最後 6 處主線 activeBgIndex 穿透點：
  1. getCrossSceneDiaryBridge（L5394）：自由切換場景下不觸發主線跨場景日記橋接。
  2. evaluateMisakiSpokenJapanese（L5409, L5651）：自由場景傳入 0 代替主線索引。
  3. lookupMisakiScene360Translation（L7193）：自由場景傳入 0 代替主線索引。
  4. buildOfflineTeachJapaneseFallbackTurn（L7222）：自由場景傳入 0 代替主線索引。
  5. tryMisakiBrainDirectReply（L7234）：自由切換場景下跳過主線大腦直覆，避免誤播主線舊場景對白。
- 版號與 Service Worker 快取同步更新至 版本 2.2.0（misaki-app-cache-v2.2.0）。

v2.2.0 修改：
- 徹底修復 triggerNextDayMorningArrival() 第 5 步死碼 Bug：原本 `if (destLoc && destLoc.openingTurn)` 寫在 `else if (destFreeScene)` 之前，導致從自由切換場景跨日醒來時永遠誤播主線（如池袋街頭）開場白。現已將 `if (destFreeScene)` 移至最前並獨立 `return`，亦阻擋主線 `koban_a`／機場檢查穿透。
- 版號與 Service Worker 快取同步更新至 版本 2.2.0（misaki-app-cache-v2.2.0）。

v2.2.0 修改：
- 修正收藏／歷史回放點擊跳轉主線場景時（L4090），若當前身處自由切換場景，會因 activeBgIndex 相同而漏切場景的 Bug。
- 修正 handlePlayerAction() 的 didSwitchScene 判斷，確保由自由場景轉入主線場景時狀態一致。
- 版號與 Service Worker 快取同步更新至 版本 2.2.0（misaki-app-cache-v2.2.0）。

v2.2.0 修改：
- 建立統一場景上下文函式 getCurrentSceneContext()，收口主線 12 場景與自由切換 8 場景的身份、背景、日夜遮罩、預設選項、收藏、LLM Prompt 及語音／離線回退入口。
- 版號與 Service Worker 快取同步更新至 版本 2.2.0（misaki-app-cache-v2.2.0）。

v2.2.0 修改：
- 封死最後 5 處殘留 activeBgIndex 穿透點（全部收口至 getCurrentSceneContext()）：
  1. 收藏寫入（L3979）：scene 與 sceneTag 改讀 _sceneCtxFav。
  2. 熱門話題（L4249、L4884）：按鈕與回退主題限制於主線場景。
  3. 彈幕 fallback 與場景旗標（L4351、L4359–L4362）：加上 kind === 'main' 守衛。
  4. 劇集關鍵字比對（L5348、L5361）：精準比對與同場景計分限制於主線場景。
- 版號與 Service Worker 快取同步更新至 版本 2.2.0（misaki-app-cache-v2.2.0）。

v2.2.0 修改：
- 修正「劇情回顧」解鎖判斷（L3657–L3658）：為 cafe_rain 補上 cafeRainQuestState.completed 兜底，避免舊存檔已完成限定甜品任務但因缺乏 chosenRoute / unlockedEpisodes 而顯示「??? / 未解鎖」。
- 版號與 Service Worker 快取同步更新至 版本 2.2.0（misaki-app-cache-v2.2.0）。

v2.2.0 修改：
- 清除剩餘「1A 路線」「1B 路線」及相關路線字眼。
- 版號與 Service Worker 快取同步更新至 版本 2.2.0（misaki-app-cache-v2.2.0）。

v2.2.0 修改：
- 提示彈窗移除原第 2 項「想切換地點／場景」及相關轉場指令／例子，原第 3 項「想練習日文發音」順延為第 2 項。
- 停用輸入框／自由對話觸發轉場，改為只接受「地點清單」明確傳入 forcedScene 進行切換；保留「地點清單」按鈕。
- 版號與 Service Worker 快取同步更新至 版本 2.2.0（misaki-app-cache-v2.2.0）。

v2.2.0 發布：
- 正式升版至 版本 2.2.0（Service Worker 快取：misaki-app-cache-v2.2.0）。
- 延續 v2.1.63 所有修正：移除提示第 2 項及轉場引導、停用輸入框／自由對話觸發轉場（保留「地點清單」按鈕）、清除 UI 路線／1A／1B 字眼及保留 cafe_rain 劇情回顧 completed 兜底。

v2.2.1 發布：
- 正式升版至 版本 2.2.1（Service Worker 快取：misaki-app-cache-v2.2.1）。
- app.js：修正「劇情回顧」解鎖判斷（移除 cafe_rain 僅憑 completed 就同時解鎖兩條分支嘅兜底，並分開判斷 workshop_shape / workshop_tea 對應路線）。
- locations.js：清理 MISAKI_KANJI_ROMAJI_LEXICON 內重複鍵。
- 統一 brain.js、locations.js、sw.js 頂部版本註釋至 2.2.1，並同步 index.html、app.js、sw.js 資源版本參數至 ?v=2.2.1。

v2.2.2 發布：
- 新增 8 個自由切換場景「單字挑戰」微事件（無需新圖片）：點選 2 條「我想說」對白後出現「單字挑戰」，點擊後 Misaki 講「好啦！睇下你講唔講到先~」並彈出單字與英文拼音，提供 3 次機會（超寬鬆命中 1 個音節即過關），成功後鎖定「挑戰成功」加邊徽章。

v2.2.3 發布：
- 修正 8 個自由切換場景「單字挑戰」共用之 `wcMicBtn` 錄音流程（`app.js`）：加入 `isWcRecording` 手動完成開關與 `wcTranscriptBuf` 即時字幕，並在 `onerror` 區分 `not-allowed` / `service-not-allowed` 與 `no-speech`，避免第 2、3 次未畀用戶講日文就提早結算扣光次數。
- 關閉單字挑戰彈窗時同步重置錄音狀態與按鈕文字。
- 統一升版至 版本 2.2.3（Service Worker 快取：misaki-app-cache-v2.2.3，資源參數 ?v=2.2.3）。

v2.2.4 發布：
- 修正木系咖啡店雨天任務第 2 章（cafe_rain_ch2）完結時誤寫入 'cafe_rain_ch2' 導致「劇情回顧」唔解鎖嘅 Bug：改為寫入對應嘅 cafe_rain_a / cafe_rain_b 分支 key，並於 renderStoryReplayList() 重讀 localStorage。
- 統一升版至 版本 2.2.4（Service Worker 快取：misaki-app-cache-v2.2.4，資源參數 ?v=2.2.4）。

v2.2.5 發布：
- 修正木系咖啡店雨天任務分支跳轉至 cafe_rain_ch2 時未記錄 chosenRoute（cafe_rain_a / cafe_rain_b）導致完結後回顧卡唔解鎖嘅 Bug。
- 統一升版至 版本 2.2.5（Service Worker 快取：misaki-app-cache-v2.2.5，資源參數 ?v=2.2.5）。

v2.2.6 發布：
- 加入 4 個新場景（動物園、台場、淺草雷門、晴空塔）至 free_scenes.js，均含開場白、重訪白、6 條「我想說」對白、單字挑戰及背景回退保護。
- 同步更新 free_scenes_voice_matcher.js 與 sw.js 快取清單至 misaki-app-cache-v2.2.6（?v=2.2.6）。

v2.2.6（分流修正）：
- 將動物園（Scene 13）、台場（Scene 14）、淺草雷門（Scene 15）、晴空塔（Scene 16）移入 locations.js（MISAKI_LOCATIONS → 「景點及其它」分頁），還原 free_scenes.js 僅保留原有 8 個自由切換場景，避免影響既有錄音與自由切換狀態。

v2.2.7 發布：
- 確認動物園（Scene 13）、台場（Scene 14）、淺草雷門（Scene 15）、晴空塔（Scene 16）已掛載於 locations.js（景點及其它分頁），並於 app.js 加入黃昏 _dusk.jpg 優先讀取與自動回退濾鏡。
- sw.js 同步加入 13–16 號場景日間、黃昏、夜晚共 12 張圖片快取清單（misaki-app-cache-v2.2.7）。

v2.2.8 發布：
- 修正 locations.js 內動物園（Scene 13）、台場（Scene 14）、淺草雷門（Scene 15）、晴空塔（Scene 16）誤置於 MISAKI_FREE_CHAT_POOL 尾端嘅問題，現已正確移入 window.MISAKI_LOCATIONS（「景點及其它」分頁顯示 12 個場景）。
- index.html 改為註冊 ./sw.js?v=2.2.8，並統一升版至 版本 2.2.8（misaki-app-cache-v2.2.8、?v=2.2.8）。

v2.2.9 發布：
- 修正切換至動物園（13）、台場（14）、淺草雷門（15）、晴空塔（16）時，因 MISAKI_EPISODES 未收錄「前往XX」而跌入 freeChatPool 罐頭對白的問題；改為優先播放各場景專屬 openingTurn。
- 統一升版至 版本 2.2.9（misaki-app-cache-v2.2.9、?v=2.2.9）。

v2.3.0 發布：
- 新增 2 日遊任務狀態儲存（misaki_two_day_trip_quest_v1：triggered、completed、unlockedEpisodes）與觸發守衛（完成雨天任務＋8 個自由切換場景單字挑戰，保留探索感、不顯示 X/8 進度）。
- 地點清單內 13–16 號場景（動物園、台場、淺草雷門、晴空塔）於未完成 2 日遊前顯示 🔒 鎖定灰底，並於 handlePlayerAction 加入防穿透守衛。
- 設定選單新增「🔄 重設 2 日遊任務」測試掣。
- 統一升版至 版本 2.3.0（misaki-app-cache-v2.3.0、?v=2.3.0）。

v2.4.0 發布：
- 還原 free_scenes.js 內 8 個自由切換場景各 6 條（共 48 條）完整對白與掛載邏輯，並保留 wordChallenge 與背景回退保護。
- 同步更新 free_scenes_vocab_patch.js 與 free_scenes_voice_matcher.js（保留 extraRomaji 容錯）。
- 統一升版至 版本 2.4.0（misaki-app-cache-v2.4.0、?v=2.4.0）。

v2.4.0 發布：
- 修正 v2.4.0 打包時 free_scenes.js 遺漏寫入 window.MISAKI_FREE_SCENE_CHOICES 導致 8 個自由切換場景「我想說…」顯示空白的問題，並經 Node 驗證 8 個場景共 48 條對白全部掛載。
- 統一升版至 版本 2.4.0（misaki-app-cache-v2.4.0、?v=2.4.0）。

v2.4.0 發布：
- 新增完整「2 日遊」9 站劇情（Day 1：木系咖啡店、動物園、壽司店、台場、拉麵店；Day 2：淺草雷門、鰻魚飯專門店、晴空塔、居酒屋），每站含兩段對白與 A/B CG 分歧選項。
- 2 日遊邀請彈出後加入「出發」／「遲啲先」選擇掣。
- CG 圖片暫以黑色佔位圖（SVG Data URL）代替，方便先測試流程；完成全部 9 站後自動解鎖 13–16 號場景自由進出。
- 統一升版至 版本 2.4.0（misaki-app-cache-v2.4.0、?v=2.4.0）。
