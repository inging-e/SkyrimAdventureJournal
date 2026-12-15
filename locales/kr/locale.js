/* =========================================================================
   Skyrim Adventure Journal — Korean Locale (v1.1) [Part 1 / 16]
   =========================================================================
   번역자 안내 (TRANSLATOR GUIDE):
   - 이 파일(locale.js)만 수정하면 됩니다. Book.html은 건드리지 마세요.
   - 모든 객체 키(key)와 {name}, {loc}, {count} 같은 치환자는 원형 그대로 유지하세요.
   - dateFormat.useRawNumbers를 true로 두면 C++에서 넘긴 원시 날짜 숫자를
     아래 한국어 템플릿 형식으로 자동 조합합니다.
   ========================================================================= */

window.SAJ_LOCALE = {
  meta: {
    lang: "ko",
    htmlLang: "ko",
    dir: "ltr",
    version: "1.2",
    localeName: "한국어 (Korean)",
    author: "Skyrim Adventure Journal"
  },

  fonts: {
    googleFontsUrl:
      "https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Noto+Sans+KR:wght@400;500;700&family=Song+Myung&display=swap",
    title: "'Song Myung', 'Gowun Batang', 'Batang', Georgia, serif",
    serif: "'Gowun Batang', 'Batang', Georgia, serif",
    sans: "'Noto Sans KR', 'Malgun Gothic', -apple-system, BlinkMacSystemFont, sans-serif"
  },

  dateFormat: {
    useRawNumbers: true,
    months: [
      "아침별의 달",
      "여명의 달",
      "첫 씨앗의 달",
      "비의 손의 달",
      "두 번째 씨앗의 달",
      "한해의 달",
      "태양 정점의 달",
      "마지막 씨앗의 달",
      "난로불의 달",
      "서리내림의 달",
      "해넘이의 달",
      "저녁별의 달"
    ],
    gameDateTemplate: "4E {year}년 {month} {day}일",
    chronicleDateTemplate: "4E {year}년 {month} {day}일",
    dayLabelTemplate: "여정 {day}일차",
    realDateSuffix: " ({date})",
    realDaySuffix: " (실제 {day}일차)",
    waxDateFallback: "4E 201",
    ordinalRules: {
      default: "일",
      1: "일",
      2: "일",
      3: "일"
    }
  },

  /* 18개 스카이림 기본 스킬 키 (C++ DLL 키 -> 한국어 표시명) */
  skillNames: {
    "One-Handed": "한손 무기",
    "Two-Handed": "양손 무기",
    "Archery": "궁술",
    "Block": "방어",
    "Smithing": "제련",
    "Heavy Armor": "중갑",
    "Light Armor": "경갑",
    "Pickpocket": "소매치기",
    "Lockpicking": "자물쇠 따기",
    "Sneak": "은신",
    "Alchemy": "연금술",
    "Speech": "화술",
    "Alteration": "변화 마법",
    "Conjuration": "소환 마법",
    "Destruction": "파괴 마법",
    "Illusion": "환영 마법",
    "Restoration": "회복 마법",
    "Enchanting": "마법부여"
  },

  genderLabels: {
    female: "여",
    male: "남",
    femaleFull: "여성",
    maleFull: "남성"
  },
/* ==================== [END OF PART 1 / 16] ==================== */
/* ==================== [START OF PART 2 / 16] ==================== */
  ui: {
    pageTitle: "스카이림 모험 일지 — Book v1.2",
    toolbarTitle: "📖 스카이림 모험 일지 v1.2",
    exitPreviewBtn: "브라우저 도구 열기 (ESC)",
    missingLocaleBanner:
      "⚠️ locale.js 파일을 찾을 수 없습니다. 이 HTML 파일과 같은 폴더에 locale.js를 두어야 정상적으로 표시됩니다.",

    toolbar: {
      loadJson: "📂 JSON 불러오기",
      loadJsonTitle: "SKSE 플러그인이 내보낸 *_journal_data.json 또는 AI JSON 오버레이 불러오기",
      loadPortrait: "🖼️ 초상화 설정",
      loadPortraitTitle: "1페이지 캐릭터 초상화 선택 (자동 압축 후 브라우저에 저장)",
      saveEmbeddedHtml: "💾 초상화 포함 HTML 저장",
      saveEmbeddedHtmlTitle: "현재 초상화를 HTML 파일 안에 영구 내장하여 저장",
      previewIngame: "🎮 인게임 미리보기",
      exportSpreadJpg: "📸 펼침면 JPG",
      exportPosterJpg: "📜 연대기 포스터 JPG"
    },

    status: {
      ready: "준비 완료 (이 화면 어디든 JSON 파일을 드래그 앤 드롭해도 불러올 수 있습니다)",
      loaded: "불러오기 완료 ({source}{aiSuffix}) · 세력 {factions}개 / 업적 {achievements}개 / 연대기 {chronicle}건",
      aiSuffix: " + AI 오버레이",
      loadError: "JSON 불러오기 실패",
      loadErrorAlert: "JSON 파일을 해석할 수 없습니다:\n{msg}",
      invalidJsonObj: "올바른 JSON 객체 형식이 아닙니다.",
      portraitSaved: "초상화가 적용 및 저장되었습니다! [초상화 포함 HTML 저장]을 눌러 기존 파일에 덮어쓰면 인게임에서도 바로 표시됩니다.",
      portraitError: "초상화 이미지를 불러올 수 없습니다.",
      htmlSavedWithPortrait: "초상화가 내장된 HTML을 저장했습니다! 기존 파일에 덮어쓰면 인게임에서 자동으로 표시됩니다.",
      htmlSavedNoPortrait: "HTML 파일을 저장했습니다. (인게임에 고정하려면 먼저 초상화를 설정한 뒤 저장하세요.)",
      achManualToggled: "업적 상태가 '{state}'(으)로 변경되었습니다.",
      achStateDone: "달성",
      achStateManual: "미달성 (수동)",
      factionHidden: "숨긴 세력: {name}",
      factionsRestored: "숨겨진 세력 {count}개를 복원했습니다.",
      jpgPreparing: "고해상도 JPG 변환기를 준비하는 중...",
      jpgRendering: "고해상도 JPG 이미지를 생성하는 중...",
      jpgSaved: "저장 완료: {filename}",
      jpgFailed: "JPG 내보내기 실패",
      jpgErrorAlert: "JPG 저장 중 오류가 발생했습니다:\n{msg}",
      jpgOfflineError: "오프라인 상태라 JPG 변환 라이브러리를 불러올 수 없습니다. 인터넷 연결 후 다시 시도해 주세요."
    },

    nav: {
      prevBtn: "◀ 이전 펼침면 (A / ←)",
      nextBtn: "다음 펼침면 (D / →) ▶",
      spreadCounter: "{cur} / {total} 펼침면 ({label})",
      hintText: "페이지 가장자리 클릭 · 방향키 또는 A / D 키로 페이지 넘기기",
      dropOverlay: "여기에 _journal_data.json 또는 AI JSON 파일을 놓아주세요!"
    },

    tabs: {
      profile: "프로필",
      creditCard: "신용카드",
      factions: "세력 평판",
      location: "발견·일기",
      notes: "메모",
      adventures: "모험 일지",
      rumors: "소문·분기",
      achievements: "전설 업적",
      chronicle: "여정 연대기"
    },

    defaults: {
      charName: "드래곤본",
      race: "노드",
      location: "스카이림",
      wildsLocation: "스카이림의 야생",
      terrainLabel: "스카이림의 야생",
      journalTitleTemplate: "{name}의 스카이림 모험 일지",
      dayLabelFallback: "여정 1일차",
      gameDateFallback: "4E 201",
      fileSlugFallback: "Skyrim",
      spreadJpgFilename: "스카이림일지_{char}_{date}_펼침면{num}.jpg",
      posterJpgFilename: "스카이림연대기포스터_{char}_{date}.jpg",
      embeddedHtmlFilename: "SkyrimAdventureJournal_Book.html"
    },

    profile: {
      datePrefix: "날짜 · ",
      portraitAlt: "캐릭터 초상화",
      portraitPlaceholderTitle: "캐릭터 초상화",
      portraitPlaceholderSub: "저장 시 자동 불러오기,<br/>또는 직접 초상화 설정",
      portraitMissingShort: "초상화 없음",
      labelName: "이름",
      labelRace: "종족",
      labelLevel: "레벨",
      labelLocation: "현재 위치",
      labelEpithet: "칭호",
      levelShort: "Lv. {level}",
      statAttack: "공격력",
      statArmor: "방어력",
      statMagicRes: "마법저항",
      statHealth: "체력",
      statMagicka: "매지카",
      statStamina: "스태미나",
      equipHeading: "⚔ 착용 장비",
      resistSummary: "화염 {fire}% · 냉기 {frost}% · 전격 {shock}%",
      slotRightHand: "오른손",
      slotLeftHand: "왼손",
      slotHead: "머리",
      slotBody: "갑옷",
      slotHands: "장갑",
      slotFeet: "신발",
      slotAmulet: "목걸이",
      slotRing: "반지",
      unequippedTitle: "미착용",
      emptyDash: "—",
      labelCompanions: "동료",
      labelStone: "선돌",
      labelShrine: "성소",
      labelFaith: "신앙",
      aloneText: "홀로 여행 중",
      notInstalled: "미설치",
      noDeity: "섬기는 신 없음",
      kpiDiscovered: "발견 장소",
      kpiQuests: "완료 모험",
      kpiDragons: "처치 드래곤",
      kpiGold: "소지금",
      kpiBounty: "현상금",
      kpiChildren: "입양 자녀",
      goldUnit: "{val}G",
      unknownVal: "확인불가"
    },

    skills: {
      sectionTitle: "핵심 기술",
      headerCapMaster: "★ 주력 2종 · 100+ 초월 · {cap} 극의",
      headerCapOver: "★ 주력 2종 · 100+ 초월 (상한 {cap})",
      headerCapNormal: "★ 주력 2종 · 18개 기술 (상한 {cap})",
      headerVanillaMaster: "★ 주력 2종 · 100 숙달",
      headerVanillaNormal: "★ 주력 2종 · 스카이림 18개 기술",
      tagMaster: "극의",
      tagOver: "100+",
      epithetLoreTag: "칭호 유래"
    },

    housing: {
      sectionHeading: "🏠 보유 가옥 (바닐라 · DLC · CC)",
      noteWithUnknown: "보유 {owned}채 (미설치 = 확인불가)",
      noteAllKnown: "보유 {owned} / {total}채",
      sublabelVanilla: "바닐라 및 공식 DLC (허스파이어 · 드래곤본)",
      sublabelCc: "크리에이션 클럽(CC) 가옥",
      stateOwned: "보유",
      stateUnowned: "미보유",
      stateUnknown: "확인불가",
      tooltipFormat: "{name} ({hold}) · {state}",
      tooltipCcFormat: "{name} · {state}"
    },
/* ==================== [END OF PART 2 / 16] ==================== */
/* ==================== [START OF PART 3 / 16] ==================== */
    factions: {
      sectionTitle: "세력 평판",
      sectionCont: "세력 평판 (계속)",
      headerCount: "세력 {count}곳 · 설치 모드 자동 감지",
      headerSub: "각 세력 일원들이 전하는 평판",
      noticeSlot: "새로운 길드에 가입하거나 세력 모드를 설치하면 이곳에 자동으로 표시됩니다.",
      statusUnjoined: "미가입",
      statusExhibition: "전시 중",
      statusRankFallback: "계급 {rank}",
      statusModRank: "{title} (계급 {rank})",
      statusModJoined: "소속 · 계급 {rank}",
      collectionDefaultLabel: "전시 현황",
      lotdCollectionLabel: "박물관 전시",
      hofCollectionLabel: "전당 전시",
      modFactionComment: "\"{faction} 안팎에서 {name}의 활약 이야기가 심심찮게 들려오곤 한다.\"",
      modFactionSourceFallback: "모드 세력",
      hideBtnTooltip: "이 모드 세력 숨기기",
      restoreBtn: "↺ 숨긴 세력 {count}개 복원",
      restoreBtnTooltip: "숨겨둔 모든 모드 세력 다시 표시"
    },

    places: {
      sectionTitle: "새로 발견한 장소",
      headerCount: "이번 여정에서 {count}곳 방문",
      featuredKicker: "주요 발견 장소",
      sessionSubhead: "이번 여정 동안 발길을 남긴 곳",
      moreChip: "+ {count}곳 더 있음 (연대기 참고)",
      memoTitle: "✎ 현장 메모 — {loc}",
      diarySectionTitle: "모험가의 현장 일기",
      diaryHeaderSub: "방문 장소 · 퀘스트 · 동료의 기록",
      diaryHeadline: "{day}, 길 위에서 남긴 기록",
      diaryFooterLocs: "방문: {locs}",
      diaryFooterMore: " 외 {count}곳",
      diaryFooterAuthor: "기록자: {name}"
    },

    notes: {
      composeTitle: "새 메모 작성",
      editTitle: "메모 수정",
      charCounter: "{cur} / {max}자",
      imeToggleBtn: "한/영",
      imeToggleTitle: "인게임 한글/영문 입력 모드 전환",
      imeStatusKo: "한글",
      imeStatusEn: "영문",
      tagDiary: "📝 일기",
      tagTodo: "☑ 할 일",
      tagClue: "🔍 단서",
      tagShortDiary: "일기",
      tagShortTodo: "할 일",
      tagShortClue: "단서",
      placeholder: "여정의 단서, 할 일, 짧은 일기를 남겨 보세요… (최대 1,000자 · Ctrl+Enter 저장)",
      pinCheckbox: "상단 고정",
      saveBtn: "저장",
      updateBtn: "수정 완료",
      cancelBtn: "취소",
      pinnedTitle: "📌 고정된 메모 · 핵심 할 일",
      pinnedCount: "{cur} / {max} 고정됨",
      pinnedEmpty: "중요한 메모나 할 일을 📌 고정하면 이곳에 최대 5개까지 1줄 요약으로 표시됩니다.",
      listTitle: "기록된 메모",
      listCont: "기록된 메모 (계속)",
      listCount: "표시 {shown} / 전체 {total}건",
      filterAll: "전체",
      filterDiary: "일기",
      filterTodo: "할 일",
      filterClue: "단서",
      sortLatest: "최신순",
      sortOldest: "시간순",
      btnPinTitle: "상단 고정 / 해제",
      btnEditTitle: "메모 수정",
      btnDeleteTitle: "메모 삭제",
      btnTodoTitle: "할 일 완료 표시 전환",
      editedTag: "수정됨",
      emptyList: "이 조건에 해당하는 메모가 없습니다. 왼쪽 페이지에서 새 메모를 작성해 보세요.",
      emptyCont: "메모가 6개 이상 쌓이면 다음 펼침면으로 자동 이어집니다.",
      toastPinLimit: "고정 메모는 최대 5개까지만 설정할 수 있습니다.",
      toastEmpty: "메모 내용을 입력해 주세요.",
      toastSaved: "메모가 저장되었습니다.",
      toastUpdated: "메모가 수정되었습니다.",
      toastDeleted: "메모가 삭제되었습니다.",
      toastSaveFailed: "메모 파일 저장에 실패했습니다.",
      browserLoadBtn: "📂 메모 열기",
      browserLoadTitle: "출력 폴더의 {char}_notes.json 파일 불러오기",
      browserSaveBtn: "💾 메모 저장",
      browserSaveTitle: "{char}_notes.json 파일에 저장 (지원 브라우저에서는 원본 덮어쓰기)",
      toastBrowserLoaded: "메모 파일({name})을 불러왔습니다 ({count}건).",
      toastBrowserSaved: "메모 파일({name})에 저장했습니다.",
      notesFilename: "{char}_notes.json"
    },

    quests: {
      sectionTitle: "모험 일지",
      sectionRightTitle: "이야기와 의뢰",
      headerRightSub: "보조 퀘스트 및 자잘한 의뢰",
      grandTotalBadge: "완료 {done} / {total}",
      cardMainTitle: "✦ 운명의 서사 (메인 / DLC / 주요)",
      cardDaedricTitle: "✦ 오블리비언의 속삭임 (데이드릭)",
      cardSideTitle: "❖ 스카이림의 이야기 (길드 / 보조)",
      cardMiscTitle: "❖ 작은 의뢰들 (기타)",
      catMainShort: "운명의 서사",
      catDaedricShort: "오블리비언의 속삭임",
      catSideShort: "스카이림의 이야기",
      catMiscShort: "작은 의뢰들",
      cardStat: "완료 {done} / 전체 {total}",
      activePrefix: "진행 중 · {name}",
      moreQuestsNote: "+ 진행 중인 모험 {count}건 더 있음 (다음 펼침면에 계속)",
      moreMiscNote: "+ 진행 중인 의뢰 {count}건 더 있음 (다음 펼침면에 계속)",
      emptyQuests: "현재 이 분류에 진행 중인 모험이 없습니다.",
      emptyMisc: "현재 진행 중인 작은 의뢰가 없습니다.",
      miniNewLabel: "새로 수주한 모험",
      miniDoneLabel: "이번 여정에서 완료",
      overflowLeftTitle: "진행 중인 모험 계속 ({cur}/{total})",
      overflowLeftSub: "넘치는 퀘스트 자동 분할 표시",
      overflowRightTitle: "진행 중인 모험 (계속)",
      overflowRightSub: "진행 중인 모든 모험을 잘림 없이 보존",
      overflowBadgeActive: "진행 중",
      overflowBadgeMiscCount: "진행 중 ({count})",
      overflowEmptyNote: "추가로 진행 중인 모험이 생기면 이곳에 자동으로 이어집니다."
    },

    rumors: {
      sectionTitle: "길 위의 소문",
      sectionCont: "길 위의 소문 (계속)",
      headerUrgent: "Lv.{level} · 지금 확인 추천 {count}건",
      headerSub: "레벨·진행도별 놓치기 쉬운 장소와 분기 안내",
      emptyFiltered: "이 조건에 해당하는 소문이 없습니다. 여관과 갈림길에서 새로운 이야기에 귀를 기울여 보세요.",
      noticeSlot: "시기를 놓치기 쉬운 장소와 분기 퀘스트가 현재 레벨과 진행도에 맞춰 자동 정렬됩니다.",
      filterAll: "전체 ({count})",
      filterActive: "확인 필요 ({count})",
      filterTimed: "시기 한정",
      filterBranch: "분기 주의",
      filterMod: "모드 단서",
      filterEnded: "완료 / 지나감",
      catTimed: "시기 한정",
      catBranch: "분기 주의",
      catMod: "모드 단서",
      badgeUrgent: "🔥 지금 추천",
      badgeWatch: "👂 소문",
      badgeUpcoming: "⏳ 예정",
      badgeDone: "✓ 확인 완료",
      badgeMissed: "⌛ 지나감"
    },

    achievements: {
      sectionTitle: "전설의 업적",
      sectionCont: "전설의 업적 (계속)",
      headerProgress: "달성 {done}/{total}",
      headerFailedSuffix: " · 실패 {failed}",
      headerSub: "수집형 = % · 단일형 = 진행/달성/실패 · ✎ = 클릭하여 수동 전환",
      emptyFiltered: "이 조건에 해당하는 업적이 없습니다.",
      filterAll: "전체 ({count})",
      filterActive: "미달성 / 실패",
      filterDone: "달성 ({count})",
      catBase: "본편",
      catDawnguard: "던가드",
      catHearthfire: "허스파이어",
      catDragonborn: "드래곤본",
      catMod: "모드",
      badgeDone: "달성",
      badgeFailed: "실패",
      badgeUnknown: "확인불가",
      badgeActive: "진행 중",
      manualTooltip: "클릭하여 달성 / 미달성 상태를 수동으로 전환합니다",
      dlcMissingHint: "해당 DLC가 설치되어 있지 않아 이 업적을 추적할 수 없습니다.",
      masterCriminalUnknownHint:
        "영지 현상금 정보를 안정적으로 읽을 수 없습니다. (배지를 클릭해 수동으로 달성 여부를 표시하세요.)",
      warHeroUntrackedHint:
        "휴전 회담과 내전 상태가 겹쳐 요새 점령 여부를 자동 판별할 수 없습니다. 전투로 요새를 점령했다면 배지를 클릭해 주세요.",
      untrackedSuffix: " (엔진 통계 미추적 · 배지를 클릭해 수동 표시)"
    },

    chronicle: {
      sectionTitle: "여정의 발자취",
      sectionCont: "여정 연대기 (계속)",
      headerCount: "표시 {shown} / 전체 {total}건",
      headerSub: "에보니 블레이드 및 동료 전사 기록은 2,000건 상한에 도달해도 영구 보존됩니다",
      filterAll: "전체",
      filterLocation: "장소",
      filterAdventure: "모험",
      filterMilestone: "기록",
      sortLatest: "최신순",
      sortOldest: "시간순",
      kindLocation: "장소",
      kindAdventure: "모험",
      kindMilestone: "기록",
      kindEbony: "에보니",
      kindFallen: "전사",
      emptyFiltered: "이 조건에 해당하는 연대기 기록이 아직 없습니다. 새로운 장소를 발견하거나 모험을 완료해 페이지를 채워보세요.",
      /* DLL에서 넘어오는 '모험 수주' 접두어를 감지·정리하기 위한 정규식 */
      acceptedPrefixRegex: "^(?:Quest\\s+Accepted|Accepted|모험\\s*수주)\\s*(?:·|-|:)?\\s*"
    },

    poster: {
      modalHeader:
        "<strong>📜 스카이림 모험 연대기 포스터</strong> · 고해상도 JPG로 바로 저장할 수 있는 세로형 한 장 요약본입니다.",
      downloadBtn: "📥 포스터 JPG 다운로드",
      closeBtn: "닫기 (ESC)",
      subtitle: "{date} · 현재 위치: {loc}",
      cardFactions: "세력 평판 요약",
      cardGear: "장비 · 전투 · 동료",
      cardOverview: "개요 및 여정 통계",
      cardSkills: "핵심 기술 (스카이림 18개 기술{capSuffix})",
      cardSkillsCapSuffix: " · 상한 {cap}",
      cardQuests: "진행 중인 모험",
      cardPlacesDiary: "주요 발견 및 현장 일기",
      labelAllies: "동료",
      labelStone: "선돌",
      labelFaith: "신앙",
      labelBlessing: "축복",
      labelHomes: "가옥",
      labelAdopted: "입양",
      noneText: "없음",
      homesCount: "{count}채",
      adoptedCount: "{count}명",
      kpiAchievements: "업적",
      kpiAchFailedSuffix: " (실패 {failed})",
      trailPrefix: "이번 여정 경로 · {locs}",
      trailMore: " 외 {count}곳",
      questNone: "현재 이 분류에 진행 중인 모험이 없습니다.",
      miscNone: "현재 진행 중인 작은 의뢰가 없습니다.",
      bubbleFemale:
        "\"스카이림을 누빈 또 한 번의 짜릿한 여정이 기록됐어! 다음 고개 너머엔 어떤 경이로운 풍경이 기다리고 있을까?\"",
      bubbleMale:
        "\"매서운 눈보라와 고대의 돌길을 지나 여정은 계속된다. 견뎌내고 이뤄낸 모든 발자취가 여기 남아 있다.\""
    },

    creditCard: {
      tabUnissued: "미발급",
      tabSuspended: "정지",
      leftSectionTitle: "신용카드 현황",
      rightSectionTitle: "상인연합 VVIP · 기부",
      delinquencyBadge: "연체 {count}회",
      usageLabel: "원금 한도 사용률",

      alertFinalWarning: "2회차 연체 최후 유예 진행 중 — 남은 시간 {hours}시간 (미처리 시 파산 및 전 영지 현상금 부과)",
      alertSuspended: "카드가 파산 정지 상태입니다. 카드 관리 메뉴에서 복구 수수료 {fee}를 납부하면 아이언 등급으로 재개통됩니다.",
      alertAnnualFee: "데이드릭 14일 정기 연회비 {fee} 청구됨{discount} — 카드 관리 메뉴에서 확인",
      alertAnnualFeeDiscount: " (14일 실적 달성 50% 할인 적용)",
      alertDemotion: "신용 XP 하락으로 [{tier}] 등급 강등이 예정되어 있습니다. (채무 해소 시 적용)",

      kpiRemaining: "잔여 결제 한도",
      kpiOfficialSub: "원금 한도 {limit}",
      kpiDebt: "현재 카드 대금",
      kpiDebtSub: "원금 {principal} · 이자 {interest}",
      kpiXp: "신용 XP",
      kpiXpMax: "최고 등급 도달 (MAX)",
      kpiXpNext: "다음 승급 목표 {xp} XP",
      kpiBankruptcy: "적용 파산선",
      kpiCycleSuspended: "파산 정지 상태",
      kpiCycleRevolving: "리볼빙 연장 중 (파산선 350%)",
      kpiCycleNextBill: "다음 정산서까지 {days}일",
      kpiCycleNone: "진행 중인 청구 주기 없음",

      ledgerTitle: "📜 영지별 채무 장부",
      toggleCurrent: "현재 미납",
      toggleLifetime: "역대 누적",
      topSpendBadge: "🏆 최다 지출: {hold} ({amount})",
      colHold: "영지",
      colPrincipal: "원금",
      colInterest: "이자",
      colTotal: "합계",
      rowTotal: "전체 합계",
      emptyCurrent: "현재 미납된 영지별 채무가 없습니다.\n깨끗한 신용 장부를 유지하고 있습니다.",
      emptyLifetime: "아직 기록된 영지별 누적 카드 지출이 없습니다.\n상점에서 카드로 결제하면 영지별 지출이 이곳에 누적됩니다.",

      donationTitle: "🏛 상인연합 누적 기부 현황",
      donationSubNext: "다음 호칭 {pct}%",
      donationSubMax: "공식 최고 호칭",
      donationSubLegend: "전설 각성",
      donationTotalLabel: "누적 기부 금액",
      donationNextLabel: "다음 호칭 목표",
      donationNextGoal: "{rank}까지 {gold}",
      donationMaxReached: "공식 최고 호칭 도달",
      donationHiddenReached: "전설의 호칭 각성 완료",
      donationHiddenHint: "✨ 오래된 금고지기들 사이에는 대군주의 왕관 너머에도, 필멸자의 상상을 초월하는 부를 바친 단 한 사람에게만 열리는 잊힌 전설이 전해집니다...",
      donationLockedDemotion: "🔒 누적 기부금과 호칭 기록은 안전하게 보존되어 있으며, 데이드릭 등급 복귀 시 VVIP 특권이 즉시 재활성화됩니다.",
      donationLockedTier: "✦ 데이드릭 등급에 도달하면 상인연합 누적 기부와 VVIP 특권이 개방됩니다.",

      privTitle: "✨ 적용 중인 VVIP 특권",
      privStatusActive: "활성화됨",
      privStatusLocked: "잠김",
      privBlessingActive: "[상인연합의 가호] 공격력 증폭 +{pct}%",
      privShieldActive: "체력 {hp}% 미만 골드 방패: 피해 {absorb}% 흡수 (1피해 = {cost})",
      privBountyActive: "원격 [현상금 대리 협상]: 현상금의 {pct}% 비용으로 즉시 해결",
      privHiddenActive: "히든 특권: 상점 거래가 최상한 패시브 활성화",
      privLockedPatron: "미해금 특권 — 데이드릭 등급 · '상인연합 후원자' 단계에서 해금",
      privLockedEnvoy: "미해금 특권 — 데이드릭 정상 상태 · '황금 천칭의 사절' 단계에서 해금",

      summaryTitle: "📊 주간 결제 · 설정 요약",
      priorityCard: "카드 우선",
      priorityCash: "현금 우선",
      priorityLabel: "결제 우선순위",
      weeklySpentLabel: "이번 주 원금 사용",
      weeklyMidPayLabel: "이번 주 중도 상환",
      lifetimeSpentLabel: "역대 총 카드 지출",
      daedric14dLabel: "데이드릭 14일 연회비 할인 실적",

      footerQuote: "\"상인연합은 고객님의 성실한 신용 거래와 번영을 언제나 신뢰합니다.\"",
      waxSeal: "상인연합",

      unissuedBadge: "미발급",
      unissuedLeftTitle: "아직 신용카드를 발급받지 않았습니다",
      unissuedLeftDesc: "스카이림 상인연합의 배달부가 곧 귀하를 찾아와 [아이언 신용카드]를 전달할 예정입니다.\n\n카드를 수령하면 이 페이지에서 현재 신용 등급, 잔여 한도, 영지별 채무 및 역대 지출 장부를 한눈에 확인할 수 있습니다.",
      unissuedRightTitle: "상인연합 신용 기록 대기 중",
      unissuedRightDesc: "신용카드를 발급받고 성실히 상환하여 데이드릭 등급에 도달하면 상인연합 VVIP 초대장이 발송됩니다.\n\n이후 누적 기부 호칭과 해금된 VVIP 특권 현황이 이곳에 기록됩니다.",

      tiers: {
        "tiers.iron": "아이언",
        "tiers.steel": "스틸",
        "tiers.glass": "글래스",
        "tiers.gold": "골드",
        "tiers.ebony": "에보니",
        "tiers.daedric": "데이드릭"
      },
      statuses: {
        "status.active": "정상",
        "status.limit_frozen": "한도 소진",
        "status.suspended": "파산 정지"
      },
      holds: {
        "holds.whiterun": "화이트런",
        "holds.haafingar": "하핀가르",
        "holds.eastmarch": "이스트마치",
        "holds.rift": "리프트",
        "holds.reach": "리치",
        "holds.falkreath": "팔크리스",
        "holds.hjaalmarch": "얄마치",
        "holds.pale": "페일",
        "holds.winterhold": "윈터홀드",
        "holds.merchant_guild": "상인연합"
      },
      ranks: {
        "donation.tier_0": "(미등록 고객)",
        "donation.tier_1": "상인연합 후원자",
        "donation.tier_2": "상인연합 서약원",
        "donation.tier_3": "상인연합 정회원",
        "donation.tier_4": "상인연합 집사",
        "donation.tier_5": "황금 천칭의 사절",
        "donation.tier_6": "상인연합 평의원",
        "donation.tier_7": "탐리엘 상단주",
        "donation.tier_8": "황금 금고의 수호경",
        "donation.tier_9": "제국 상권의 집정관",
        "donation.tier_10": "상인연합의 대군주",
        "donation.tier_hidden": "[황금의 화신]"
      }
    }
  },
/* ==================== [END OF PART 3 / 16] ==================== */
/* ==================== [START OF PART 4 / 16] ==================== */
  epithets: {
    defaultBadge: "모험가",
    defaultTitle: "미지의 스카이림을 거니는 방랑자",
    defaultDescF:
      "눈보라 치는 고개와 고대 유적을 누비며 잊힌 전설과 살아 숨 쉬는 이야기를 모으는 모험가. 지도에 없는 샛길과 반짝이는 유물 하나에도 가슴이 뛰며, 가죽 일지 한 장 한 장을 빛나는 추억으로 채워 나간다.",
    defaultDescM:
      "서리 내린 능선과 잊힌 고분을 가로지르며 스카이림의 진실을 기록하는 노련한 방랑자. 매서운 칼바람과 고요한 야영지를 묵묵히 지나며, 지도의 빈칸을 한 걸음씩 자신의 발자취로 채워 나간다.",
    fallbackPairTitle: "{a}과 {b}의 개척자",
    fallbackPairDesc:
      "{a}의 예리한 감각과 {b}의 단련된 솜씨를 아울러, 스카이림의 시련과 고대 보고를 자신만의 방식으로 돌파하며 기록자들마저 잊지 못할 발자취를 남기는 여행자다.",

    topCombos: {
      "Sneak+Speech": {
        title: "고대 보고의 속삭임꾼",
        desc: "잠든 드로거의 한숨과 봉인된 고분의 숨겨진 비사를 소란 한 점 없이 풀어내는 탐험가. 발소리는 그림자 속으로 스며들고, 유려한 언변은 쇠열쇠로도 열리지 않는 문을 열어젖힌다.",
        endF: "여관 난롯가에서 농담을 주고받던 참인가 싶더니, 어느새 밤안개 속으로 소리도 없이 사라져 버린다.",
        endM: "북적이는 시장부터 석조 요새까지, 칼을 뽑는 대신 나지막한 말 한마디로 판세를 뒤집는 여행자로 이름이 높다."
      },
      "Archery+Sneak": {
        title: "안개 속 고요한 활시위",
        desc: "안개 낀 스카이림의 계곡 너머에서 화살 한 발로 위협을 잠재우는 명사수. 산바람이 방향을 바꾸기도 전에 어둠 속의 매복과 그 너머 잊힌 유물까지 한눈에 간파한다.",
        endF: "눈 깜짝할 사이에 모든 상황을 정리하고는 화살통을 툭툭 두드리며 능청스럽게 웃어 보인다.",
        endM: "그 활시위가 울린 자리엔 언제나 침묵이 뒤따라, 산적 망꾼들이 가장 마주치기 싫어하는 그림자로 꼽힌다."
      },
      "One-Handed+Block": {
        title: "고분을 지키는 부동의 방패",
        desc: "무너져 가는 묘실과 고대의 수호자들이 몰려들어도 결코 전선을 물리지 않는 든든한 수호자. 날카로운 검격으로 통로를 열고 단단한 방패로 동료들을 끝까지 지켜 낸다.",
        endF: "어둠 속에서 위협이 덮쳐 와도 두려움 없이 치켜드는 그 방패 하나면 일행 모두가 안심하고 발을 내디딘다.",
        endM: "폭풍 같은 맹공 아래서도 흔들리지 않아, 전선이 밀릴 때 베테랑들이 가장 먼저 믿고 등을 맡기는 존재다."
      },
      "One-Handed+Light Armor": {
        title: "설원을 가르는 쾌속의 질풍",
        desc: "무거운 판금 대신 바람처럼 가벼운 발놀림을 택한 민첩한 검사. 고대의 함정과 쇄도하는 칼날 사이를 춤추듯 빠져나가, 적이 자세를 추스르기도 전에 빈틈을 꿰뚫는다.",
        endF: "눈발 사이를 누비며 번쩍이는 검을 휘두르는 모습은 아찔한 격전마저 한 편의 활기찬 춤사위처럼 보이게 한다.",
        endM: "가벼운 발걸음 뒤에 차가운 결단력을 품고 있어, 좁은 협곡이나 유적에서 가장 몰아붙이기 까다로운 결투가다."
      },
      "One-Handed+Heavy Armor": {
        title: "유적을 밟는 강철의 기사",
        desc: "단단한 판금 갑옷을 두른 채 고대의 저주와 매복 속으로 정면 돌파하는 불굴의 기사. 어두운 회랑에 묵직한 철갑 소리가 울려 퍼지면 도사리던 위협조차 저절로 물러선다.",
        endF: "번쩍이는 중갑을 입고도 설렘 가득한 발걸음으로 앞장서, 지나는 마을마다 아이들의 환호를 한 몸에 받는다.",
        endM: "어떤 시련도 그 묵직한 행군을 꺾지 못하며, 고된 싸움 끝에는 늘 값진 승리가 따라붙는다."
      },
      "Two-Handed+Heavy Armor": {
        title: "봉인된 성문을 부수는 대지의 진동",
        desc: "장대한 대검과 강철 같은 배짱으로 가로막는 모든 장벽을 박살 내는 호걸. 고원의 거인이나 고대 무덤의 수호자마저 그 압도적인 일격 아래 무릎을 꿇는다.",
        endF: "자기 키만 한 대검을 호탕하게 웃으며 휘두르는 모습에 여관 손님들 모두가 입을 다물지 못한다.",
        endM: "대지를 울리는 일격 하나로 전황을 단숨에 열어젖히는, 그야말로 갑옷 입은 살아 있는 공성추다."
      },
      "Two-Handed+Smithing": {
        title: "불꽃으로 벼린 대검의 장인",
        desc: "직접 망치질해 벼려 낸 거대한 검을 메고 잊힌 유적을 걷는 전사 겸 대장장이. 강철의 결을 읽는 장인의 안목과 거침없는 완력이 만나 무기마다 새로운 전설을 새긴다.",
        endF: "갓 완성한 검을 자랑할 때면 화덕 불씨처럼 눈이 반짝여, 까다로운 마을 대장장이들도 고개를 끄덕인다.",
        endM: "스스로 벼린 강철의 가치를 전장에서 증명해 보이며, 스카이림의 모든 모루 앞에서 조용한 경의를 받는다."
      },
      "Two-Handed+Light Armor": {
        title: "눈밭을 휩쓰는 거친 폭풍",
        desc: "둔중한 갑옷을 벗어 던지고 압도적인 사거리와 바람 같은 기동력을 결합한 대담한 검사. 과감한 도약과 호쾌한 베기가 산악의 돌풍처럼 전장을 휩쓸고 지나간다.",
        endF: "가벼운 몸놀림으로 거대한 검을 멋들어지게 다루는 바람에 들르는 영지마다 소문이 끊이지 않는다.",
        endM: "방어보다 돌파를 택해, 적이 포위망을 좁히기도 전에 절체절명의 위기에서 활로를 베어 낸다."
      },
      "Archery+Light Armor": {
        title: "설봉을 누비는 매의 눈 정찰자",
        desc: "산바람을 타고 누구보다 먼저 먼 지평선의 표식을 포착하는 날렵한 선구자. 가뿐한 발걸음으로 험준한 능선을 넘나들며 숨겨진 유적과 위험한 사냥감을 동시에 꿰뚫어 본다.",
        endF: "높은 바위 끝에 올라 지도에 없는 유적을 발견할 때마다 순수한 기쁨으로 눈을 반짝인다.",
        endM: "거친 능선 위에서도 흔들리지 않는 호흡과 시선 덕분에 어떤 탐사대에서도 자연스레 선봉을 맡는다."
      },
      "Destruction+Restoration": {
        title: "화염과 치유의 구도자",
        desc: "한 손에는 작렬하는 원소의 불꽃을, 다른 한 손에는 온화한 치유의 빛을 품은 전투 마법사. 파괴와 안식을 자유로이 오가며 가장 깊고 가혹한 묘실에서도 끝까지 버텨 낸다.",
        endF: "화려한 마법으로 회랑을 환하게 밝힌 뒤에는 언제나 따뜻한 미소로 동료들의 생채기부터 살핀다.",
        endM: "절제된 원소 마법으로 위협을 제압하고 침착한 치유로 전선을 지탱하는, 전장의 든든한 버팀목이다."
      },
      "Destruction+Enchanting": {
        title: "원소 화염의 룬 각인사",
        desc: "고대 유물 속에 잠든 마력의 흐름을 읽어 영혼석의 광채로 깨우는 비술사. 번뜩이는 원소 폭발과 정교한 마법부여로 칠흑 같은 보고를 눈부신 무대로 바꾼다.",
        endF: "희귀한 영혼석만 봐도 눈이 초롱초롱해지며, 여정 틈틈이 기묘한 룬 문자를 스케치하곤 한다.",
        endM: "선대 마법사들이 남긴 비전의 맥을 짚어, 평범한 무구마저 시대를 빛낼 보물로 승화시킨다."
      },
      "Destruction+Conjuration": {
        title: "폭풍과 소환의 현자",
        desc: "휘몰아치는 원소의 격류와 경계 너머에서 불러낸 동료를 함께 지휘하는 대담한 술사. 홀로 던전에 들어서도 결코 외롭지 않으며, 고대 수호자들과 당당히 맞선다.",
        endF: "원소 정령을 든든한 여행 친구처럼 불러 세워 두고 느긋하게 보물 상자를 구경하는 배짱이 대단하다.",
        endM: "오블리비언의 법칙과 원소의 이치를 균형 있게 다뤄, 누구도 함부로 발 들이지 못할 성소의 문을 열어젖힌다."
      },
      "Conjuration+Alteration": {
        title: "경계의 인장을 읽는 학자",
        desc: "물리의 법칙을 비틀고 차원 너머의 존재를 능숙하게 호출하는 호기심 많은 신비술사. 영롱한 마법 갑옷을 두른 채 보이지 않는 경계 너머로 거침없이 발을 내디딘다.",
        endF: "복잡하게 얽힌 고대 결계를 재미있는 퍼즐처럼 풀어내고는 일지 여백마다 비전 지식을 빼곡히 적어 둔다.",
        endM: "윈터홀드에서도 손꼽힐 만한 명석한 두뇌로, 남들이 공포에 떠는 곳에서 세계의 이음매를 냉철하게 해부한다."
      },
      "Illusion+Sneak": {
        title: "달빛 아래 거니는 신기루",
        desc: "빛과 그림자, 그리고 인식의 경계를 흔적 없이 미끄러져 지나는 환영의 여행자. 칼 한 번 뽑지 않고 적의 마음을 흩뜨려 놓아, 어리둥절한 경비병과 수수께끼만 남긴다.",
        endF: "장난스러운 윙크와 함께 공기가 일렁이는가 싶더니, 어느새 감쪽같이 사라져 경비병들이 투구만 긁적이게 만든다.",
        endM: "피 한 방울 흘리지 않고 상황의 주도권을 쥐어, 어둠 속에서 조용하지만 깊은 전설을 써 내려간다."
      },
      "Restoration+Alteration": {
        title: "고대 성소의 결계 순례자",
        desc: "따뜻한 치유의 광채와 난공불락의 마법 방벽을 함께 두른 굳건한 수호자. 독기와 드로거의 저주 속에서도 꺼지지 않는 등불처럼 빛나며 일행을 무사히 집으로 이끈다.",
        endF: "환한 결계만큼이나 밝은 말 한마디로 모두의 사기를 북돋아, 누구나 함께 여행하고 싶어 하는 1순위 동료다.",
        endM: "어둠과 역병을 막아 세우는 강철 같은 방벽이 되어, 어떤 험난한 원정에서도 전원을 온전히 데려온다."
      },
      "Smithing+Enchanting": {
        title: "잊힌 유물의 대장인",
        desc: "녹슨 유물에 모루 위의 숨결을 불어넣고 영혼석의 광채로 화룡점정을 찍는 위대한 공예가. 그 작업대를 거친 모든 물건에는 고대의 장인 정신과 새로운 비전의 힘이 깃든다.",
        endF: "숫돌과 마법부여대 사이를 신나게 오가며 반짝이는 걸작을 완성할 때마다 뿌듯한 미소를 감추지 못한다.",
        endM: "스카이림 최고의 장비를 원한다면 이 여행자의 작업대를 찾으라는 말이 대상단장들 사이에 은밀히 돈다."
      },
/* ==================== [END OF PART 4 / 16] ==================== */
/* ==================== [START OF PART 5 / 16] ==================== */
      "Smithing+Alchemy": {
        title: "화덕과 약초 주머니의 만능 방랑자",
        desc: "야생 약초와 직접 캔 광석으로 어떤 위기에도 해답을 만들어 내는 재주 많은 모험가. 잘 벼린 강철과 영롱한 물약이 가득한 배낭은 그야말로 걸어 다니는 공방과 같다.",
        endF: "언제든 주머니에서 딱 맞는 물약이나 반짝이는 도구를 척척 꺼내 보여, 일행 모두가 의지하는 해결사다.",
        endM: "철저한 준비와 자급자족의 솜씨를 바탕으로 가장 척박한 야생에서도 스스로 활로를 개척해 낸다."
      },
      "Smithing+Sneak": {
        title: "그림자 강철의 고요한 장인",
        desc: "화덕의 열기 속에서 면도날처럼 예리한 장비를 벼린 뒤 소리 없이 어둠으로 스며드는 치밀한 탐험가. 대장장이의 정밀함과 그림자의 인내심이 단 한 번의 결정타로 이어진다.",
        endF: "낮에는 신나게 모루를 두드리다 밤이면 고양이처럼 고요히 고분에 숨어드는 반전 매력이 잊히지 않는다.",
        endM: "요란한 함성 대신 손수 벼린 강철과 조용한 마무리를 택하며, 차가운 결과로 실력을 증명한다."
      },
      "Sneak+Lockpicking": {
        title: "봉인된 보고의 열쇠지기",
        desc: "수백 년 잠긴 돌문과 녹슨 궤짝을 손끝 감각만으로 살며시 열어젖히는 능숙한 탐굴가. 발자국 하나 남기지 않은 채 오래 묻혀 있던 이야기를 다시 빛 속으로 끌어낸다.",
        endF: "완고한 자물쇠 앞에서 경쾌하게 '찰칵' 소리가 울리는 순간만큼 눈이 반짝이는 때도 없다.",
        endM: "어떤 봉인도 그 앞에서는 오래 버티지 못해, 도둑 길드 베테랑과 유적 학자 모두 탐내는 손재주다."
      },
      "Lockpicking+Speech": {
        title: "자물쇠와 마음을 여는 자",
        desc: "민첩한 손끝과 재치 있는 입담으로 굳게 닫힌 철제 상자와 사람들의 경계심을 함께 열어젖히는 매력적인 여행자. 발길이 닿는 곳마다 묻힌 전설과 흥미로운 의뢰가 먼저 다가온다.",
        endF: "따뜻한 농담 한마디로 의심을 녹여 버리고, 능숙한 손놀림 한 번으로 보물 상자까지 톡 열어 낸다.",
        endM: "모든 장벽에는 열쇠가 있다는 신념 아래, 설득과 기교로 막힌 길을 매끄럽게 풀어 나간다."
      },
      "Alchemy+Speech": {
        title: "약초 향기 품은 이야기의 기록자",
        desc: "고원의 진귀한 꽃잎과 여관의 오래된 민담을 함께 수집하는 호기심 많은 방랑자. 스쳐 지나가는 소문이나 들꽃 한 송이에서도 잊힌 유적의 단서를 길어 올린다.",
        endF: "산꽃 향기를 달고 다니며 여관 주인마다 수다를 떨다 보면, 어느새 가장 알짜배기 단서를 손에 쥐고 있다.",
        endM: "약초의 성질과 사람의 속내를 똑같이 꿰뚫어 보며, 어떤 길 위에서도 냉철한 판단과 묘책을 잃지 않는다."
      },
      "Alchemy+Enchanting": {
        title: "비전 지식을 탐구하는 연금술사",
        desc: "자연의 정수와 영혼석의 광채를 결합해 고대 유물의 진가를 끌어내는 열정적인 연구자. 여관 책상과 고대 묘실을 오가며 자연과 마법이 만나는 경계를 기록한다.",
        endF: "반짝이는 약병과 룬 스케치로 빵빵해진 수첩을 품에 안고, 새로운 발견마다 환하게 웃어 보인다.",
        endM: "대지의 기술과 비전의 법칙을 한데 엮어, 평범한 장비조차 범상치 않은 위력을 품게 만든다."
      },
      "Pickpocket+Sneak": {
        title: "바람결의 그림자 수집가",
        desc: "주인이 미풍조차 느끼지 못하는 사이 핵심 열쇠와 비밀 서신을 슬쩍 챙겨 나오는 가벼운 손놀림의 환영. 등불 켜진 뒷골목을 제집처럼 누비며 아슬아슬한 순간마저 즐긴다.",
        endF: "산들바람처럼 스쳐 지나가며 꼭 필요한 편지만 쏙 빼내, 나중에 눈치챈 상대마저 헛웃음을 짓게 만든다.",
        endM: "피 한 방울 흘리지 않고 결정적인 증거를 손에 넣어, 뒷세계에서 조용하지만 확실한 명성을 쌓았다."
      },
      "One-Handed+Speech": {
        title: "기지와 강철의 호방한 검사",
        desc: "말로 풀 수 있는 위기는 날카로운 유머로, 피할 수 없는 위협은 예리한 검으로 맞서는 호방한 모험가. 활기찬 여관 자리에서도, 저주받은 묘실에서도 자연스레 이야기의 중심이 된다.",
        endF: "환한 미소로 좌중을 휘어잡다가도 검집에서 칼날이 뽑히는 순간 눈빛이 면도날처럼 매서워진다.",
        endM: "외교관의 여유와 검사의 결단을 함께 지녀, 어디를 가든 든든한 아군과 걸맞은 호적수를 얻는다."
      },
      "One-Handed+Sneak": {
        title: "묘실의 속삭이는 단검",
        desc: "완벽한 정적 속에서 위협을 먼저 정리한 뒤 느긋하게 고대의 보물을 살피는 민첩한 탐굴가. 무너지는 함정과 깨어나는 수호자 사이에서 군더더기 없는 솜씨가 빛난다.",
        endF: "어둠을 스치듯 길을 열어젖히고는 아무 일도 없었다는 듯 장난스럽게 웃어 보인다.",
        endM: "불필요한 소모전을 피하고 깔끔한 결정타 하나로 깊은 유적을 홀로 정복해 나간다."
      },
      "Speech+Enchanting": {
        title: "유물의 가치를 꿰뚫는 은빛 혀의 감정사",
        desc: "낡은 유물 하나에서도 수백 년의 역사와 미세한 마력의 결을 함께 읽어 내는 타고난 안목의 소유자. 노련한 상인도 박물관 학자도 그 말 한마디에 귀를 기울인다.",
        endF: "먼지 쌓인 잡동사니 속에서 진짜 보물을 단번에 찾아내는 바람에 모든 대상단 천막에서 귀빈 대접을 받는다.",
        endM: "유물과 사람의 진가를 똑같이 명확하게 저울질하여, 스카이림 전역에서 두터운 신뢰를 얻는다."
      },
      "Smithing+Heavy Armor": {
        title: "살아 있는 요새의 주인",
        desc: "직접 망치로 벼리고 보강한 중갑을 두른 채 어떤 폭풍우도 정면으로 견뎌 내는 불굴의 모험가. 그 강철 껍질에 새겨진 흠집 하나하나가 값진 훈장처럼 빛난다.",
        endF: "반짝이게 닦은 판금 갑옷을 입고 당당히 앞장서면, 뒤따르는 동료들 얼굴에 절로 든든한 웃음이 번진다.",
        endM: "스스로 벼린 갑옷만큼이나 단단한 결의를 품어, 어떤 칼바람이나 매복 앞에서도 한 치 물러서지 않는다."
      },
      "Smithing+One-Handed": {
        title: "모루 위에서 벼린 정통 검사",
        desc: "자기 손에 딱 맞게 균형을 맞춘 강철 검으로 스카이림의 험로를 개척하는 정통파 검사. 형태를 꿰뚫는 대장장이의 눈과 군더더기 없는 검술이 완벽하게 맞물린다.",
        endF: "여정이 끝날 때마다 정성스레 검날을 갈며 내일 갈 길을 상상하는 열정이 주위 사람들에게도 고스란히 전해진다.",
        endM: "검을 벼린 손이 곧 검을 휘두르는 손일 때, 그 일격에는 한 치의 망설임도 남지 않는다."
      },
      "Archery+Smithing": {
        title: "바람을 깎는 명궁 장인",
        desc: "직접 손질한 활과 손수 벼린 화살촉으로 드넓은 하늘 너머의 위협을 꿰뚫는 명사수. 작업대에서 쏟은 정성이 흔들림 없는 모든 사격에 그대로 실린다.",
        endF: "깃털과 화살촉 하나하나에 들인 정성이 빛을 발해, 명중할 때마다 자랑스러운 무용담이 하나씩 쌓인다.",
        endM: "활시위를 당기기 훨씬 전부터 승부를 준비하며, 차가운 정밀함으로 원거리 전장을 지배한다."
      },
      "Archery+Alchemy": {
        title: "독화살의 야생 추적자",
        desc: "스카이림의 희귀한 약초를 화살촉에 담아 먼 거리에서 승부의 추를 기울이는 영리한 사냥꾼. 야생의 지혜와 예리한 궁술이 어우러져 거대한 맹수조차 가까이 오기 전에 쓰러뜨린다.",
        endF: "약초 주머니가 짤랑거리는 소리와 함께 활시위를 당기는 모습은 영락없는 북녘 숲의 영리한 사냥꾼이다.",
        endM: "무모한 힘겨루기보다 현명한 한 발을 택하며, 가혹한 야생에서 살아남는 법을 정확히 알고 있다."
      },
      "Block+Heavy Armor": {
        title: "폭풍을 막아 세우는 불멸의 방벽",
        desc: "육중한 판금 갑옷과 넓은 방패를 받쳐 들고 드래곤의 화염조차 정면으로 받아 내는 거대한 수호자. 적의 공세가 거셀수록 일행을 지키는 살아 있는 성벽은 더욱 굳건해진다.",
        endF: "어둠 속에서 무엇이 튀어나와도 두려움 없이 방패를 세워 버티는 모습에 동료들의 환호가 터져 나온다.",
        endM: "성채의 성벽보다 단단하여, 그 중심이 버티고 있는 한 전선은 결코 무너지지 않는다."
      },
      "Destruction+Light Armor": {
        title: "전장을 누비는 춤추는 유성",
        desc: "가벼운 차림으로 전장을 종횡무진 누비며 눈부신 원소의 폭풍을 쏟아붓는 기동형 전투 마법사. 적의 칼날이 닿기도 전에 자리를 옮겨 동굴 안을 번개와 화염으로 수놓는다.",
        endF: "위협을 사뿐히 피해 내며 별빛과 불꽃을 터뜨리는 모습은 음침한 동굴마저 화려한 무대로 바꿔 놓는다.",
        endM: "거침없는 기동력과 무자비한 파괴 마법을 결합해, 좁은 회랑과 탁 트인 설원 모두를 제압한다."
      }
    },
/* ==================== [END OF PART 5 / 16] ==================== */
/* ==================== [START OF PART 6 / 16] ==================== */
    matrixTitleTemplate: "{mod} {noun}",

    skillMatrix: {
      "One-Handed": {
        mod: "날카로운 검의",
        noun: "유적 결투가",
        primary: "좁은 묘실과 치열한 난전 속에서도 흔들림 없이 활로를 베어 내는 민첩한 검사.",
        secondary: "실전에서 단련된 한손 검술이 더해져 기습을 당해도 순식간에 주도권을 되찾는다.",
        rumorF: "여관마다 위급한 순간에도 웃음을 잃지 않고 칼날을 번뜩여 상황을 정리한다는 칭찬이 자자하다.",
        rumorM: "군더더기 없는 검술과 냉철한 판단력으로 스카이림의 험난한 시련을 정면으로 베어 넘겨 왔다."
      },
      "Two-Handed": {
        mod: "대지를 가르는",
        noun: "설원의 대검객",
        primary: "거대한 강철을 휘둘러 앞길을 막는 모든 장벽을 박살 내는 호방한 전사.",
        secondary: "천둥 같은 양손 무기의 사거리와 위력이 뒷받침되어, 웬만한 고분 수호자는 기세조차 버티지 못한다.",
        rumorF: "자기 키만 한 대검을 유쾌한 웃음과 함께 다루는 모습에 갈림길과 시장마다 시선이 쏠린다.",
        rumorM: "호쾌한 일격 하나로 불리한 전황을 뒤집어 놓는 묵직한 존재감으로 각 영지에 이름이 높다."
      },
      "Archery": {
        mod: "백발백중의",
        noun: "안개 명사수",
        primary: "지평선 너머의 미세한 움직임까지 읽어 화살 한 발로 위협을 잠재우는 명궁.",
        secondary: "정확한 원거리 사격이 뒷받침되어 적이 가까이 다가오기도 전에 이미 승부의 절반은 기울어 있다.",
        rumorF: "산바람을 펼쳐진 책처럼 읽어 내는 솜씨 덕분에 탐사대마다 서로 모셔 가려 안달이다.",
        rumorM: "거센 눈보라에도 흔들리지 않는 조준과 침착한 호흡으로 안전한 진군로를 열어 낸다."
      },
      "Block": {
        mod: "강철로 지키는",
        noun: "영지의 파수꾼",
        primary: "거센 맹공과 고대 무덤의 함정 앞에서도 단 한 걸음도 물러서지 않는 든든한 수호자.",
        secondary: "묵직한 충격을 흘려보내는 노련한 방패술이 더해져 좀처럼 빈틈을 내어 주지 않는다.",
        rumorF: "무시무시한 공격을 가뿐히 받아 내고 경쾌하게 반격하는 모습에 동료들 모두 든든해한다.",
        rumorM: "혼란의 한가운데서도 흔들림 없이 중심을 잡아 동료와 기록 모두를 온전히 지켜 낸다."
      },
      "Smithing": {
        mod: "화덕에 벼린",
        noun: "강철 장인",
        primary: "광석의 결을 읽고 자기 모루 위에서 전설적인 무구를 벼려 내는 헌신적인 공예가.",
        secondary: "직접 손질하고 강화한 무기와 갑옷 덕분에 평범한 강철마저 명품 못지않은 위력을 낸다.",
        rumorF: "갓 벼려 낸 장비마다 정성이 반짝여, 노련한 마을 대장장이들도 슬쩍 다가와 구경하곤 한다.",
        rumorM: "생존은 잘 벼린 강철에 달려 있다는 신념 아래, 언제나 최고의 상태로 손질한 무구만 들고 길을 나선다."
      },
      "Heavy Armor": {
        mod: "판금을 두른",
        noun: "강철 순례자",
        primary: "육중한 철갑을 두른 채 험준한 설봉과 저주받은 보고를 눈 하나 깜짝 않고 누비는 불굴의 탐험가.",
        secondary: "어지간한 타격은 튕겨 내는 중갑의 방호력 덕분에 난전 속에서도 침착하게 다음 수를 읽는다.",
        rumorF: "묵직한 판금 갑옷을 입고도 지칠 줄 모르는 활기로 앞장서는 모습이 들르는 성채마다 호감을 산다.",
        rumorM: "매서운 칼바람과 화살비를 정면으로 받아 내며, 묵직한 발걸음으로 스카이림의 야생을 개척한다."
      },
      "Light Armor": {
        mod: "바람 발걸음의",
        noun: "설원 유랑객",
        primary: "무거운 철갑 대신 숲길과 바위 고개를 자유로이 누비는 경쾌한 기동력을 택한 여행자.",
        secondary: "결코 발목을 잡히지 않는 민첩한 발놀림 덕분에 아슬아슬한 위기도 깔끔한 기회로 뒤집는다.",
        rumorF: "눈 덮인 험로를 마치 아침 산책하듯 사뿐히 건너는 모습 덕분에 고된 행군도 한결 가벼워진다.",
        rumorM: "필요할 때만 움직이고 정확한 순간에 빠져나오며, 군더더기 없는 판단으로 험난한 여정을 이끈다."
      },
      "Pickpocket": {
        mod: "깃털 손끝의",
        noun: "뒷골목 수집가",
        primary: "공기 흐름조차 흔들리지 않는 사이 결정적인 열쇠와 비밀 서신을 챙겨 내는 영리한 기회주의자.",
        secondary: "눈 깜짝할 사이에 판세를 뒤바꾸는 대담한 손기술이 더해져 다음 수를 예측할 수 없다.",
        rumorF: "장난스러운 미소 뒤에 번개 같은 손놀림을 숨겨 두어, 아무리 경계심이 강한 상대도 감쪽같이 당한다.",
        rumorM: "칼을 뽑지 않고도 결정적인 단서를 손에 넣어 그림자가 모이는 곳마다 조용한 명성을 얻었다."
      },
      "Lockpicking": {
        mod: "봉인을 푸는",
        noun: "고분 길잡이",
        primary: "수백 년 굳게 닫힌 궤짝과 숨겨진 돌문을 손끝의 감각만으로 열어젖히는 예리한 탐굴가.",
        secondary: "아무리 까다로운 자물쇠 앞에서도 흔들리지 않는 침착함 덕분에 잊힌 보물이 오래 숨어 있지 못한다.",
        rumorF: "녹슨 열쇠구멍만 봐도 눈이 반짝이며, 봉인된 방마다 뜻밖의 선물을 꺼내 보이곤 한다.",
        rumorM: "닫힌 문 너머에 진실이 숨어 있다는 믿음으로, 지나간 시대의 봉인을 하나씩 풀어 나간다."
      },
/* ==================== [END OF PART 6 / 16] ==================== */
/* ==================== [START OF PART 7 / 16] ==================== */
      "Sneak": {
        mod: "그림자 두른",
        noun: "침묵의 길잡이",
        primary: "안개와 어둠 사이를 흔적 없이 미끄러지며 앞길의 위협을 먼저 파악하는 환영 정찰자.",
        secondary: "모든 위험을 먼저 살피는 인내심 깊은 은신술 덕분에 언제나 자신이 원하는 방식으로 승부를 연다.",
        rumorF: "한순간 어둠 속으로 사라졌다가 반짝이는 유물을 품에 안고 짠 하고 나타나는 재주는 따라올 자가 없다.",
        rumorM: "요란한 자랑 대신 조용한 결과로 실력을 증명하며, 가장 깊은 어둠 속에서 오히려 제집처럼 움직인다."
      },
      "Alchemy": {
        mod: "비약을 빚는",
        noun: "야생 약제사",
        primary: "스카이림의 희귀한 꽃과 뿌리를 달여 여정에 딱 맞는 묘약을 만들어 내는 호기심 많은 탐험가.",
        secondary: "상황에 맞춰 준비한 각종 물약과 시약이 배낭에 가득해, 뜻밖의 위기도 손쉽게 풀어 낸다.",
        rumorF: "들꽃 한 송이도 그냥 지나치는 법이 없어, 걸을 때마다 배낭 속에서 영롱한 약병 부딪히는 소리가 난다.",
        rumorM: "약초와 독의 고요한 이치를 읽어 내며, 길 위에서 마주치는 어떤 난관에도 스스로 해답을 빚어 낸다."
      },
      "Speech": {
        mod: "은빛 혀의",
        noun: "연대기 여행자",
        primary: "스카이림 전역의 영지를 돌며 인연과 단서, 오래된 민담을 엮어 내는 재치 있는 방랑자.",
        secondary: "굳게 닫힌 마음도 녹이는 설득력 덕분에 칼을 뽑기 훨씬 전부터 말로 길을 열어젖힌다.",
        rumorF: "여관 문을 열기만 하면 웃음꽃이 피어나고, 가장 알짜배기 소문이 알아서 그 탁자로 굴러들어 온다.",
        rumorM: "대상단 호위부터 영주와 방랑자까지 두루 신뢰를 얻어, 스카이림 어디서나 그 말 한마디가 무게를 지닌다."
      },
      "Alteration": {
        mod: "법칙을 빚는",
        noun: "비전 구도자",
        primary: "물리의 이치를 다뤄 보이지 않는 결계와 은은한 마법 빛으로 미지의 길을 밝히는 사려 깊은 술사.",
        secondary: "주변 위험을 읽고 대응하는 방어형 변화 마법 덕분에 낯선 지형에서도 흔들림이 없다.",
        rumorF: "칠흑 같은 동굴에 환한 마법 빛을 띄워 두고 길잡이 별처럼 앞장서는 모습이 인상적이다.",
        rumorM: "세계가 엮인 이치를 이해하고 있어, 완력만으로는 풀지 못할 고대의 시련을 침착하게 해법으로 풀어 낸다."
      },
      "Conjuration": {
        mod: "경계를 부르는",
        noun: "차원의 소환사",
        primary: "오블리비언의 경계 너머로 손을 뻗어 마법 무기와 영혼의 동료를 불러내는 대담한 비술사.",
        secondary: "부름에 즉시 응하는 소환 수호자들 덕분에 홀로 떠나는 탐사에서도 결코 수적 열세에 몰리지 않는다.",
        rumorF: "원소 정령을 열정적인 여행 동반자처럼 불러 세워 어려운 유적을 척척 돌파하는 배짱이 대단하다.",
        rumorM: "금기의 경계를 냉철한 규율로 다스리며, 필멸자가 살아 돌아오기 힘든 고대의 심연으로 걸어 들어간다."
      },
      "Destruction": {
        mod: "폭풍을 품은",
        noun: "원소 마도사",
        primary: "화염과 냉기, 번개를 엮어 어둠을 가르고 전장을 단숨에 장악하는 격렬한 술사.",
        secondary: "결정적인 원소 마법의 위력이 더해져, 꽉 막힌 유적 회랑도 번뜩이는 섬광과 함께 열려 버린다.",
        rumorF: "음침한 동굴 안을 화염과 서리의 불꽃으로 오로라처럼 환하게 수놓는 장면은 두고두고 회자된다.",
        rumorM: "스카이림의 거친 자연력을 맨손으로 다뤄, 어둠 속의 모든 괴수들이 두려워하는 이름이 되었다."
      },
      "Illusion": {
        mod: "신기루를 엮는",
        noun: "환영 유랑객",
        primary: "시선과 인식의 틈새를 미끄러지며 보이지 않는 손길로 전황을 뒤집는 교묘한 신비술사.",
        secondary: "혼란을 심고 길을 여는 영리한 환영 마법 덕분에 팽팽한 대치도 한 편의 연극처럼 흘러간다.",
        rumorF: "장난기 어린 반쯤 웃는 표정과 아지랑이 같은 마법 한 번이면, 다들 대체 무슨 일이 벌어졌는지 어리둥절해진다.",
        rumorM: "정면 충돌 대신 인식을 지배하여, 가장 적은 대가로 가장 큰 성과를 거두어 들인다."
      },
      "Restoration": {
        mod: "성소의 빛을 품은",
        noun: "광휘의 순례자",
        primary: "따뜻한 치유의 빛과 신성한 결계로 언데드와 절망을 함께 몰아내는 헌신적인 수호자.",
        secondary: "상처를 아물게 하고 지친 발걸음을 일으키는 끈질긴 회복력 덕분에 결코 무릎 꿇지 않는다.",
        rumorF: "가장 스산한 묘실에도 아늑한 온기와 밝은 빛을 채워 넣어 스카이림 어느 난롯가에서나 환영받는다.",
        rumorM: "저주와 부패에 맞서 꺼지지 않는 등불을 들고, 곁을 걷는 이들에게 든든한 기둥이 되어 준다."
      },
      "Enchanting": {
        mod: "룬을 새기는",
        noun: "영혼석 현자",
        primary: "영혼석의 광채를 강철과 은에 깃들여 잠든 힘을 깨우는 섬세한 비술사.",
        secondary: "장비 구석구석에 정교하게 새긴 마법부여 덕분에 소박한 여행 복장마저 범상치 않은 위력을 발휘한다.",
        rumorF: "희귀한 룬 문양을 발견할 때마다 눈을 반짝이며 일지에 꼼꼼히 베껴 적는 영락없는 학자다.",
        rumorM: "고대 룬의 짜임을 차분히 꿰뚫어 보며, 평범한 무쇠마저 노래에 남을 유물로 탈바꿈시킨다."
      }
    },

    multiMastery: {
      listSeparator: ", ",
      listMoreTemplate: "{first} 외 {rest}종",

      allMax: {
        uncapped: {
          title: "모든 한계를 초월한 절대 군주",
          descF:
            "검술·은신·마법·제작에 이르는 스카이림의 18가지 모든 기술을 경이로운 {cap}의 경지까지 끌어올린 불세출의 천재. 필멸자의 한계인 100을 아득히 뒤에 남겨 두고도, 매일 아침 반짝이는 눈으로 지도에 없는 새 샛길을 찾아 나서는 순수한 모험가다.",
          descM:
            "전투·은신·비전·제작에 이르는 스카이림의 18가지 모든 분야를 {cap}의 절대 정점으로 벼려 낸 유일무이한 대가. 필멸자의 한계인 100을 아득히 넘어 역사에도 가늠할 잣대가 남지 않았건만, 교만도 자랑도 없이 묵묵히 북녘의 길을 걷는다.",
          badge: "전 기술 극의 ({cap})"
        },
        vanilla: {
          title: "열여덟 갈래 길을 모두 이룬 살아 있는 신화",
          descF:
            "칼날과 결계, 자물쇠와 모루에 이르기까지 스카이림의 18가지 기술을 모두 정복한 살아 있는 전설. 세상의 모든 재주를 손끝에 쥐고도 여관 난롯가에서 소탈하게 웃어 보이며 만나는 이들의 마음을 사로잡는다.",
          descM:
            "검과 그림자, 마법과 장인의 길까지 열여덟 가지 모든 기술의 정점에 오른 살아 있는 신화. 탐리엘의 모든 길을 밟아 본 자만이 지니는 묵직한 품격을 품고, 스카이림의 하늘 아래 비견될 자 없이 우뚝 서 있다.",
          badge: "18기술 전원 숙달"
        }
      },

      trueCap: {
        capPhraseUncapped: "필멸의 한계를 아득히 넘은 {cap}의 초월적 경지",
        capPhraseVanilla: "완전한 숙달의 경지",
        badgeUncapped: "극의({cap}) ×{count}",
        badgeVanilla: "숙달 ×{count}",
        descF:
          "{list} 등 {count}개 분야를 {capPhrase}까지 밀어 올린 눈부신 모험가. 한 가지 재주에 안주하지 않고 다방면의 극의를 자유자재로 엮어 스카이림의 어떤 난관도 가뿐히 열어젖히면서도, 새로운 길 앞에서는 여전히 설렘 가득한 미소를 짓는다.",
        descM:
          "{list} 등 {count}개 분야를 {capPhrase}까지 끌어올린 압도적인 베테랑. 단일한 재능에 기대지 않고 고된 단련으로 쌓은 다재다능함으로 모든 시련을 정면 돌파하며, 발 디디는 영지마다 살아 있는 전설로 경외를 받는다.",
        titles: {
          t3: {
            combat: "설원을 제패한 삼도(三道)의 패자",
            stealth: "세 갈래 그림자의 밤의 군주",
            magic: "세 가지 비전 법칙의 대현자",
            craft: "세 가지 기예의 대장인",
            allround: "세 봉우리에 오른 만능 영웅"
          },
          t4: {
            combat: "전장의 법칙을 구현한 화신",
            stealth: "탐리엘을 누비는 환영의 거장",
            magic: "별빛과 원소의 절대 군주",
            craft: "신화를 벼리는 황금손의 장인",
            allround: "뭇 길을 통달한 비견 없는 대가"
          },
          t6: {
            combat: "불패의 전쟁 화신",
            stealth: "스카이림의 모든 비밀을 꿰뚫는 그림자 선지자",
            magic: "시대를 초월한 대마도사",
            craft: "탐리엘의 시대를 빚는 대종장",
            allround: "만능을 넘어선 살아 있는 전설"
          },
          t12: {
            combat: "모든 서열 위에 선 살아 있는 정복자",
            stealth: "빛과 어둠의 경계를 다스리는 군주",
            magic: "에테리우스에 닿은 초월의 현자",
            craft: "신의 손길을 지닌 대장인",
            allround: "탐리엘의 이치에 닿은 초월적 대가"
          }
        }
      },

      over100: {
        badge: "100+ ×{count}",
        descF:
          "{list} 등 {count}개 분야에서 이미 필멸자의 정점인 100을 훌쩍 뛰어넘은 선구자. 하지만 100은 그저 지나가는 이정표일 뿐—저 멀리 손짓하는 {cap}의 정상을 바라보며 환하게 웃고 또 한 번 한계를 경쾌하게 넘어선다.",
        descM:
          "{list} 등 {count}개 분야에서 필멸의 장벽인 100을 깨뜨린 집요한 대가. 힘들게 얻은 영예에 안주하지 않고 저 멀리 {cap}의 정점을 응시하며 흔들림 없는 단련으로 앞을 향해 나아간다.",
        titles: {
          t3: {
            combat: "백(百)의 경계를 넘은 삼검의 대가",
            stealth: "필멸의 울타리를 넘은 그림자 거장",
            magic: "백의 한계를 깬 비전의 개척자",
            craft: "한계 너머를 벼리는 대장인",
            allround: "필멸의 천장을 뚫은 개척자"
          },
          t4: {
            combat: "얼어붙은 영지의 거침없는 전사",
            stealth: "필멸의 시선을 벗어난 밤의 방랑자",
            magic: "끝없는 마력의 샘을 탐하는 구도자",
            craft: "미지의 걸작을 빚는 대장인",
            allround: "모든 한계를 깨뜨리는 승천의 모험가"
          },
          t6: {
            combat: "끝없이 오르는 불굴의 선봉",
            stealth: "스카이림의 경계를 넘어선 그림자 대가",
            magic: "비전의 지평을 넓히는 대학자",
            craft: "시대의 기술을 앞지른 창조자",
            allround: "수많은 정상을 넘는 초월의 개척자"
          },
          t12: {
            combat: "무예의 극치로 향하는 군주",
            stealth: "모든 은신의 기예를 앞지른 전설",
            magic: "비전의 한계를 부순 각성 대현자",
            craft: "만물을 다시 빚는 각성 대종장",
            allround: "열두 봉우리를 넘은 승천의 구도자"
          }
        }
      }
    }
  },
/* ==================== [END OF PART 7 / 16] ==================== */
/* ==================== [START OF PART 8 / 16] ==================== */
  /* 게임 클라이언트 localizedNames가 없을 때 사용하는 한국어 폴백 이름 */
  localizedFallbacks: {
    loc_solitude: "솔리튜드",
    loc_winterhold: "윈터홀드",
    loc_riften: "리프튼",
    loc_windhelm: "윈드헬름",
    loc_whiterun: "화이트런",
    loc_markarth: "마르카스",
    loc_falkreath: "팔크리스",
    loc_morthal: "모쌀",
    loc_dawnstar: "던스타",
    loc_solstheim: "솔스트하임",
    loc_hall_of_vigilant: "경계병의 회관",
    loc_helgen: "헬겐",
    loc_bloated_grotto: "부풀어 오른 자의 동굴",
    loc_loreius_farm: "로레이우스 농장",
    loc_ivarstead: "아이바스테드",
    loc_thalmor_embassy: "탈모어 대사관",
    loc_skuldafn: "스쿨다픈",
    loc_high_hrothgar: "하이 호로스가",

    house_whiterun: "브리즈홈",
    house_riften: "허니사이드",
    house_markarth: "블린드렐 홀",
    house_windhelm: "예림",
    house_solitude: "프라우드스파이어 저택",
    house_falkreath: "레이크뷰 저택",
    house_morthal: "윈드스태드 저택",
    house_dawnstar: "헬야르첸 홀",
    house_solstheim: "세베린 저택",
    house_cc_tundra: "툰드라 농가",
    house_cc_shadowfoot: "그림자발 성소",
    house_cc_hendraheim: "헨드라하임",
    house_cc_myrwatch: "미르워치",
    house_cc_goldenhills: "골든힐스 농장",
    house_cc_bloodchill: "블러드칠 저택",
    house_cc_gallows: "교수대 회관",
    house_cc_nchuanthumz: "엔추안툼즈",

    npc_auryen: "오리엔",
    npc_altano: "알타노",
    npc_vilkas: "빌카스",
    npc_tolfdir: "톨프디르",
    npc_brynjolf: "브린욜프",
    npc_viarmo: "비아르모",
    npc_nazir: "나지르",
    npc_isran: "이스란",
    npc_rikke: "리케",
    npc_galmar: "갈마",
    npc_arngeir: "아른게이르",
    npc_delphine: "델핀",
    npc_barbas: "바바스",
    npc_silus: "실루스",
    npc_verulus: "베룰루스",
    npc_erandur: "에란두르",
    npc_astrid: "아스트리드",
    npc_narfi: "나르피",
    npc_evette: "에베트 산",
    npc_malborn: "말본",
    npc_nahkriin: "나크린"
  },

  /* 15개 핵심 및 주요 모드 세력 (`key`는 C++ DLL 출력과 매칭되므로 영문 유지) */
  factions: [
    {
      key: "Dragonborn Gallery",
      displayName: "드래곤본 박물관",
      icon: "M",
      badgeActive: "gold",
      collectionKey: "lotd",
      modKey: "lotd",
      speakerTemplate: "관장 {npc_auryen}",
      unjoined: "\"{loc_solitude}의 박물관에 꼭 들러 보게. 눈썰미 좋은 유물 사냥꾼은 언제나 환영이라네.\"",
      early: "\"자네가 가져온 첫 유물들 덕분에 벌써 전시실에 생기가 도네! 앞으로 어떤 보물을 찾아올지 기대되는군.\"",
      mid: "\"전시실이 무서운 속도로 채워지고 있네! 서기들이 자네가 가져오는 유물을 기록하느라 정신이 없을 지경이야.\"",
      high: "\"탐리엘 전역에서 학자들이 우리 전시를 보러 몰려오고 있네. 여기 모인 모든 전설은 전부 자네 덕분이야!\""
    },
    {
      key: "Hall of the Forgotten",
      displayName: "망각의 전당",
      icon: "H",
      badgeActive: "plum",
      collectionKey: "hof",
      modKey: "hof",
      speakerTemplate: "망각의 전당 관리인",
      unjoined: "\"잃어버린 유물들이 먼지 아래 잠들어 있소. 언젠가 그대가 이 고요한 문을 열어 주길 기다리겠소.\"",
      early: "\"마침내 잊힌 시대의 첫 메아리들이 이 전당에서 제자리를 찾았구려.\"",
      mid: "\"사라진 시대의 유물들마저 그대의 발걸음에 화답하는 듯하오. 참으로 보기 드문 광경이군.\"",
      high: "\"이 전당이 이토록 찬란히 빛난 적은 없었소. 그대가 침묵 속으로 사라질 뻔한 역사를 구해 냈소.\""
    },
    {
      key: "Adventurer's Guild",
      displayName: "모험가 길드",
      icon: "A",
      badgeActive: "green",
      modKey: "advGuild",
      speakerTemplate: "모험가 길드장",
      unjoined: "\"길드 명부는 언제나 열려 있네. 게시판을 확인해 보게나—자네 발걸음에 딱 맞는 의뢰가 수두룩할 걸세.\"",
      early: "\"신입치고 솜씨가 아주 날카롭군! 유적 의뢰만 올라오면 제일 먼저 문을 박차고 나가는구먼.\"",
      mid: "\"게시판이 또 텅 비었네—자네가 싹 쓸어 간 모양이야! 덕분에 우리 길드 명성이 매주 치솟고 있네.\"",
      high: "\"신입들이 자네 무용담을 교본처럼 외우고 있다네. 이미 우리 길드의 살아 있는 전설이 되었어!\""
    },
    {
      key: "Vigilant of Stendarr",
      displayName: "스텐다르의 경계자",
      icon: "V",
      badgeActive: "green",
      modKey: "vigilant",
      speakerTemplate: "경계자 {npc_altano}",
      unjoined: "\"데이드라의 유혹이 이 땅 곳곳에 도사리고 있소. 스텐다르의 자비와 함께 걷되, 경계를 늦추지 마시오.\"",
      early: "\"어두운 흔적 곁을 걸으면서도 맑은 눈을 잃지 않는군. 혼란한 시대에 믿음직한 동료요.\"",
      mid: "\"데이드라의 그림자가 짙어질 때마다 가장 먼저 앞장서는구려. 스텐다르의 빛이 그대를 지켜 주길.\"",
      high: "\"심연 그 자체를 견뎌 낸 진정한 수호자요. 스카이림은 그대가 지켜 낸 평화를 결코 잊지 않을 것이오.\""
    },
    {
      key: "The Companions",
      displayName: "컴패니언즈",
      icon: "C",
      badgeActive: "green",
      modKey: null,
      speakerTemplate: "컴패니언즈의 {npc_vilkas}",
      unjoined: "\"칼을 뽑을 배짱이 있다면 요바스커의 문을 두드려라. 명예는 말이 아니라 행동으로 증명하는 법이다.\"",
      early: "\"겉모습만 보고 판단할 뻔했군. 마당에서 검을 맞대 보니 손아귀에 제법 강철이 실려 있더군.\"",
      mid: "\"전장에서 거침없으면서도 흔들림이 없어. 등을 맡기기에 이보다 더 든든한 방패 형제는 없다.\"",
      high: "\"이스그라모어의 전설이 지금 우리 곁을 걷는다면 바로 네 모습일 거다. 요바스커가 너를 자랑스러워한다.\""
    },
    {
      key: "College of Winterhold",
      displayName: "윈터홀드 대학",
      icon: "W",
      badgeActive: "green",
      modKey: null,
      speakerTemplate: "마스터 {npc_tolfdir}",
      unjoined: "\"고대 유적과 비전 마법에 호기심이 동한다면 {loc_winterhold} 대학의 문은 언제든 열려 있네.\"",
      early: "\"참으로 열의 넘치는 수습생이야! 사아쌀이나 고대 결계 이야기만 나와도 눈이 반짝반짝 빛나는구먼.\"",
      mid: "\"고대 마법의 이치를 꿰뚫는 통찰력이 놀랍네. 요즘은 오히려 내가 자네에게 조언을 구하게 되는군.\"",
      high: "\"자네가 이 대학을 위해 이룬 업적을 다 적으려면 아르카네움의 양피지를 전부 모아도 모자랄 걸세.\""
    },
    {
      key: "Thieves Guild",
      displayName: "도둑 길드",
      icon: "T",
      badgeActive: "green",
      modKey: null,
      speakerTemplate: "도둑 길드의 {npc_brynjolf}",
      unjoined: "\"돈주머니가 좀 가벼워 보이는데, 친구. 시간 나면 {loc_riften} 시장에서 일 얘기나 좀 해 보자고.\"",
      early: "\"발소리도 가볍고 자물쇠 다루는 솜씨도 제법이더군. 확실히 눈여겨볼 만한 신입이야.\"",
      mid: "\"누더기 술병에서 다들 네 얘기뿐이야—귀족 금고만큼이나 고분 함정도 척척 따고 다닌다면서?\"",
      high: "\"길드가 다시 황금빛으로 빛나고 있어. 고대의 비밀과 도시의 그림자를 너만큼 꿰뚫는 이는 없어.\""
    },
/* ==================== [END OF PART 8 / 16] ==================== */
/* ==================== [START OF PART 9 / 16] ==================== */
    {
      key: "Bards College",
      displayName: "음유시인 대학",
      icon: "B",
      badgeActive: "green",
      modKey: null,
      speakerTemplate: "학장 {npc_viarmo}",
      unjoined: "\"여정에서 경이로운 이야기가 충분히 쌓이거든, 멋진 시구로 남길 수 있게 대학으로 가져오게나.\"",
      early: "\"자네가 탐험담을 들려줄 때마다 학생들이 깃펜을 바쁘게 놀리며 한 마디도 놓치지 않으려 애쓰더군.\"",
      mid: "\"자네의 행적은 이미 한 편의 서사시야! 요즘 {loc_solitude}의 모든 여관에서 자네 노래가 울려 퍼진다네.\"",
      high: "\"수백 년이 흘러도 음유시인들은 자네 일지에서 따온 구절을 노래할 걸세. 그야말로 살아 있는 서사시야!\""
    },
    {
      key: "Dark Brotherhood",
      displayName: "다크 브라더후드",
      icon: "D",
      badgeActive: "crimson",
      modKey: null,
      speakerTemplate: "성소의 {npc_nazir}",
      unjoined: "\"아직 밤의 어머니께서 그대의 이름을 속삭이지 않으신 모양이군. 그림자는 준비된 자만을 부르는 법이지.\"",
      early: "\"깔끔한 일 처리에 뒷탈도 없군. 마침내 성소에 제대로 일할 줄 아는 사람이 들어왔어.\"",
      mid: "\"스카이림 전역의 귀족들이 밤마다 문빗장을 두 번씩 걸어 잠근다더군—다 네가 남기고 간 침묵 덕분이지.\"",
      high: "\"시디스께서 그대에게 미소 짓고 계신다. 이제는 한밤의 어둠조차 그대의 이름 앞에 고개를 숙이는군.\""
    },
    {
      key: "Dawnguard",
      displayName: "던가드",
      icon: "G",
      badgeActive: "green",
      modKey: "dawnguard",
      optionalUntilJoined: true,
      speakerTemplate: "던가드의 {npc_isran}",
      unjoined: "\"흡혈귀 놈들이 곳곳에서 기어 나오고 있어. 싸울 각오가 됐다면 던가드 요새로 찾아오게.\"",
      early: "\"석궁 다루는 자세가 꽤 탄탄하군. 밤을 배회하는 괴물들을 상대하려면 자네 같은 배짱이 필요해.\"",
      mid: "\"요새의 모든 사냥꾼이 자네에게 등을 맡기고 있네. 새벽의 수호자라는 이름이 아깝지 않아.\"",
      high: "\"태양 그 자체를 지켜 냈군. 이 요새의 돌이 서 있는 한 던가드는 자네 이름을 결코 잊지 않을 걸세.\""
    },
    {
      key: "Volkihar Clan",
      displayName: "볼키하르 일족",
      icon: "K",
      badgeActive: "crimson",
      modKey: "dawnguard",
      optionalUntilJoined: true,
      speakerTemplate: "볼키하르 성의 궁정",
      unjoined: "\"필멸의 여행자여, 찰나의 온기를 버리고 붉은 달 아래 영원한 지배를 택할 담력이 있는가?\"",
      early: "\"밤의 새로운 아이가 우리 회랑을 걷는군. 그대의 피가 어떤 운명을 깨울지 지켜보도록 하지.\"",
      mid: "\"오랜 혈통의 장로들조차 그대의 커져 가는 위세 앞에 입을 다무는군. 밤은 더욱 깊어져 가고 있어.\"",
      high: "\"붉은 성채의 군주시여, 스카이림의 끝없는 밤이 이제 온전히 그대의 발아래 무릎을 꿇었나이다.\""
    },
    {
      key: "Imperial Legion",
      displayName: "제국군",
      icon: "I",
      badgeActive: "blue",
      modKey: null,
      optionalUntilJoined: true,
      speakerTemplate: "군단장 {npc_rikke}",
      unjoined: "\"제국군은 스카이림에 질서와 평화를 되찾으려는 유능한 인재라면 언제든 환영합니다.\"",
      early: "\"지원병치고 전술 감각이 아주 날카롭군요. 툴리우스 장군님께서도 이미 자네 보고서를 눈여겨보셨습니다.\"",
      mid: "\"탈환한 요새마다 자네 부대가 선봉에 올라 있더군. 이제 자네는 제국의 든든한 기둥이야.\"",
      high: "\"스카이림 하늘에 다시 제국 깃발이 휘날리게 된 건 자네 공이 크네. 제국군이 자네에게 경의를 표하지.\""
    },
    {
      key: "Stormcloaks",
      displayName: "스톰클록",
      icon: "S",
      badgeActive: "blue",
      modKey: null,
      optionalUntilJoined: true,
      speakerTemplate: "돌주먹 {npc_galmar}",
      unjoined: "\"스카이림은 노드의 땅이다! 진정한 자유를 위해 싸울 뜻이 있다면 {loc_windhelm}으로 행군하라.\"",
      early: "\"얼어붙은 바다에서 눈 하나 깜짝 않고 살아 돌아왔군. 배짱 하나는 진짜야—대열에 합류한 걸 환영한다.\"",
      mid: "\"전장마다 울프릭 곁에서 앞장서 돌격하는군! 살아 있는 모든 스톰클록의 가슴에 불을 지폈어.\"",
      high: "\"자유로운 스카이림의 진정한 투사여! 오늘 밤은 벌꿀주 뿔잔이 마를 틈이 없을 거다!\""
    },
    {
      key: "Greybeards",
      displayName: "회색 수염들",
      icon: "P",
      badgeActive: "gold",
      modKey: null,
      optionalUntilJoined: true,
      speakerTemplate: "스승 {npc_arngeir}",
      unjoined: "\"세계의 목구멍은 목소리의 부름을 받은 자를 침묵 속에서 기다리고 있소.\"",
      early: "\"그대의 투움은 실로 빠르게 깨어나는구려. 목소리의 길을 걸으며 겸손으로 그 재능을 다스리시오.\"",
      mid: "\"언어의 뜻을 이토록 깊이 깨우친 필멸자는 드물지. 지혜 없는 힘은 곧 파멸을 부른다는 점을 잊지 마시오.\"",
      high: "\"하늘과 산맥이 함께 그대의 이름을 울리는구나, 도바킨. 스스로 택한 길 위에서 균형을 잃지 마시오.\""
    },
    {
      key: "The Blades",
      displayName: "블레이드",
      icon: "L",
      badgeActive: "crimson",
      modKey: null,
      optionalUntilJoined: true,
      speakerTemplate: "블레이드의 {npc_delphine}",
      unjoined: "\"드래곤 사냥꾼들의 옛 맹세를 기억하는 이는 드물지만, 블레이드의 불씨는 아직 꺼지지 않았어.\"",
      early: "\"스카이 헤이븐 사원이 다시 숨을 쉬기 시작했어. 네가 사냥을 이끌면 드래곤들도 공포를 알게 될 거야.\"",
      mid: "\"네 깃발 아래 신병들이 날마다 강해지고 있어. 고대의 기사단이 마침내 다시 일어서고 있군.\"",
      high: "\"알두인의 벽에서 스카이림의 창공까지, 블레이드가 왜 드래곤본을 섬기는지 네가 직접 증명해 보였어.\""
    }
  ],

  /* 지형별 현장 메모 (13종 × 여성/남성 × 2패턴, {loc} 치환자 사용) */
  terrainMemos: {
    city: {
      female: [
        "{loc}의 성문을 들어서자마자 포석 울리는 소리와 활기찬 시장 웅성거림이 한꺼번에 반겨 줬어! 여관에 짐을 풀기 전에 뒷골목이랑 신기한 구경거리부터 살짝 둘러봐야지.",
        "{loc}의 돌길을 느긋하게 거닐며 조각된 성벽을 감상했어. 큰 도시는 살아 있는 이야기책이나 마찬가지야—여관 구석과 상인 노점마다 잡히길 기다리는 새 소문이 숨어 있거든!"
      ],
      male: [
        "{loc}의 성문을 통과했다. 세월을 견딘 석조 성벽과 북적이는 시장이 스카이림의 진짜 맥박을 보여 준다. 여관에 짐을 정리한 뒤 영지의 은밀한 소문부터 살펴볼 생각이다.",
        "{loc}의 돌길을 걸으며 성채의 구조와 주민들의 표정을 살폈다. 도시가 클수록 진짜 의뢰와 비밀은 더 깊은 그늘 아래 숨어 있기 마련이다."
      ]
    },
    town: {
      female: [
        "아담하고 포근한 {loc}에 도착했어! 조용한 마을 사람들이야말로 근처 유적에 대한 알짜 단서를 제일 잘 알고 있거든—따끈한 스튜 한 그릇 시켜 놓고 주민들한테 이야기를 좀 슬쩍 물어봐야지.",
        "굴뚝 연기 피어오르는 {loc}에서 잠깐 숨을 돌렸어. 이 평화로운 지붕들 너머, 다음 흙길 끝에는 어떤 반짝이는 비밀이 기다리고 있을까?"
      ],
      male: [
        "고요한 마을 {loc}에 닿았다. 작은 취락일수록 거대한 성채보다 오래된 기억과 예리한 단서를 품고 있는 법이다. 여관에서 따뜻한 식사를 마치고 주변 도로 현황을 새로 정리했다.",
        "{loc}의 굴뚝 연기 아래서 잠시 걸음을 멈추고 호흡을 가다듬었다. 외곽 산길을 지도에 표시해 두었다—아무리 평온한 마을이라도 한 발짝 밖은 거친 야생이다."
      ]
    },
    dwemer: {
      female: [
        "우와—{loc}의 거대한 청동 문 앞에 딱 섰어! 오래된 증기 파이프가 쉬익거리는 소리만 들어도 심장이 두근거려. 반짝이는 구석구석을 조심조심 들여다볼 시간이야!",
        "{loc} 안의 정교한 황동 톱니와 기묘한 부조를 서둘러 스케치했어. 사라진 드웨머들은 대체 어떤 거대한 꿈을 좇으며 땅속에 이런 황금 도시를 깎아 만든 걸까?"
      ],
      male: [
        "{loc}의 육중한 청동 문 앞에 섰다. 수천 년이 지났건만 증기 기관의 낮은 진동이 여전히 석벽을 타고 울린다. 검을 바로 뽑을 수 있게 갖추고 모든 회랑을 경계해야 한다.",
        "{loc}의 맞물린 톱니와 기하학적 문양을 일지에 기록했다. 무엇이 드웨머를 사라지게 했든, 그들이 남긴 기술은 여전히 경외와 경계를 동시에 불러일으킨다."
      ]
    },
    nordic: {
      female: [
        "이끼 낀 {loc}의 돌 아치 아래 서 있으니 고대 노드들의 숨결이 스쳐 지나가는 기분이야! 드로거들이 예의 바르게만 굴어 준다면 안에는 분명 눈부신 벽화와 보물이 기다리고 있을 텐데.",
        "횃불 빛이 {loc}의 조각된 벽면마다 일렁거려! 고대 부조 위의 먼지를 살살 털어 내고 있으니 옛 영웅들이 몸을 기울여 환영 인사를 건네는 것만 같아."
      ],
      male: [
        "이끼로 덮인 {loc}의 아치 아래 잠시 멈춰 섰다. 서늘한 고분의 공기에 고대 노드 석재 특유의 무게가 실려 있다. 깨어날 수호자들을 대비해 칼날을 점검한 뒤 안으로 들어섰다.",
        "일렁이는 횃불 아래 {loc}의 풍화된 벽화가 모습을 드러냈다. 먼지 쌓인 석관과 룬 문자 하나하나가 스카이림 가장 오래된 시대의 침묵하는 증인이다."
      ]
    },
    cave: {
      female: [
        "밝은 횃불을 켜 들고 {loc} 안으로 들어섰어! 축축한 암벽을 따라 반짝이는 광맥이랑 안쪽으로 이어진 기묘한 흔적을 보면 발걸음이 절로 빨라지더라니까.",
        "메아리가 울리는 {loc}의 깊은 곳까지 구석구석 탐험했어! 서늘하고 어둑한 동굴 속엔 언제나 깜짝 보물 창고나 비밀 아지트가 숨어 있기 마련이거든."
      ],
      male: [
        "횃불을 치켜들고 {loc}의 어둠 속으로 진입했다. 축축한 바위에 부딪히는 물방울 소리와 멀리서 울리는 발소리에 귀를 기울이며 한 걸음씩 전진했다.",
        "{loc}의 깊은 구역을 샅샅이 살폈다. 햇빛이 닿지 않는 이런 곳일수록 산적의 은닉처나 잊힌 유물이 온전히 남아 있을 가능성이 크다."
      ]
    },
/* ==================== [END OF PART 9 / 16] ==================== */
/* ==================== [START OF PART 10 / 16] ==================== */
    fort: {
      female: [
        "무너져 가는 {loc}의 성벽마다 옛 전투의 이야기가 배어 있어! 산적들한테 넘겨주기엔 너무 아까운 멋진 요새인데—일단 망루랑 성벽 구조는 내 지도에 깔끔하게 그려 뒀지!",
        "{loc}의 망루 꼭대기에 올라 바람을 쐬며 계곡을 내려다봤어! 이렇게 높은 데서 다음 길을 고르니까 탁상 지도를 들여다보는 기분이야."
      ],
      male: [
        "상처투성이인 {loc}의 성벽에는 지난 전역의 흔적이 고스란히 남아 있다. 지금은 무법자들이 눌러앉아 있지만, 도로를 내려다보는 전략적 요충지임은 분명하다.",
        "바람을 맞으며 {loc}의 망루에 올라 주변 능선과 고개를 살폈다. 미리 높은 지형을 파악해 두면 내일 행군에서 쓸데없는 수고를 크게 덜 수 있다."
      ]
    },
    dragon: {
      female: [
        "칼바람 몰아치는 {loc}의 정상까지 기어코 올라왔어! 구름을 배경으로 우뚝 선 고대 용언의 벽을 보니까 등골이 오싹하면서도 가슴이 벅차오르더라니까!",
        "구름이 감도는 {loc} 꼭대기에서 고대 용언의 깊은 울림을 느꼈어! 하늘의 지배자들이 남긴 유물과 마주 서니 오늘 하루가 평생 잊히지 않을 것 같아."
      ],
      male: [
        "거센 바람이 몰아치는 {loc}의 정상에 닿았다. 하늘을 향해 우뚝 선 용언의 벽이 방심을 허락하지 않는 고대의 무게로 울리고 있다. 자세를 바로잡고 경계를 늦추지 않았다.",
        "구름에 싸인 {loc}의 마루에서 용언의 메아리가 서리 낀 공기 속에 묵직하게 감돌았다. 스카이림 창공의 유산과 마주하니 자연스레 허리가 꼿꼿해진다."
      ]
    },
    camp: {
      female: [
        "낡은 천막이랑 희미한 모닥불 잔재가 남은 {loc}을 발견했어. 혹시 누군가 낙서한 지도나 재미있는 쪽지라도 흘리고 가지 않았을까 싶어서 조심조심 둘러봤지!",
        "탁 트인 야생 한가운데 자리한 {loc}에서 잠깐 걸음을 멈췄어. 불씨는 식었어도 여기 머물렀던 사람들의 온기랑 이야기가 재 속에 아직 남아 있는 기분이야."
      ],
      male: [
        "쳐져 있는 천막과 식어 가는 {loc}의 모닥불 흔적을 살폈다. 버려진 보급품 몇 점과 흙바닥의 발자국만 봐도 어떤 무리가 지나갔는지 대략 짐작할 수 있다.",
        "광활한 들판 한가운데의 {loc}을 지도에 기록했다. 거친 야생에 놓인 검게 그을린 돌무더기마다 똑같은 북녘의 밤을 견뎌 낸 수많은 여행자의 흔적이 담겨 있다."
      ]
    },
    shrine: {
      female: [
        "고요하고 신비로운 바람이 돌 사이로 흐르는 {loc}을 찾았어! 우아한 조각 문양을 일지에 정성껏 베껴 적고, 앞길이 무사하길 작은 소원도 살짝 빌었지.",
        "{loc} 앞에서 잠시 두 손을 모으고 조용히 숨을 골랐어. 오래된 성소와 잊힌 제단에는 언제나 마음을 포근하게 끌어올려 주는 온기가 깃들어 있거든."
      ],
      male: [
        "풍화된 석재 위로 고요한 경건함이 감도는 {loc}에 도착했다. 흐려진 문양을 일지에 옮겨 적고, 앞으로의 발걸음이 흔들리지 않기를 잠시 기원했다.",
        "{loc}을 감싸는 적막 속에 잠시 멈춰 섰다. 수백 년의 신심이 빚어낸 자리에는 검이나 금화로 대신할 수 없는 엄숙한 무게가 서려 있다."
      ]
    },
    coast: {
      female: [
        "얼음 파도가 바위를 때리는 {loc}의 서리 낀 해안에 닿았어! 저 오래된 난파선 조각들 사이엔 분명 바다 건너온 반짝이는 진귀품이 숨어 있을 거야.",
        "{loc}의 짠 바닷바람이 볼을 콕콕 찔렀지만, 끝없는 수평선 위로 유빙이 떠다니는 걸 바라보니까 머릿속이 단번에 맑아지더라!"
      ],
      male: [
        "거센 파도가 얼음 위로 부서지는 {loc}의 얼어붙은 해안에 섰다. 먼 바다에서 떠밀려 온 유물이나 항해 일지가 남아 있을지 부서진 난파선 잔해를 훑어보았다.",
        "수평선 끝까지 유빙이 펼쳐진 {loc}에서 매서운 바닷바람을 마주했다. 북녘의 차가운 소금 바람은 잡념을 뼈끝까지 도려내며 정신을 맑게 가다듬어 준다."
      ]
    },
    forest: {
      female: [
        "키 큰 소나무 사이로 햇살이 반짝이는 {loc}의 숲길을 거닐었어! 이끼 낀 바위 하나하나가 옛 숲의 정령들이 드나드는 비밀 문처럼 보여.",
        "{loc}의 달콤한 솔향기를 한껏 들이마시며 희귀한 약초도 캐고 삐뚤어진 이정표도 적어 뒀어. 나뭇잎 스치는 소리마저 경쾌한 여행 노래처럼 들리더라니까!"
      ],
      male: [
        "울창한 수관 사이로 가느다란 햇살이 스며드는 {loc}의 소나무 숲을 통과했다. 고요한 숲은 방심을 부르는 법—한 손을 검자루 가까이 둔 채 수풀을 경계하며 나아갔다.",
        "{loc}의 키 큰 나무 아래서 쓸 만한 약초를 채집하고 낡은 길표식을 확인했다. 깊은 숲의 정적이 험난한 길 위에서 모처럼 숨 돌릴 틈을 내어 주었다."
      ]
    },
    mountain: {
      female: [
        "가파른 능선을 헥헥거리며 올라 마침내 {loc}에 도착했어! 장화가 비명을 지를 지경이었지만, 발아래 펼쳐진 눈 덮인 대지를 한 번 보니까 피로가 눈 녹듯 사라지더라!",
        "눈발이 휘날리는 {loc}의 설산 고개에서 지도를 펼쳤어. 이렇게 높은 봉우리에서 내려다보면 스카이림 전체가 거대한 그림책처럼 한눈에 펼쳐진다니까!"
      ],
      male: [
        "가파른 고산 고개를 넘어 {loc}에 도달했다. 발아래 펼쳐진 하얀 스카이림의 전경을 바라보며 숨을 고르니, 지금까지 걸어온 고된 길들이 또렷하게 정리되었다.",
        "눈 덮인 {loc}의 능선에서 바람을 피할 만한 바위 위에 지도를 펼쳤다. 높은 곳에 서면 계곡과 봉우리의 윤곽이 한눈에 드러나 앞으로의 행로가 명확해진다."
      ]
    },
    wilds: {
      female: [
        "{loc} 너머로 탁 트인 풍경에 숨이 턱 멎을 뻔했어! 지도에 없는 저 다음 사슴길 너머엔 또 어떤 근사한 인연이 숨어 있을까?",
        "발길 닿는 대로 자유롭게 걷다 보니 어느새 {loc}까지 와 버렸네! 바람 맞은 바위랑 들꽃 사이로 옛 모험가들이 남겨 둔 발자국이 나를 기다리는 기분이야."
      ],
      male: [
        "{loc} 너머로 스카이림의 거친 변경이 끝없이 펼쳐져 있다. 잘 닦인 돌길을 벗어나면 모든 언덕 너머에 새로운 발견과 뜻밖의 위험이 함께 도사린다.",
        "지형을 따라 걸음을 옮겨 {loc}에 닿았다. 외지고 가혹한 땅이지만, 스카이림의 가장 날것 그대로의 정직한 얼굴을 마주할 수 있는 곳이다."
      ]
    }
  },

  closingNotes: {
    female: [
      "\"반짝이는 이야기랑 추억을 배낭 가득 담아 돌아왔어! 내일은 또 어떤 두근거리는 모험이 기다리고 있을지 벌써 설레네.\"",
      "\"젖은 장화를 난롯가에 세워 두고 가죽 일지를 덮는다—스카이림 지도엔 아직도 내 가슴을 뛰게 할 곳이 잔뜩 남아 있어!\"",
      "\"모닥불 옆에서 오늘의 발자취를 적어 내려가니까 온몸의 피로가 사르르 녹아내려. 어서 아침이 밝았으면 좋겠다!\"",
      "\"먼지 낀 묘실도, 칼바람 부는 능선도 잉크로 페이지에 옮겨 적고 나면 전부 보물이 돼. 다음 여정도 힘차게 출발할 준비 완료!\""
    ],
    male: [
      "\"오늘의 기록을 마친다. 고된 걸음만큼 배낭은 묵직해졌고, 내일은 더 먼 지평선이 나를 부른다.\"",
      "\"진흙 묻은 장화를 모닥불 곁에 두고 가죽 표지를 덮는다. 스카이림에는 한 평생을 걸어도 다 밟지 못할 미지의 땅이 아직도 넓다.\"",
      "\"지나온 길과 길 위에서 마주친 얼굴들을 정리하니 마음이 차분해진다. 동이 트면 다시 검과 지도를 허리에 찰 것이다.\"",
      "\"험준한 봉우리도 어두운 고분도 잉크로 새겨 두면 역사가 된다. 내일도 망설임 없이 행군을 이어 간다.\""
    ]
  },
/* ==================== [END OF PART 10 / 16] ==================== */
/* ==================== [START OF PART 11 / 16] ==================== */
  /* 모험가의 현장 일기 템플릿 (성별 분기, 순서 무관 치환자 지원) */
  diary: {
    listSeparator: ", ",
    quoteItem: "'{item}'",

    female: {
      compWith: "{companions}과(와) 어깨를 나란히 하고",
      compSolo: "가죽 배낭을 단단히 동여맨 채 홀로",
      p1Many:
        "이번 여정은 {compPhrase} 시작해 {others}을(를) 차례로 밟으며 지도의 빈칸을 채워 나갔어! 매서운 칼바람을 뚫고 마침내 {loc}에 다다랐을 때, 눈앞에 펼쳐진 풍경이 어찌나 눈부시던지 장화 무거운 줄도 까맣게 잊어버렸다니까.",
      p1Two:
        "{compPhrase} {loc1}에서 {loc2}(으)로 이어지는 낯선 길을 따라 발걸음을 옮겼어. 삐뚤어진 이정표랑 능선을 하나하나 살핀 보람이 있었지—아무리 조용한 흙길이라도 귀만 기울이면 오래된 이야기를 들려주려 안달이 난 것 같거든!",
      p1One:
        "{compPhrase} {loc}의 구석구석을 천천히 누비며 지형지물과 풍화된 흔적을 일지에 꼼꼼히 적어 뒀어. 스카이림의 바람은 매섭게 볼을 때리지만, 새로운 발견이 주는 두근거림은 그 어떤 난롯불보다 따뜻하더라.",
      p2Both:
        "길 위에서 할 일도 꽤 많았지! {done}을(를) 막힘없이 마무리하고 숨 돌릴 새도 없이 {newQuests} 같은 새 단서를 손에 넣었어. {weaponClause}",
      p2Weapon:
        "손에 착 감기는 {weapon} 덕분에 아슬아슬한 고비마다 침착하게 길을 열어젖힐 수 있었어!",
      p2NoWeapon:
        "철저한 준비와 재빠른 기지 덕분에 까다로운 고비도 매끄럽게 넘겼지!",
      p2Done:
        "지나오는 길에 {done}도 깔끔하게 매듭지었어! 모험 하나를 끝낼 때마다 전리품보다 더 값진 것—이 땅을 살아가는 사람들의 이야기가 마음에 남더라.",
      p2New:
        "길 위에서 {newQuests} 같은 흥미진진한 새 단서를 잔뜩 주웠어! 풀어야 할 수수께끼는 자꾸 늘어나지만, 새 실마리가 생길 때마다 이 일지를 채우는 재미도 두 배가 되는걸.",
      p2Idle:
        "좋은 구경거리를 서둘러 지나칠 필요는 없잖아! 풍화된 룬 문자를 스케치하고 야영지 쪽지를 챙기는 게 바로 {name} 식 탐험이지. {weaponIdleClause}",
      p2WeaponIdle:
        "{weapon}을(를) 반짝반짝 손질하면서 다음 행선지를 신나게 그려 봤어.",
      p2NoWeaponIdle:
        "내일 들러 볼 만한 근사한 지점을 지도에 연필로 꾹 표시해 뒀어.",
      p3Lotd:
        "어스름이 내리고 여관 등불이 하나둘 켜질 무렵, 장화의 눈을 털어 내고 하루를 정리했어. 벌써 박물관에 전시된 유물이 {count}점이라니—가슴이 괜히 뿌듯해지네! 내일 고개 너머엔 또 어떤 빛나는 보물이 기다리고 있을까?{faithClause}",
      p3LotdFaith: " ({faith}의 은총 아래 포근하게 잠들 시간이야.)",
      p3Normal:
        "해가 낮게 기울어 모닥불 곁에 웅크리고 앉아 오늘의 발자취와 인연을 가죽 일지에 옮겨 적었어. {faithClause}내일 길 위가 또 어떤 선물을 안겨 줄지 벌써 웃음이 나는걸—이제 눈을 감아야지!",
      p3NormalFaith: "{faith}께 조용히 기도를 올린 뒤, "
    },

    male: {
      compWith: "{companions}과(와) 함께",
      compSolo: "장비를 점검한 뒤 홀로",
      p1Many:
        "이번 여정은 {compPhrase} 출발해 {others}을(를) 차례로 돌파하며 지도의 공백을 메워 나갔다. 매서운 바람을 뚫고 {loc}에 섰을 때, 잠시 걸음을 멈추고 스카이림의 광활한 윤곽을 눈에 담은 뒤 다시 나아갔다.",
      p1Two:
        "{compPhrase} {loc1}에서 {loc2}(으)로 뻗은 미지의 길을 따라 이동했다. 낡은 이정표와 지형의 굴곡을 꼼꼼히 살핀 보람이 있었다—가장 고요한 산길에도 지나간 시대의 무게가 서려 있는 법이다.",
      p1One:
        "{compPhrase} {loc} 일대의 지형과 고대 유적을 차분히 답사하며 기록했다. 북녘의 칼바람이 외투와 강철을 파고들어도 탐험가의 발걸음은 흔들리지 않는다.",
      p2Both:
        "길 위에서 치러야 할 일도 적지 않았다. {done}을(를) 깔끔하게 마무리했고, 먼지가 가라앉기도 전에 {newQuests} 같은 새로운 실마리가 뒤따랐다. {weaponClause}",
      p2Weapon:
        "손에 익은 {weapon}의 균형감 덕분에 가장 거친 고비도 무사히 돌파했다.",
      p2NoWeapon:
        "꾸준한 대비와 냉철한 판단이 험난한 지형에서 나를 지켜 주었다.",
      p2Done:
        "이번 구간에서 {done}을(를) 말끔히 매듭지었다. 의뢰를 하나씩 끝낼 때마다 남는 것은 금화가 아니라 그 안에 얽힌 사람들의 삶이라는 사실을 새삼 확인한다.",
      p2New:
        "지나오는 길에 {newQuests}을(를) 비롯해 새로운 의뢰와 소문을 접했다. 처리해야 할 일의 목록은 무거워졌지만, 단서가 늘수록 앞길은 오히려 선명해진다.",
      p2Idle:
        "서두른다고 여행이 나아지지는 않는다. 새겨진 돌비석과 야영지의 기록을 하나하나 남기는 것이 {name}의 방식이다. {weaponIdleClause}",
      p2WeaponIdle:
        "{weapon}의 날을 정성껏 갈며 앞으로 나아갈 경로를 가늠했다.",
      p2NoWeaponIdle:
        "해가 지기 전에 다음 목적지를 지도에 단단히 표시해 두었다.",
      p3Lotd:
        "어둠 사이로 여관 등불이 비칠 즈음, 장화의 서리를 털어 내고 기록을 정리했다. 이제 박물관에는 {count}점의 유물이 자리 잡고 있다. 내일 어떤 역사의 조각이 기다리고 있든 준비는 되어 있다.{faithClause}",
      p3LotdFaith: " ({faith}의 가호 아래 고요한 밤을 맞는다.)",
      p3Normal:
        "어스름이 깔려 타오르는 불씨 곁에 앉아 오늘의 행로와 만남을 가죽과 잉크로 남겼다. {faithClause}맑은 정신으로 내일의 길을 맞기 위해 이만 눈을 붙인다.",
      p3NormalFaith: "{faith}께 짧은 기도를 올린 뒤, "
    },

    companionExtras: {
      ebonyFallbackVictim: "나를 믿어 준 동료",
      ebonyFallbackLoc: "스카이림의 어두운 어느 길목",
      ebonySingleF:
        "{loc}의 서늘한 기운이 아직도 손끝에서 가시지 않아... 나를 믿고 곁을 걸어 준 {victim}에게 에보니 블레이드를 겨눈 순간, 검은 강철이 낮고 탐욕스러운 속삭임으로 울었어. 결코 돌이킬 수 없는 배신을 안고, 오늘 밤 여백엔 그 이름만 조용히 눌러 적는다.",
      ebonyMultiF:
        "검은 칼날이 또다시 피를 마셨어. {loc}에서 쓰러진 {victim}까지 합쳐, 내 손으로 꺾어 버린 신뢰가 벌써 {count}명에 달해... 에보니 블레이드의 속삭임은 갈수록 달콤하고 차가워지지만, 어떤 어두운 힘도 내 등 뒤에 남은 침묵을 채워 주진 못하네.",
      ebonySingleM:
        "{loc}에서 벌어진 일은 결코 씻겨 내려가지 않을 것이다. 등을 맡길 만큼 나를 믿었던 {victim}에게 에보니 블레이드를 휘둘렀을 때, 검은 강철은 음산한 만족감으로 떨렸다. 돌이킬 수 없는 배신의 대가를 짊어진 채, 그 차가운 이름을 침묵 속에 이곳에 적는다.",
      ebonyMultiM:
        "검은 칼날의 갈증은 끝을 모른다. {loc}에서 쓰러진 {victim}을(를) 포함해, 내 배신으로 스러진 신뢰의 동료가 이제 {count}명이 되었다. 에보니 블레이드의 힘은 더욱 날카로워지지만, 내 등 뒤의 그림자 역시 한층 깊어졌다.",
      fallenFallbackName: "소중한 동료",
      fallenFallbackLoc: "치열했던 전장",
      fallenSingleF:
        "오늘 밤 일지 옆자리가 유독 허전하고 시려. 힘들 때도 기쁠 때도 늘 내 곁을 든든하게 지켜 주던 {name}이(가) 결국 {loc}에서 함께 걸어 나오지 못했어... 이제 옆에서 나란히 들리던 발소리는 없지만, 함께 웃었던 모든 기억은 이 페이지 안에 꼭 지켜 둘게.",
      fallenMultiF:
        "오늘 밤 모닥불 곁이 유난히 조용해. {loc}의 {name}까지 합쳐, 길 위에 남겨 두고 와야 했던 소중한 동료가 벌써 {count}명이 되었네. 모두의 몫까지 당당하게 걸어서, 그 용기를 안고 스카이림의 가장 먼 지평선까지 닿아 보일게.",
      fallenSingleM:
        "이번 여정은 지워지지 않을 상실을 남겼다. {loc}의 격전 끝에서, 불평 한마디 없이 내 곁의 전선을 지키던 {name}은(는) 끝내 다시 일어나지 못했다. 벗의 이름을 이 페이지에 새기고, 그의 몫까지 짊어진 채 앞길을 계속 걷는다.",
      fallenMultiM:
        "길 위에 남겨 둔 이름이 어느새 {count}명에 이르렀다. {loc}에서 스러진 {name}을(를) 떠올리며, 오늘 밤 불씨 곁에 조용히 잔을 기울였다. 그들의 희생이 헛되지 않도록 이 연대기를 마지막 장까지 끝까지 써 내려갈 것이다."
    }
  },
/* ==================== [END OF PART 11 / 16] ==================== */
/* ==================== [START OF PART 12 / 16] ==================== */
  houses: {
    vanilla: [
      { id: "whiterun",  name: "브리즈홈",            locKey: "house_whiterun",  hold: "화이트런",  holdLocKey: "loc_whiterun",  dlc: null },
      { id: "riften",    name: "허니사이드",          locKey: "house_riften",    hold: "리프튼",    holdLocKey: "loc_riften",    dlc: null },
      { id: "markarth",  name: "블린드렐 홀",         locKey: "house_markarth",  hold: "마르카스",  holdLocKey: "loc_markarth",  dlc: null },
      { id: "windhelm",  name: "예림",                locKey: "house_windhelm",  hold: "윈드헬름",  holdLocKey: "loc_windhelm",  dlc: null },
      { id: "solitude",  name: "프라우드스파이어 저택", locKey: "house_solitude",  hold: "솔리튜드",  holdLocKey: "loc_solitude",  dlc: null },
      { id: "falkreath", name: "레이크뷰 저택",       locKey: "house_falkreath", hold: "팔크리스",  holdLocKey: "loc_falkreath", dlc: "hearthfire" },
      { id: "morthal",   name: "윈드스태드 저택",     locKey: "house_morthal",   hold: "모쌀",      holdLocKey: "loc_morthal",   dlc: "hearthfire" },
      { id: "dawnstar",  name: "헬야르첸 홀",         locKey: "house_dawnstar",  hold: "던스타",    holdLocKey: "loc_dawnstar",  dlc: "hearthfire" },
      { id: "solstheim", name: "세베린 저택",         locKey: "house_solstheim", hold: "솔스트하임", holdLocKey: "loc_solstheim", dlc: "dragonborn" }
    ],
    cc: [
      { id: "cc_tundra",      name: "툰드라 농가",     locKey: "house_cc_tundra",      ccKey: "cc_tundra" },
      { id: "cc_shadowfoot",  name: "그림자발 성소",   locKey: "house_cc_shadowfoot",  ccKey: "cc_shadowfoot" },
      { id: "cc_hendraheim",  name: "헨드라하임",      locKey: "house_cc_hendraheim",  ccKey: "cc_hendraheim" },
      { id: "cc_myrwatch",    name: "미르워치",        locKey: "house_cc_myrwatch",    ccKey: "cc_myrwatch" },
      { id: "cc_goldenhills", name: "골든힐스 농장",   locKey: "house_cc_goldenhills", ccKey: "cc_goldenhills" },
      { id: "cc_bloodchill",  name: "블러드칠 저택",   locKey: "house_cc_bloodchill",  ccKey: "cc_bloodchill" },
      { id: "cc_gallows",     name: "교수대 회관",     locKey: "house_cc_gallows",     ccKey: "cc_gallows" },
      { id: "cc_nchuanthumz", name: "엔추안툼즈",      locKey: "house_cc_nchuanthumz", ccKey: "cc_nchuanthumz" }
    ]
  },

  /* 놓치기 쉬운 장소 및 분기 소문 13종 (로어 고증 및 성별 분기) */
  rumors: {
    hall_of_vigilant: {
      icon: "🕯",
      title: "{loc_hall_of_vigilant} 근처에 모여드는 그림자",
      region: "{loc_dawnstar} 남쪽 설원 (페일 영지)",
      timingDefault: "Lv.10 이전 방문 추천",
      timingVisited: "온전할 때 방문 완료",
      timingBurned: "잿더미로 변함",
      timingImminent: "던가드 개시 임박 · 지금 확인!",
      timingLevel: "현재 Lv.{level} · Lv.10 전에 들르자!",
      textMissedF:
        "{loc_dawnstar} 남쪽의 {loc_hall_of_vigilant}이 결국 밤의 습격을 피하지 못하고 잿더미가 되어 버렸어... 난롯불이 따뜻하게 타오르던 시절에 조금만 더 일찍 들렀더라면 좋았을 텐데.",
      textMissedM:
        "{loc_dawnstar} 남쪽의 {loc_hall_of_vigilant}이 야습을 당해 폐허로 변했다. 온전하던 회관의 모습은 이제 기억 속에만 남았다.",
      textActiveF:
        "여행자들 말로는 {loc_dawnstar} 남쪽 {loc_hall_of_vigilant} 근처에 스산한 그림자들이 어슬렁거린대. 등불이 아직 환하게 켜져 있을 때 미리 한 번 들러 두는 게 좋겠어!",
      textActiveM:
        "{loc_dawnstar} 남쪽의 {loc_hall_of_vigilant} 일대에 불길한 기척이 감돈다는 소문이 돈다. 회관이 온전히 서 있을 때 미리 방문해 두는 편이 좋다."
    },

    ap_helgen_intact: {
      icon: "🏰",
      title: "폭풍 전야의 평온: 온전한 {loc_helgen}",
      region: "남부 고개 · {loc_helgen} 성채",
      timingDone: "드래곤의 화염 이후",
      timingActive: "메인 퀘스트 개시 전",
      textDoneF:
        "평화롭던 {loc_helgen}의 아늑한 여관 불빛도 이제는 검은 날개 아래 역사의 뒤안길로 넘어갔네.",
      textDoneM:
        "고요하던 {loc_helgen}의 거리가 용의 화염에 휩싸이며 이 시대의 거대한 서사가 막을 올렸다.",
      textActiveF:
        "지금 {loc_helgen}은 아직 따뜻한 여관 등불이 빛나는 평화로운 성곽 마을이야! 운명이 하늘에서 떨어지기 전에 골목길을 거닐며 주민들과 인사를 나눠 보는 건 어떨까?",
      textActiveM:
        "{loc_helgen}은 아직 화염이 닿지 않은 온전한 모습으로 서 있다. 운명이 드리우기 전의 평온한 거리를 눈에 담아 둘 가치가 있다."
    },

    bloated_mans_grotto: {
      icon: "⚔",
      title: "{loc_bloated_grotto}과 잊힌 맹세의 검",
      region: "{loc_whiterun} 남서쪽 · {loc_bloated_grotto}",
      timingDefault: "{loc_falkreath} '달빛 아래의 악연' 진행 전",
      timingDone: "동굴 탐사 완료",
      timingDa05Active: "사냥 진행 중 · 완료 후 30일 뒤 복구",
      timingDa05Done: "사냥 종료 · 게임 내 30일 뒤 원래대로 복구",
      textAltF:
        "붉은 달의 사냥이 {loc_bloated_grotto}을 휩쓰는 동안엔 옛 블레이드 검과 쪽지가 잠시 자취를 감춰. 사냥이 끝난 뒤 게임 내 시간으로 서른 날쯤 지나면 동굴이 원래대로 돌아오니 그때 다시 찾아가 보자!",
      textAltM:
        "허씬의 사냥이 {loc_bloated_grotto}을 덮친 동안에는 블레이드 유물과 기록이 잠시 사라진다. 사냥이 끝난 뒤 게임 내 30일가량 지나면 동굴이 복구되어 다시 탐사할 수 있다.",
      textActiveF:
        "{loc_whiterun} 남서쪽 {loc_bloated_grotto} 깊은 곳 탈로스 성소 옆에 옛 블레이드 검사가 남긴 고유 카타나와 쪽지가 있대! {loc_falkreath}의 붉은 달 사냥이 동굴을 잠시 바꿔 놓으니 그전에 먼저 들르면 기다릴 필요가 없어.",
      textActiveM:
        "{loc_whiterun} 남서쪽 {loc_bloated_grotto}의 탈로스 제단 곁에 블레이드의 유물과 기록이 남아 있다. {loc_falkreath}의 늑대인간 사냥이 동굴을 일시적으로 덮어쓰므로 사전에 둘러보는 편이 깔끔하다."
    },

    cicero_cart: {
      icon: "🎡",
      title: "{loc_loreius_farm} 앞의 부서진 마차",
      region: "{loc_whiterun} 북쪽 도로 · {loc_loreius_farm}",
      timingDone: "마차 소동 해결",
      timingMissed: "'순수의 상실' 완료 이후",
      timingActive: "'순수의 상실' 완료 전 확인",
      textMissedF:
        "{loc_windhelm}의 그 어두운 의뢰가 마무리되자마자, {loc_whiterun} 북쪽에서 마차 바퀴를 붙잡고 있던 별난 광대도 안개 속으로 감쪽같이 사라져 버렸어.",
      textMissedM:
        "'순수의 상실'이 끝난 뒤 {loc_loreius_farm} 앞의 부서진 마차는 자취를 감췄다. 그 만남은 브라더후드와 얽히기 전에만 허락되는 인연이다.",
      textActiveF:
        "{loc_whiterun} 북쪽 {loc_loreius_farm} 앞에서 웬 기묘한 광대가 부러진 마차 바퀴 때문에 발을 동동 구르고 있대! {loc_windhelm} 소년의 소원('순수의 상실')을 들어주면 사라져 버리니 북쪽으로 가는 길에 슬쩍 구경해 보자.",
      textActiveM:
        "{loc_whiterun} 북쪽 {loc_loreius_farm} 길가에 고장 난 마차와 함께 기이한 여행자가 멈춰 서 있다. '순수의 상실'을 완료하면 사라지므로 일찍 들러 볼 만하다."
    },

    narfi_sister: {
      icon: "🌊",
      title: "{loc_ivarstead} 다리 건너의 쓸쓸한 기다림",
      region: "{loc_ivarstead} 다리 건너 폐가",
      timingDefault: "다크 브라더후드 의뢰 전",
      timingDone: "사연 해결 완료",
      timingMissed: "다크 브라더후드 의뢰 이후",
      timingUrgent: "브라더후드 의뢰를 받기 전에 확인!",
      textMissedF:
        "이제 {loc_ivarstead}의 낡은 오두막 옆엔 차가운 강물만 흘러가네... 누이를 기다리던 {npc_narfi}의 조용한 기다림은 끝내 진실을 듣지 못한 채 막을 내렸어.",
      textMissedM:
        "{loc_ivarstead} 다리 너머의 폐가는 텅 비어 있다. 브라더후드의 의뢰가 집행되면서 누이를 찾던 {npc_narfi}의 사연도 함께 묻혔다.",
      textActiveF:
        "{loc_ivarstead}의 칠천 계단 아래 강가에서 {npc_narfi}라는 슬픈 청년이 실종된 누이를 애타게 기다리고 있대. 어두운 암살 의뢰서에 그 이름이 오르기 전에 따뜻한 도움의 손길을 내밀어 주자.",
      textActiveM:
        "{loc_ivarstead} 다리 건너에 사는 {npc_narfi}가 사라진 누이의 소식을 기다리고 있다. 다크 브라더후드의 의뢰가 닿기 전에 그의 청을 들어주면 불필요한 후회를 덜 수 있다."
    },

    spiced_wine: {
      icon: "🍷",
      title: "{loc_solitude} 시장의 향신료 포도주",
      region: "{loc_solitude} 시장 · {npc_evette}",
      timingDone: "배달 문제 해결",
      timingMissed: "{loc_solitude} 결혼식 이후",
      timingActive: "{loc_solitude} 결혼식 이전 확인",
      textMissedF:
        "{loc_solitude} 성벽을 뒤흔든 비극적인 결혼식 이후로, 부두에 묶여 있던 향신료 포도주 거래도 끝내 무산되어 버렸어.",
      textMissedM:
        "{loc_solitude} 결혼식의 파란 이후, 동제국 회사 부두의 향신료 포도주 건은 영구히 흐지부지되었다.",
      textActiveF:
        "{loc_solitude} 시장의 상인 {npc_evette}이 동제국 회사 부두에 발이 묶인 향신료 포도주 때문에 발을 구르고 있대! 도시에 큰 소동이 벌어지기 전에 도와주면 향긋한 보답을 받을지도 몰라.",
      textActiveM:
        "{loc_solitude} 시장의 {npc_evette}이 부두에 묶인 향신료 포도주 통관을 도와줄 사람을 찾고 있다. {loc_solitude}에 큰 혼란이 닥치기 전에 처리해 두는 편이 좋다."
    },

    blood_on_ice: {
      icon: "❄",
      title: "{loc_windhelm} 묘지의 서늘한 속삭임",
      region: "{loc_windhelm} · 묘지 및 {house_windhelm}",
      timingDefault: "브라더후드 후반 의뢰 전 추천",
      timingDone: "사건 종결",
      timingNilsine: "가문의 비극 발생 · 열쇠 회수 후 진행 가능",
      textNilsineF:
        "섀터-실드 가문에 안타까운 비극이 닥쳤지만, 저택 열쇠를 되찾으면 {loc_windhelm} 살인 사건의 진실은 여전히 파헤칠 수 있어. 더 꼬이기 전에 서둘러 {house_windhelm} 조사를 마무리하자!",
      textNilsineM:
        "섀터-실드 가문에 비극이 덮쳤으나, 열쇠를 확보하면 {loc_windhelm} 수사는 계속 진행할 수 있다. 상황이 더 복잡해지기 전에 {house_windhelm} 사건을 매듭지어야 한다.",
      textActiveF:
        "{loc_windhelm} 묘지에 밤마다 출몰하는 살인마 소문이 오싹하게 퍼지고 있어. 섀터-실드 가문에 불행이 겹치면 사연도 수사도 복잡하게 꼬일 수 있으니 일찍 해결해 두는 게 좋겠어!",
      textActiveM:
        "{loc_windhelm}을 공포에 몰아넣은 연쇄 살인 사건이 벌어지고 있다. 묘지 수사를 서둘러 매듭지어야 분기가 꼬이는 일을 피하고 {house_windhelm} 매입 길도 열린다."
    },
/* ==================== [END OF PART 12 / 16] ==================== */
/* ==================== [START OF PART 13 / 16] ==================== */
    thalmor_embassy: {
      icon: "🥂",
      title: "{loc_thalmor_embassy} 연회와 내부의 조력자",
      region: "{loc_solitude} 북서쪽 · {loc_thalmor_embassy}",
      timingDone: "잠입 완료",
      timingActive: "현재 진행 중 · 꼼꼼히 살피자!",
      timingUpcoming: "메인 퀘스트 '외교적 면책특권' 진행 시",
      textActiveF:
        "{loc_thalmor_embassy} 본관을 한 번 빠져나오면 문이 영영 잠겨 버려—안의 기밀 문서를 빠짐없이 챙기고 {npc_malborn}도 꼭 살려 둬야 후속 이야기를 이어 갈 수 있어! (탈출 동굴 속 보석은 나중에 동굴 밖 입구로 다시 들어가 챙길 수 있으니 안심해.)",
      textActiveM:
        "{loc_thalmor_embassy} 본관은 한 번 벗어나면 재진입할 수 없다. 내부의 모든 문서를 확보하고 {npc_malborn}을 살려 두어야 후속 의뢰가 열린다. (탈출 동굴의 수집품은 추후 외부 입구를 통해 다시 회수할 수 있다.)"
    },

    daedric_choices: {
      icon: "☾",
      title: "데이드라의 시련과 네 갈래 결정적 분기",
      region: "{loc_falkreath} · {loc_dawnstar} · {loc_markarth}",
      timingDone: "유물 15종 모두 확보",
      timingMissed: "유물 놓침 ({missed})",
      timingProgress: "{count}/15 확보 · 선택에 신중하자",
      textMissedF:
        "데이드라의 갈림길({missed})에서 유물 대신 다른 길을 택했네. 15종을 모두 모으려면 그 선택 이전 세이브로 되돌아가야 해.",
      textMissedM:
        "데이드라의 시련({missed})에서 내린 선택으로 유물을 포기하게 되었다. 15종을 전부 수집하려면 해당 분기 이전의 기록으로 돌아가야 한다.",
      textActiveF:
        "네 가지 데이드릭 시련은 자비를 베풀거나 다른 보상을 고르면 유물을 영영 놓쳐 버려! {loc_falkreath}의 말하는 개({npc_barbas}), {loc_dawnstar}의 박물관과 악몽, 그리고 {loc_markarth}의 망자의 전당에서는 정신 바짝 차리자.",
      textActiveM:
        "네 가지 데이드릭 시련({npc_barbas}, 신화적 여명 박물관, 망자의 전당, {loc_dawnstar}의 악몽)은 선택에 따라 유물을 영구히 상실한다. 15종 완수를 노린다면 모든 결정을 신중히 저울질해야 한다."
    },

    civil_war_truce: {
      icon: "⚑",
      title: "내전과 설산 정상의 휴전 회담",
      region: "{loc_solitude} · {loc_windhelm} · {loc_high_hrothgar}",
      timingDone: "내전 종결",
      timingActive: "내전을 끝내기 전에 순서 확인",
      textActiveF:
        "내전을 너무 일찍 끝내 버리면 {loc_high_hrothgar} 정상의 역사적인 휴전 회담('끝나지 않는 계절')을 건너뛰게 돼! 반대로 회담에서 핵심 요새를 넘겨주면 '전쟁 영웅' 업적이 막힐 수 있으니 순서를 잘 짜 두자!",
      textActiveM:
        "내전을 먼저 끝내면 {loc_high_hrothgar} 휴전 회담을 거치지 않게 되며, 반대로 회담에서 주요 요새를 양도하면 '전쟁 영웅' 업적이 차단될 수 있다. 두 서사의 진행 순서를 미리 정해 두는 편이 좋다."
    },

    skuldafn_point_of_no_return: {
      icon: "🐉",
      title: "{loc_skuldafn}: 돌아올 수 없는 신전",
      region: "동부 산맥 · {loc_skuldafn}",
      timingDone: "소븐가르드 원정 완료",
      timingUrgent: "출발 임박 · 배낭 점검 필수!",
      timingUpcoming: "메인 퀘스트 최종장",
      textActiveF:
        "드래곤을 타고 {loc_skuldafn}에 다녀오면 두 번 다시 그곳에 발을 디딜 수 없어! 차원문을 넘어가기 전에 드래곤 프리스트 {npc_nahkriin}의 가면이랑 숨겨진 보물을 전부 챙겼는지 꼭 두 번 확인하자!",
      textActiveM:
        "동부 산맥의 {loc_skuldafn}은 단 한 번만 방문할 수 있는 곳이다. 차원문을 건너기 전에 {npc_nahkriin}의 가면과 신전 안의 유물을 모두 확보했는지 반드시 점검하라."
    },

    lotd_early_relics: {
      icon: "🏛",
      title: "{npc_auryen} 관장의 당부",
      region: "{loc_solitude} · 드래곤본 박물관",
      timing: "{count}점 전시 중 · 고유 아이템 주의",
      textActiveF:
        "{loc_solitude}의 {npc_auryen} 관장님이 고유 이름이 붙은 검이나 장신구, 희귀한 고서는 박물관 전시 가능 여부를 확인하기 전에 절대 상점에 팔지 말라고 신신당부하셨어—초반 보물 중엔 한 번 팔면 다시 못 구하는 게 많대!",
      textActiveM:
        "{loc_solitude}의 {npc_auryen} 관장은 고유 명칭이 붙은 무기·장신구·희귀 서적을 처분하기 전에 반드시 박물관 전시 대상인지 확인하라고 조언한다. 초반에 얻는 물품 중 상당수는 잃어버리면 복구할 수 없다."
    },

    vigilant_altano: {
      icon: "⚖",
      title: "{loc_dawnstar} 여관의 경계자 {npc_altano}",
      region: "{loc_dawnstar} · 윈드피크 여관",
      timingDone: "어두운 시련 진행 중",
      timingReady: "Lv.15+ · 만반의 준비 후 시작 추천",
      timingUpcoming: "후반부 장편 서사 · Lv.15+ 권장",
      textActiveF:
        "{loc_dawnstar} 여관 한구석에서 {npc_altano}라는 비장한 경계자가 누군가를 기다리고 있대. 그 부름에 응하면 길고도 가혹한 어둠의 여정이 시작된다니, 최상의 장비와 물약을 든든히 챙긴 뒤에 말을 걸자!",
      textActiveM:
        "{loc_dawnstar}의 윈드피크 여관에서 경계자 {npc_altano}가 노련한 모험가를 기다리고 있다. 그의 부름에 응하면 길고 가혹한 시련이 막을 올리므로, 장비와 보급품을 충분히 갖춘 뒤 대화를 나누는 편이 좋다."
    }
  },

  achievements: {
    failReasons: {
      DA03: "클라비쿠스 바일의 시련에서 {npc_barbas}를 베고 후회의 도끼를 택해 가면 유물을 놓쳤습니다.",
      DA07: "{loc_dawnstar}에서 {npc_silus}를 살려 주어 메이룬스의 면도날이 복원되지 않았습니다.",
      DA11: "{loc_markarth} 망자의 전당에서 {npc_verulus} 수사를 구해 나미라의 반지를 포기했습니다.",
      DA16: "{loc_dawnstar}의 악몽에서 {npc_erandur}가 타락의 해골을 파괴하도록 두었습니다.",
      daedricFallback: "{code} 진행 중 데이드릭 유물을 놓쳤습니다.",
      daedricSuffix: " 15종을 모두 모으려면 해당 분기 이전 세이브를 불러와야 합니다.",
      daedricHintsSuffix: " (남은 단서: {hints})",
      dbDestroyed:
        "버려진 오두막에서 {npc_astrid}를 처단하여 다크 브라더후드가 궤멸했습니다. 브라더후드 서사를 진행하려면 오두막 이전 세이브가 필요합니다.",
      warHeroMissed:
        "{loc_high_hrothgar} 휴전 회담에서 전투 없이 핵심 요새의 주인이 바뀌었습니다. 전쟁 영웅을 달성하려면 회담 이전 세이브가 필요합니다."
    },

    /* 스카이림 공식 업적 75종 (본편 50 + 던가드 10 + 허스파이어 5 + 드래곤본 10) */
    list: [
      /* -------------------- [본편: 메인 퀘스트 8] -------------------- */
      {
        id: "unbound", catKey: "base", icon: "✦", title: "해방 (Unbound)", mode: "single", dlc: null,
        hint: "헬겐을 덮친 화염과 검은 날개를 벗어나 스카이림에서 첫 자유의 숨결을 들이마시세요."
      },
      {
        id: "bleak_falls", catKey: "base", icon: "✦", title: "황량한 폭포 고분 (Bleak Falls Barrow)", mode: "single", dlc: null,
        hint: "리버우드 위 눈보라 치는 고대 고분으로 들어가 드래곤스톤을 되찾으세요."
      },
      {
        id: "way_of_voice", catKey: "base", icon: "✦", title: "목소리의 길 (The Way of the Voice)", mode: "single", dlc: null,
        hint: "칠천 계단을 올라 하이 호로스가에 이르러 회색 수염들의 부름에 응하세요."
      },
      {
        id: "diplomatic_immunity", catKey: "base", icon: "✦", title: "외교적 면책특권 (Diplomatic Immunity)", mode: "single", dlc: null,
        hint: "탈모어 대사관 연회의 화려한 가면 뒤로 스며들어 숨겨진 기밀 문서를 파헤치세요."
      },
      {
        id: "ald_wall", catKey: "base", icon: "✦", title: "알두인의 벽 (Alduin's Wall)", mode: "single", dlc: null,
        hint: "카스 강 너머 스카이 헤이븐 사원에 다다라 블레이드의 고대 예언 앞에 서세요."
      },
      {
        id: "elder_knowledge", catKey: "base", icon: "✦", title: "고대의 지식 (Elder Knowledge)", mode: "single", dlc: null,
        hint: "지하의 광활한 검은 광맥(블랙리치)으로 내려가 엘더 스크롤을 손에 넣으세요."
      },
      {
        id: "the_fallen", catKey: "base", icon: "✦", title: "추락한 자 (The Fallen)", mode: "single", dlc: null,
        hint: "드래곤스리치의 대현관에 덫을 놓고 드래곤을 불러내 소븐가르드로 향하는 길을 여세요."
      },
      {
        id: "dragonslayer", catKey: "base", icon: "👑", title: "드래곤슬레이어 (Dragonslayer)", mode: "single", dlc: null,
        hint: "안개 빛 소븐가르드의 하늘 아래 세계를 삼키는 자 알두인을 쓰러뜨리고 예언을 끝내세요."
      },

      /* -------------------- [본편: 길드 & 내전 15] -------------------- */
      {
        id: "take_up_arms", catKey: "base", icon: "⚔", title: "무기를 들라 (Take Up Arms)", mode: "single", dlc: null,
        hint: "화이트런의 요바스커에 발을 들여 실력을 증명하고 컴패니언즈에 합류하세요."
      },
      {
        id: "blood_oath", catKey: "base", icon: "🐺", title: "피의 맹세 (Blood Oath)", mode: "single", dlc: null,
        hint: "언더포지 아래의 은밀한 피의 의식을 치르고 컴패니언즈의 핵심 '서클'에 들어가세요."
      },
      {
        id: "glory_dead", catKey: "base", icon: "🛡", title: "망자의 영광 (Glory of the Dead)", mode: "single", dlc: null,
        hint: "이스그라모어의 무덤에서 선대 하빈저의 영혼을 해방하고 요바스커의 지도자가 되세요."
      },
      {
        id: "gatekeeper", catKey: "base", icon: "🔮", title: "문지기 (Gatekeeper)", mode: "single", dlc: null,
        hint: "서리 내린 윈터홀드의 다리를 건너 대학의 입학 시험을 통과하세요."
      },
      {
        id: "revealing_unseen", catKey: "base", icon: "🔮", title: "보이지 않는 것을 밝히다 (Revealing the Unseen)", mode: "single", dlc: null,
        hint: "므줄프트의 드웨머 천체투영기를 조율해 탐리엘에 흐르는 숨겨진 마력의 맥을 밝혀내세요."
      },
      {
        id: "eye_magnus", catKey: "base", icon: "✨", title: "매그너스의 눈 (The Eye of Magnus)", mode: "single", dlc: null,
        hint: "매그너스의 지팡이를 휘둘러 불안정한 유물을 잠재우고 윈터홀드 대학을 구하세요."
      },
      {
        id: "taking_care_business", catKey: "base", icon: "🗝", title: "일 처리 (Taking Care of Business)", mode: "single", dlc: null,
        hint: "리프튼 시장의 속삭임을 따라 쥐구멍(랫웨이)으로 내려가 도둑 길드에 합류하세요."
      },
      {
        id: "darkness_returns", catKey: "base", icon: "🌙", title: "어둠의 귀환 (Darkness Returns)", mode: "single", dlc: null,
        hint: "해골 열쇠를 황혼의 묘소에 되돌려 놓고 녹터널의 그림자를 복원하세요."
      },
      {
        id: "one_with_shadows", catKey: "base", icon: "🗝", title: "그림자와 하나 되어 (One with the Shadows)", mode: "single", dlc: null,
        hint: "스카이림 주요 영지에 도둑 길드의 영향력을 되살려 옛 영광을 되찾으세요."
      },
      {
        id: "with_friends", catKey: "base", icon: "🗡", title: "이런 친구들과 함께라면... (With Friends Like These...)", mode: "single", dlc: null, failable: "db",
        hint: "윈드헬름의 검은 성사에 응답하고 버려진 오두막에서 다크 브라더후드의 시험을 통과하세요."
      },
      {
        id: "bound_until_death", catKey: "base", icon: "🗡", title: "죽음이 갈라놓을 때까지 (Bound Until Death)", mode: "single", dlc: null, failable: "db",
        hint: "솔리튜드의 결혼식 종소리 아래 브라더후드의 치명적인 계약을 완수하세요."
      },
      {
        id: "hail_sithis", catKey: "base", icon: "☠", title: "시디스 만세! (Hail Sithis!)", mode: "single", dlc: null, failable: "db",
        hint: "제국의 심장을 겨눈 마지막 계약을 완수하고 브라더후드의 새로운 전설을 쓰세요."
      },
      {
        id: "taking_sides", catKey: "base", icon: "⚑", title: "편 가르기 (Taking Sides)", mode: "single", dlc: null,
        hint: "솔리튜드의 제국군 또는 윈드헬름의 스톰클록 중 한쪽에 검을 바치세요."
      },
      {
        id: "war_hero", catKey: "base", icon: "⚑", title: "전쟁 영웅 (War Hero)", mode: "single", dlc: null, failable: "war_hero",
        hint: "내전 도중 전투를 통해 선가드 요새 또는 그린월 요새를 직접 점령하세요."
      },
      {
        id: "hero_of_skyrim", catKey: "base", icon: "⚔", title: "스카이림의 영웅 (Hero of Skyrim)", mode: "single", dlc: null,
        hint: "솔리튜드 또는 윈드헬름 최종 공성전을 승리로 이끌어 스카이림의 내전을 종결하세요."
      },
/* ==================== [END OF PART 13 / 16] ==================== */
/* ==================== [START OF PART 14 / 16] ==================== */
      /* -------------------- [본편: 탐험, 생활 및 수집 27] -------------------- */
      {
        id: "sideways", catKey: "base", icon: "📜", title: "샛길로 (Sideways)", mode: "collect", target: 10, unit: "", dlc: null,
        hint: "스카이림의 샛길에는 잊지 못할 이야기가 가득합니다. 본길에서 벗어나 보조 퀘스트 10개를 완료하세요."
      },
      {
        id: "hero_of_people", catKey: "base", icon: "📜", title: "민중의 영웅 (Hero of the People)", mode: "collect", target: 50, unit: "", dlc: null,
        hint: "여관과 마을 곳곳에서 사람들의 부탁을 들어주며 기타 목표 50개를 완료하세요."
      },
      {
        id: "hard_worker", catKey: "base", icon: "⚒", title: "성실한 일꾼 (Hard Worker)", mode: "collect", target: 3, unit: "", dlc: null,
        hint: "장작을 패고, 광맥에서 광석을 캐고, 솥에서 요리를 만들어 세 가지 정직한 노동을 모두 체험하세요."
      },
      {
        id: "thief", catKey: "base", icon: "🔓", title: "도둑 (Thief)", mode: "collect", target: 100, unit: "", dlc: null,
        hint: "자물쇠 50개를 따고 소매치기 50번을 성공시켜 그림자 속의 날렵한 손재주를 증명하세요."
      },
      {
        id: "snake_tongue", catKey: "base", icon: "💬", title: "뱀의 혀 (Snake Tongue)", mode: "collect", target: 3, unit: "", dlc: null,
        hint: "스카이림의 대화에서 설득, 뇌물, 협박을 모두 한 번 이상 성공시키세요."
      },
      {
        id: "blessed", catKey: "base", icon: "🪨", title: "축복받은 자 (Blessed)", mode: "single", dlc: null,
        hint: "고대의 선돌을 찾아가 별자리의 축복을 받으세요."
      },
      {
        id: "standing_stones", catKey: "base", icon: "🪨", title: "선돌 (Standing Stones)", mode: "collect", target: 13, unit: "", dlc: null,
        hint: "스카이림 야생 곳곳에 흩어져 있는 고대의 선돌 13곳을 모두 발견하세요."
      },
      {
        id: "citizen", catKey: "base", icon: "🏠", title: "시민 (Citizen)", mode: "single", dlc: null,
        hint: "영지의 신임을 얻어 스카이림의 도시 중 한 곳에 나만의 아늑한 집을 장만하세요."
      },
      {
        id: "wanted", catKey: "base", icon: "⛓", title: "수배범 (Wanted)", mode: "single", dlc: null,
        hint: "영지 감옥의 철창을 빠져나와 대담한 탈옥에 성공하세요."
      },
      {
        id: "married", catKey: "base", icon: "💍", title: "결혼 (Married)", mode: "single", dlc: null,
        hint: "마라의 아뮬렛을 착용하고 리프튼의 마라 신전에서 백년가약을 맺으세요."
      },
      {
        id: "artificer", catKey: "base", icon: "⚗", title: "장인 (Artificer)", mode: "collect", target: 3, unit: "", dlc: null,
        hint: "장비를 직접 제련하고, 마법을 부여하고, 물약을 제조하여 세 가지 제작 기술을 모두 다루세요."
      },
      {
        id: "master_criminal", catKey: "base", icon: "⚖", title: "희대의 범죄자 (Master Criminal)", mode: "collect", target: 9, unit: "", dlc: null, manualOnUnknown: true,
        hint: "스카이림의 아홉 개 영지 모두에서 동시에 현상금 1,000골드 이상을 기록하세요."
      },
      {
        id: "golden_touch", catKey: "base", icon: "🪙", title: "황금의 손 (Golden Touch)", mode: "collect", target: 100000, unit: "G", dlc: null,
        hint: "탐험과 의뢰, 영리한 거래를 통해 100,000골드를 모으세요."
      },
      {
        id: "delver", catKey: "base", icon: "🕯", title: "탐굴가 (Delver)", mode: "collect", target: 50, unit: "", dlc: null,
        hint: "던전과 동굴, 고대 고분 50곳을 가장 깊은 방까지 완전히 소탕하세요."
      },
      {
        id: "skill_master", catKey: "base", icon: "★", title: "기술의 대가 (Skill Master)", mode: "collect", target: 100, unit: "", dlc: null,
        hint: "어느 기술이든 하나를 100까지 연마해 스카이림 진정한 대가의 반열에 오르세요."
      },
      {
        id: "explorer", catKey: "base", icon: "🧭", title: "탐험가 (Explorer)", mode: "collect", target: 100, unit: "", dlc: null,
        hint: "스카이림 전역에서 100곳의 장소를 발견해 지도의 빈칸을 채워 나가세요."
      },
      {
        id: "reader", catKey: "base", icon: "📚", title: "독서가 (Reader)", mode: "collect", target: 50, unit: "", dlc: null,
        hint: "유적과 서재, 여관 책장에 숨어 있는 기술 서적 50권을 찾아 읽으세요."
      },
      {
        id: "daedric_influence", catKey: "base", icon: "☾", title: "데이드라의 영향 (Daedric Influence)", mode: "single", dlc: null,
        hint: "데이드릭 프린스의 시련을 견뎌 내고 첫 번째 금기의 유물을 손에 넣으세요."
      },
      {
        id: "oblivion_walker", catKey: "base", icon: "☾", title: "오블리비언 워커 (Oblivion Walker)", mode: "collect", target: 15, unit: "", dlc: null, failable: "daedric",
        hint: "오블리비언의 군주들이 흩뿌린 데이드릭 유물 15종을 하나도 놓치지 않고 모두 수집하세요."
      },
      {
        id: "dragon_soul", catKey: "base", icon: "🐉", title: "드래곤의 영혼 (Dragon Soul)", mode: "single", dlc: null,
        hint: "쓰러뜨린 드래곤의 영혼을 흡수해 드래곤본의 피를 각성시키세요."
      },
      {
        id: "dragon_hunter", catKey: "base", icon: "🐉", title: "드래곤 사냥꾼 (Dragon Hunter)", mode: "collect", target: 20, unit: "", dlc: null,
        hint: "스카이림의 북녘 하늘 아래에서 드래곤 영혼 20개를 흡수하세요."
      },
      {
        id: "words_of_power", catKey: "base", icon: "🗣", title: "힘의 언어 (Words of Power)", mode: "single", dlc: null,
        hint: "하나의 포효를 이루는 세 단어를 모두 배워 완전한 울림을 해방하세요."
      },
      {
        id: "thuum_master", catKey: "base", icon: "🗣", title: "투움의 대가 (Thu'um Master)", mode: "collect", target: 20, unit: "", dlc: null,
        hint: "고대 용언의 벽을 찾아다니며 서로 다른 포효 20종을 익히세요."
      },
      {
        id: "apprentice", catKey: "base", icon: "▲", title: "수습생 (Apprentice)", mode: "collect", target: 5, unit: "", dlc: null,
        hint: "레벨 5에 도달해 풋내기 시절을 벗어나세요."
      },
      {
        id: "adept", catKey: "base", icon: "▲", title: "숙련자 (Adept)", mode: "collect", target: 10, unit: "", dlc: null,
        hint: "레벨 10에 도달해 스카이림의 거친 길에 익숙해지세요."
      },
      {
        id: "expert", catKey: "base", icon: "▲", title: "전문가 (Expert)", mode: "collect", target: 25, unit: "", dlc: null,
        hint: "레벨 25에 도달해 모든 영지에 자신의 이름을 알리세요."
      },
      {
        id: "master", catKey: "base", icon: "★", title: "대가 (Master)", mode: "collect", target: 50, unit: "", dlc: null,
        hint: "레벨 50에 올라 스카이림 최강의 베테랑들과 어깨를 나란히 하세요."
      },
/* ==================== [END OF PART 14 / 16] ==================== */
/* ==================== [START OF PART 15 / 16] ==================== */
      /* -------------------- [던가드 DLC 10] -------------------- */
      {
        id: "dg_awakening", catKey: "dawnguard", icon: "🦇", title: "각성 (Awakening)", mode: "single", dlc: "dawnguard",
        hint: "딤할로우 묘실로 내려가 가장 깊은 석주 안에 봉인된 고대의 존재를 깨우세요."
      },
      {
        id: "dg_beyond_death", catKey: "dawnguard", icon: "🦇", title: "죽음을 넘어 (Beyond Death)", mode: "single", dlc: "dawnguard",
        hint: "잿빛 황무지 소울 케언으로 건너가 숨겨진 진실을 밝히고 엘더 스크롤을 되찾으세요."
      },
      {
        id: "dg_kindred", catKey: "dawnguard", icon: "☀", title: "혈족의 심판 (Kindred Judgment)", mode: "single", dlc: "dawnguard",
        hint: "볼키하르 성의 붉은 결전을 매듭짓고 태양의 폭정 예언을 끝내세요."
      },
      {
        id: "dg_lost_ages", catKey: "dawnguard", icon: "⚙", title: "세월 속에 잊힌 (Lost to the Ages)", mode: "single", dlc: "dawnguard",
        hint: "에테리움 전쟁의 역사를 추적해 파편을 모으고 전설의 에테리움 대장간을 여세요."
      },
      {
        id: "dg_soul_tear", catKey: "dawnguard", icon: "🗣", title: "영혼 찢기 (Soul Tear)", mode: "single", dlc: "dawnguard",
        hint: "고대 드래곤 더네비어를 탐리엘의 하늘로 세 번 소환해 '영혼 찢기'의 세 단어를 모두 배우세요."
      },
      {
        id: "dg_auriel_bow", catKey: "dawnguard", icon: "🏹", title: "아우리엘의 활 (Auriel's Bow)", mode: "single", dlc: "dawnguard",
        hint: "잊힌 계곡의 설원을 헤치고 스노우 엘프 성소에서 신성한 유물 아우리엘의 활을 손에 넣으세요."
      },
      {
        id: "dg_werewolf_mastered", catKey: "dawnguard", icon: "🐺", title: "늑대인간 숙달 (Werewolf Mastered)", mode: "collect", target: 11, unit: "", dlc: "dawnguard",
        hint: "달빛 아래 야수의 피를 받아들이고 늑대인간 퍽 11가지를 모두 습득하세요."
      },
      {
        id: "dg_vampire_mastered", catKey: "dawnguard", icon: "🩸", title: "흡혈귀 숙달 (Vampire Mastered)", mode: "collect", target: 11, unit: "", dlc: "dawnguard",
        hint: "밤의 어두운 위엄을 갈고닦아 흡혈귀 군주 퍽 11가지를 모두 습득하세요."
      },
      {
        id: "dg_new_you", catKey: "dawnguard", icon: "🪞", title: "새로운 나 (A New You)", mode: "single", dlc: "dawnguard",
        hint: "리프튼 누더기 술병의 얼굴 조각가를 찾아가 완전히 새로운 모습으로 거듭나세요."
      },
      {
        id: "dg_legend", catKey: "dawnguard", icon: "🐉", title: "전설 (Legend)", mode: "single", dlc: "dawnguard", manualAlways: true,
        hint: "레벨 78 이후 험준한 산봉우리에 전설의 드래곤이 나타난다고 전해지지만, 모드 환경에서는 처치한 드래곤이 전설 등급인지 기록만으로 판별할 수 없습니다. (배지를 클릭해 수동 표시)"
      },

      /* -------------------- [허스파이어 DLC 5] -------------------- */
      {
        id: "hf_proud_parent", catKey: "hearthfire", icon: "🧸", title: "자랑스러운 부모 (Proud Parent)", mode: "single", dlc: "hearthfire",
        hint: "집 안에 따뜻한 침대를 마련하고 입양한 아이를 새 가족으로 맞이하세요."
      },
      {
        id: "hf_landowner", catKey: "hearthfire", icon: "🪵", title: "토지 소유주 (Landowner)", mode: "single", dlc: "hearthfire",
        hint: "팔크리스, 모쌀, 또는 던스타의 신임을 얻어 첫 번째 자택 부지를 매입하세요."
      },
      {
        id: "hf_architect", catKey: "hearthfire", icon: "🔨", title: "건축가 (Architect)", mode: "collect", target: 3, unit: "", dlc: "hearthfire",
        hint: "목재와 채석한 돌을 날라 나만의 저택에 세 방향의 증축 건물을 모두 완공하세요."
      },
      {
        id: "hf_land_baron", catKey: "hearthfire", icon: "🗺", title: "대지주 (Land Baron)", mode: "collect", target: 3, unit: "", dlc: "hearthfire",
        hint: "팔크리스, 모쌀, 던스타에 있는 세 곳의 저택 부지를 모두 매입하세요."
      },
      {
        id: "hf_master_architect", catKey: "hearthfire", icon: "🏰", title: "건축의 대가 (Master Architect)", mode: "collect", target: 3, unit: "", dlc: "hearthfire",
        hint: "스카이림의 세 영지에 모든 증축 건물을 갖춘 대저택 세 채를 전부 완공하세요."
      },

      /* -------------------- [드래곤본 DLC 10] -------------------- */
      {
        id: "db_outlander", catKey: "dragonborn", icon: "⛵", title: "이방인 (Outlander)", mode: "single", dlc: "dragonborn",
        hint: "윈드헬름 부두에서 돛을 올리고 화산재가 흩날리는 솔스트하임 해안에 첫발을 내디디세요."
      },
      {
        id: "db_temple_miraak", catKey: "dragonborn", icon: "👁", title: "미락의 사원 (The Temple of Miraak)", mode: "single", dlc: "dragonborn",
        hint: "최초의 드래곤본을 기리는 기괴한 사원 깊숙이 들어가 그 안의 검은 책과 마주하세요."
      },
      {
        id: "db_path_knowledge", catKey: "dragonborn", icon: "📖", title: "지식의 길 (The Path of Knowledge)", mode: "single", dlc: "dragonborn",
        hint: "텔 미스린의 마스터 넬로스와 함께 물에 잠긴 드웨머 유적 은차닥의 봉인을 푸세요."
      },
      {
        id: "db_summit_apocrypha", catKey: "dragonborn", icon: "👑", title: "아포크리파의 정상에서 (At the Summit of Apocrypha)", mode: "single", dlc: "dragonborn",
        hint: "먹빛 바다가 펼쳐진 아포크리파 정상에 서서 미락과의 숙명적인 결투를 끝내세요."
      },
      {
        id: "db_dragon_aspect", catKey: "dragonborn", icon: "🔥", title: "드래곤의 위상 (Dragon Aspect)", mode: "single", dlc: "dragonborn",
        hint: "솔스트하임 전역의 용언의 벽 세 곳을 찾아 황금빛 '드래곤의 위상'을 완성하세요."
      },
      {
        id: "db_dragonrider", catKey: "dragonborn", icon: "🐉", title: "드래곤 기수 (Dragonrider)", mode: "collect", target: 5, unit: "", dlc: "dragonborn",
        hint: "'의지 굴복' 포효로 드래곤 다섯 마리를 길들여 솔스트하임과 스카이림의 하늘을 가르세요."
      },
      {
        id: "db_raven_rock_owner", catKey: "dragonborn", icon: "🏠", title: "레이븐 락의 집주인 (Raven Rock Owner)", mode: "single", dlc: "dragonborn",
        hint: "레이븐 락을 위협하는 음모를 밝혀내고 세베린 저택의 소유권을 얻으세요."
      },
      {
        id: "db_solstheim_explorer", catKey: "dragonborn", icon: "🧭", title: "솔스트하임 탐험가 (Solstheim Explorer)", mode: "collect", target: 30, unit: "", dlc: "dragonborn",
        hint: "잿빛 평원에서 얼어붙은 스칼 마을의 고지대까지 솔스트하임의 장소 30곳을 개척하세요."
      },
      {
        id: "db_stalhrim_crafter", catKey: "dragonborn", icon: "❄", title: "스탈림 장인 (Stalhrim Crafter)", mode: "single", dlc: "dragonborn",
        hint: "스칼 대장장이의 비밀을 지켜 내고 마법이 깃든 얼음 광석 스탈림으로 장비를 제작하세요."
      },
      {
        id: "db_hidden_knowledge", catKey: "dragonborn", icon: "📚", title: "숨겨진 지식 (Hidden Knowledge)", mode: "collect", target: 5, unit: "", dlc: "dragonborn",
        hint: "솔스트하임 곳곳에 숨겨진 검은 책 5권을 모두 펼쳐 헤르메우스 모라의 금단의 지식을 엿보세요."
      }
    ],

    lotdBonus: {
      id: "mod_lotd_curator",
      icon: "🏛",
      title: "수석 박물관 큐레이터",
      unit: "",
      hintDone: "솔리튜드 드래곤본 박물관의 모든 전시실이 찬란한 역사의 빛으로 가득 찼습니다.",
      hintProgress: "솔리튜드 박물관에 아직 비어 있는 전시대가 기다리고 있습니다. 다음 단계까지 유물 {remaining}점을 더 전시하세요."
    }
  },
/* ==================== [END OF PART 15 / 16] ==================== */
/* ==================== [START OF PART 16 / 16] ==================== */
  /* 한국어 데모 데이터 (실제 *_journal_data.json을 불러오기 전 브라우저 기본 미리보기용) */
  sampleData: {
    version: "1.2",
    journalTitle: "아리의 스카이림 모험 일지",
    dayLabel: "여정 18일차",
    gameDate: "4E 201년 난로불의 달 3일",
    gameYear: 201,
    gameMonth: 8,
    gameDay: 3,
    daysPassed: 17,
    realDate: "26/12/05",
    realDay: 3,
    waxDate: "4E 201",
    installedDlc: { dawnguard: true, hearthfire: true, dragonborn: true },
    installedMods: {
      lotd: true,
      hof: true,
      advGuild: true,
      vigilant: true,
      alternatePerspective: true,
      cc_tundra: true,
      cc_shadowfoot: true,
      cc_hendraheim: true,
      cc_myrwatch: true,
      cc_goldenhills: true,
      cc_bloodchill: false,
      cc_gallows: false,
      cc_nchuanthumz: false
    },
    character: {
      name: "아리",
      gender: "female",
      race: "노드",
      level: 24,
      currentLocation: "알프탄드 빙하 유적",
      topSkills: ["Sneak", "Speech"],
      skillCap: 255,
      uncapperDetected: true,
      mastered100Skills: ["Sneak", "Speech"],
      cappedSkills: [],
      combatStats: {
        attackDamage: 54,
        armorRating: 218,
        magicResist: 35,
        fireResist: 20,
        frostResist: 40,
        shockResist: 15,
        maxHealth: 240,
        maxMagicka: 160,
        maxStamina: 210
      },
      equipment: {
        rightHand: "던브레이커 (고급)",
        leftHand: "치유",
        head: "탐험가의 모자",
        body: "나이팅게일 갑옷",
        hands: "나이팅게일 장갑",
        feet: "나이팅게일 장화",
        amulet: "디벨라의 아뮬렛",
        ring: "은신의 은반지"
      },
      blessings: {
        companions: ["세라나", "루시엔"],
        standingStone: "도둑의 선돌",
        shrineBlessing: "디벨라의 축복",
        wintersunInstalled: true,
        wintersunDeity: "아카토쉬의 신도",
        wintersunFavor: 118
      }
    },
    journeyStats: {
      locationsDiscovered: 42,
      adventuresCompleted: 30,
      dragonsSlain: 7,
      gold: 28450,
      bounty: 0,
      bountyUnknown: false,
      adoptedChildren: 2,
      adoptedChildrenUnknown: false,
      skillBooksRead: 14
    },
    housing: {
      vanilla: {
        whiterun: true,
        riften: true,
        markarth: false,
        windhelm: false,
        solitude: false,
        falkreath: true,
        morthal: false,
        dawnstar: false,
        solstheim: false
      },
      cc: {
        cc_tundra: true,
        cc_shadowfoot: false,
        cc_hendraheim: false,
        cc_myrwatch: false,
        cc_goldenhills: true,
        cc_bloodchill: null,
        cc_gallows: null,
        cc_nchuanthumz: null
      }
    },
    skills: {
      "One-Handed": 64,
      "Two-Handed": 25,
      "Archery": 78,
      "Block": 32,
      "Smithing": 62,
      "Heavy Armor": 36,
      "Light Armor": 71,
      "Pickpocket": 38,
      "Lockpicking": 84,
      "Sneak": 135,
      "Alchemy": 49,
      "Speech": 112,
      "Alteration": 39,
      "Conjuration": 41,
      "Destruction": 34,
      "Illusion": 55,
      "Restoration": 48,
      "Enchanting": 66
    },
    collections: {
      lotd: { current: 312, total: 7888 },
      hof: { current: 47, total: 4692 }
    },
    joinedFactions: [
      { name: "Dragonborn Gallery", rank: 2, rankTitle: "유물 사냥꾼", source: "LegacyoftheDragonborn.esm" },
      { name: "Adventurer's Guild", rank: 3, rankTitle: "C급 모험가", source: "HoneyPopcorn.esp" },
      { name: "The Companions", rank: 1, rankTitle: "신입 단원", source: "Skyrim.esm" },
      { name: "Bards College", rank: 1, rankTitle: "수습 음유시인", source: "Skyrim.esm" },
      { name: "College of Winterhold", rank: 1, rankTitle: "견습 마법사", source: "Skyrim.esm" },
      { name: "Vigilant of Stendarr", rank: 1, rankTitle: "협력자", source: "Vigilant.esm" },
      { name: "Dawnguard", rank: 1, rankTitle: "흡혈귀 사냥꾼", source: "Dawnguard.esm" }
    ],
    location: {
      name: "알프탄드 빙하 유적",
      terrainType: "dwemer",
      terrainLabel: "고대 드웨머 유적",
      sessionDiscovered: [
        "알프탄드 빙하 유적",
        "윈터홀드 해안 동굴",
        "서리흐름 등대",
        "고대 석조 성소"
      ]
    },
    adventures: {
      main: {
        sessionCompleted: 1,
        totalCompleted: 6,
        active: [
          {
            name: "유르겐 윈드콜러의 뿔피리",
            objectives: [
              { text: "우스텐그라브 깊은 곳으로 진입하기", done: true },
              { text: "유르겐 윈드콜러의 뿔피리 회수하기", done: false }
            ]
          },
          {
            name: "각성 (던가드)",
            objectives: [
              { text: "딤할로우 묘실 조사하기", done: false }
            ]
          },
          {
            name: "드래곤본 (솔스트하임)",
            objectives: [
              { text: "윈드헬름 부두에서 솔스트하임행 배편 찾기", done: false }
            ]
          }
        ],
        newlyReceived: ["어둠 속의 칼날"],
        completedThisSession: ["목소리의 길"]
      },
      daedric: {
        sessionCompleted: 0,
        totalCompleted: 2,
        active: [
          {
            name: "새벽의 여명",
            objectives: [
              { text: "메리디아의 신호기를 킬크리스 산으로 가져가기", done: false }
            ]
          },
          {
            name: "검은 별",
            objectives: [
              { text: "아주라의 성소에서 아라네아와 대화하기", done: false }
            ]
          },
          {
            name: "데이드라의 가장 친한 친구",
            objectives: [
              { text: "팔크리스 성문 밖에서 떠돌이 개 찾기", done: false }
            ]
          }
        ],
        newlyReceived: ["새벽의 여명"],
        completedThisSession: []
      },
      side: {
        sessionCompleted: 2,
        totalCompleted: 9,
        active: [
          {
            name: "첫 박물관 전시실 채우기",
            objectives: [
              { text: "솔리튜드 드래곤본 박물관에 유물 전달하기", done: false }
            ]
          },
          {
            name: "사아쌀 지하에서",
            objectives: [
              { text: "톨프디르를 따라 고대 발굴지 탐사하기", done: false }
            ]
          },
          {
            name: "사라진 탐사대",
            objectives: [
              { text: "마르카스 드웨머 유적에서 탐사대 일지 회수하기", done: false }
            ]
          }
        ],
        newlyReceived: ["사라진 탐사대", "사아쌀 지하에서"],
        completedThisSession: ["황금 발톱", "불꽃을 돌보다"]
      },
      misc: {
        sessionCompleted: 3,
        totalCompleted: 13,
        active: [
          { name: "화이트런 여관 산적 현상금 의뢰", objectives: [] },
          { name: "솔리튜드 대장장이의 검 배달하기", objectives: [] },
          { name: "리프튼 시장에 약초 10개 구해 주기", objectives: [] }
        ],
        newlyReceived: ["솔리튜드 여관 라벤더 채집", "화이트런 대장장이 심부름"],
        completedThisSession: ["리버우드 편지 배달", "드래곤 브릿지 약초 채집", "여관 주인의 산적 토벌 의뢰"]
      }
    },
    achievementProgress: {
      daedricDone: 2,
      daedricTotal: 15,
      daedricMissed: [],
      daedricHints: ["마르카스의 버려진 집", "던스타의 악몽 소문", "팔크리스 외곽 도로"],
      darkBrotherhoodDestroyed: false,
      warHeroMissed: false,
      maxSkill: 135,
      skillsOver100: 2
    },
    achievementStates: {
      unbound: { done: true },
      bleak_falls: { done: true },
      way_of_voice: { done: true },
      take_up_arms: { done: true },
      gatekeeper: { done: true },
      blessed: { done: true },
      citizen: { done: true },
      dragon_soul: { done: true },
      daedric_influence: { done: true },
      hf_proud_parent: { done: true },
      hf_landowner: { done: true }
    },
    rumorFlags: {
      mq101Done: true,
      mq103Done: true,
      mq105Done: true,
      mq201Done: false,
      mq201Active: false,
      mq301Started: false,
      mq305Done: false,
      dawnguardStarted: false,
      hallOfVigilantVisited: false,
      db01Done: false,
      dbJoined: false,
      dbDestroyed: false,
      dbWeddingDone: false,
      dbNilsineDead: false,
      cwFinaleDone: false,
      truceDone: false,
      da05Started: false,
      da05Done: false,
      bloatedGrottoVisited: false,
      ciceroCartDone: false,
      narfiQuestDone: false,
      narfiContractDone: false,
      spicedWineDone: false,
      bloodOnIceDone: false,
      vigilantStarted: false
    },
    ebonyBlade: { kills: 0, victims: [] },
    fallenCompanions: [],
    chronicle: [
      { kind: "milestone", gameDate: "4E 201년 마지막 씨앗의 달 17일", title: "스카이림 모험 일지의 첫 장", detail: "새로운 여정의 시작", tag: "start" },
      { kind: "location", gameDate: "4E 201년 마지막 씨앗의 달 17일", title: "헬겐", detail: "첫 발견", tag: "town" },
      { kind: "location", gameDate: "4E 201년 마지막 씨앗의 달 18일", title: "리버우드", detail: "첫 발견", tag: "town" },
      { kind: "adventure", gameDate: "4E 201년 마지막 씨앗의 달 18일", title: "황금 발톱", detail: "모험 수주 · 리버우드 (루칸 발레리우스)", tag: "accepted" },
      { kind: "location", gameDate: "4E 201년 마지막 씨앗의 달 19일", title: "황량한 폭포 고분", detail: "첫 발견", tag: "nordic" },
      { kind: "adventure", gameDate: "4E 201년 마지막 씨앗의 달 19일", title: "황금 발톱", detail: "모험 완료", tag: "completed" },
      { kind: "location", gameDate: "4E 201년 마지막 씨앗의 달 20일", title: "화이트런", detail: "첫 발견", tag: "city" },
      { kind: "adventure", gameDate: "4E 201년 마지막 씨앗의 달 20일", title: "위기의 순간", detail: "모험 수주 · 화이트런 (알리키르 전사)", tag: "accepted" },
      { kind: "adventure", gameDate: "4E 201년 마지막 씨앗의 달 21일", title: "팔크리스 영주와 대화하기", detail: "모험 수주 · 화이트런 인근 (열람: 팔크리스 영주의 서신)", tag: "accepted" },
      { kind: "adventure", gameDate: "4E 201년 마지막 씨앗의 달 21일", title: "드래곤의 비상", detail: "모험 완료", tag: "completed" },
      { kind: "location", gameDate: "4E 201년 마지막 씨앗의 달 22일", title: "솔리튜드", detail: "첫 발견", tag: "city" },
      { kind: "location", gameDate: "4E 201년 마지막 씨앗의 달 22일", title: "드래곤본 박물관", detail: "첫 발견", tag: "city" },
      { kind: "adventure", gameDate: "4E 201년 마지막 씨앗의 달 25일", title: "목소리의 길", detail: "모험 완료", tag: "completed" },
      { kind: "location", gameDate: "4E 201년 난로불의 달 1일", title: "서리흐름 등대", detail: "첫 발견", tag: "coast" },
      { kind: "location", gameDate: "4E 201년 난로불의 달 3일", title: "알프탄드 빙하 유적", detail: "첫 발견", tag: "dwemer" }
    ]
  }
};
/* ==================== [END OF PART 16 / 16] ==================== */
