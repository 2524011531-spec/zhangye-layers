
  // ================= 语言包（英文优先，中文为第二语言） =================
  const I18N = {
    en:{
      corridor:'HEXI CORRIDOR · THREE CHAPTERS · STATION 1: ZHANGYE', enter:'ENTER',
      city0:'Zhangye', city1:'Dunhuang', city2:'Jiayuguan',
      nav0:'Time Slice', nav2:'Passport', nav3:'Local Decoder',
      questAria:'Your four-step journey', quest1:'Pick a site', quest2:'Read its story', quest3:'Stamp it', quest4:'Get passport',
      questTip1:'Tap the gold-ringed "Rainbow Danxia" pin on the map',
      questTip2:'Read the card — landform, era, human traces',
      questTip3:'Press the red "Stamp this stop" button for your first seal',
      questTip4:'Open your passport: stops become a route, then generate it',
      questTip5:'Journey complete — your passport is ready',
      questGo:'TAKE ME →', questGoDone:'OPEN IT →', questFilter:'FILTERS',
      questStamped:'First seal down — your stops are becoming a route', questStampedAct:'OPEN PASSPORT',
      questEmptyTitle:'Your passport is still blank',
      questEmptySub:'Pick one site, read its story, stamp it. Your route starts there.',
      questEmptyGo:'PICK A SITE →', illFocusHint:'TAP TO REVEAL',
      tourStart:'▶ GUIDED TOUR', tourStop:'■ STOP TOUR',
      places:'places', axis0:'200M', axis1:'2K', axis2:'NOW', span0:'over 100 million years', span1:'2 millennia', span2:'right now', timePos:'TIME POSITION', timeHint:'← tap a time band to switch', depthGeo:'DEEP TIME', depthCiv:'HISTORIC TIME', depthNow:'LIVING NOW', citymark0:'Rainbow Danxia', citymark1:'Mati Grottoes', citymark2:'Ganzhou Gate', citymarkK:'ICON OF ZHANGYE', routeSilk:'Silk Road', routeWalk:'City Walk', routeOff:'All', routeDone:'stops cleared', todayToggle:'Today in Zhangye', todayTitle:'TODAY IN ZHANGYE', todayMorning:'08:00', todayMorningD:'Gate shadows & warm soy milk', todayNoon:'12:00', todayNoonD:'Ganzhou market · noodles & local bites', todayNight:'19:00', todayNightD:'Lantern maze & wetland breeze', todayRouteL:'Suggested walk', todayRoute:'Gate → Giant Buddha → Market → Wetland', chapter:'CHAPTER', scrollHint:'Tap time band · Switch layer',
      nextLayer:'NEXT LAYER', backTop:'BACK TO START', swipeTip:'Tap a time band — switch between three layers',
      wallTitle:'Silk Road Story Wall', wallSub:'Leave a story at the crossroads of the Silk Road — watch time fold.',
      emptyWall:'No stories yet — be the first to leave one.', add:'+ Write my story',
      namePh:'Your name', textPh:'One sentence: which layer of Zhangye will you leave?', post:'POST',
      layer0:'Geology', layer1:'Civilization', layer2:'Present',
      storyTitle:'Silk Road Passport', storySub:'Whose footsteps will you follow into Zhangye?', storyTopTitle:'Passport',
      pathKicker:'PLACE SENSE · FIVE STEPS', pathProgress:'You are at step $1 · $2', pathName0:'IMPRESSION', pathName1:'PERCEPTION', pathName2:'DEPENDENCE', pathName3:'ATTACHMENT', pathName4:'IDENTITY', pathStep0:'IMPRESSION', pathStep1:'PERCEPTION', pathStep2:'DEPENDENCE', pathStep3:'ATTACHMENT', pathStep4:'IDENTITY',
      shardKicker:'TIME STRATA COLLECTION', shardCount:'$1 / $2 shards', shardLayer0:'GEOLOGICAL ERA SHARDS', shardLayer1:'DYNASTY SHARDS', shardLayer2:'PRESENT SHARDS', shardComplete0:`The geological layer is complete — you've read the Earth's memory`, shardComplete1:`The civilizational layer is complete — you've walked the crossroads`, shardComplete2:`The present layer is complete — you've left yourself in time`, shardAll:'ALL LAYERS COMPLETE',
      fissureKicker:'TIME FISSURE', fissureFound:'$1 / $2 fissures found', fissureGeo0:`You are standing on a Cretaceous seabed over 100 million years old`, fissureGeo1:`Every stripe is a season the earth kept`, fissureCiv0:`This cliff face was carved for 1,600 years`, fissureCiv1:`Marco Polo recorded this city in his Travels`, fissureNow0:`A bowl of noodles whose cut is said to date back to the Yuan`, fissureNow1:`The wetland breeze is the newest layer of the city`,
      riFrom:'DEPART', riZhang:'ZHANGYE', riNext:'JIUQUAN · NEXT',
      storyDeck:`Journey West, Silk Road — your seal awaits.`,
      knowT:'Did you know?', deckKicker:'PROLOGUE', heroKicker:'Travellers of this road', factsKicker:'What travelled the Silk Road?',
      factsSwipe:'Swipe to explore', factsDot:'Show position $1 of $2', factsPrev:'Previous cargo', factsNext:'Next cargo',
      pmStamps:'$1 / $2 seals', pmEmpty:'Your passport is still blank. Stamp your first stop on the Time Slice map.',
      pmGoing:'You have $1 seals. Keep stamping places along the road.', pmDone:'Your passport is full — download it below.', pmGo:'Go stamp →',
      // 印谱收藏墙 + 个性化游记（施工指令 6，只增不改）
      cwEntry:`Collector's Wall`, cwEntrySub:`Your stamps, ranks and travellers — in one book`, cwTitle:`Collector's Wall`,
      cwProgress:'$1 / $2 collected', cwBreakdown:`Seals $1/3 · Rank $2/5 · Travellers $3/4`,
      cwGroupSeals:`The Three Seals`, cwGroupRanks:`Ranks`, cwGroupHeroes:`Travellers`,
      cwComplete:`Time folds, all collected in this book`, cwLocked:`Locked`,
      jEntry:`Read my story`, jEntrySub:`The journey your footsteps wrote`, jTitle:`Your Zhangye Story`,
      jLead:`A traveller cleared the gate today — $1, carrying $2 seals in all.`,
      jFoot:`I stamped first at $1, then lingered at $2.`, jFootOne:`I stamped at $1 — the first seal in my passport.`,
      jFootEmpty:`I hadn't stamped a single stop, yet the folded time was already etched into my memory.`,
      jFind:`I also unlocked the story behind $1.`, jFindEmpty:`I hadn't decoded a sign — but the letters on these walls were already speaking to me.`,
      jLand:`Under the name $1, I walked Zhangye's folding of time — #ZhangyeLayers`,
      jCopy:`Copy full story`, jCopied:`Story copied — post it as your Silk Road tale`, jDownload:`Save with passport`,
      youName:'You', youDesc:`The road is not history. It's a relay — the caravan is still moving, and your passport joins the same line of seals.`,
      youRoute:'Anywhere → Zhangye', youClaim:'Set off now', clearHint:`Collect seals like a pilgrim on the Camino — each one proves you passed this gate`,
      caravanNo:'CARAVAN No.',
      unlock:'View sample passport', sampleTag:'SAMPLE PASSPORT', passTitle:'SILK ROAD PASSPORT',
      posterTagline:`This traveller's journey through Zhangye crosses over 100 million years of strata and 2,000 years of Silk Road.`,
      savePass:'Save passport', sampleMine:'Make my own',
      decodeTitle:'Rebuild the Nearby', decodeSub:'Start with a bowl of noodles, a sign, a craft — piece Zhangye back together.',
      decodeHint:'Touch one to rebuild', scanAgain:'Rebuild another',
      quizQ:'Find where it came from', quizRight:'Connected', quizMiss:'One step away',
      rbNear:'Here & now', rbFrom:'Where it came from', rbFar:'The wider road',
      rebuiltToast:'Rebuilt · street seal +1',
      authorDefault:'A traveller', myTag:'My own Silk Road passport', sealsWord:'seals',
      close:'Close',
      zoomIn:'Zoom in', zoomOut:'Zoom out', resetView:'Reset map view',
      vpGeo:'GEOLOGICAL VIEWPOINT', vpCiv:'CIVILIZATIONAL VIEWPOINT', vpNow:'PRESENT VIEWPOINT',
      stamp:'Stamp this stop', stamped:'Stamped',
      postcard:'Mail a postcard', postcardAgain:'Mail another',
      postcardWhy:'Turn this place into a postcard — mail it to your future self',
      pcTitle:'$1 — mailed to your future self', pcSub:'Saved to your passport · download anytime',
      pcSave:'Save postcard', pcDone:'Done',
      logSub:'Added to your passport · $1 / $2 site seals', goJournal:'Open passport →',
      clearStop:'Stamp this stop', cleared:'Stamped', clearedKicker:'Stamped stops',
      clearedEmpty:'No stamps yet — tap a site on the map and press Stamp this stop.',
      clearedToast:'Stamped · added to your passport', passSeals:'site seals',
      signPick:'Small things nearby', decSave:'Add this line to your passport', decSaved:'Added to your passport',
      decKicker:'Rebuilt nearby', decSeals:'things', decEmpty:'Nothing rebuilt yet — pick a small thing nearby and connect its line.',
      corridorHere:'HERE',
      fpAdd:'Add to footprint', fpSaved:'Saved', fpEmpty:'Nothing stamped yet — tap a site on the map, then press Stamp.',
      myPass:'Create my Silk Road passport', myPassSub:'Your own passage, sealed with your name.', pfOpen:'Set off now', pfClose:'Close',
      toWallT:'Add your journey to the Story Wall', toWallS:'Let later travellers read what this road feels like today.',
      fName:'Your name', fFrom:'From', fTo:'To', fTitle:'Title', genPass:'Generate my passport', genPassBusy:'Stamping…', genPassDone:'Passport ready',
      splashDeck:'Three modules, one journey: Time Slice, Silk Road Passport (including the Story Wall), and Local Decoder. Pick a site, read its story, stamp it, and carry your own passport out.',
      splashTag:'WHERE TIME FOLDS', splashPos:'The Silk Road’s Hidden Layer',
      splashRiddle:'The mountain remembers what the road forgets',
      splashMore:'ABOUT', splashLess:'CLOSE',
      heroMore:'READ MORE', heroLess:'LESS',
      wallKicker:'Crowdsourced stories',
      wallDeck:`Stories from travellers on the road — your words join the shared story of the Silk Road today.`,
      wallByline:'Edited desk · contributions from the road',
      featuredLabel:`Editor's picks`, contribLabel:`Travellers' contributions`,
      cTitlePh:'A headline for your story', cAuthorPh:'Your name', cOriginPh:'Where you are from', cBodyPh:'Tell your story — a person, a place, a moment on the Silk Road…',
      topic0:'Silk Road Heritage', topic1:'Cross-cultural', topic2:'Local life', topic3:'Modern Silk Road',
      filterAll:'All', markPick:`Mark as editor's pick`, unPick:'Remove pick', pickedTag:`Editor's pick`,
      featSeal:'FEATURED', statsStories:'Stories', statsOrigins:'Origins', statsVoices:'Traveller voices',
      wallTimeKicker:'Travellers from $1 countries, walking a road two thousand years in the making.',
      addMedia:'Add photo / video', moreBtn:'Expand', lessBtn:'Collapse',
      cBodyAria:'Your story', delStory:'Delete story', delMedia:'Remove media',
      srH1:'Zhangye Layers — an interactive journal of the Hexi Corridor',
      share:'Share', shareDone:'Story text copied — share it onward',
      mediaMax:'Up to 4 photos / videos per post', mediaBig:'Video too large — 30MB max', mediaBad:'Unsupported file type',
      emptyCta:'Write the first line on this wall',
      undo:'UNDO', toastDeleted:'Story deleted', noMatch:'No stories under this topic yet.',
      theme0:'Danxia Red', theme1:'Desert Gold', theme2:'Moon Celadon', theme3:'Ink Night', themeSwitch:'Switch visual theme',
      lgGeo:'Strata · over 100 million years', lgCiv:'Silk Road routes · 2,000 years', lgNow:'Zhangye right now',
      lgSchematic:'Schematic map · not to scale',
      sealStrata:'Landscape seals · cleared stops', sealSigns:'Street seals · decoded signs', sealNotes:'Travel-note seals · stories left behind',
      exitKicker:'RITE OF PASSAGE', exitTitle:'Three seals — cleared to exit',
      exitSub:'The frontier office stamps your passport. Next station: Jiuquan.',
      exitSealTxt:'EXIT', exitShare:'Share the passport', exitClose:'Keep it',
      heroUnlocked:'Hidden chapter unlocked — a new traveller card appeared in your passport',
      exitFileKicker:'FRONTIER FILE', exitCopy:'Copy the file', exitCopied:'Frontier file copied — take it with you',
      shareCard:'Download share card', shareSaved:'Share card saved to your device',
      shareKicker:'Share card · Zhangye Layers', shareSeals:'seals collected',
      shareNext:'Your chapter could be next — write it on the Story Wall.',
      foldKicker:'THE FOLD · ONE VIEW, TWO TIMESCALES',
      foldLine:'Stand on rock over 100 million years old. Look out across 2,000 years of road.',
      sharePassBtn:'Share', shareLine:'I found my layer in Zhangye. #ZhangyeLayers',
      shareHint:'Copy the line or save the card — pass it on.',
      shareCopyBtn:'Copy line', shareDlBtn:'Save card',
      shareCopied:'Share line copied — pass it on',
      storyShareKicker:'STORY · ZHANGYE LAYERS',
      brandSeal:'ZHANGYE', brandName:'ZHANGYE LAYERS', pageTitle:'Zhangye Layers · An Interactive Journal of the Hexi Corridor',
      logSeal:'✓', sealInk0:'LAND', sealInk1:'STREET', sealInk2:'NOTE',
      foodSticker:'Add your own street sticker', foodStickerTip:'Optional: upload a photo from your table',
      sliceCn0:'100+ MILLION YEARS', sliceCn1:'2,000 YEARS', sliceCn2:'RIGHT NOW',
      sliceVert0:'100M+', sliceVert1:'2K', sliceVert2:'NOW',
      pgSeal0:'I', pgSeal1:'II', pgSeal2:'III',
      story3d:'VIEW INTEL CARD', viewSite:'Open · $1', profileSection:'TIME SECTION',
      view3dKicker:'INTEL CARD', view3dHint:'Explore landform · time · human trace',
      close3d:'Close', close3dAria:'Close 3D sandbox', fold3dAria:'Toggle info',
      expand3d:'More', collapse3d:'Less', mode3d:'INTEL CARD', mode3dFlat:'INTEL CARD', mode3dLoading:'Opening…', mode3dFail:'Card unavailable',
      intel3d:'VIEW INTEL CARD', intelMeta:'ZHANGYE · HEXI CORRIDOR',
      langEnLabel:'EN', langZhLabel:'中文', legend:'Legend',
      passportPage:'PASSPORT PAGE', gateNo:'GATE $1', ticketNo:'No. $1', specimen:'SPECIMEN', specScale:'1.7 m', north:'N', illInscriptionDanxia:'Danxia · Layers of Time', illInscriptionBinggou:'Binggou · Frozen Stone Palace', illInscriptionPingshanhu:'Pingshanhu · Canyon in a Slit', illInscriptionWaixinggu:'Waixinggu · Stone Window', illInscriptionBaers:'Bars · Above the Snowline', illInscriptionDafo:'Dafo · Gate to the Reclining Buddha', illInscriptionMati:'Mati · Carved into the Cliff', illInscriptionZhenyuan:'Zhenyuan · Ming Drum Tower', illInscriptionShanxi:'Shanxi Guild Hall · Merchant Legacy', illInscriptionLuotuo:'Luotuo City · Han-Tang Ruins', illInscriptionHeishuiguo:'Heishuiguo · Rammed-Earth Ruins', illInscriptionShandan:'Shandan · Horses Under Qilian', illInscriptionYanzhi:'Yanzhi · Green Valley', illInscriptionHeihe:'Heihe · Weak Water Reed Marsh', noteGeo:'LANDFORM', noteEra:'TIME', noteHuman:'HUMAN TRACE',
      docentStart:'HEAR THE DOCENT', docentKicker:'DOCENT · 3 GATES', docentPlay:'Pause', docentResume:'Resume', docentPrev:'Prev', docentNext:'Next', docentExit:'Exit', docentEmpty:'No narration for this stop.',
      verifyTitle:'BORDER CHECK · VERIFY THIS PASS', verifyWipe:'Wipe away the dust', verifyAlign:'Align the time marker', verifyHotspot:'Light up three observations', verifyNext:'Continue', verifyDone:'Stamp the passport', verifyHintWipe:'Drag to reveal the scene', verifyHintAlign:'Drag the marker onto the gold notch', verifyHintHotspot:'Tap each observation point',
      passportBadgeTitle:'Silk Road passport', passportBadgeAria:'Open your passport',
      postcardAria:'Postcard preview', lightboxAria:'Media lightbox', closeAria:'Close',
      replayExitAria:'Replay exit rite',
      unseen:'UNSEEN', v3Static:'Static preview · open in a browser to interact', v3Loading:'Revealing…', v3Fail:'Load failed · click to retry', v3Reloading:'Reloading…', v3Unknown:'Unknown error', v3Done:'Revealed · drag to explore',
      v3Coord:'ZHANGYE · HEXI CORRIDOR'
    },
    zh:{
      corridor:'河西走廊 · 丝路三章 · 第一站：张掖', enter:'ENTER · 启程',
      city0:'张掖', city1:'敦煌', city2:'嘉峪关',
      nav0:'时间切片', nav2:'通关文牒', nav3:'在地解码',
      questAria:'四步通关动线', quest1:'选站点', quest2:'读故事', quest3:'盖通关章', quest4:'生成文牒',
      questTip1:'点地图上带金圈的「七彩丹霞」',
      questTip2:'读完卡片里的地貌、年代与人文',
      questTip3:'按下朱红的「盖通关章」，落下第一枚章',
      questTip4:'打开文牒，看足迹连成路线，再生成它',
      questTip5:'全程完成 · 你的通关文牒已生成',
      questGo:'带我去 →', questGoDone:'再看文牒 →', questFilter:'筛选',
      questStamped:'第一枚章已落定 · 足迹开始连成路线', questStampedAct:'看文牒',
      questEmptyTitle:'你的文牒还是空白',
      questEmptySub:'选一处站点，读它的故事，盖下第一枚通关章，路线就从这里开始。',
      questEmptyGo:'去选站点 →', illFocusHint:'点按显影',
      tourStart:'▶ 导览走廊', tourStop:'■ 停止导览',
      places:'处', axis0:'2亿年', axis1:'2千年', axis2:'此刻', span0:'一亿多年', span1:'两千年', span2:'此刻正在发生', timePos:'时间坐标', timeHint:'← 点击时间层切换', depthGeo:'地质年代', depthCiv:'历史年代', depthNow:'此刻正在发生', citymark0:'七彩丹霞', citymark1:'马蹄寺石窟', citymark2:'甘州牌楼', citymarkK:'张掖地标', routeSilk:'丝路古道', routeWalk:'城市漫步', routeOff:'全部', routeDone:'处已打卡', todayToggle:'今日张掖', todayTitle:'今日张掖', todayMorning:'晨 8:00', todayMorningD:'牌楼光影、豆浆热气', todayNoon:'午 12:00', todayNoonD:'甘州市场、臊子面与炒炮', todayNight:'夜 19:00', todayNightD:'九曲黄河灯阵、湿地晚风', todayRouteL:'推荐动线', todayRoute:'牌楼 → 大佛寺 → 甘州市场 → 湿地公园', chapter:'篇章', scrollHint:'点击时间层 · 切换',
      nextLayer:'下一层', backTop:'回到起点', swipeTip:'点击时间刻度 · 切换三重时间',
      wallTitle:'丝路故事墙', wallSub:'写下你与张掖、与丝路的一段故事，让时间在这里交汇。',
      emptyWall:'还没有故事——写下第一段吧。', add:'＋ 写下我的丝路故事',
      namePh:'你的名字', textPh:'一句话：你想在张掖的哪一层，留下什么？', post:'发 布',
      layer0:'地质层', layer1:'文明层', layer2:'当下层',
      storyTitle:'通关文牒', storySub:'你想追随谁的脚步，走进张掖？', storyTopTitle:'通关文牒',
      pathKicker:'地方感 · 五步通关', pathProgress:'你已走到第 $1 步 · $2', pathName0:'印象', pathName1:'感知', pathName2:'依赖', pathName3:'依恋', pathName4:'认同', pathStep0:'印象 · 初见丹霞', pathStep1:'感知 · 读懂时间层', pathStep2:'依赖 · 打卡观测点', pathStep3:'依恋 · 写下故事', pathStep4:'认同 · 带走通关文牒',
      shardKicker:'时间地层收集', shardCount:'$1 / $2 碎片', shardLayer0:'地质纪元碎片', shardLayer1:'朝代碎片', shardLayer2:'当下碎片', shardComplete0:'地质层已拼合 · 你读懂了地球的记忆', shardComplete1:'文明层已拼合 · 你走过了丝路的十字路口', shardComplete2:'当下层已拼合 · 你在时间里留下了自己', shardAll:'全收集',
      fissureKicker:'时间裂缝', fissureFound:'已发现 $1 / $2 条裂缝', fissureGeo0:'你现在站在一亿多年前的白垩纪海底', fissureGeo1:'每一道层理，都是大地留下的一季', fissureCiv0:'这面崖壁，凿了一千六百年', fissureCiv1:'马可·波罗在《行记》里记下了这座城', fissureNow0:'一碗面，相传切法从元代沿用至今', fissureNow1:'湿地晚风，是这座城最新的一层',
      riFrom:'出发', riZhang:'张掖', riNext:'酒泉 · 下一站',
      storyDeck:'西游换文牒，丝路传密语——每道朱印，等你续写。',
      knowT:'你知道吗？', deckKicker:'题记', heroKicker:'走过这条路的人', factsKicker:'这条路上，都运过什么？',
      factsSwipe:'左右滑动查看更多', factsDot:'查看第 $1 组，共 $2 组', factsPrev:'上一组货物', factsNext:'下一组货物',
      pmStamps:'$1 / $2 枚关防印', pmEmpty:'你的文牒还空着。去时间切片，盖下第一枚关防印。',
      pmGoing:'你已盖下 $1 枚印。沿着这条路继续走。', pmDone:'文牒已集齐——在下方下载它。', pmGo:'去盖章 →',
      // 印谱收藏墙 + 个性化游记（施工指令 6，只增不改）
      cwEntry:'印谱收藏墙', cwEntrySub:'你的印章、称号与行者——收进同一本册子', cwTitle:'印谱收藏墙',
      cwProgress:'已集 $1 / $2', cwBreakdown:'关防印 $1/3 · 称号 $2/5 · 同路行者 $3/4',
      cwGroupSeals:'三枚关防印', cwGroupRanks:'关防称号', cwGroupHeroes:'同路行者',
      cwComplete:'时间折叠，尽收于这本印谱', cwLocked:'未解锁',
      jEntry:'查看我的游记', jEntrySub:'你的脚步写下的旅程', jTitle:'你的张掖游记',
      jLead:'今日有一旅人验讫出关——$1，共携 $2 枚印记。',
      jFoot:'我先在 $1 打卡，又在 $2 驻足。', jFootOne:'我在 $1 盖下第一枚章——文牒上的第一道印迹。',
      jFootEmpty:'我还没来得及在任何一个站点打卡，但时间折叠已经刻进了我的记忆。',
      jFind:'我还解开了 $1 招牌背后的故事。', jFindEmpty:'我还没破译任何招牌——但墙上的字，已经在对我说话。',
      jLand:'以「$1」之名，我走完了张掖的时间折叠——#ZhangyeLayers',
      jCopy:'复制全文', jCopied:'游记已复制——把它作为你的丝路故事发布', jDownload:'随文牒下载',
      youName:'你', youDesc:'这条路不是历史，是一场接力——驼队仍在行进，你的通关文牒也会成为这串印记里的一枚。',
      youRoute:'任何地方 → 张掖', youClaim:'即刻启程', clearHint:'像朝圣之路的通关朱印——每一枚印，都证明你走过这道关',
      caravanNo:'驼队行序',
      unlock:'轻触 · 看这张文牒', sampleTag:'样牒', passTitle:'丝路通关文牒',
      posterTagline:'这位行者的张掖之行，穿越一亿多年的岩层与两千年的丝路。',
      savePass:'保存通关文牒', sampleMine:'换成我的文牒',
      decodeTitle:'在地解码 · 重建附近', decodeSub:'从一碗面、一块匾、一门手艺开始，把张掖重新拼回来。',
      decodeHint:'轻触一件，开始重建', scanAgain:'再重建一件',
      quizQ:'辨认来路', quizRight:'接上了', quizMiss:'还差一线',
      rbNear:'眼前', rbFrom:'来路', rbFar:'远方',
      rebuiltToast:'已重建 · 市井印 +1',
      authorDefault:'一位旅人', myTag:'一枚属于我的通关文牒', sealsWord:'枚印',
      close:'关闭',
      zoomIn:'放大地图', zoomOut:'缩小地图', resetView:'复位地图视图',
      vpGeo:'地质时间观测点', vpCiv:'文明时间观测点', vpNow:'当下观测点',
      stamp:'盖通关章', stamped:'已盖章',
      postcard:'寄张明信片', postcardAgain:'再寄一张',
      postcardWhy:'把这里做成一张明信片，寄给未来的自己',
      pcTitle:'$1 · 已寄给未来的自己', pcSub:'明信片已收入通关文牒 · 随时可保存带走',
      pcSave:'保存明信片', pcDone:'收好',
      logSub:'已记入通关文牒 · 已集 $1 / $2 枚关防印', goJournal:'看通关文牒 →',
      clearStop:'盖通关章', cleared:'已盖章', clearedKicker:'盖章记录',
      clearedEmpty:'还没有盖章——在地图上点选站点，按下「盖通关章」。',
      clearedToast:'已盖章 · 记入通关文牒', passSeals:'枚关防印',
      signPick:'附近拾到的小事', decSave:'把这条线收进文牒', decSaved:'已收进文牒',
      decKicker:'已重建的附近', decSeals:'件', decEmpty:'还没有重建的附近——拾一件小事，接上一条线。',
      corridorHere:'此站',
      fpAdd:'加入足迹', fpSaved:'已收藏', fpEmpty:'还没有盖过章——在地图上点选站点，按下「盖通关章」。',
      myPass:'生成我的通关文牒', myPassSub:'属于你自己的丝路通关文牒，印着你的名字。', pfOpen:'即刻启程', pfClose:'收起',
      toWallT:'去故事墙，写下你的通关见闻', toWallS:'让后来的旅人，读到这条路的今天。',
      fName:'你的名字', fFrom:'出发地', fTo:'目的地', fTitle:'称号', genPass:'生成我的通关文牒', genPassBusy:'钤印中…', genPassDone:'文牒已成',
      splashDeck:'三大功能模块，一条动线：时间切片、通关文牒（含故事墙）与在地解码器。选一处站点，读它的故事，盖通关章，带走属于自己的通关文牒。',
      splashTag:'时间折叠', splashPos:'丝路的隐藏层',
      splashRiddle:'山，记得路遗忘的一切',
      splashMore:'关于', splashLess:'收起',
      heroMore:'展开全文', heroLess:'收起',
      wallKicker:'众包故事',
      wallDeck:'来自旅人的真实故事——你的文字，将汇入当代丝路的公共叙事。',
      wallByline:'编辑部 · 来自路上的投稿',
      featuredLabel:'编辑精选', contribLabel:'读者投稿',
      cTitlePh:'给你的故事起个标题', cAuthorPh:'你的名字', cOriginPh:'你来自哪里', cBodyPh:'写下你的故事——丝路上的一个人、一处地方、一个瞬间……',
      topic0:'丝路遗产', topic1:'跨文化交流', topic2:'当地生活', topic3:'当代丝路',
      filterAll:'全部', markPick:'加入编辑精选', unPick:'撤出精选', pickedTag:'编辑精选',
      featSeal:'特稿', statsStories:'篇故事', statsOrigins:'来源地', statsVoices:'位旅人',
      wallTimeKicker:'来自 $1 个国家和地区的旅人，正走在这条走了两千年的路上。',
      addMedia:'添加照片或视频', moreBtn:'展开全文', lessBtn:'收起',
      cBodyAria:'你的故事正文', delStory:'删除这条故事', delMedia:'移除媒体',
      srH1:'张掖层叠 · 河西走廊互动纪行',
      share:'分享', shareDone:'故事文字已复制——去分享吧',
      mediaMax:'每条投稿最多 4 个照片或视频', mediaBig:'视频过大——上限 30MB', mediaBad:'不支持的文件类型',
      emptyCta:'写下这条路上的第一行字',
      undo:'撤销', toastDeleted:'已删除一篇文章', noMatch:'这个主题下还没有投稿。',
      theme0:'丹霞橙红', theme1:'大漠鎏金', theme2:'月白青瓷', theme3:'暗夜墨色', themeSwitch:'切换视觉主题',
      lgGeo:'地层剖面 · 一亿多年', lgCiv:'丝路三线 · 2 千年', lgNow:'此刻的张掖',
      lgSchematic:'示意图 · 非精确比例',
      sealStrata:'山河印 · 通关站点', sealSigns:'市井印 · 解码招牌', sealNotes:'行记印 · 留下故事',
      exitKicker:'出关仪式', exitTitle:'三印齐 · 验讫出关',
      exitSub:'关防大印落定。你的文牒已验讫——下一站，酒泉。',
      exitSealTxt:'出关', exitShare:'出牒分享', exitClose:'收好文牒',
      heroUnlocked:'隐藏章节解锁——一张新的行者卡出现在文牒里',
      exitFileKicker:'验讫档案', exitCopy:'复制档案', exitCopied:'档案已复制——随身带走',
      shareCard:'生成分享海报', shareSaved:'分享海报已保存', shareKicker:'分享卡 · 张掖层叠', shareSeals:'枚关防印已集',
      shareNext:'下一章，可能就是你——去故事墙写下它。',
      foldKicker:'时间折叠 · 一个视野，两重时间',
      foldLine:'站在白垩纪一亿多年的岩层上，望向这条走了两千年的路。',
      sharePassBtn:'分享', shareLine:'我在张掖的时间层里，找到了属于我的那一章。#ZhangyeLayers',
      shareHint:'复制文案或保存分享卡——把它传下去。',
      shareCopyBtn:'复制文案', shareDlBtn:'保存分享卡',
      shareCopied:'文案已复制——把它传下去',
      storyShareKicker:'丝路故事 · 张掖层叠',
      brandSeal:'张掖', brandName:'张掖层叠', pageTitle:'张掖层叠 · 河西走廊互动纪行',
      logSeal:'通', sealInk0:'山河', sealInk1:'市井', sealInk2:'行记',
      foodSticker:'给你的附近贴一张', foodStickerTip:'可选：上传一张你眼前的小事',
      sliceCn0:'一亿多年的岩层', sliceCn1:'丝路的交汇处', sliceCn2:'此刻的张掖',
      sliceVert0:'一亿多年', sliceVert1:'二千年', sliceVert2:'此刻',
      pgSeal0:'壹', pgSeal1:'贰', pgSeal2:'叁',
      story3d:'查看情报卡', viewSite:'查看 · $1', profileSection:'时间剖面',
      view3dKicker:'情报卡', view3dHint:'浏览地貌 · 年代 · 人文',
      close3d:'关闭', close3dAria:'关闭立体模型', fold3dAria:'展开或收起说明',
      expand3d:'展开全文', collapse3d:'收起全文', mode3d:'情报卡', mode3dFlat:'情报卡', mode3dLoading:'打开中…', mode3dFail:'卡片不可用',
      intel3d:'查看情报卡', intelMeta:'张掖 · 河西走廊',
      langEnLabel:'英文', langZhLabel:'中文', legend:'图例',
      passportPage:'文牒页', gateNo:'第 $1 关', ticketNo:'编号 $1', specimen:'标本卡', specScale:'1.7 米', north:'北', illInscriptionDanxia:'丹霞 · 时间的层理', illInscriptionBinggou:'冰沟丹霞 · 雪后石宫', illInscriptionPingshanhu:'平山湖 · 一线天', illInscriptionWaixinggu:'外星谷 · 天然石窗', illInscriptionBaers:'巴尔斯 · 雪线之上', illInscriptionDafo:'大佛寺 · 山门卧佛', illInscriptionMati:'马蹄寺 · 凿崖为寺', illInscriptionZhenyuan:'镇远楼 · 明代鼓楼', illInscriptionShanxi:'山西会馆 · 晋商遗韵', illInscriptionLuotuo:'骆驼城 · 汉唐残垣', illInscriptionHeishuiguo:'黑水国 · 夯土残垣', illInscriptionShandan:'山丹军马场 · 祁连牧歌', illInscriptionYanzhi:'焉支山 · 胭脂绿谷', illInscriptionHeihe:'黑河弱水 · 芦苇栈道', noteGeo:'地貌', noteEra:'年代', noteHuman:'人文',
      docentStart:'听关吏讲解', docentKicker:'关吏讲解 · 三问', docentPlay:'暂停', docentResume:'继续', docentPrev:'上一问', docentNext:'下一问', docentExit:'退出', docentEmpty:'此处暂无讲解。',
      verifyTitle:'验关 · 核验此页', verifyWipe:'擦去蒙尘', verifyAlign:'对齐时间刻度', verifyHotspot:'点亮三处观察点', verifyNext:'继续', verifyDone:'用印通关', verifyHintWipe:'拖动以显影现场', verifyHintAlign:'把游标拖到金色刻度', verifyHintHotspot:'依次点击每个观察点',
      passportBadgeTitle:'通关文牒', passportBadgeAria:'打开通关文牒',
      postcardAria:'明信片预览', lightboxAria:'媒体查看器', closeAria:'关闭',
      replayExitAria:'重播出关仪式',
      unseen:'未显影', v3Static:'静态预览 · 请用浏览器打开以交互', v3Loading:'拓片显影中…', v3Fail:'加载失败 · 点击重试', v3Reloading:'正在重新装载…', v3Unknown:'未知错误', v3Done:'显影完成 · 拖拽查看',
      v3Coord:'张掖 · 河西走廊'
    }
  };
  let lang = 'en';

  // ================= 数据（中英双语） =================
  const SLICES = [
    {en:"THE EARTH'S MEMORY", cn:'地球的记忆', vert:'一亿多年', cls:'geo', deck:{en:`Cretaceous strata laid down over a hundred million years ago, folded into colour.`, zh:'一亿多年前的白垩纪岩层，折叠成颜色。'}},
    {en:'THE CROSSROADS OF THE SILK ROAD', cn:'丝路的十字路口', vert:'两千年', cls:'civ', deck:{en:`Where routes converged, empires left their layers.`, zh:'道路在此交汇，王朝留下各自的叠层。'}},
    {en:'YOUR CHAPTER, STILL OPEN', cn:'你的章节，仍在续写', vert:'此刻', cls:'now', deck:{en:`The city today, still writing its next line.`, zh:'今天的城，仍在写下下一行。'}}
  ];

  // 滚动叙事章节：覆盖 GEO 中 25 个可叙事景点，滚动时地图飞向对应站点并同步卡片/剖面/沙盘
  const NARRATIVE_CHAPTERS = [
    [
      {key:'0-0', model:'danxia', label:'七彩丹霞'},
      {key:'0-1', model:'binggou', label:'冰沟丹霞'},
      {key:'0-2', model:'pingshanhu', label:'平山湖'},
      {key:'0-3', model:'interstellar', label:'外星谷'},
      {key:'0-4', model:'bars', label:'巴尔斯雪山'},
      {key:'0-5', model:'shandan', label:'军马场'},
      {key:'0-6', model:'yanzhi', label:'焉支山'},
      {key:'0-7', model:'heihe', label:'黑河弱水'}
    ],
    [
      {key:'1-0', model:'mati', label:'马蹄寺'},
      {key:'1-1', model:'heishuiguo', label:'黑水国'},
      {key:'1-2', model:'dafo', label:'大佛寺'},
      {key:'1-3', model:'zhenyuan', label:'镇远楼'},
      {key:'1-4', model:'shanxi', label:'山西会馆'},
      {key:'1-5', model:'luotuo', label:'骆驼城'},
      {key:'1-6', model:'biandu', label:'扁都口'},
      {key:'1-7', model:'wenshushan', label:'文殊山'},
      {key:'1-8', model:'wulan', label:'屋兰古镇'},
      {key:'1-9', model:'xilu', label:'西路军'},
      {key:'1-10', model:'yugur', label:'裕固走廊'}
    ],
    [
      {key:'2-3', model:'ganzhou', label:'甘州市场'},
      {key:'2-4', model:'wetland', label:'湿地公园'},
      {key:'2-5', model:'danxiakou', label:'丹霞口'},
      {key:'2-6', model:'desert', label:'沙漠公园'},
      {key:'2-7', model:'lushuiwan', label:'芦水湾'},
      {key:'2-10', model:'oldtown', label:'万寿寺木塔'},
      {key:'2-11', model:'oldtown', label:'明清街 / 张掖老街'},
      {key:'2-12', model:'oldtown', label:'甘州巷子'},
      {key:'2-13', model:'oldtown', label:'西来寺'},
    ]
  ];
  const narrativeChapter = [-1,-1,-1];

  const HEROES = [
    {num:'I', img:'img/hero-marco.webp', ph:'M', name:{zh:'马可·波罗',en:'Marco Polo'}, years:{zh:'1271 – 1275',en:'1271 – 1275'}, route:{zh:'威尼斯 → 甘州 → 大都',en:'Venice → Ganzhou → Khanbaliq'}, desc:{zh:'威尼斯商人，约 1275 年因道路受阻在甘州（今张掖）留居约一年，《马可·波罗行记》以专章记下这座城。',en:'The Venetian merchant who reached Ganzhou (Zhangye) around 1275 and stayed about a year — The Travels devotes a chapter to the city.'}, know:{zh:'他的游记为文艺复兴时期的欧洲描出亚洲轮廓，据说是哥伦布出航时读过的书。张掖在书中以「甘州」出现。',en:'His travelogue sketched Asia for Renaissance Europe and is said to have been read by Columbus. Zhangye appears in it as Ganzhou.'}, quote:{zh:{t:'甘州城雄壮而富庶，居民皆以商业与工艺为生。',s:'《马可·波罗行记》意译'},en:{t:'A city of great splendor; the people live by trade and craft.',s:'The Travels of Marco Polo · paraphrase'}}},
    {num:'II', img:'img/hero-xuanzang.webp', ph:'X', name:{zh:'玄奘',en:'Xuanzang'}, years:{zh:'629 – 645',en:'629 – 645'}, route:{zh:'长安 → 河西走廊 → 天竺',en:'Chang\'an → Hexi Corridor → India'}, desc:{zh:'唐代高僧，贞观三年（629）西行，途经河西走廊与甘州一带，归国后写下《大唐西域记》。',en:'The Tang monk who set out in 629, crossed the Hexi corridor, and later wrote Record of the Western Regions.'}, know:{zh:'他带回 657 部佛经。《西游记》里唐僧的历史原型就是他；美猴王另有来源，学界至今没有定论。',en:'He brought back 657 sutras. He is the historical Tangseng — but the Monkey King has separate, still-debated origins.'}, quote:{zh:{t:'不至天竺，终不东归一步。',s:'《大慈恩寺三藏法师传》意译'},en:{t:'I will not take one step back east until I have reached India.',s:'Biography of the Tang Master · paraphrase'}}},
    {num:'III', img:'img/hero-zhangqian.webp', ph:'Z', name:{zh:'张骞',en:'Zhang Qian'}, years:{zh:'前138 – 前126',en:'138 – 126 BC'}, route:{zh:'长安 → 西域 → 长安',en:'Chang\'an → Western Regions → Chang\'an'}, desc:{zh:'汉代使者，两次出使西域，为后来丝绸之路的形成打通道路。',en:'The Han envoy whose two missions opened the way for the Silk Road.'}, know:{zh:'第一次出使历时十三年，途中两度被匈奴扣留。张掖郡在公元前 111 年前后设置，因此更准确地说，他走过的是后世张掖一带。',en:'His first mission lasted thirteen years, with two periods of Xiongnu captivity. Zhangye commandery was established around 111 BC — he crossed the region that would later bear that name.'}, quote:{zh:{t:'西北国始通于汉，张骞凿空之功也。',s:'《史记·大宛列传》意译'},en:{t:'The states of the northwest first opened to Han — the work Zhang Qian began.',s:'Records of the Grand Historian · paraphrase'}}},
    // P2-V2 · 隐藏卡：读完「可见性差距」三行步进后解锁——新闻内容本身成为可收集资产
    {num:'✦', hidden:true, img:'img/hero-you.webp', ph:'G', name:{zh:'留下来的写作者',en:'The Writer Who Stayed'}, years:{zh:'此刻',en:'Now'}, route:{zh:'可见性差距 → 你的通关文牒',en:'The visibility gap → your passport'}, desc:{zh:'读到这里的人才会看见——这张卡，是文牒替你留的位置。',en:'Only readers who reach this far will see it — this card is the place your passport kept for you.'}, know:{zh:'在英文世界的河西走廊叙事里，张掖常只剩碎片。你读完了这道差距，就等于把那一章重新捡起来。',en:'In English-language coverage of the Hexi Corridor, Zhangye often survives as fragments. Reading this gap to the end means picking that chapter back up.'}, quote:{zh:{t:'张掖是指南里被跳过的那一章——所以，这一行由你写。',s:'藏在本牒之内'},en:{t:'Zhangye is the chapter the guidebooks skip — which is exactly why you write this line.',s:'Hidden in this passport'}}}
  ];
  // P2-V2 · 隐藏卡可见性：读完可见性差距板块（zy_vgap_read）后加入列表
  function visibleHeroes(){
    let read = false;
    try{ read = !!localStorage.getItem('zy_vgap_read'); }catch(e){}
    return HEROES.filter(h => !h.hidden || read);
  }
  // 驼队都运过什么：国际读者最常好奇的丝路常识
  const FACTS = [
    {img:'img/fact-silk.webp', ph:'丝', phEn:'S', t:{zh:'丝绸',en:'Silk'}, d:{zh:'在罗马，丝绸贵到以黄金计价——它让“东方”第一次有了重量。',en:'In Rome, silk was priced against gold — the East acquired a weight in the imagination.'}},
    {img:'img/fact-paper.webp', ph:'卷', phEn:'P', t:{zh:'纸',en:'Paper'}, d:{zh:'发明于中国，沿绿洲西传撒马尔罕、巴格达，最终改写欧洲的书与知识。',en:'Invented in China, carried across oases to Samarkand and Baghdad, it reshaped how Europe made books and knowledge.'}},
    {img:'img/fact-glass.webp', ph:'璃', phEn:'G', t:{zh:'玻璃与葡萄',en:'Glass & Grapes'}, d:{zh:'反向而行——罗马玻璃东来，西域葡萄入汉，器物与味觉一起过关。',en:`Travelling the other way — Roman glass eastward, Central Asian grapes westward; objects and tastes crossed together.`}},
    {img:'img/fact-camel.webp', ph:'驼', phEn:'C', t:{zh:'驼队',en:'Camel caravans'}, d:{zh:'戈壁之舟：驼队常以二十峰结伴，穿越走廊需数十日。',en:'Ships of the Gobi: caravans often travelled in groups of twenty camels, taking weeks to cross the corridor.'}},
    {img:'img/fact-pipa.webp', ph:'乐', phEn:'M', t:{zh:'思想与音乐',en:'Ideas & music'}, d:{zh:'琵琶、乐舞、佛教图像也过关——它们不写进关防文书，却留下最深的痕迹。',en:'Pipa music, dance and Buddhist images crossed too — never stamped into a passport, yet leaving the deepest trace.'}}
  ];

  const ZY = [38.93, 100.45];

  // ================= GeoJSON 数据层（示意精度；坐标一律 [lng, lat]） =================
  const GEO = {
    geo:{type:'FeatureCollection', features:[
      {type:'Feature', properties:{key:'0-0', kind:'landform', band:'#c0392b', pos:[38.98,100.07], zoom:9, lbl:'hover',
        name:{zh:'七彩丹霞',en:'Colorful Danxia'}, era:{zh:'侏罗纪·白垩纪',en:'JURASSIC · CRETACEOUS'},
        desc:{zh:"白垩纪湖盆在一亿多年间反复干湿，铁质矿物被氧化成红、橙、黄、灰，层层叠成一册可以直接阅读的地质史。晨光让岩壁最艳，雨后色彩更深；谷底那条被驼队踩了两千年的路，仍在色带之下延伸。",en:"Cretaceous lake beds dried and flooded over more than a hundred million years, their iron minerals oxidizing into red, orange, yellow and grey — a geology book you can read in color. The cliffs glow hardest at dawn and deepen after rain; along their base, the caravan road worn over two millennia still runs beneath the stripes."}},
       geometry:{type:'Polygon', coordinates:[[[99.99,39.02],[100.13,39.04],[100.16,38.96],[100.09,38.90],[99.99,38.92],[99.97,38.97],[99.99,39.02]]]}},
      {type:'Feature', properties:{key:'0-1', kind:'landform', band:'#e67e22', pos:[38.96,99.97], zoom:9, lbl:'hover',
        name:{zh:'冰沟丹霞',en:'Binggou Danxia'}, era:{zh:'白垩纪·古近纪',en:'CRETACEOUS · PALEOGENE'},
        desc:{zh:"与七彩丹霞同源，却因砂岩更硬而被风雕成宫殿、尖塔与迷宫；站在谷底仰望，岩壁像凝固的浪。风穿过石林的哨音里，藏着一条连接绿洲与山口的古道，驼队走了两千年。",en:"Born of the same ancient beds as the Danxia hills, but cut from harder sandstone, these pillars have been carved by wind into castles, spires and labyrinths; from the valley floor the walls stand like frozen waves. In the whistle through the stone forest runs an old road linking oases and mountain passes, travelled by caravans for two thousand years."}},
       geometry:{type:'Polygon', coordinates:[[[99.92,38.99],[100.02,39.00],[100.04,38.94],[99.98,38.90],[99.92,38.92],[99.90,38.96],[99.92,38.99]]]}},
      {type:'Feature', properties:{key:'0-2', kind:'landform', band:'#d7c8b4', pos:[39.23,100.70], zoom:9,
        name:{zh:'平山湖大峡谷',en:'Pingshanhu Canyon'}, era:{zh:'更新世',en:'PLEISTOCENE'},
        desc:{zh:"祁连山的抬升与流水侵蚀，把河床撕成数百米深的红色峡谷；层理像一摞被时间压平的书页，谷底只剩一线天与暗红激流。丝路商人当年绕行的走廊，就从这道大地的裂缝旁穿过。",en:"Tectonic uplift of the Qilian and river erosion have torn a riverbed hundreds of metres deep into red rock; the strata lie like pages pressed flat by time, and the valley floor holds only a sliver of sky and a dark-red torrent. The caravan route through the corridor passed beside this great tear in the earth."}},
       geometry:{type:'Polygon', coordinates:[[[100.62,39.28],[100.78,39.29],[100.82,39.21],[100.74,39.16],[100.63,39.18],[100.60,39.23],[100.62,39.28]]]}},
      {type:'Feature', properties:{key:'0-3', kind:'landform', band:'#3a7d5c', pos:[38.82,99.83], zoom:9, lbl:'hover',
        name:{zh:'外星谷',en:'Interstellar Valley'}, era:{zh:'白垩纪·风蚀',en:'CRETACEOUS · AEOLIAN'},
        desc:{zh:"风与砂砾用千万年把戈壁磨成蘑菇、城堡与扭曲塔林，荒凉得像另一颗行星；它曾在镜头里扮演外星球，走近却是砂砾在指间碎裂的真实。这片无人荒野之下，仍埋着两千年前的驼队足迹。",en:"Over eons, wind and grit have ground the gobi into mushrooms, castles and twisted towers, a terrain so alien it has stood in for another planet on screen; up close, grit simply crumbles in your hand. Beneath this empty wilderness lie caravan tracks laid down two thousand years ago."}},
       geometry:{type:'Polygon', coordinates:[[[99.76,38.85],[99.88,38.87],[99.91,38.80],[99.85,38.75],[99.76,38.77],[99.74,38.81],[99.76,38.85]]]}},
      {type:'Feature', properties:{key:'0-4', kind:'landform', band:'#9a6a4f', pos:[38.79,99.63], zoom:9, lbl:'hover',
        name:{zh:'巴尔斯雪山',en:'Bars Snow Mountain'}, era:{zh:'第四纪·冰川',en:'QUATERNARY · GLACIAL'},
        desc:{zh:"海拔五千多米的雪线之上，冰斗与刃脊仍在缓慢生长；融水出山，先养山丹草原，再汇入黑河水系，最终消隐于居延海方向。这条走廊的水，从这座雪山开始，也把商队走过的山口一起养了千年。",en:"Above the 5,000-metre snowline, cirques and arêtes still grow at geology's unhurried pace; their meltwater feeds the Shandan grasslands, joins the Heihe system and fades toward Juyan Lake. The corridor's water begins here, and has watered the mountain passes used by caravans for a thousand years."}},
       geometry:{type:'Polygon', coordinates:[[[99.55,38.82],[99.69,38.84],[99.72,38.77],[99.65,38.72],[99.56,38.74],[99.54,38.78],[99.55,38.82]]]}},
      {type:'Feature', properties:{key:'0-5', kind:'landform', band:'#d7c8b4', pos:[38.63,101.14], zoom:9,
        name:{zh:'山丹军马场',en:'Shandan Horse Ranch'}, era:{zh:'全新世·洪积',en:'HOLOCENE · ALLUVIAL'},
        desc:{zh:"祁连融水冲出的洪积扇草原，常被称为世界最古老的军马场之一；自西汉屯兵至今，马群仍像撒在缓坡上的黑豆，雪山静静立在身后。两千年马蹄踏过的草原，本身就是丝路的一段。",en:"Watered by Qilian meltwater, this alluvial-fan grassland is often described as one of the world's oldest army horse ranches; since the Western Han, herds have scattered across its slopes like black beans beneath silent snow peaks. The pasture those hooves have crossed for two millennia is itself a stretch of the Silk Road."}},
       geometry:{type:'Polygon', coordinates:[[[101.06,38.69],[101.20,38.71],[101.24,38.61],[101.16,38.56],[101.05,38.58],[101.03,38.64],[101.06,38.69]]]}},
      {type:'Feature', properties:{key:'0-6', kind:'landform', band:'#3a7d5c', pos:[38.45,101.25], zoom:9, lbl:'hover',
        name:{zh:'焉支山',en:'Yanzhi Mountain'}, era:{zh:'第四纪·森林',en:'QUATERNARY · FOREST'},
        desc:{zh:"祁连北麓的云杉林从冰期存活至今，主峰近四千米；山坡上的红蓝花曾被用来制胭脂，「焉支」与「胭脂」本是同一个词。山下的谷道，正是商队绕行祁连时走出的丝路。",en:"Old-growth spruce has survived here since the ice ages on the northern flank of the Qilian, beneath a summit nearing 4,000 metres; its slopes bloom with the safflower once used for rouge — \"Yanzhi\" and rouge began as the same word. The valley below was the track caravans took around the Qilian."}},
       geometry:{type:'Polygon', coordinates:[[[101.19,38.49],[101.33,38.51],[101.36,38.43],[101.28,38.38],[101.19,38.40],[101.17,38.44],[101.19,38.49]]]}},
      {type:'Feature', properties:{key:'0-7', kind:'landform', band:'#2980b9', pos:[38.85,100.15], zoom:9, lbl:'hover',
        name:{zh:'黑河 · 弱水',en:'Heihe · The Weak Water'}, era:{zh:'第四纪·水系',en:'QUATERNARY · FLUVIAL'},
        desc:{zh:"《山海经》里的「弱水」，从莺落峡出山后冲出河西最富庶的绿洲，最终消失在居延海；张掖不是建在河边，而是被这条水系养出来的城。读懂黑河，才读懂绿洲，也读懂驼队为何在此饮水。",en:"The \"Weak Water\" of the Classic of Mountains and Seas leaves the mountains at Yingluo Gorge, builds the richest oasis of the Hexi and vanishes at Lake Juyan; Zhangye is not a city beside a river but a city raised by one. Read the Heihe and you understand why the oasis exists — and why caravans stopped here to drink."}},
       geometry:{type:'Polygon', coordinates:[[[100.09,38.89],[100.23,38.91],[100.26,38.83],[100.18,38.78],[100.09,38.80],[100.07,38.84],[100.09,38.89]]]}}
    ]},
    civ:{type:'FeatureCollection', features:[
      {type:'Feature', properties:{key:'r-polo', kind:'route', bookmark:false, color:'#2980b9', zoom:6, tagAt:.35, tagOffset:[-16,0],
        name:{zh:'马可·波罗',en:'Marco Polo'}, era:{zh:'1271 – 1275',en:'1271 – 1275'},
        desc:{zh:"威尼斯商人从西面进入走廊，约 1275 年在甘州留居约一年，《行记》专章记下这座城。他走过的每一程，都压在一亿多年的白垩纪岩层之上。",en:"The Venetian merchant entered the corridor from the west and stayed about a year in Ganzhou around 1275; his Travels devotes a chapter to the city. Every stage of his journey rested on Cretaceous rock over 100 million years old."}},
       geometry:{type:'LineString', coordinates:[[94.66,40.14],[100.45,38.93],[103.8,36.06],[108.94,34.34],[116.40,39.90]]}},
      {type:'Feature', properties:{key:'r-xuan', kind:'route', bookmark:false, color:'#e67e22', zoom:6, tagAt:.6, tagOffset:[24,-2],
        name:{zh:'玄奘',en:'Xuanzang'}, era:{zh:'629 – 645',en:'629 – 645'},
        desc:{zh:"贞观三年（629）西行，取回经卷并写下《大唐西域记》。他走过河西走廊与甘州一带，脚印落在一亿多年的岩层上，也落在丝路的书页里。",en:"He set out in 629, brought back sutras and wrote Record of the Western Regions. He crossed the Hexi corridor and Ganzhou, leaving footprints on ancient rock and on the pages of the Silk Road."}},
       geometry:{type:'LineString', coordinates:[[108.94,34.34],[103.8,36.06],[102.64,37.93],[100.45,38.93],[98.49,39.73],[94.66,40.14]]}},
      {type:'Feature', properties:{key:'r-qian', kind:'route', bookmark:false, color:'#c0392b', zoom:6, tagAt:.45, tagOffset:[-58,-18],
        name:{zh:'张骞',en:'Zhang Qian'}, era:{zh:'前138 – 前126',en:'138 – 126 BC'},
        desc:{zh:"两次出使西域，为丝绸之路的形成打通道路。张掖郡约在公元前 111 年设置，所以他走过的是后世张掖一带；托起第一步的，是走廊一亿多年的岩层。",en:"Two missions opened the way for the Silk Road. Zhangye commandery came around 111 BC, so he crossed the region that would later bear that name — with Cretaceous strata beneath his first steps."}},
       geometry:{type:'LineString', coordinates:[[108.94,34.34],[103.8,36.06],[100.45,38.93],[94.66,40.14],[75.99,39.47]]}},
      {type:'Feature', properties:{key:'1-0', kind:'site', pos:[38.50,99.70], zoom:11,
        era:{zh:'约1600年',en:'C. 1600 YRS'}, name:{zh:'马蹄寺石窟',en:'Mati Temple'},
        desc:{zh:"东晋以来，僧众在红崖上凿出悬空一千六百年的洞窟；三十三天窟叠成宝塔，栈道盘旋直上，相传北寺站佛前曾量身定制过一件袈裟。皇家寺院的香火从十六国延续到明清，每一凿都落在白垩纪砂岩上。",en:"Since the Eastern Jin, monks have carved caves into this red cliff, hanging there for 1,600 years; the \"Thirty-Three Heavens\" stack like a pagoda and walkways spiral upward. Legend says a robe was once tailored for the standing Buddha at North Temple. Imperial patronage continued from the Sixteen Kingdoms to the Qing, every chisel stroke landing in Cretaceous sandstone."}},
       geometry:{type:'Point', coordinates:[99.70,38.50]}},
      {type:'Feature', properties:{key:'1-1', kind:'site', pos:[39.03,100.32], zoom:11, lbl:'hover',
        era:{zh:'汉代',en:'HAN DYNASTY'}, name:{zh:'黑水国遗址',en:'Heishuiguo Ruins'},
        desc:{zh:"黑河北岸的汉代城址，曾是张掖郡的咽喉；夯土残墙仍立着，汉简、陶罐与钱币压在考古层里，像一部被风沙合上的文书。城头北望，草原与荒漠的交界，正是当年游牧与农耕的分线。",en:"This Han city on the north bank of the Heihe was once the throat of Zhangye commandery; rammed-earth walls still stand, while bamboo slips, pottery and coins lie in the layers like a document closed by sand. From the ramparts, the line where grassland meets desert was the frontier between nomad and farmer."}},
       geometry:{type:'Point', coordinates:[100.32,39.03]}},
      {type:'Feature', properties:{key:'1-2', kind:'site', pos:[38.938,100.451], zoom:12, lbl:'hover',
        era:{zh:'西夏',en:'WESTERN XIA'}, name:{zh:'大佛寺',en:'Giant Buddha Temple'},
        desc:{zh:"始建于西夏永安元年（1098），殿内 34.5 米的木胎泥塑卧佛是全国现存最大的室内卧佛；传说忽必烈在此出生。西夏文题记与历代造像，记录了丝路重镇上信仰与商贸的交汇。",en:"Founded in 1098 under the Western Xia, the temple holds a 34.5-metre clay-over-wood reclining Buddha — the largest surviving indoor Buddha of its kind in China. Legend places Kublai Khan's birth here. Tangut inscriptions and later statues record where faith and commerce met on the Silk Road."}},
       geometry:{type:'Point', coordinates:[100.451,38.938]}},
      {type:'Feature', properties:{key:'1-3', kind:'site', pos:[38.941,100.453], zoom:12, lbl:'hover',
        era:{zh:'明代',en:'MING DYNASTY'}, name:{zh:'镇远楼',en:'Zhenyuan Tower'},
        desc:{zh:"明正德二年（1507）始建、清康熙七年（1668）重建的鼓楼，立在张掖老城中心；一层四面木匾写「金城春雨」「玉关晓月」「祁连晴雪」「居延古牧」，一句话道尽四方风景。五百多年来，车马人流从未离开这个十字路口。",en:"Begun in 1507 and rebuilt in 1668, this drum tower stands at the heart of old Zhangye. Its four ground-floor plaques name spring rain over the golden city, dawn moon at Jade Gate, clear snow on the Qilian and ancient pastures of Juyan — a whole corridor in four phrases. For over five centuries, traffic and footsteps have never left this crossing."}},
       geometry:{type:'Point', coordinates:[100.453,38.941]}},
      {type:'Feature', properties:{key:'1-4', kind:'site', pos:[38.939,100.458], zoom:12, lbl:'hover',
        era:{zh:'清代',en:'QING DYNASTY'}, name:{zh:'山西会馆',en:'Shanxi Guild Hall'},
        desc:{zh:"清代晋商沿丝路东来西往，在鼓楼旁建起会馆，歇脚、议事、结盟。砖雕木刻极尽工巧，戏台至今完好：商队开拔前唱一场大戏，把乡愁唱给彼此听，也把一部账本写进砖石。",en:"Qing merchants from Shanxi built this guild hall beside the drum tower to rest, negotiate and form alliances as they travelled the Silk Road. Its brick and wood carvings remain exquisite, and the opera stage survives: before a caravan set out, a full opera sang their homesickness aloud, writing a ledger into brick."}},
       geometry:{type:'Point', coordinates:[100.458,38.939]}},
      {type:'Feature', properties:{key:'1-5', kind:'site', pos:[39.63,99.65], zoom:9,
        era:{zh:'汉至唐',en:'HAN – TANG'}, name:{zh:'骆驼城遗址',en:'Luotuo City Ruins'},
        desc:{zh:"高台荒漠中的汉唐古城，周长三千米的夯土城墙仍高七米；唐末一场大火后弃城，此后千年无人居住。陶片、开元通宝与麻纸佛经散落城内，像一章被风读完的丝路故事。",en:"A Han–Tang garrison city in the Gaotai desert, its three-kilometre rammed-earth walls still seven metres high. Abandoned after a late-Tang fire, it stood empty for a thousand years; pottery shards, Kaiyuan coins and hemp-paper sutras lie scattered within, a Silk Road chapter the wind has finished reading."}},
       geometry:{type:'Point', coordinates:[99.65,39.63]}},
      {type:'Feature', properties:{key:'1-6', kind:'site', pos:[38.21,100.94], zoom:10, lbl:'hover',
        era:{zh:'汉 · 隋',en:'HAN · SUI'}, name:{zh:'扁都口 · 大斗拔谷',en:'Biandukou Pass'},
        desc:{zh:"古称「大斗拔谷」，祁连山中最窄处仅十余米，是青海道进入河西的重要通道；张骞西去、霍去病用兵都曾经过这一带，隋炀帝西巡经此谷，在张掖会见二十七国使臣。一条窄谷，走了两千年。",en:"Anciently called Dadoubagu, this gorge narrows to barely ten metres and was a key gate from the Qinghai route into the Hexi Corridor; Zhang Qian and Huo Qubing both passed through this region, and Emperor Yang of Sui travelled the valley on his western tour before receiving envoys from twenty-seven kingdoms in Zhangye. One narrow pass, walked for two thousand years."}},
       geometry:{type:'Point', coordinates:[100.94,38.21]}},
      {type:'Feature', properties:{key:'1-7', kind:'site', pos:[39.65,98.35], zoom:10, lbl:'hover',
        era:{zh:'北魏 · 西夏',en:'N. WEI · XIA'}, name:{zh:'文殊山石窟群',en:'Wenshushan Grottoes'},
        desc:{zh:"文殊山前后两崖有百窟连绵，与马蹄寺并称走廊石窟双璧；北魏开凿，西夏重修，壁画里的供养人胡服与汉装并肩，一堵墙叠着两个时代。崖壁不语，却把信仰一层层画在白垩纪砂岩上。",en:"The front and rear cliffs of Wenshushan hold some hundred grottoes, twin to Mati Temple; begun under the Northern Wei and repainted under the Western Xia, their murals show donors in nomad robes and Han dress side by side, two eras on one wall. The cliff says nothing, yet paints faith layer by layer onto Cretaceous sandstone."}},
       geometry:{type:'Point', coordinates:[98.35,39.65]}},
      {type:'Feature', properties:{key:'1-8', kind:'site', pos:[38.88,100.67], zoom:11, lbl:'hover',
        era:{zh:'明代 · 今',en:'MING · TODAY'}, name:{zh:'屋兰古镇 · 九曲黄河灯阵',en:'Wulan Old Town'},
        desc:{zh:"相传为汉代屋兰城故地，三百余盏灯按九宫排成黄河灯阵，入阵须依古法绕行。其文化叙事常追溯到《封神演义》的黄河阵，民间又相传源于明代；今夜灯亮，古老的祈愿被走成一条看得见的路。",en:"Said to stand where Han-era Wulan city once did, this village arrays more than three hundred lanterns into a Yellow River maze by the Nine Palaces, its path followed in the old manner. Its story is often traced to the Yellow River array in Investiture of the Gods, with local tradition dating it to the Ming. Tonight the lamps turn an old wish into a path you can walk."}},
       geometry:{type:'Point', coordinates:[100.67,38.88]}},
      {type:'Feature', properties:{key:'1-9', kind:'site', pos:[39.38,99.82], zoom:11, lbl:'hover',
        era:{zh:'1936 – 1937',en:'1936 – 1937'}, name:{zh:'西路军纪念馆',en:'West Route Army Memorial'},
        desc:{zh:"1936 年冬，两万一千八百余名西路军将士西渡黄河，转战河西；次年高台血战，三千余人与军长董振堂一同殉难。纪念馆保存着走廊最近的记忆：丝路的故事不只有两千年，也有九十年前滚烫的一页。",en:"In the winter of 1936, more than 21,800 soldiers of the West Route Army crossed the Yellow River and fought across the Hexi; the next January, at Gaotai, some three thousand fell with their commander Dong Zhentang. The memorial keeps the corridor's most recent memory: this Silk Road story is not only two thousand years old, but also still burning from ninety years ago."}},
       geometry:{type:'Point', coordinates:[99.82,39.38]}},
      {type:'Feature', properties:{key:'1-10', kind:'site', pos:[38.91,99.89], zoom:10, lbl:'hover',
        era:{zh:'9 – 11 世纪',en:'9TH – 11TH C.'}, name:{zh:'裕固风情走廊',en:'Yugur Heritage Corridor'},
        desc:{zh:"唐代回鹘汗国崩解后，一支部众西迁甘州，其后人尧乎尔在祁连北麓游牧至今，1953 年定名「裕固」。裕固族主要聚居在肃南，酒泉黄泥堡也有分布；这段走廊串起雪峰、草原与部落，说明丝路不只走过商队，也住下了民族。",en:"After the Uyghur khaganate collapsed, one branch migrated to Ganzhou; their descendants, the Yoghur, still herd on the northern Qilian slopes and took the name Yugur in 1953. Most live in Sunan, with a community also at Huangnibao in Jiuquan. This corridor strings together snow peaks, grassland and settlements — the Silk Road did not only carry caravans; it settled peoples."}},
       geometry:{type:'Point', coordinates:[99.89,38.91]}}
    ]},
    now:{type:'FeatureCollection', features:[
      {type:'Feature', properties:{key:'w-city', kind:'walk', bookmark:false, era:{zh:'此刻',en:'NOW'},
        name:{zh:'Citywalk 路线',en:'City Walk'},
        desc:{zh:"一条穿过老城区的步行路线，跟着当地人的脚步看早市、胡同与夜灯。脚下的地层与古道，仍在陪这座城过日子。",en:"A walk through the old town, following local footsteps past morning markets, lanes and evening lanterns. Beneath every step, the strata and the old road keep living alongside the city."}},
       geometry:{type:'LineString', coordinates:[[100.420,38.945],[100.455,38.952],[100.475,38.925],[100.448,38.905],[100.418,38.918],[100.420,38.945]]}},
      {type:'Feature', properties:{key:'2-3', kind:'poi', pos:[38.936,100.455], zoom:13, lbl:'hover',
        era:{zh:'此刻',en:'NOW'}, name:{zh:'甘州市场',en:'Ganzhou Market'},
        desc:{zh:"下午三点，甘州市场是水果与干果的天下；五点后夜市支起，油果子、搓鱼子与羊杂汤的香气混在一起。摊主的吆喝是此刻层最活的声音——看一座城的日子，先看它的市场。",en:"At three in the afternoon, Ganzhou Market belongs to fruit and dried goods; after five, night stalls rise and the smells of fried dough, hand-rolled fish noodles and lamb-offal soup mingle. The hawkers' calls are the liveliest sound of the present layer: to read a city's days, read its market first."}},
       geometry:{type:'Point', coordinates:[100.455,38.936]}},
      {type:'Feature', properties:{key:'2-4', kind:'poi', pos:[38.985,100.435], zoom:12, lbl:'hover',
        era:{zh:'生态',en:'ECOLOGY'}, name:{zh:'张掖国家湿地公园',en:'Zhangye National Wetland Park'},
        desc:{zh:"黑河在此拐弯，留下芦苇高过头顶的湿地；清晨木栈道有薄雾，秋天芦花泛白，像落了一场无声的雪。绿洲与荒漠之间，正是这一层会呼吸的绿，让张掖有了「塞上江南」的名字。",en:"The Heihe bends here, leaving a wetland where reeds rise above your head; morning mist hangs over the boardwalk, and in autumn the reed flowers whiten like silent snow. Between oasis and desert, this breathing green is why Zhangye is called \"a Jiangnan on the frontier\"."}},
       geometry:{type:'Point', coordinates:[100.435,38.985]}},
      {type:'Feature', properties:{key:'2-5', kind:'poi', pos:[38.975,100.06], zoom:11,
        era:{zh:'文旅',en:'CULTURE'}, name:{zh:'丹霞口文旅小镇',en:'Danxiakou Town'},
        desc:{zh:"七彩丹霞脚下的小镇，用土色墙面和本地小吃把地质奇观接进日常：白天游客从丹霞下来，夜里灯光夜市与民俗演出接上。它是地质层与当下层之间那道门。",en:"At the foot of the Danxia hills, this town brings geology into everyday life with earthen walls and local snacks: visitors descend from the cliffs by day, and night markets and folk performances take over after dark. It is the doorway between the geological layer and the present one."}},
       geometry:{type:'Point', coordinates:[100.06,38.975]}},
      {type:'Feature', properties:{key:'2-6', kind:'poi', pos:[38.80,100.48], zoom:12, lbl:'hover',
        era:{zh:'户外',en:'OUTDOOR'}, name:{zh:'张掖国家沙漠体育公园',en:'Desert Sports Park'},
        desc:{zh:"城南十三公里，绿洲在南缘突然让位给沙丘；白天越野与滑沙，夜里灯灭之后抬头就是银河。绿洲与沙海一线之隔，踩过去只要十步，沙下仍埋着古地层与旧商道。",en:"Thirteen kilometres south of town, the oasis ends and dunes begin; off-road runs and sand sledding fill the day, and after the lights go out the Milky Way takes over. Oasis and sand sea are one line apart — ten steps across — with old strata and caravan roads still buried below."}},
       geometry:{type:'Point', coordinates:[100.48,38.80]}},
      {type:'Feature', properties:{key:'2-7', kind:'poi', pos:[38.93,100.41], zoom:12, lbl:'hover',
        era:{zh:'生态修复',en:'RESTORED'}, name:{zh:'芦水湾生态景区',en:'Lushuiwan Lakes'},
        desc:{zh:"燕然、云中、居延——三个湖的名字借自边塞诗与黑河尽头。这里原是废采石场，城市把伤疤交还给水，换回晨跑与日落的绿；湖水之下，地层与古道仍在继续它们的时间。",en:"Yanran, Yunzhong, Juyan — three lakes named after frontier poetry and the Heihe's distant end. Once an abandoned quarry, the scar was given back to water and returned as green for morning runs and sunsets; beneath the lakes, strata and the old road keep their own time."}},
       geometry:{type:'Point', coordinates:[100.41,38.93]}},
      {type:'Feature', properties:{key:'2-9', kind:'poi', pos:[38.929,100.453], zoom:13, lbl:'hover',
        era:{zh:'城市记忆',en:'CITY MEMORY'}, name:{zh:'张掖博物馆',en:'Zhangye City Museum'},
        desc:{zh:"大佛寺对面，博物馆从史前彩陶、战国青铜一路展到明清遗存，镇馆之宝是花角铜立鹿。通史陈列以「张国臂掖」串起弱水、北凉与万国来客；盖章和拓印，是年轻人最爱的一站。",en:"Across from the Giant Buddha Temple, the museum traces Zhangye from prehistoric pottery and Warring States bronze to Ming-Qing relics, its treasure a bronze stag with flower-like antlers. The permanent narrative — \"Zhangye, the Arm That Reaches the West\" — ties the Heihe, Northern Liang and cosmopolitan visitors together; stamps and rubbings make it a favourite stop today."}},
       geometry:{type:'Point', coordinates:[100.453,38.929]}},
      {type:'Feature', properties:{key:'2-10', kind:'poi', pos:[38.934,100.447], zoom:14, lbl:'hover',
        era:{zh:'老城',en:'OLD TOWN'}, name:{zh:'万寿寺木塔',en:'Wanshou Temple Pagoda'},
        desc:{zh:"万寿寺木塔是老城天际线：层层斗拱与砖台在修缮后重新开放，塔下仍是日常街巷。它立在那里，就是这座城一次次把记忆修回去的样子。",en:"The Wanshou Temple pagoda is the old town's skyline: stacked timber eaves and a brick base reopened after restoration, with ordinary lanes still running beneath. It stands as a portrait of a city repeatedly repairing its own memory."}},
       geometry:{type:'Point', coordinates:[100.447,38.934]}},
      {type:'Feature', properties:{key:'2-11', kind:'poi', pos:[38.931,100.452], zoom:14, lbl:'hover',
        era:{zh:'夜游',en:'NIGHT MARKET'}, name:{zh:'明清街 / 张掖老街',en:'Mingqing Street / Old Zhangye'},
        desc:{zh:"明清街与张掖老街连成一片：白天是早市与文创小店，夜里灯笼亮起，街巷把老城的生活节奏慢慢铺开。热闹之中，仍是两千年走廊的底层纹理。",en:"Mingqing Street and Old Zhangye form one continuous quarter: morning markets and craft shops by day, lanterns and unhurried walks by night. Beneath the bustle runs the deep grain of two millennia of corridor life."}},
       geometry:{type:'Point', coordinates:[100.452,38.931]}},
      {type:'Feature', properties:{key:'2-12', kind:'poi', pos:[38.930,100.458], zoom:14, lbl:'hover',
        era:{zh:'烟火',en:'LOCAL FLAVOUR'}, name:{zh:'甘州巷子',en:'Ganzhou Alley'},
        desc:{zh:"毗邻钟鼓楼，甘州巷子把四合院式美食街藏进老城：院落套院落，小吃摊、茶座与老砖墙挤在一起。它是脚步最容易撞见的一口烟火。",en:"Beside the drum tower, Ganzhou Alley tucks a courtyard-style food lane into the old town: courts open into courts, snack stalls and tea seats press against old brick. It is the most accidental, flavourful encounter a walk can bring."}},
       geometry:{type:'Point', coordinates:[100.458,38.930]}},
      {type:'Feature', properties:{key:'2-13', kind:'poi', pos:[38.929,100.443], zoom:14, lbl:'hover',
        era:{zh:'闹市静场',en:'QUIET IN TOWN'}, name:{zh:'西来寺',en:'Xilai Temple'},
        desc:{zh:"西来寺藏在热闹老城的一侧：门前行人不断，院内只剩树影与香火。它不是宏大叙事里的名刹，却是张掖人日常里一处可以停下来的空白。",en:"Xilai Temple sits to one side of the bustling old town: passersby continue at the gate, while inside only tree shadows and incense remain. Not a grand monument, it is a quiet pause in Zhangye's everyday rhythm."}},
       geometry:{type:'Point', coordinates:[100.443,38.929]}},
      {type:'Feature', properties:{key:'r-hsr', kind:'route', bookmark:false, color:'#3a7d5c', zoom:6,
        name:{zh:'兰新高铁 · 新丝路',en:'Lanzhou–Xinjiang HSR'}, era:{zh:'2014 –',en:'2014 –'},
        desc:{zh:"今天的高铁穿过同一条走廊，成为连接东西的新动脉；钢轨之下，仍是驼队走过两千年的那片大地。",en:"Today's high-speed rail crosses the same corridor as a new east–west artery; beneath the rails lies the very ground caravans crossed for two thousand years."}},
       geometry:{type:'LineString', coordinates:[[103.82,36.06],[101.74,36.62],[100.9,37.4],[100.42,38.9],[98.49,39.73],[96.0,40.2],[93.5,41.2],[87.6,43.79]]}}
    ]}
  };

  // ===== 产品化重组：主题 / 人物路线 / 文牒收集（时间保留为副标签） =====
  const THEME_KEYS = ['geo','heritage','city','eco'];
  const THEME_MAP = {
    '0-0':'geo','0-1':'geo','0-2':'geo','0-3':'geo','0-4':'geo','0-5':'geo','0-6':'geo','0-7':'geo',
    '1-0':'heritage','1-1':'heritage','1-2':'heritage','1-3':'heritage','1-4':'heritage','1-5':'heritage',
    '1-6':'heritage','1-7':'heritage','1-8':'heritage','1-9':'heritage','1-10':'heritage',
    '2-3':'city','2-5':'city','2-9':'city','2-10':'city','2-11':'city','2-12':'city','2-13':'city',
    '2-4':'eco','2-6':'eco','2-7':'eco','3d-shenlu':'eco'
  };
  const THEME_LABEL = {
    geo:{zh:'地貌奇观',en:'Landforms'}, heritage:{zh:'丝路遗存',en:'Heritage'},
    city:{zh:'城市日常',en:'City Life'}, eco:{zh:'生态户外',en:'Nature & Outdoors'}
  };
  const ROUTES = {
    'r-qian':{title:{zh:'凿空走廊线',en:"Zhang Qian's Route"},host:{zh:'张骞',en:'Zhang Qian'},
      seal:{zh:'凿空',en:'OPENED'},stops:['1-6','1-5','1-1']},
    'r-xuan':{title:{zh:'求法石窟线',en:"Xuanzang's Route"},host:{zh:'玄奘',en:'Xuanzang'},
      seal:{zh:'求法',en:'PILGRIM'},stops:['1-2','1-7','1-0']},
    'r-polo':{title:{zh:'丝路商旅线',en:"Marco Polo's Route"},host:{zh:'马可·波罗',en:'Marco Polo'},
      seal:{zh:'商旅',en:'MERCHANT'},stops:['1-2','1-3','1-4','2-3']},
    'r-yugur':{title:{zh:'祁连风情线',en:'Yugur Heritage Route'},host:{zh:'裕固族',en:'Yugur'},
      seal:{zh:'祁连',en:'QILIAN'},stops:['1-10','1-0','0-4','0-5']}
  };
  function iaText(o){ return o && (o[lang] || o.zh || o.en || ''); }
  function themeOf(key){ return THEME_MAP[key] || ''; }
  function routeDone(id){
    const r = ROUTES[id]; if(!r || !r.stops.length) return false;
    const c = loadCleared(); return r.stops.every(k => c.includes(k));
  }
  function themeDone(t, min){
    const c = loadCleared();
    return Object.keys(THEME_MAP).filter(k => THEME_MAP[k] === t && c.includes(k)).length >= (min || 3);
  }

  // 示意化坐标：经度压缩更强、纬度保留更多，适配竖屏地图；方位正确即可，不追求精度
  const SCHEMATIC = {lng:100.45, lat:38.93, threshold:.25, zoom:10,
    latNear:.8, latFar:.18, lngNear:.55, lngFar:.08};
  function shrinkAxis(v, c, nearK, farK){
    const d = v - c, a = Math.abs(d);
    if(a <= SCHEMATIC.threshold) return c + d * nearK;
    const kept = SCHEMATIC.threshold * nearK + (a - SCHEMATIC.threshold) * farK;
    return c + Math.sign(d) * kept;
  }
  function shrinkPair(p){ return [shrinkAxis(p[0], SCHEMATIC.lng, SCHEMATIC.lngNear, SCHEMATIC.lngFar), shrinkAxis(p[1], SCHEMATIC.lat, SCHEMATIC.latNear, SCHEMATIC.latFar)]; }
  function shrinkPos(pos){ return [shrinkAxis(pos[0], SCHEMATIC.lat, SCHEMATIC.latNear, SCHEMATIC.latFar), shrinkAxis(pos[1], SCHEMATIC.lng, SCHEMATIC.lngNear, SCHEMATIC.lngFar)]; }
  (function compactGeo(){
    Object.values(GEO).forEach(fc => (fc.features||[]).forEach(f => {
      const p=f.properties, g=f.geometry;
      if(p){
        if(p.pos) p.pos = shrinkPos(p.pos);
        if(p.zoom) p.zoom = SCHEMATIC.zoom;
      }
      if(g && g.coordinates){
        if(g.type==='Point') g.coordinates = shrinkPair(g.coordinates);
        else if(g.type==='LineString') g.coordinates = g.coordinates.map(shrinkPair);
        else if(g.type==='Polygon') g.coordinates = g.coordinates.map(r=>r.map(shrinkPair));
      }
    }));
  })();
  // 窄屏可读性：对原本挤在一起的站点做示意化偏移，只保证大致方位与均匀分布
  const PIN_SPREAD = {
    '0-1':[-.10,-.10], '0-3':[-.18,-.16], '0-4':[-.30,-.22], '0-5':[-.08,.12], '0-6':[-.12,.12], '0-7':[.12,.20],
    '1-2':[-.18,-.18], '1-3':[.18,.18], '1-4':[0,.26], '1-8':[.12,.04], '1-10':[-.16,-.08],
    '2-3':[.14,.24], '2-4':[.06,.08], '2-5':[-.12,.08], '2-6':[-.06,.10], '2-7':[-.16,-.18], '2-9':[.10,-.16],
    '2-10':[-.12,.18], '2-11':[.18,-.10], '2-12':[.22,.12], '2-13':[-.20,-.14]
  };
  Object.values(GEO).forEach(fc => (fc.features||[]).forEach(f => {
    const key = f.properties && f.properties.key, off = PIN_SPREAD[key];
    if(!key || !off) return;
    if(f.properties && f.properties.pos) f.properties.pos = [f.properties.pos[0] + off[0], f.properties.pos[1] + off[1]];
    const g = f.geometry;
    if(g && g.type === 'Point' && g.coordinates) g.coordinates = [g.coordinates[0] + off[1], g.coordinates[1] + off[0]];
  }));

  const DECODES = [
    {sign:'臊子面馆', signEn:'Sāozi Noodle Shop', title:{zh:'臊子面',en:'Sāozi Noodles'},
     near:{zh:'菱形切面，本地叫"鸡肠子"',en:'Diamond-cut noodles, locally called "chicken intestines"'},
     from:{zh:'这种切法从元代起就没怎么变过',en:'The cut has barely changed since the Yuan dynasty'},
     far:{zh:'面食沿河西走廊东西往来，成了丝路日常的底座',en:'Noodles travelled both ways along the Hexi Corridor — the everyday base of the Silk Road'},
     rebuild:{zh:'一碗面，把元代的厨房和今天的张掖摆在了一起。',en:`One bowl sets a Yuan kitchen beside today's Zhangye.`},
     desc:{zh:`张掖特色面食。面条切成菱形，当地人称"鸡肠子"——这个切法，从元代起就没有怎么变过。`,en:`A Zhangye specialty. The noodles are cut into diamonds — locals call them "chicken intestines", a cut unchanged since the Yuan Dynasty.`}},
    {sign:'大佛寺', signEn:'Giant Buddha Temple', title:{zh:'大佛寺',en:'Giant Buddha Temple'},
     near:{zh:'34.5 米木胎泥塑卧佛',en:'A 34.5-metre reclining Buddha, clay over wood'},
     from:{zh:'始建于西夏永安元年（1098）',en:'Founded in 1098 under the Western Xia'},
     far:{zh:'丝路不只运货，也把信仰与造像传统一路带来',en:'The Silk Road carried beliefs and image-making, not just goods'},
     rebuild:{zh:'一尊卧佛，把西夏的香火和走廊的信仰地图接在了一起。',en:'One reclining Buddha links Western Xia devotion to the corridor’s map of faith.'},
     desc:{zh:`西夏皇家寺院，殿内 34.5 米木胎泥塑卧佛为全国现存最大的室内卧佛，见证丝路重镇的信仰交汇。`,en:`A Western Xia royal temple whose 34.5-metre clay-over-wood reclining Buddha is the largest surviving indoor Buddha of its kind in China — a witness to the faiths that met on the Silk Road.`}},
    {sign:'甘州市场', signEn:'Ganzhou Market', title:{zh:'甘州市场',en:'Ganzhou Market'},
     near:{zh:'一碗面、一壶茶，老城照常开市',en:'A bowl of noodles, a pot of tea — the old market opens as ever'},
     from:{zh:'甘州是张掖古称，市井沿袭旧名',en:`Ganzhou is Zhangye's old name, still alive in the market`},
     far:{zh:'驿站与商队造就的集市，今天仍在供给日常',en:'A bazaar born of inns and caravans still feeds daily life'},
     rebuild:{zh:'一座市场，把古称和今天的烟火接在了同一个招牌下。',en:'One market holds an old name and today’s daily smoke under the same sign.'},
     desc:{zh:`张掖老城的市井烟火，一碗面、一壶茶，时间在这里照常流动。`,en:`The old town's daily bustle — a bowl of noodles, a pot of tea, time flowing as it always has.`}},
    {sign:'炒炮', signEn:'Chǎo Pào', title:{zh:'炒炮',en:'Chǎo Pào'},
     near:{zh:'短面两头尖圆，形似炮仗，急火爆炒',en:'Short noodles rounded at both ends like firecrackers, flash-fried'},
     from:{zh:'短面形似鞭炮，因此得名',en:'Short noodle segments shaped like firecrackers gave it the name'},
     far:{zh:'张掖人把日常吃法炒得又快又香，面食因此有了自己的方言',en:'A local way of turning everyday noodles into something quick, fragrant and unmistakably Zhangye'},
     rebuild:{zh:'一盘炒炮，把面食的巧思炒成了张掖人的日常语言。',en:'One plate of chǎo pào turns noodle-making wit into the everyday language of Zhangye.'},
     desc:{zh:`名字像兵器，其实是面——短面两头尖圆，形似炮仗，故称「炒炮」；煮熟后与蔬菜、卤肉同炒，是张掖最有代表性的地方面食之一。`,en:`A name like a weapon, but it is noodles — short segments rounded at both ends, shaped like firecrackers, hence "fried firecracker"; boiled, then stir-fried with vegetables and braised meat, it is one of Zhangye's signature local dishes.`}},
    {sign:'镇远楼', signEn:'Zhenyuan Tower', title:{zh:'镇远楼',en:'Zhenyuan Tower'},
     near:{zh:'张掖老城中心的鼓楼',en:'The drum tower at the heart of old Zhangye'},
     from:{zh:'明正德二年（1507）始建，清康熙七年（1668）重建',en:'Begun in 1507 and rebuilt in 1668'},
     far:{zh:'一层四匾：金城春雨、玉关晓月、祁连晴雪、居延古牧——四句话就是整条走廊',en:'Four plaques on the ground floor — spring rain, dawn moon, clear snow, ancient pastures — name a whole corridor'},
     rebuild:{zh:'一座鼓楼，把四面的风景收成了走廊的缩略图。',en:'One drum tower folds four views into a thumbnail of the corridor.'},
     desc:{zh:`镇远楼即张掖鼓楼，始建于明正德二年（1507），清康熙七年（1668）重建。一层四面木匾各写一景，四句话把走廊的远近收在同一个路口。`,en:`Zhenyuan Tower, Zhangye's drum tower, was begun in 1507 and rebuilt in 1668. Four wooden plaques on its ground floor name four distant views — spring rain, dawn moon, clear snow and ancient pastures — gathering the whole corridor at one crossing.`}},
    {sign:'九曲黄河灯阵', signEn:'Nine-Curve Lantern Array', title:{zh:'九曲黄河灯阵',en:'Nine-Curve Lantern Array'},
     near:{zh:'三百多盏灯按九宫排布',en:'300+ lanterns in a 3×3 grid (the Nine Palaces)'},
     from:{zh:'走入阵中要依古法绕行',en:'Walkers follow the old prescribed route'},
     far:{zh:'民俗叙事常追溯到《封神演义》的黄河阵，相传源于明代',en:`Its story is often traced to the Yellow River array in Investiture of the Gods, with local tradition dating it to the Ming`},
     rebuild:{zh:'一座灯阵，把人们对一年的祈愿走成了一条看得见的路。',en:'One lantern maze turns a year’s wish into a path you can walk.'},
     desc:{zh:`屋兰古镇的黄河灯阵，三百多盏灯按九宫排布，入阵须依古法绕行。民间相传源于明代，文化叙事常追溯到《封神演义》的黄河阵；灯亮之后，祈愿就成了可以走进去的一条路。`,en:`At Wulan Old Town, 300+ lanterns are arrayed by the Nine Palaces, and walkers follow the old route. Local tradition dates the maze to the Ming, while its story is often traced to the Yellow River array in Investiture of the Gods; once lit, a wish becomes a path you can walk.`}},
    {sign:'裕固族刺绣', signEn:'Yugur Embroidery', title:{zh:'裕固族刺绣',en:'Yugur Embroidery'},
     near:{zh:'红缨帽与腰带上的几何纹样',en:'Geometric patterns on red-tasseled hats and belts'},
     from:{zh:'从祖母传到孙女的手艺',en:'A craft passed grandmother to granddaughter'},
     far:{zh:'裕固族的图腾与迁徙记忆，是丝路多元文化活着的证据',en:`Totems and migration memory of the Yugur, a Qilian Mountains ethnic group — living proof of the Silk Road's diversity`},
     rebuild:{zh:'一针绣线，把草原的迁徙记忆缝进了今天的张掖。',en:'One stitch sews steppe migration memory into today’s Zhangye.'},
     desc:{zh:`裕固族主要聚居在祁连山北麓的肃南裕固族自治县，酒泉黄泥堡也有分布；据 2020 年人口普查资料，全国约 1.47 万人。红缨帽与腰带上的几何纹样，藏着草原民族的图腾与迁徙记忆——这门手艺从祖母传到孙女，是丝路多元文化仍然活着的证据。`,en:`The Yugur live mainly in Sunan Yugur Autonomous County on the northern Qilian slopes, with a community at Huangnibao in Jiuquan; the 2020 census counted about 14,700 nationwide. Geometric patterns on red-tasseled hats and belts carry totems and migration memory, a craft passed grandmother to granddaughter: living proof the Silk Road's diversity survives.`}}
  ];
  function signLabel(d){ return d ? (lang === 'en' ? (d.signEn || d.sign) : d.sign) : ''; }
  function savedSignLabel(sign){
    if(!sign) return '';
    const d = DECODES.find(x => x.sign === sign || x.signEn === sign);
    if(d) return signLabel(d);
    if(sign === '我的美食贴纸' || sign === 'My Food Sticker') return lang === 'zh' ? '我的美食贴纸' : 'My Food Sticker';
    return sign;
  }
  // 生成式视觉资产：剪影 / 显影海报 / 文牒纹理 / 美食贴纸
  const UI_ASSETS = {
    silhouettes:{danxia:'assets/ui/sil_danxia.webp', binggou:'assets/ui/sil_binggou.webp', pingshanhu:'assets/ui/sil_pingshanhu.webp', interstellar:'assets/ui/sil_interstellar.webp', bars:'assets/ui/sil_bars.webp', shandan:'assets/ui/sil_shandan.webp', yanzhi:'assets/ui/sil_yanzhi.webp', heihe:'assets/ui/sil_heihe.webp', mati:'assets/ui/sil_mati.webp', heishuiguo:'assets/ui/sil_heishuiguo.webp', dafo:'assets/ui/sil_dafo.webp', zhenyuan:'assets/ui/sil_zhenyuan.webp', shanxi:'assets/ui/sil_shanxi.webp', luotuo:'assets/ui/sil_luotuo.webp', biandu:'assets/ui/sil_biandu.webp', wenshushan:'assets/ui/sil_wenshushan.webp', wulan:'assets/ui/sil_wulan.webp', xilu:'assets/ui/sil_xilu.webp', yugur:'assets/ui/sil_yugur.webp', oldtown:'assets/ui/sil_oldtown.webp', citywalk:'assets/ui/sil_citywalk.webp', craft:'assets/ui/sil_craft.webp', noodle:'assets/ui/sil_noodle.webp', ganzhou:'assets/ui/sil_ganzhou.webp', wetland:'assets/ui/sil_wetland.webp', danxiakou:'assets/ui/sil_danxiakou.webp', desert:'assets/ui/sil_desert.webp', lushuiwan:'assets/ui/sil_lushuiwan.webp', distillery:'assets/ui/sil_distillery.webp', shenlu:'assets/ui/sil_shenlu.webp'},
    posters:{dafo:'assets/ui/poster_dafo.webp', pingshanhu:'assets/ui/poster_pingshanhu.webp'},
    textures:{ink:'assets/ui/tex_ink_reveal.webp', passport:'assets/ui/tex_passport_paper.webp'},
    stickers:{
      '臊子面馆':'assets/ui/sticker_noodles.webp',
      '甘州市场':'assets/ui/sticker_baozi.webp',
      '炒炮':'assets/ui/sticker_pastry.webp',
      '九曲黄河灯阵':'assets/ui/sticker_tea.webp'
    },
    stickerSheet:'assets/ui/food_sticker_sheet.webp'
  };
  // P0-V2 · 招牌鉴定：扫描前的二选一轻解谜（猜对盖「破译」小章，猜错不惩罚——照样收印，记一笔「初来乍到」）
  const DQUIZ = [
    {q:{zh:'「臊子」在张掖说的是？',en:'What does "sāozi" refer to here?'},
     opts:[{t:{zh:'一种浇在面上的臊子浇头',en:'A topping ladled over noodles'}},
           {t:{zh:'一座寺的名字',en:'The name of a temple'}}], right:0},
    {q:{zh:'大佛寺里安放的是？',en:'What does the Giant Buddha Temple hold?'},
     opts:[{t:{zh:'一尊青铜站像',en:'A bronze standing statue'}},
           {t:{zh:'全国现存最大的室内卧佛',en:'The largest surviving indoor reclining Buddha in China'}}], right:1},
    {q:{zh:'「甘州」是？',en:'What is "Ganzhou"?'},
     opts:[{t:{zh:'张掖的古称，老城以此名市',en:"Zhangye's old name — the market bears it"}},
           {t:{zh:'一位商队首领的姓',en:'The surname of a caravan master'}}], right:0},
    {q:{zh:'「炒炮」是？',en:'What is "fried firecracker"?'},
     opts:[{t:{zh:'一种面食，形似炮仗',en:'A noodle dish shaped like firecrackers'}},
           {t:{zh:'节庆放的鞭炮',en:'Firecrackers for festivals'}}], right:0},
    {q:{zh:'以下哪一项不是镇远楼一层四匾的内容？',en:"Which is NOT one of the tower's four ground-floor plaques?"},
     opts:[{t:{zh:'四位驻守将军',en:'Four garrison generals'}},
           {t:{zh:'玉关晓月',en:'Dawn moon at Jade Gate'}}], right:0},
    {q:{zh:'走入九曲灯阵的人要怎么走？',en:'How must one walk the lantern maze?'},
     opts:[{t:{zh:'依古法绕行九曲',en:'Follow the old winding path'}},
           {t:{zh:'直线穿过最吉利',en:'Straight through, for luck'}}], right:0},
    {q:{zh:'裕固族刺绣的纹样里藏着什么？',en:'What do the embroidery patterns carry?'},
     opts:[{t:{zh:'汉字对联',en:'Chinese couplets'}},
           {t:{zh:'图腾与迁徙记忆',en:'Totems and migration memory'}}], right:1}
  ];
  const LAYERS = {zh:['地质层','文明层','当下层'], en:['Geology','Civilization','Present']};

  const TOPICS = [
    {id:'heritage', en:'Silk Road Heritage', zh:'丝路遗产'},
    {id:'exchange', en:'Cross-cultural', zh:'跨文化交流'},
    {id:'life', en:'Local life', zh:'当地生活'},
    {id:'beltroad', en:'Modern Silk Road', zh:'当代丝路'}
  ];
  const FEATURED = [
    {id:'f1', title:{en:'A Geologist in the Danxia', zh:'在丹霞地貌里的地质学家'}, author:'Dr. Elena Ruiz', origin:{en:'Spain', zh:'西班牙'}, topic:'heritage',
     body:{en:`The Danxia cliffs are not scenery — they are an archive. Every red band is a chapter written over 100 million years ago. I came for the rocks; I stayed for the silence between them.`,
           zh:`丹霞不是风景，是一卷档案。每一道红，都是一亿多年前写下的一章。我为石头而来，却为石间的寂静留下。`}},
    {id:'f2', title:{en:'The Noodles That Outlived an Empire', zh:'一碗穿越王朝的面'}, author:'Amir Hosseini', origin:{en:'Iran', zh:'伊朗'}, topic:'life',
     body:{en:`A bowl of saozi noodles in Zhangye tastes exactly as my grandmother described the Silk Road. The diamond cut is said to go back to the Yuan — some things outlive empires.`,
           zh:`张掖的一碗臊子面，味道和祖母描述丝路时一模一样。相传菱形切法从元代沿用至今——有些东西，比王朝更长久。`}},
    {id:'f3', title:{en:'Following Marco Polo, Seven Centuries Later', zh:'七百多年后，重走马可·波罗'}, author:'Lena Weber', origin:{en:'Germany', zh:'德国'}, topic:'beltroad',
     body:{en:`I traced Marco Polo's route with a phone in my hand. The road is new; the welcome is old. To the people here, this corridor has always been a road between people.`,
           zh:`我举着手机重走马可·波罗的路。路是新的，待客之道是旧的。对这里的人而言，这条走廊一直就是人与人之间的路。`}},
    {id:'f4', title:{en:'Morning Light at Mati Temple', zh:'马蹄寺的晨光'}, author:'Kenji Tanaka', origin:{en:'Japan', zh:'日本'}, topic:'heritage',
     body:{en:`I arrived at Mati Temple before sunrise, and the grottoes came out of the cliff one layer at a time. In Japan we keep temple mountains carefully; here the mountain itself is the temple — carved by wind, faith and sixteen centuries of hands.`,
           zh:`我赶在日出前到马蹄寺，石窟从崖壁里一层一层地醒过来。在日本，寺院被山精心守护；在这里，山本身就是寺——被风、被信仰、被十六个世纪的手凿成。`}},
    {id:'f5', title:{en:'Same Land, New Camel', zh:'同一片大地，新的驼队'}, author:'Aisha Nur', origin:{en:'Kazakhstan', zh:'哈萨克斯坦'}, topic:'beltroad',
     body:{en:`My great-grandfather drove caravans through this corridor. I crossed it by high-speed rail in three hours, watching the same snow peaks. The cargo changed — silk became panels and fruit — but the road still does what roads do best: it introduces people to people.`,
           zh:`我曾祖父的驼队走过这条走廊。我坐高铁三小时穿过它，窗外是同一排雪山。货物变了——丝绸变成光伏板和水果——但路做的还是路最擅长的事：让人遇见人。`}},
    {id:'f6', title:{en:'The Night Market Speaks Every Language', zh:'夜市会说的语言最多'}, author:'Giulia Rossi', origin:{en:'Italy', zh:'意大利'}, topic:'exchange',
     body:{en:`At Ganzhou Market I pointed at what my neighbor was eating, and that is how I ordered. No shared language, yet the vendor taught me to say "delicious" in three dialects before I finished one bowl. Markets were always the Silk Road's real dictionary.`,
           zh:`在甘州市场，我指了指邻座在吃什么，就这样点单。我们语言不通，但摊主在一碗面吃完之前教会了我用三种方言说「好吃」。市场，从来就是丝路真正的词典。`}}
  ];

  let maps = [], current = 0, labelObjs = [], glide = [], glideTimer = null, intelKey = null, decodeIdx = 0;

  // ================= 工具 =================
  function esc(s){return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  // role=button 元素的键盘触发（Enter / 空格）
  function kf(e,fn){if(e.key === 'Enter' || e.key === ' '){e.preventDefault(); fn();}}
  // 渐进披露：splash 长文案与探险家卡引言/冷知识默认收起，感兴趣再展开
  function toggleSplashMore(){
    const m = document.getElementById('splashMore'), b = document.getElementById('splashMoreBtn');
    if(!m || !b) return;
    const open = m.classList.toggle('open');
    const sp = document.getElementById('splash');
    if(sp) sp.classList.toggle('more-open', open);
    b.setAttribute('aria-expanded', open);
    b.textContent = I18N[lang][open ? 'splashLess' : 'splashMore'];
  }
  function toggleHero(btn){
    const card = btn.closest('.hero'); if(!card) return;
    const open = card.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = I18N[lang][open ? 'heroLess' : 'heroMore'];
  }
  function toggleDeckMore(){
    const d = document.getElementById('storyDeck'), b = document.querySelector('.deck-more-btn');
    if(!d || !b) return;
    const open = d.classList.toggle('open');
    b.setAttribute('aria-expanded', open);
    b.textContent = I18N[lang][open ? 'splashLess' : 'splashMore'];
  }
  // 切换语言后 localize 会重置按钮文案；按容器真实展开态同步回来
  function syncMoreBtns(){
    const pairs = [['splashMore', document.getElementById('splashMoreBtn')]];
    pairs.forEach(([id, b]) => {
      const box = document.getElementById(id); if(!box || !b) return;
      const open = box.classList.contains('open');
      b.setAttribute('aria-expanded', open);
      b.textContent = I18N[lang][open ? 'splashLess' : 'splashMore'];
    });
  }
  function localize(root){
    (root || document).querySelectorAll('[data-i18n]').forEach(el => {const k=el.dataset.i18n; if(I18N[lang] && I18N[lang][k] !== undefined) el.textContent = I18N[lang][k];});
    (root || document).querySelectorAll('[data-i18n-ph]').forEach(el => {const k=el.dataset.i18nPh; if(I18N[lang] && I18N[lang][k] !== undefined) el.placeholder = I18N[lang][k];});
    (root || document).querySelectorAll('[data-i18n-aria]').forEach(el => {const k=el.dataset.i18nAria; if(I18N[lang] && I18N[lang][k] !== undefined) el.setAttribute('aria-label', I18N[lang][k]);});
    (root || document).querySelectorAll('[data-i18n-title]').forEach(el => {const k=el.dataset.i18nTitle; if(I18N[lang] && I18N[lang][k] !== undefined) el.title = I18N[lang][k];});
  }

  // ================= 构建静态 DOM =================
  const NAVS = [['nav0','timeline','◎'],['nav2','story','☷'],['nav3','decode','◈']]; // C2：导航 4→3，故事墙经文牒页尾卡进入
  function buildNavs(){
    document.querySelectorAll('.nav').forEach(nav => {
      nav.innerHTML = '';
      NAVS.forEach(([key,page,ic]) => nav.insertAdjacentHTML('beforeend', `<button type="button" data-page="${page}" data-i18n-aria="${key}"><span class="ic" aria-hidden="true">${ic}</span><span data-i18n="${key}"></span><i class="nav-dot" aria-hidden="true"></i>${page === 'story' ? '<span class="nav-n">0</span>' : ''}</button>`));
    });
    document.querySelectorAll('.nav button').forEach(d => d.onclick = () => show(d.dataset.page));
  }
  // 空状态等高线插画：无标注的山体，等待故事落点
  const EMPTY_ART = `<svg class="empty-art" viewBox="0 0 140 74" fill="none" aria-hidden="true">
    <path d="M10 42 C14 20 44 8 74 10 C104 12 132 24 130 42 C128 60 100 70 68 68 C36 66 6 62 10 42 Z" stroke="rgba(255,255,255,.10)"/>
    <path d="M24 42 C27 26 50 16 74 17 C98 18 118 28 117 42 C116 55 94 63 70 62 C46 61 21 56 24 42 Z" stroke="rgba(255,255,255,.14)"/>
    <path d="M38 41 C40 30 56 23 73 24 C90 25 104 32 103 41 C102 50 88 56 71 55 C54 54 36 50 38 41 Z" stroke="rgba(224,168,79,.26)"/>
    <path d="M52 40 C54 34 62 30 71 31 C80 32 90 36 89 41 C88 46 80 50 71 49 C62 48 50 45 52 40 Z" stroke="rgba(255,255,255,.17)"/>
    <circle cx="70" cy="40" r="2.4" fill="#e0a84f"/>
    <circle cx="108" cy="18" r="2.2" fill="rgba(224,89,60,.8)"/>
  </svg>`;
  // ===== P0 · 逐字浮现：进入切片时重播标题动画 =====
  function playSlice(i){
    document.querySelectorAll('.sig').forEach((g,k) => {
      if(k === i){ g.classList.remove('play'); void g.offsetWidth; g.classList.add('play'); }
      else g.classList.remove('play');
    });
  }
  // 今日张掖生活卡：把「什么时候去哪」直接给出来——松弛的当日动线
  function renderTodayCard(){
    const box = document.querySelector('.today-zhangye'); if(!box) return;
    const t = box.querySelector('.today-toggle'), card = box.querySelector('.today-card');
    t.textContent = I18N[lang].todayToggle || '今日张掖';
    card.innerHTML = `
      <h5>${esc(I18N[lang].todayTitle||'今日张掖 · TODAY')}</h5>
      <div class="tc-row"><b>${esc(I18N[lang].todayMorning||'晨 8:00')}</b><span>${esc(I18N[lang].todayMorningD||'甘州牌楼光影、豆浆热气')}</span></div>
      <div class="tc-row"><b>${esc(I18N[lang].todayNoon||'午 12:00')}</b><span>${esc(I18N[lang].todayNoonD||'甘州市场、臊子面与炒炮')}</span></div>
      <div class="tc-row"><b>${esc(I18N[lang].todayNight||'夜 19:00')}</b><span>${esc(I18N[lang].todayNightD||'九曲黄河灯阵、湿地晚风')}</span></div>
      <div class="tc-route"><em>${esc(I18N[lang].todayRouteL||'推荐动线')}</em> ${esc(I18N[lang].todayRoute||'牌楼 → 大佛寺 → 甘州市场 → 湿地公园')}</div>`;
  }
  // 探索路线：按主题高亮站点图钉 + 显示打卡进度（丝路古道=地貌/古迹；城市漫步=生活点）
  function setRoute(si, route){
    const slice = document.querySelectorAll('.slice')[si];
    if(!slice) return;
    const box = slice.querySelector('.mapbox');
    const prog = document.getElementById('routeProgress'+si);
    const k = MAP_KEYS[si];
    const feats = (GEO[k] && GEO[k].features) || [];
    const pick = route === 'walk' ? p => p.kind === 'poi' : route === 'silk' ? p => p.kind === 'landform' || p.kind === 'site' || p.kind === 'route' : null;
    if(!pick || route === 'off'){
      box.classList.remove('route-mode');
      slice.querySelectorAll('.site-pin').forEach(pin => pin.classList.remove('on-route','done'));
      if(prog){ prog.classList.remove('show'); prog.innerHTML = ''; }
      return;
    }
    box.classList.add('route-mode');
    let total = 0, done = 0;
    feats.forEach(f => {
      const p = f.properties;
      if(!p.key || !pick(p)) return;
      total++;
      if(isCleared(p.key)) done++;
      const pinEl = PIN_REFS[p.key] && PIN_REFS[p.key].getElement && PIN_REFS[p.key].getElement();
      const pin = pinEl && pinEl.querySelector('.site-pin');
      if(pin){ pin.classList.add('on-route'); pin.classList.toggle('done', isCleared(p.key)); }
    });
    if(prog){
      prog.innerHTML = `${I18N[lang][route === 'walk' ? 'routeWalk' : 'routeSilk']} · <b>${done}/${total}</b> ${I18N[lang].routeDone||'stops'}`;
      prog.classList.add('show');
    }
  }
  let iaMode = 'theme', iaTheme = 'all', iaRoute = '';
  function iaModeLabel(mode){
    return mode === 'theme' ? (lang === 'zh' ? '主题' : 'THEME') : (lang === 'zh' ? '路线' : 'ROUTES');
  }
  function renderIA(){
    const sw = document.getElementById('iaSwitch'); if(!sw) return;
    sw.querySelectorAll('button').forEach(b => {
      b.classList.toggle('on', b.dataset.ia === iaMode);
      b.textContent = iaModeLabel(b.dataset.ia);
    });
    const panel = document.getElementById('iaPanel'); if(!panel) return;
    if(iaMode === 'theme'){
      const chips = [['all', lang === 'zh' ? '全部主题' : 'All themes']]
        .concat(THEME_KEYS.map(t => [t, iaText(THEME_LABEL[t])]));
      panel.innerHTML = `<div class="ia-row"><span class="ia-label">${lang === 'zh' ? '主题地图' : 'THEME MAP'}</span>${chips.map(([v,t]) =>
        `<button type="button" class="ia-chip ${iaTheme === v ? 'on' : ''}" data-theme="${v}">${esc(t)}</button>`).join('')}</div>`;
      panel.querySelectorAll('[data-theme]').forEach(b => { b.onclick = () => { iaTheme = b.dataset.theme; renderIA(); }; });
    }else{
      const chips = Object.keys(ROUTES).map(id => {
        const r = ROUTES[id], done = r.stops.filter(k => isCleared(k)).length;
        return `<button type="button" class="ia-chip ${iaRoute === id ? 'on' : ''} ${done === r.stops.length ? 'done' : ''}" data-route="${id}">${esc(iaText(r.host))} · ${esc(iaText(r.title))} ${done}/${r.stops.length}</button>`;
      }).join('');
      panel.innerHTML = `<div class="ia-row"><span class="ia-label">${lang === 'zh' ? '人物路线' : 'STORY ROUTES'}</span><button type="button" class="ia-chip ${!iaRoute ? 'on' : ''}" data-route="">${lang === 'zh' ? '全部' : 'All'}</button>${chips}</div>
        <div class="ia-note">${lang === 'zh' ? '沿人物线索跨层串联站点；集齐节点可在通关文牒解锁关防。' : 'Follow story hosts across layers; complete all stops to unlock a route seal.'}</div>`;
      panel.querySelectorAll('[data-route]').forEach(b => { b.onclick = () => { iaRoute = b.dataset.route; renderIA(); }; });
    }
    applyIAFilter();
  }
  function applyIAFilter(){
    document.querySelectorAll('.leaflet-marker-icon').forEach(el => el.classList.remove('ia-dim','ia-on'));
    if((iaMode === 'theme' && iaTheme === 'all') || (iaMode === 'route' && !iaRoute)) return;
    const keys = new Set();
    if(iaMode === 'theme') Object.keys(THEME_MAP).forEach(k => { if(THEME_MAP[k] === iaTheme) keys.add(k); });
    else (ROUTES[iaRoute] && ROUTES[iaRoute].stops || []).forEach(k => keys.add(k));
    document.querySelectorAll('.leaflet-marker-icon').forEach(el => {
      const site = el.querySelector('.site-pin[data-key]');
      const model = el.querySelector('.model-pin[data-model-id]');
      const key = site ? site.dataset.key : model ? (MODEL_PIN_SITE[model.dataset.modelId] || (model.dataset.modelId === 'shenlu' ? '3d-shenlu' : '')) : '';
      if(!key) return;
      el.classList.add(keys.has(key) ? 'ia-on' : 'ia-dim');
    });
  }
  function refreshMyPass(){
    const box = document.getElementById('posterBox');
    if(box && box.dataset.mypass) makeMyPoster();
  }
  function localizedField(obj, key){
    const f = obj && obj[key];
    if(!f) return '';
    return f[lang] || f.zh || f.en || '';
  }
  function chapterName(ch){
    const s = SITES[ch.key];
    return localizedField(s, 'name') || (lang === 'en' ? ch.key : ch.label);
  }
  function updateNarrativeCard(i, ci, site, flash=true){
    const card = document.getElementById('storyCard'+i); if(!card || !site) return;
    const set = (sel, val) => { const el = card.querySelector(sel); if(el) el.textContent = val || ''; };
    set('.sc-kicker', `${I18N[lang].chapter} 0${ci+1} · ${lang === 'en' ? 'ZHANGYE' : '张掖'}`);
    set('.sc-name', localizedField(site, 'name'));
    set('.sc-era', localizedField(site, 'era'));
    set('.sc-desc', localizedField(site, 'desc'));
    const btn = card.querySelector('.story-3d span');
    if(btn){
      const nm = localizedField(site, 'name');
      btn.dataset.i18n = nm ? 'viewSite' : 'story3d';
      btn.textContent = nm ? (I18N[lang].viewSite || 'Open · $1').replace('$1', nm) : I18N[lang].story3d;
    }
    if(flash){ card.classList.remove('flash'); void card.offsetWidth; card.classList.add('flash'); }
  }
  function refreshNarrativeLabels(){
    NARRATIVE_CHAPTERS.forEach((chs,i) => {
      const rail = document.getElementById('storyRail'+i);
      if(rail) rail.querySelectorAll('button').forEach((b,ci) => {
        const ch = chs[ci]; if(!ch) return;
        const nm = chapterName(ch); b.title = nm;
        const short = b.querySelector('.short'); if(short) short.textContent = nm.slice(0,2);
      });
      const ci = narrativeChapter[i], ch = chs[ci];
      if(ch && SITES[ch.key]){
        const strip = document.getElementById('profileStrip'+i), ro = strip && strip.querySelector('.pf-readout');
        if(ro) ro.textContent = localizedField(SITES[ch.key], 'era');
        updateNarrativeCard(i, ci, SITES[ch.key], false);
      }
    });
  }
  function renderNarrativeUI(){
    NARRATIVE_CHAPTERS.forEach((chs,i) => {
      const rail = document.getElementById('storyRail'+i);
      const nodes = document.querySelector('#profileStrip'+i+' .pf-nodes');
      if(!rail || !nodes) return;
      rail.innerHTML = chs.map((c,ci) => { const nm = chapterName(c); return `<button type="button" data-chapter="${ci}" title="${esc(nm)}"><span class="short">${esc(nm.slice(0,2))}</span></button>`; }).join('');
      nodes.innerHTML = chs.map((c,ci) => `<button type="button" class="profile-node" data-chapter="${ci}" style="left:${chs.length > 1 ? 4 + ci*(92/(chs.length-1)) : 50}%"><i></i><b>0${ci+1}</b></button>`).join('');
      rail.querySelectorAll('button').forEach(btn => btn.addEventListener('click', e => {
        e.stopPropagation();
        const ci = +btn.dataset.chapter;
        scrollSlice(i, ci);
        setNarrativeChapter(i, ci, true);
      }));
      nodes.querySelectorAll('button').forEach(btn => btn.addEventListener('click', e => {
        e.stopPropagation();
        const ci = +btn.dataset.chapter;
        scrollSlice(i, ci);
        setNarrativeChapter(i, ci, true);
      }));
      const card = document.getElementById('storyCard'+i);
      if(card){
        const b = card.querySelector('.story-3d');
        if(b) b.addEventListener('click', e => {
          e.stopPropagation();
          const ch = chs[Math.max(0,narrativeChapter[i])];
          activate3D(i, ch.model, b);
        });
      }
    });
    refreshNarrativeLabels();
  }
  function setNarrativeChapter(i, ci, fly=true){
    if(ci < 0 || ci >= (NARRATIVE_CHAPTERS[i]||[]).length) return;
    if(narrativeChapter[i] === ci) return;
    narrativeChapter[i] = ci;
    const ch = NARRATIVE_CHAPTERS[i][ci], site = SITES[ch.key];
    const rail = document.getElementById('storyRail'+i), card = document.getElementById('storyCard'+i);
    if(rail) rail.querySelectorAll('button').forEach((b,k) => b.classList.toggle('on', k === ci));
    const strip = document.getElementById('profileStrip'+i);
    if(strip){
      strip.querySelectorAll('.profile-node').forEach((b,k) => b.classList.toggle('on', k === ci));
      const ro = strip.querySelector('.pf-readout');
      if(ro && site) ro.textContent = localizedField(site, 'era');
    }
    if(card && site) updateNarrativeCard(i, ci, site, true);
    if(fly && maps[i] && site && !document.querySelector('.mapbox.three-on')){
      try{ maps[i].panTo(site.pos, {animate:true, duration:0.55}); }catch(e){}
    }
  }

  function sliceTitleHTML(s){
    const text = lang === 'en' ? s.en : s.cn;
    return text.split(' ').map(function(w,wi){
      const letters = [...w].map(function(ch,k){
        return '<span style="animation-delay:' + ((wi*(w.length+1)+k)*40) + 'ms">' + esc(ch) + '</span>';
      }).join('');
      return '<span class="wd">' + letters + '</span>';
    }).join(' ');
  }
  function refreshSliceTitles(){
    document.querySelectorAll('.sig .en').forEach((el,i) => { if(SLICES[i]) el.innerHTML = sliceTitleHTML(SLICES[i]); });
  }
  function buildSlices(){
    const wrap = document.getElementById('slices');
    // P0-1 · 叠合时刻：只放在「当下层」——上半是丹霞岩层（一亿多年），下半是脚下古道（两千年），一个画面垂直叠合
    const FOLD = `<div class="fold">
        <div class="fold-top"></div>
        <div class="fold-btm"><div class="fb-sky"></div>
          <svg viewBox="0 0 640 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <circle cx="528" cy="30" r="15" fill="rgba(255,208,150,.45)"/>
            <path d="M0 88 L110 76 L230 90 L350 74 L470 92 L580 78 L640 86 L640 120 L0 120 Z" fill="#7a4425" opacity=".75"/>
            <g fill="#1a0d06">
              <g transform="translate(90,56)"><path d="M0 16 q6 -11 12 0 q6 -11 12 0 l0 6 l-24 0 Z"/><path d="M4 21 l1.6 11 M9.5 21 l1.4 11 M14.5 21 l1.4 11 M19 21 l1.6 11" stroke="#1a0d06" stroke-width="1.7" fill="none"/><path d="M23 9 q8 -3 9 2 q0 4 -7 3 l-4 0 Z"/></g>
              <g transform="translate(210,62) scale(.9)"><path d="M0 16 q6 -11 12 0 q6 -11 12 0 l0 6 l-24 0 Z"/><path d="M4 21 l1.6 11 M9.5 21 l1.4 11 M14.5 21 l1.4 11 M19 21 l1.6 11" stroke="#1a0d06" stroke-width="1.7" fill="none"/><path d="M23 9 q8 -3 9 2 q0 4 -7 3 l-4 0 Z"/></g>
              <g transform="translate(320,58)"><path d="M0 16 q6 -11 12 0 q6 -11 12 0 l0 6 l-24 0 Z"/><path d="M4 21 l1.6 11 M9.5 21 l1.4 11 M14.5 21 l1.4 11 M19 21 l1.6 11" stroke="#1a0d06" stroke-width="1.7" fill="none"/><path d="M23 9 q8 -3 9 2 q0 4 -7 3 l-4 0 Z"/></g>
              <g transform="translate(452,64) scale(.85)"><path d="M0 16 q6 -11 12 0 q6 -11 12 0 l0 6 l-24 0 Z"/><path d="M4 21 l1.6 11 M9.5 21 l1.4 11 M14.5 21 l1.4 11 M19 21 l1.6 11" stroke="#1a0d06" stroke-width="1.7" fill="none"/><path d="M23 9 q8 -3 9 2 q0 4 -7 3 l-4 0 Z"/></g>
            </g>
            <path d="M0 106 L150 98 L320 108 L480 98 L640 106 L640 120 L0 120 Z" fill="#150a05"/>
          </svg>
        </div>
        <div class="fold-cap"><div class="fk" data-i18n="foldKicker"></div><div class="fl" data-i18n="foldLine"></div></div>
      </div>`;
    SLICES.forEach((s,i) => {
      wrap.insertAdjacentHTML('beforeend', `<div class="slice ${s.cls}" id="slice${i}">
        <div class="sig"><div class="en">${sliceTitleHTML(s)}</div><div class="cn" data-i18n="sliceCn${i}"></div><div class="bar"></div><div class="deck" data-slicedeck="${i}"></div></div>
        <div class="chap"><span data-i18n="chapter"></span> 0${i+1}</div>
        <div class="vtext" data-i18n="sliceVert${i}"></div>
        <div class="story-rail" id="storyRail${i}"></div>
        <div class="story-card" id="storyCard${i}"><div class="sc-kicker"></div><h4 class="sc-name"></h4><div class="sc-era"></div><p class="sc-desc"></p></div>
        <div class="profile-strip" id="profileStrip${i}"><div class="pf-head"><span data-i18n="profileSection"></span><b class="pf-readout"></b></div><svg viewBox="0 0 300 64" preserveAspectRatio="none" aria-hidden="true"><path class="pf-fill" d="M0 64 L0 48 C40 46 56 22 96 26 C132 30 146 56 186 50 C222 44 244 14 300 18 L300 64 Z"/><path class="pf-line" d="M0 48 C40 46 56 22 96 26 C132 30 146 56 186 50 C222 44 244 14 300 18"/></svg><div class="pf-nodes"></div></div>
        ${i===2?FOLD:''}
        <div class="mapbox"><div class="plinth" aria-hidden="true"></div><div class="map" id="map${i}"><div class="paper-wash" aria-hidden="true"></div></div><div class="strata-folds" aria-hidden="true"></div><div class="map-vignette" aria-hidden="true"></div><div class="map-glow" aria-hidden="true"></div><div class="v3-veil" data-v3close="${i}"></div><div class="view3d" id="view3d${i}" aria-hidden="true"><div class="v3-stage" id="v3stage${i}"></div><div class="v3-status" id="v3status${i}" hidden><i></i><span></span></div><div class="v3-head"><span class="vk" data-i18n="view3dKicker"></span><b id="v3title${i}"></b><span class="ve" id="v3en${i}"></span></div><div class="v3-hint" id="v3hint${i}"><i></i><span data-i18n="view3dHint"></span></div><button class="v3-close" data-v3close="${i}" type="button" data-i18n-aria="close3dAria"><i>×</i><span data-i18n="close3d"></span></button><button class="vi-fold" data-v3fold="${i}" type="button" data-i18n-aria="fold3dAria">‹</button><div class="v3-info" id="v3info${i}"><div class="vi-scroll"><div class="vi-kicker"><span class="vi-vp"></span><i class="vi-era-mark"></i><span class="vi-era"></span></div><h5 class="vi-name"></h5><div class="vi-coord"></div><p class="vi-desc"></p><button class="vi-expand" type="button"><span data-i18n="expand3d"></span><i>⌄</i></button><div class="vi-tags"></div><div class="vi-acts"><button class="vi-pass" type="button"><i></i><span></span></button><button class="vi-star" type="button"><i></i><span></span></button></div></div></div><div class="model-switch3d" id="modelSwitch${i}"></div></div><button class="mode3d" data-mode3d="${i}" type="button" data-i18n="mode3d"></button><div class="lightcast" aria-hidden="true"></div><div class="legend" id="legend${i}"></div><button class="legend-toggle" type="button" data-i18n-aria="legend"><i></i><span data-i18n="legend"></span></button><div class="coords" id="coords${i}"></div><div class="torch"></div><div class="strata-wipe" aria-hidden="true"></div><i class="creases" aria-hidden="true"></i><b class="pgseal pg${i}" aria-hidden="true" data-i18n="pgSeal${i}"></b><button class="citymark" data-citymark="${i}" data-i18n-aria="citymark${i}"><i class="cm-fig" aria-hidden="true"></i><span class="cm-name" data-i18n="citymark${i}"></span><span class="cm-k" data-i18n="citymarkK"></span></button><i class="compass" aria-hidden="true"><i class="c-needle"></i><b class="c-n">N</b></i>${i===2?'<i class="livedots" aria-hidden="true"><b></b><b></b><b></b></i>':''}<div class="mapframe"><i></i><i></i><i></i><i></i></div><div class="route-progress" id="routeProgress${i}"></div><div class="route-switch" data-route-slice="${i}">${i<2?'<button data-route="silk" data-i18n="routeSilk"></button>':'<button data-route="walk" data-i18n="routeWalk"></button>'}<button data-route="off" data-i18n="routeOff" class="on"></button></div>${i===2?`<div class="today-zhangye"><div class="today-toggle" data-today-toggle>${''}</div><div class="today-card"></div></div>`:''}<div class="time-probe" aria-hidden="true"><i></i></div></div>
      </div>`);
    });
    // 城市徽记：点地标直达该层代表站点的情报卡
    const CITYMARK_KEYS = ['0-0','1-2'];
    wrap.querySelectorAll('.citymark').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const i = +btn.dataset.citymark;
        const key = CITYMARK_KEYS[i];
        if(SITES[key]) openIntel(key, maps[i], true);
      });
    });
    // 手机端图例收起/展开：避免压住章节标题与地图
    wrap.querySelectorAll('.legend-toggle').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const sl = btn.closest('.slice');
        const rail = sl && sl.querySelector('.story-rail');
        if(rail) rail.classList.toggle('open');
      });
    });
    // 探索路线切换：丝路古道 / 城市漫步——高亮路线站点并显示打卡进度
    wrap.querySelectorAll('.route-switch').forEach(sw => {
      sw.querySelectorAll('button').forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        const si = +sw.dataset.routeSlice, route = b.dataset.route;
        sw.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
        setRoute(si, route);
      }));
    });
    const iaSw = document.getElementById('iaSwitch');
    if(iaSw) iaSw.querySelectorAll('button').forEach(b => b.addEventListener('click', e => {
      e.stopPropagation(); iaMode = b.dataset.ia; renderIA();
    }));
    renderIA();
    const today = wrap.querySelector('.today-zhangye');
    if(today) today.querySelector('.today-toggle').addEventListener('click', e => { e.stopPropagation(); today.classList.toggle('open'); });
    renderNarrativeUI();
    wrap.querySelectorAll('.story-rail').forEach((rail,i) => {
      const lg = document.getElementById('legend'+i);
      if(lg) rail.appendChild(lg);
    });
    requestAnimationFrame(() => playSlice(0));
  }
  // 对数压缩地层尺：三段高度比 55 / 30 / 15（时间越靠近当下被压得越窄）
  const TA_SEG = [[0,55],[55,30],[85,15]];
  function updateTimeAxis(i){
    const ax = document.getElementById('timeaxis'); if(!ax) return;
    const seg = TA_SEG[i] || TA_SEG[0];
    ax.style.setProperty('--ta-top', seg[0] + '%');
    ax.style.setProperty('--ta-h', seg[1] + '%');
  }
  function buildTimeAxis(){
    const axis = document.getElementById('timeaxis');
    const grow = [5.5,3,1.5];
    SLICES.forEach((s,i) => {
      // 目录化：刻度下显示该层可探索站点数（每层能走多少处，一眼可读）
      const stops = (GEO[MAP_KEYS[i]] && GEO[MAP_KEYS[i]].features || []).filter(f => f.properties.key && f.properties.kind !== 'route').length;
      axis.insertAdjacentHTML('beforeend', `<button type="button" class="tp ${i===0?'on':''}" data-i="${i}" style="--grow:${grow[i]}" aria-label="${esc(I18N[lang]['layer'+i] || s.cn)}"${i===0?' aria-current="true"':''}><i class="tp-m tp-m${i}" aria-hidden="true"></i><span class="tp-lab" data-i18n="axis${i}"></span><span class="tp-span">${stops} ${esc(I18N[lang].places||'places')}</span></button>`);
    });
    axis.insertAdjacentHTML('beforeend', '<i class="ta-sweep" aria-hidden="true"></i>');
    document.querySelectorAll('#timeaxis .tp').forEach(t => t.onclick = () => scrollSlice(+t.dataset.i));
    updateTimeAxis(0);
  }
  function buildTopics(){
    const p = document.getElementById('topicsPick'); if(!p) return;
    p.innerHTML = '';
    TOPICS.forEach((t,i) => p.insertAdjacentHTML('beforeend', `<button type="button" data-id="${t.id}" class="${i===0?'on':''}">${t[lang]}</button>`));
    p.querySelectorAll('button').forEach(s => s.onclick = () => {p.querySelectorAll('button').forEach(x => x.classList.remove('on')); s.classList.add('on');});
  }
  // 探险家档案卡 carousel + 第 IV 位「你」+ 圆点同步
  function imgLoadGuard(img){
    if(!img) return;
    const box = img.parentElement;
    const n = Number(img.dataset.retry || 0);
    if(n < 2){
      img.dataset.retry = String(n + 1);
      const base = (img.getAttribute('src') || '').split('?')[0];
      if(!base) return;
      setTimeout(() => {
        if(!img.isConnected) return;
        img.src = base + '?retry=' + (n + 1) + '_' + Date.now();
      }, 1200 * (n + 1));
      return;
    }
    if(box) box.classList.remove('has');
    img.remove();
  }
  function syncLoadedImages(scope){
    (scope || document).querySelectorAll('.hfig img, .ffig img').forEach(i => {
      if(i.complete && i.naturalWidth) i.parentElement.classList.add('has');
    });
  }
  let heroIndex = 0;
  function heroVal(v){ return (v && typeof v === 'object') ? v[lang] : v; }
  function heroListData(){
    const t = I18N[lang], list = visibleHeroes().slice();
    list.push({num:'IV', you:true, img:'img/hero-you.webp', ph:'Y', years:String(new Date().getFullYear()),
      name:t.youName, route:t.youRoute, desc:t.youDesc, know:null, quote:null});
    return list;
  }
  function buildHeroes(){
    const stage = document.getElementById('heroStage'), tabs = document.getElementById('heroTabs'); if(!stage || !tabs) return;
    const list = heroListData();
    if(heroIndex >= list.length) heroIndex = Math.max(0, list.length - 1);
    tabs.innerHTML = list.map((h,i)=>`<button type="button" role="tab" aria-selected="${i===heroIndex}" aria-controls="heroStage" tabindex="${i===heroIndex?'0':'-1'}" class="ht${i===heroIndex?' on':''}" onclick="heroSelect(${i})" onkeydown="heroTabKey(event,${i})"><span class="ht-num">${esc(h.num)}</span><span class="ht-name">${esc(heroVal(h.name))}</span></button>`).join('');
    const h = list[heroIndex], you = !!h.you, t = I18N[lang];
    const fig = `<div class="hfig"><span class="hfig-bg" style="background-image:url('${h.img}')"></span>
      <img src="${h.img}" alt="" loading="lazy" decoding="async" onload="this.parentElement.classList.add('has')" onerror="imgLoadGuard(this)">
      <span class="ph">${esc(h.ph)}</span><span class="hnum">${esc(h.num)}</span><span class="hdate">${esc(heroVal(h.years))}</span></div>`;
    const more = you ? '' : `<div class="hero-more-layer" onclick="event.stopPropagation()">
      <button type="button" class="hm-close" aria-label="close" onclick="toggleHero(this.closest('.hero').querySelector('.hexpand'))">×</button>
      ${h.quote?`<div class="hquote"><span>“${esc(heroVal(h.quote).t)}”</span><i>—— ${esc(heroVal(h.quote).s)}</i></div>`:''}
      ${h.know?`<div class="hknow"><b>${esc(t.knowT)}</b>${esc(heroVal(h.know))}</div>`:''}
    </div>`;
    const action = you ? 'openPassForm(this)' : `makePoster(${heroIndex}, this)`;
    stage.innerHTML = `<div class="hero hcard${you?' hyou':''}" role="button" tabindex="0" onclick="${action}" onkeydown="kf(event,()=>${action})">
      ${fig}
      <div class="hero-body">
        <div class="name">${esc(heroVal(h.name))}</div>
        <div class="hroute">${esc(heroVal(h.route))}</div>
        <div class="desc">${esc(heroVal(h.desc))}</div>
        ${you ? '' : `<button type="button" class="hexpand" onclick="event.stopPropagation();toggleHero(this)" aria-expanded="false">${esc(t.heroMore)}</button>`}
        <div class="hint">${esc(you ? t.youClaim : t.unlock)}</div>
      </div>
      ${more}
    </div>`;
    syncLoadedImages(stage);
  }
  function heroSelect(i){ heroIndex = i; buildHeroes(); }
  function heroTabKey(e,i){
    if(e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const n = heroListData().length, next = (i + (e.key === 'ArrowRight' ? 1 : -1) + n) % n;
    heroSelect(next);
    const t = document.querySelectorAll('#heroTabs .ht')[next]; if(t) t.focus();
  }
  // 驼队知识带
  function buildFacts(){
    const fb = document.getElementById('factsBand'); if(!fb) return;
    fb.innerHTML = FACTS.map(f => `<div class="fact"><div class="ffig">
      <img src="${f.img}" alt="" loading="lazy" onload="this.parentElement.classList.add('has')" onerror="imgLoadGuard(this)">
      <span class="ph">${esc(lang === 'en' ? (f.phEn || f.ph) : f.ph)}</span>
    </div><b>${esc(f.t[lang])}</b><span>${esc(f.d[lang])}</span></div>`).join('');
    syncLoadedImages(fb);
    buildFactsNav();
    fb.onscroll = updateFactsNav;
  }
  function factsIndex(){
    const fb = document.getElementById('factsBand'); if(!fb) return 0;
    const max = Math.max(0, fb.scrollWidth - fb.clientWidth);
    return max ? Math.min(FACTS.length - 1, Math.max(0, Math.round(fb.scrollLeft / max * (FACTS.length - 1)))) : 0;
  }
  function updateFactsNav(){
    const dots = document.getElementById('factsDots'), count = document.getElementById('factsCount'), fb = document.getElementById('factsBand');
    if(!dots || !fb) return;
    const max = Math.max(0, fb.scrollWidth - fb.clientWidth);
    const i = factsIndex();
    dots.querySelectorAll('button').forEach((b,n) => {
      b.classList.toggle('on', n === i);
      if(n === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    if(count) count.textContent = `${i + 1} / ${FACTS.length}`;
    const prev = document.getElementById('factsPrev'), next = document.getElementById('factsNext');
    if(prev) prev.classList.toggle('off', fb.scrollLeft <= 4);
    if(next) next.classList.toggle('off', fb.scrollLeft >= max - 4);
  }
  function stepFacts(dir){
    const fb = document.getElementById('factsBand'); if(!fb) return;
    const card = fb.querySelector('.fact'); if(!card) return;
    const gap = parseFloat(getComputedStyle(fb).columnGap || getComputedStyle(fb).gap) || 8;
    fb.scrollBy({ left: dir * (card.getBoundingClientRect().width + gap), behavior: 'smooth' });
  }
  function buildFactsNav(){
    const dots = document.getElementById('factsDots'); if(!dots) return;
    dots.innerHTML = FACTS.map((f,i) => `<button type="button" data-i="${i}" aria-label="${esc(I18N[lang].factsDot.replace('$1', i + 1).replace('$2', FACTS.length))}"></button>`).join('');
    dots.querySelectorAll('button').forEach(b => {
      b.onclick = () => {
        const fb = document.getElementById('factsBand'); if(!fb) return;
        const max = Math.max(0, fb.scrollWidth - fb.clientWidth);
        fb.scrollTo({ left: max * (+b.dataset.i) / Math.max(1, FACTS.length - 1), behavior: 'smooth' });
      };
    });
    updateFactsNav();
  }

  // ================= 语言 =================
  function updateNextPill(){
    const pill = document.getElementById('nextPill'); if(!pill) return;
    const s = document.getElementById('slices');
    const idx = s ? Math.min(SLICES.length - 1, Math.max(0, Math.round(s.scrollTop / Math.max(1, s.clientHeight)))) : 0;
    const L = I18N[lang];
    const lb = idx < SLICES.length - 1 ? L.nextLayer + ' · ' + L['layer' + (idx + 1)] + ' ↓' : L.backTop + ' ↑';
    if(pill.dataset.lb !== lb){ pill.dataset.lb = lb; pill.textContent = lb; }
  }
  function refreshRouteLabels(){
    document.querySelectorAll('.route-switch').forEach(sw => {
      const si = +sw.dataset.routeSlice, active = sw.querySelector('button.on');
      setRoute(si, active ? active.dataset.route : 'off');
    });
  }
  function refreshSitePinLabels(){
    document.querySelectorAll('.site-pin[data-key]').forEach(pin => {
      const label = sitePinLabel(pin.dataset.key);
      const icon = sitePinIcon(pin.dataset.key);
      let el = pin.querySelector('.pin-label');
      if(!label){ if(el) el.remove(); return; }
      if(!el){ el = document.createElement('i'); pin.appendChild(el); }
      el.className = 'pin-label' + (pin.classList.contains('sm') ? ' sm' : '') + (icon ? ' has-icon' : '');
      el.dataset.label = label;
      el.dataset.icon = icon || '';
      if(icon) el.style.setProperty('--pin-label-ico', `url('${icon}')`);
      else el.style.removeProperty('--pin-label-ico');
    });
  }
  function refreshModelPinLabels(){
    const pins = [].concat(...Object.values(MODEL_MAP_PINS));
    document.querySelectorAll('.model-pin[data-model-id]').forEach(el => {
      const p = pins.find(x => x.id === el.dataset.modelId); if(!p) return;
      const label = modelPinLabel(p), b = el.querySelector('b'), wrap = el.closest('.leaflet-marker-icon');
      if(b){
        b.textContent = label;
        const ph = el.querySelector('.ph');
        const icon = ph && el.closest('.slice.now') ? getComputedStyle(ph).backgroundImage : '';
        b.classList.toggle('has-icon', !!icon && icon !== 'none');
        if(icon && icon !== 'none') b.style.setProperty('--model-label-ico', icon);
        else b.style.removeProperty('--model-label-ico');
      }
      if(wrap){ wrap.title = label + ' 3D'; wrap.setAttribute('aria-label', label + ' 3D'); }
    });
  }
  function refreshV3Status(){
    Object.keys(v3StatusState).forEach(k => setV3Status(+k, v3StatusState[k].key, v3StatusState[k].isErr));
  }
  function refreshLanguageDynamic(){
    refreshNarrativeLabels();
    refreshSliceTitles();
    if(intelKey) openIntel(intelKey, null, false);
    refreshCorridorLabels();
    updateNextPill();
    try{ startMlq(); }catch(e){}
    refreshSitePinLabels();
    refreshModelPinLabels();
    refreshRouteLabels();
    refreshV3Status();
    renderIA();
    refreshMyPass();
    document.querySelectorAll('.model-switch3d').forEach((sw,i) => { const meta = v3CurrentMeta[i]; if(meta) build3DSwitch(i, meta.id); });
    document.querySelectorAll('[data-mode3d]').forEach(btn => {
      const box = btn.closest('.mapbox');
      btn.textContent = (box && box.classList.contains('three-on')) ? I18N[lang].mode3dFlat : I18N[lang].mode3d;
    });
  }
  function setLang(l){
    lang = l;
    document.querySelectorAll('.lang-toggle button').forEach(s => s.classList.toggle('on', s.dataset.lang === l));
    localize(document);
    document.title = I18N[l].pageTitle || document.title;
    renderTodayCard();
    syncMoreBtns();
    labelObjs.forEach(o => {
      const content = nowLabelContent(o.name, l, o.iconKey);
      if(o.layer && typeof o.layer.setContent === 'function' && typeof o.layer.getContent === 'function') o.layer.setContent(content);
      else if(o.layer && typeof o.layer.setTooltipContent === 'function') o.layer.setTooltipContent(content);
    });
    MAP_KEYS.forEach((k,i) => buildLegend(i));
    // P0 · 换语言时同步时间轴按钮与地图控件组的 aria-label
    document.querySelectorAll('#timeaxis .tp').forEach((t,i) => {
      t.setAttribute('aria-label', I18N[l]['layer'+i]);
      const sp = t.querySelector('.tp-span');
      if(sp){ const stops = (GEO[MAP_KEYS[i]] && GEO[MAP_KEYS[i]].features || []).filter(f => f.properties.key && f.properties.kind !== 'route').length; sp.textContent = stops + ' ' + I18N[l].places; }
    });
    document.querySelectorAll('.mapctl .mc-btn').forEach(b => {
      const lbl = {in:'zoomIn', out:'zoomOut', reset:'resetView'}[b.dataset.act];
      if(lbl) b.setAttribute('aria-label', I18N[l][lbl]);
    });
    refreshIntel();
    try{ refreshV3Info(); }catch(e){}
    refreshLanguageDynamic();
    const lt = document.getElementById('logToast');
    if(lt){
      document.querySelector('.logtoast .lt-go').textContent = I18N[l].goJournal;
      if(lt.classList.contains('show') && window.__ltKey) showLogToast(window.__ltKey, loadCleared().length);
    }
    renderWall(); renderDecode(); buildSignPick(); updateCounter(); renderClearedBox(); renderDecodesBox(); buildHeroes(); buildFacts();
    renderFpBadge(); buildTopics(); buildWallFilter();
    // 施工指令 6：弹层开着时随语言重渲染（只增不改）
    if(document.getElementById('wallMask')?.classList.contains('show')) renderCollectorWall();
    if(document.getElementById('journalMask')?.classList.contains('show')) renderJournal();
    document.querySelectorAll('[data-slicedeck]').forEach(el => el.textContent = SLICES[+el.dataset.slicedeck].deck[l]);
    const ts = document.getElementById('slices');
    if(ts){ const tt = ts.scrollHeight - ts.clientHeight; const tr = document.getElementById('tReadout'); if(tr) tr.textContent = timeReadout(tt > 0 ? ts.scrollTop/tt : 0); }
    const box = document.getElementById('posterBox');
    if(box.dataset.mypass !== undefined){ makeMyPoster(); }
    else if(box.dataset.open !== undefined){ makePoster(+box.dataset.open); }
    const sp = document.getElementById('samplePoster');
    if(sp && sp.dataset.open !== undefined && document.getElementById('sampleSheet').classList.contains('show')) makePoster(+sp.dataset.open);
    try{ localStorage.setItem('zy_lang', l); }catch(e){}
    setTimeout(() => { try{ maps.forEach(deoverlapPins); }catch(e){} }, 80);
  }

  // ================= 启动页山景景深视差（远→近差速漂移） =================
  function initSplashParallax(){
    if(!matchMedia('(pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const depth = {m1:8, m2:14, m3:22, m4:34};
    const stars = document.querySelector('.splash-stars');
    let armed = false;
    // 山体入场动画（fill forwards）结束后才接管 transform
    setTimeout(() => {
      document.querySelectorAll('.s-mtn').forEach(m => { m.style.animation = 'none'; m.style.opacity = 1; });
      armed = true;
    }, 2300);
    document.getElementById('splash').addEventListener('mousemove', e => {
      if(!armed) return;
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      document.querySelectorAll('.s-mtn').forEach(m => {
        const cls = [...m.classList].find(c => /^m[1-4]$/.test(c));
        const d = depth[cls] || 12;
        m.style.transform = `translate(${(-x*d).toFixed(1)}px, ${(-y*d*.3).toFixed(1)}px)`;
      });
      // 星空是远景，反向轻移（比最远山还慢）
      if(stars) stars.style.transform = `translate(${(x*5).toFixed(1)}px, ${(y*2.5).toFixed(1)}px)`;
    });
  }

  // ================= 页面切换（翻书式 · 方向感知） =================
  const PAGE_ORDER = ['splash','timeline','story','wall','decode']; // C2：文牒 → 故事墙 = 前进方向
  function show(id){
    const prev = document.querySelector('.page.active');
    const next = document.getElementById(id);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // 首访引导统一由四步任务条给出，不再叠加一次性手势提示（避免多套指令竞争）
    // 去往更早的章节 = 回翻（从右侧翻入）；否则 = 前进（从左侧翻入）
    const back = !!(prev && prev !== next && PAGE_ORDER.indexOf(id) < PAGE_ORDER.indexOf(prev.id));
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active','leaving','flip-in','back'));
    if(prev && prev !== next && !reduce){
      prev.classList.add('leaving');
      if(back) prev.classList.add('back');
      setTimeout(() => prev.classList.remove('leaving','back'), 600);
    }
    next.classList.add('active');
    document.body.classList.toggle('page-timeline', id === 'timeline');
    if(prev && prev.id === 'timeline' && tour.on) stopTour(); // 离开时间轴页即收导览
    // P1 · 深链路由：页面状态写入 URL hash（replaceState 不刷历史，后退由 hashchange 接管）
    try{ if(location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id); }catch(e){}
    if(id === 'timeline'){ ensureMaps(); playSlice(current); }
    if(id === 'story'){ renderSeals(); }
    if(prev !== next && !reduce){
      next.classList.add('flip-in');
      if(back) next.classList.add('back');
      setTimeout(() => next.classList.remove('flip-in','back'), 800);
    }
    const navKey = id === 'wall' ? 'story' : id; // C2：故事墙是文牒分支，沿用「通关文牒」高亮
    document.querySelectorAll('.nav button').forEach(d => { d.classList.toggle('active', d.dataset.page === navKey); if(d.dataset.page === navKey) d.setAttribute('aria-current','page'); else d.removeAttribute('aria-current'); });
    if(id === 'timeline'){
      setTimeout(() => maps.forEach(settleMap), 80);
      setTimeout(() => maps.forEach(settleMap), 840);
    }
  }
  function enter(e){
    if(e && e.preventDefault) e.preventDefault();
    show('timeline'); // 封面进入按钮直达时间切片地图；通关文牒从底部导航 / 顶栏 ★ 徽章进入
  }
  // P4 · 动线简化：启动页任意轻触即跳过三幕动画直达入口（保留仪式感，去掉强制等待）
  document.getElementById('splash').addEventListener('click', e => {
    if(e.target.closest('.splash-more-btn') || e.target.closest('.splash-more')) return;
    if(!e.target.closest('.enter')) enter(e);
  });

  // ================= 旅行者（C 轮：删身份选择器——一进站就是文牒页，印数即称号） =================
  function renderIdentity(){
    const el = document.getElementById('rankLine');
    const rk = sealRank(sealCount());
    if(el) el.innerHTML = `<b>${esc(rk[lang])}</b> · ${sealCount()} ${esc(I18N[lang].sealsWord)}`;
  }
  // 理论落地：地方感五步（印象 / 感知 / 依赖 / 依恋 / 认同）显性化
  const PATH_STEP_KEYS = ['pathStep0','pathStep1','pathStep2','pathStep3','pathStep4'];
  const PATH_NAME_KEYS = ['pathName0','pathName1','pathName2','pathName3','pathName4'];
  function fiveStepStates(){
    let perceived = false, exited = false;
    try{
      perceived = localStorage.getItem('zy_perceived') === '1';
      exited = localStorage.getItem('zy_exit_seen') === '1';
    }catch(e){}
    const box = document.getElementById('posterBox');
    const passportMade = !!(box && (box.dataset.mypass !== undefined || box.dataset.open !== undefined));
    return [true, perceived, loadCleared().length > 0, loadStories().length > 0, exited || passportMade];
  }
  function renderFiveSteps(){
    const box = document.getElementById('pathSteps'); if(!box) return;
    const states = fiveStepStates();
    box.innerHTML = states.map((done, i) => `<div class="pt-step${done ? ' done' : ''}" aria-label="${esc(I18N[lang][PATH_STEP_KEYS[i]])}"><span class="pt-node" aria-hidden="true">${done ? '✓' : ''}</span><span class="pt-label" data-i18n="${PATH_STEP_KEYS[i]}"></span></div>`).join('');
    localize(box);
    let step = 1;
    states.forEach((done, i) => { if(done) step = i + 1; });
    const p = document.getElementById('pathProgress');
    if(p) p.textContent = I18N[lang].pathProgress.replace('$1', step).replace('$2', I18N[lang][PATH_NAME_KEYS[step - 1]]);
  }

  // P0-1 · 时间碎片：已通关观测点直接映射为三层碎片格，不新增存储
  function shardGroups(){
    return MAP_KEYS.map(layer => (GEO[layer] && GEO[layer].features || [])
      .filter(f => f.properties && f.properties.key && f.properties.pos && f.properties.bookmark !== false)
      .map(f => ({key:f.properties.key, name:f.properties.name ? f.properties.name[lang] : f.properties.key})));
  }
  function renderShards(){
    const wrap = document.getElementById('shardCells'); if(!wrap) return;
    const cleared = loadCleared();
    const groups = shardGroups();
    let total = 0, got = 0, complete = 0;
    wrap.innerHTML = groups.map((items, i) => {
      const lit = items.filter(x => cleared.indexOf(x.key) >= 0).length;
      total += items.length; got += lit;
      const full = items.length > 0 && lit === items.length;
      if(full) complete++;
      return `<div class="sh-row${full ? ' complete' : ''}"><span class="sh-label" data-i18n="shardLayer${i}"></span><span class="sh-cells">${items.map(x => `<i class="sh-cell${cleared.indexOf(x.key) >= 0 ? ' on' : ''}" title="${esc(x.name)}"></i>`).join('')}</span><span class="sh-msg" data-i18n="shardComplete${i}"></span></div>`;
    }).join('');
    localize(wrap);
    const c = document.getElementById('shardCount');
    if(c) c.textContent = I18N[lang].shardCount.replace('$1', got).replace('$2', total);
    const all = document.getElementById('shardAll');
    if(all) all.classList.toggle('show', complete === groups.length && groups.length > 0);
  }

  // P0-2 · 隐藏时间裂缝：坐标不渲染、不提示，仅在移动结束或点击附近时触发
  const FISSURES = [
    {id:'geo-a', layer:0, pos:[38.99,100.12], text:'fissureGeo0'},
    {id:'geo-b', layer:0, pos:[38.95,99.95], text:'fissureGeo1'},
    {id:'civ-a', layer:1, pos:[38.55,99.75], text:'fissureCiv0'},
    {id:'civ-b', layer:1, pos:[38.96,100.49], text:'fissureCiv1'},
    {id:'now-a', layer:2, pos:[38.97,100.47], text:'fissureNow0'},
    {id:'now-b', layer:2, pos:[38.99,100.45], text:'fissureNow1'}
  ];
  function loadFissures(){
    try{ const a = JSON.parse(localStorage.getItem('zy_fissures') || '[]'); return Array.isArray(a) ? a : []; }catch(e){ return []; }
  }
  function saveFissure(id, found){
    if(found.indexOf(id) < 0) found.push(id);
    try{ localStorage.setItem('zy_fissures', JSON.stringify(found)); }catch(e){}
  }
  function renderFissureCount(){
    const el = document.getElementById('fissureCount'); if(!el) return;
    el.textContent = I18N[lang].fissureFound.replace('$1', loadFissures().length).replace('$2', FISSURES.length);
  }
  let fissureTimer = null;
  function showFissureToast(textKey){
    const box = document.getElementById('fissureToast'), txt = document.getElementById('fissureText');
    if(!box || !txt) return;
    txt.textContent = I18N[lang][textKey] || '';
    box.classList.add('show');
    clearTimeout(fissureTimer);
    fissureTimer = setTimeout(() => box.classList.remove('show'), 4200);
  }
  function checkFissures(layerIdx, latlng, containerPoint, viaClick){
    const m = maps[layerIdx]; if(!m || !containerPoint) return;
    const found = loadFissures();
    for(const f of FISSURES){
      if(f.layer !== layerIdx || found.indexOf(f.id) >= 0) continue;
      const p = m.latLngToContainerPoint(L.latLng(f.pos[0], f.pos[1]));
      if(p.distanceTo(containerPoint) <= (viaClick ? 72 : 88)){
        saveFissure(f.id, found);
        showFissureToast(f.text);
        renderFissureCount();
        break;
      }
    }
  }
  function activateSlice(i, chapter){
    if(i < 0 || i >= SLICES.length) return;
    current = i;
    if(document.body) document.body.dataset.era = SLICES[i].cls;
    const s = document.getElementById('slices');
    document.querySelectorAll('.slice').forEach((sl,k) => sl.classList.toggle('on', k === i));
    document.querySelectorAll('#timeaxis .tp').forEach((t,k) => {
      t.classList.toggle('on', k === i);
      if(k === i) t.setAttribute('aria-current','true'); else t.removeAttribute('aria-current');
    });
    updateTimeAxis(i);
    closeIntel(true);
    playSlice(i);
    const sp = SLICES.length > 1 ? i / (SLICES.length - 1) : 0;
    const tP = document.getElementById('timePos');
    if(tP) tP.style.setProperty('--p', sp.toFixed(4));
    const rd = document.getElementById('tReadout');
    if(rd) rd.textContent = timeReadout(sp);
    document.querySelectorAll('.slice').forEach(sl => {
      const probe = sl.querySelector('.time-probe');
      if(probe) probe.style.setProperty('--probe', sp.toFixed(4));
    });
    const hint = document.getElementById('scrollHint');
    if(hint) hint.classList.add('gone');
    const pill = document.getElementById('nextPill');
    if(pill){
      const L = I18N[lang];
      const lb = i < SLICES.length - 1 ? L.nextLayer + ' · ' + L['layer' + (i + 1)] : L.backTop;
      if(pill.dataset.lb !== lb){ pill.dataset.lb = lb; pill.textContent = lb; }
    }
    const cc = (NARRATIVE_CHAPTERS[i] || []).length;
    if(cc){
      const ci = Number.isFinite(chapter) ? chapter : Math.max(0, narrativeChapter[i] || 0);
      if(narrativeChapter[i] === ci) narrativeChapter[i] = -1;
      setNarrativeChapter(i, ci, false);
    }
    requestAnimationFrame(() => { try{ settleMap(maps[i]); }catch(e){} });
  }
  function scrollSlice(i, chapter){ activateSlice(i, chapter); }
  // 时间读数：三层滚动区间是 0 → 0.5 → 1，分别锚定 一亿多年前 / 2 千年前 / 此刻
  function timeReadout(p){
    if(p >= .995) return lang === 'zh' ? '此刻 NOW' : 'NOW';
    let years;
    if(p < .5) years = Math.pow(10, 8.301 + (3.301 - 8.301) * (p / .5));
    else years = 2000 * (1 - (p - .5) / .5);
    const nf = new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {maximumFractionDigits:1});
    if(years >= 1e8) return lang === 'zh' ? nf.format(years/1e8) + ' 亿年前' : nf.format(years/1e6) + ' Ma';
    if(years >= 1e4) return lang === 'zh' ? nf.format(years/1e4) + ' 万年前' : nf.format(years/1e3) + ' ka';
    if(years >= 1e3) return lang === 'zh' ? nf.format(years/1e3) + ' 千年前' : nf.format(years/1e3) + ' ka';
    return lang === 'zh' ? nf.format(Math.round(years)) + ' 年前' : nf.format(Math.round(years)) + ' yrs ago';
  }

  // ================= P1-V2 · 走廊自动导览（讲解员模式） =================
  // 看不懂动线的外国游客：一个 ▶ 按钮按章节顺序飞行 + 弹情报卡，走完一条走廊就懂了产品
  let tour = {on:false, timer:null, i:-1, list:[]};
  function buildTourList(){
    tour.list = [];
    MAP_KEYS.forEach((k,si) => {
      GEO[k].features.forEach(f => {
        const p = f.properties;
        if(p.key && p.pos) tour.list.push({key:p.key, slice:si});
      });
    });
  }
  function setTourBtn(){
    const b = document.getElementById('tourBtn'); if(!b) return;
    b.classList.toggle('on', tour.on);
    b.setAttribute('aria-pressed', String(tour.on));
    b.textContent = tour.on ? I18N[lang].tourStop : I18N[lang].tourStart;
  }
  function startTour(){
    if(tour.on){ stopTour(); return; }
    if(!tour.list.length) buildTourList();
    if(!tour.list.length) return;
    tour.on = true; tour.i = -1;
    setTourBtn();
    const bar = document.getElementById('tourBar'); if(bar) bar.classList.add('show');
    nextTourStop();
  }
  function stopTour(){
    tour.on = false; clearTimeout(tour.timer); tour.i = -1;
    setTourBtn();
    const bar = document.getElementById('tourBar'); if(bar) bar.classList.remove('show');
    closeIntel(true);
  }
  function renderTourBar(si){
    const bar = document.getElementById('tourBar');
    if(bar) bar.innerHTML = `<b>${esc(SLICES[si][lang === 'en' ? 'en' : 'cn'])}</b><span>${tour.i + 1} / ${tour.list.length}</span><i>${esc(SLICES[si].deck[lang])}</i>`;
  }
  function nextTourStop(){
    if(!tour.on) return;
    tour.i++;
    const step = tour.list[tour.i];
    if(!step){ stopTour(); return; }
    const si = step.slice;
    renderTourBar(si);
    if(si !== current){
      scrollSlice(si); // 切片滚动会自动 closeIntel(true)，不冲击导览
      tour.timer = setTimeout(flyTourStop, 1500);
    } else flyTourStop();
  }
  function flyTourStop(){
    if(!tour.on) return;
    const step = tour.list[tour.i];
    if(!step){ stopTour(); return; }
    const s = SITES[step.key];
    if(!s || !s.pos){ nextTourStop(); return; }
    const m = maps[step.slice];
    if(m) m.panTo(s.pos, {animate:true, duration:0.55});
    liftPin(step.key, true);
    tour.timer = setTimeout(() => {
      if(!tour.on) return;
      openIntel(step.key, m, false); // 已手动飞行，不再二次 flyTo
      liftPin(step.key, false);
      tour.timer = setTimeout(nextTourStop, 3600);
    }, 1500);
  }

  // ================= 地图（GeoJSON + Leaflet） =================
  // 立体地形：Esri World_Imagery 卫星影像 + World_Hillshade 高程晕渲（灰度明暗让山脊沟谷立起来）
  const SHADE_TILE = 'https://server.arcgisonline.com/ArcGIS/rest/services/Elevation/World_Hillshade/MapServer/tile/{z}/{y}/{x}';
  const MAP_META = [
    {tile:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attr:'Esri', opacity:.46, center:[38.95,100.33], zoom:8},
    {tile:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attr:'Esri', opacity:.46, center:[39.1,100.0], zoom:7},
    {tile:'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attr:'Esri', opacity:.46, center:[38.9,100.26], zoom:10}
  ];
  const MAP_KEYS = ['geo','civ','now'];
  let SITES = {};
  // 三层共用固定视野：切换只换点位/叙事，地图背景不再缩放平移
  let GLOBAL_HOME = null;
  function globalHome(){
    if(GLOBAL_HOME) return GLOBAL_HOME;
    const pts = [];
    Object.values(GEO).forEach(fc => (fc.features||[]).forEach(f => {
      if(f.properties && f.properties.pos) pts.push(f.properties.pos);
    }));
    const bounds = pts.length > 1 ? L.latLngBounds(pts.map(p => [p[0], p[1]])) : null;
    GLOBAL_HOME = {center:bounds ? bounds.getCenter() : [SCHEMATIC.lat, SCHEMATIC.lng], zoom:SCHEMATIC.zoom, bounds};
    return GLOBAL_HOME;
  }
  function homeView(){ return globalHome(); }
  function homePadding(){ return window.innerWidth < 560 ? [46,20] : [36,36]; }
  // 隐藏容器初始化后首次获得尺寸时，invalidateSize 会把中心漂走；这里在尺寸落定后强制回到首页站点
  function settleMap(m){
    if(!m) return;
    const box = m.getContainer();
    m.invalidateSize({pan:false});
    if(!m.__homeApplied && m.__home && box.clientWidth && box.clientHeight){
      if(m.__home.bounds) m.fitBounds(m.__home.bounds, {padding:homePadding(), animate:false});
      else m.setView(m.__home.center, m.__home.zoom, {animate:false});
      m.__homeApplied = true;
    }
    requestAnimationFrame(() => { try{ deoverlapPins(m); }catch(e){} });
  }
  function pinVisualRect(el){
    const r = el.getBoundingClientRect();
    let left=r.left, right=r.right, top=r.top, bottom=r.bottom;
    const lab = el.querySelector('.pin-label, b');
    if(lab && +getComputedStyle(lab).opacity > .05){
      const lr = lab.getBoundingClientRect();
      left=Math.min(left,lr.left); right=Math.max(right,lr.right);
      top=Math.min(top,lr.top); bottom=Math.max(bottom,lr.bottom);
    }
    return {left,right,top,bottom};
  }
  // 屏幕空间避让：地图标注的地理坐标不变，只在低缩放下微调图钉显示位置，避免图标与标签互相覆盖
  function deoverlapPins(m){
    if(!m || !m.getContainer) return;
    const host = m.getContainer();
    if(!host.clientWidth || !host.clientHeight) return;
    const box = host.getBoundingClientRect();
    const icons = [].slice.call(host.querySelectorAll('.leaflet-marker-icon')).filter(el => {
      const inner = el.querySelector('.site-pin, .model-pin');
      return inner && getComputedStyle(el).display !== 'none';
    });
    if(!icons.length) return;
    icons.forEach(el => { el.style.marginLeft='0px'; el.style.marginTop='0px'; });
    const items = icons.map(el => {
      const v = pinVisualRect(el);
      return {el, x:v.left, y:v.top, w:v.right-v.left, h:v.bottom-v.top, ox:0, oy:0};
    });
    const pad = 10;
    items.sort((a,b) => (a.y+a.h/2)-(b.y+b.h/2) || (a.x+a.w/2)-(b.x+b.w/2));
    const placed = [];
    items.forEach(r => {
      const stepX = r.w + pad, stepY = r.h + pad;
      let found = false;
      for(let ring=0; ring<=14 && !found; ring++){
        for(let dx=-ring; dx<=ring && !found; dx++) for(let dy=-ring; dy<=ring && !found; dy++){
          if(Math.max(Math.abs(dx),Math.abs(dy)) !== ring) continue;
          const nx = r.x + dx*stepX, ny = r.y + dy*stepY;
          if(nx < box.left+4 || ny < box.top+4 || nx+r.w > box.right-4 || ny+r.h > box.bottom-4) continue;
          let ok = true;
          for(let k=0;k<placed.length;k++){
            const p = placed[k];
            const ix = Math.min(nx+r.w,p.x+p.w)-Math.max(nx,p.x);
            const iy = Math.min(ny+r.h,p.y+p.h)-Math.max(ny,p.y);
            if(ix > -1 && iy > -1){ ok=false; break; }
          }
          if(ok){ r.ox=dx*stepX; r.oy=dy*stepY; r.x=nx; r.y=ny; found=true; }
        }
      }
      if(!found){ r.ox=0; r.oy=0; }
      placed.push(r);
    });
    items.forEach(r => {
      r.el.style.marginLeft = Math.round(r.ox)+'px';
      r.el.style.marginTop = Math.round(r.oy)+'px';
    });
    if(!m.__zyDoublePass){
      m.__zyDoublePass = true;
      setTimeout(() => {
        try{ deoverlapPins(m); }catch(e){}
        finally{ m.__zyDoublePass = false; }
      }, 320);
    }
  }
  window.addEventListener('resize', () => {
    clearTimeout(window.__zyDeoverlapT);
    window.__zyDeoverlapT = setTimeout(() => { try{ maps.forEach(deoverlapPins); }catch(e){} }, 120);
  });

  function pulseIcon(){return L.divIcon({className:'pulse-marker', html:'<span class="pulse-dot"></span><span class="pulse-ring"></span>', iconSize:[16,16], iconAnchor:[8,8]});}
  // ================= 河西走廊大势层（一带一路叙事：张掖 = 走廊此站） =================
  const CORRIDOR = {
    geo:{color:'#9a6a4f', label:{zh:'祁连山北麓 · 走廊沉降带',en:'Qilian foothills · corridor trough'},
      line:[[38.72,99.5],[38.68,100.1],[38.52,100.7],[38.5,101.1]], cities:[]},
    civ:{color:'#e0a84f', label:{zh:'河西走廊 · 丝路主线',en:'Hexi Corridor · Silk Road trunk'},
      line:[[34.34,108.94],[36.06,103.82],[37.93,102.63],[38.93,100.45],[39.73,98.49],[40.14,94.66]],
      cities:[{p:[34.34,108.94],n:{zh:'长安',en:"Chang'an"}},{p:[36.06,103.82],n:{zh:'兰州',en:'Lanzhou'}},
        {p:[37.93,102.63],n:{zh:'武威',en:'Wuwei'}},{p:[38.93,100.45],n:{zh:'张掖',en:'Zhangye'},here:true},
        {p:[39.73,98.49],n:{zh:'酒泉',en:'Jiuquan'}},{p:[40.14,94.66],n:{zh:'敦煌',en:'Dunhuang'}}]},
    now:{color:'#3a7d5c', label:{zh:'当代丝路',en:'The road today'},
      line:[], cities:[{p:[36.06,103.82],n:{zh:'兰州',en:'Lanzhou'}},{p:[38.9,100.42],n:{zh:'张掖西站',en:'Zhangye West Station'},here:true},
        {p:[39.73,98.49],n:{zh:'酒泉南站',en:'Jiuquan South Station'}},{p:[41.2,93.5],n:{zh:'哈密',en:'Hami'}},{p:[43.79,87.6],n:{zh:'乌鲁木齐',en:'Ürümqi'}}]}
  };
  const CORRIDOR_LABELS = [];
  function renderCorridor(m, key){
    const c = CORRIDOR[key]; if(!c) return;
    if(c.line.length){
      const trunk = L.polyline(c.line, {color:c.color, weight:2.2, opacity:.62, dashArray:'5,7'}).addTo(m);
      trunk.bindTooltip(c.label[lang], {sticky:true, direction:'top', className:'map-label cor-city', opacity:1});
      CORRIDOR_LABELS.push(() => trunk.setTooltipContent(c.label[lang]));
      L.polyline(c.line, {color:c.color, weight:1.2, opacity:.2, interactive:false}).addTo(m);
    }
    c.cities.forEach(ct => {
      if(ct.here){
        const hereDir = key === 'now' ? 'top' : 'left';
        const hereOffset = key === 'now' ? [0,-18] : [-12,-14];
        const here = L.marker(ct.p, {icon:L.divIcon({className:'pin-wrap', html:'<span class="cor-here-pin"></span>', iconSize:[18,18], iconAnchor:[9,9]}), interactive:false}).addTo(m);
        here.bindTooltip(ct.n[lang] + ' · ' + I18N[lang].corridorHere, {permanent:true, direction:hereDir, className:'map-label cor-here', offset:hereOffset, opacity:1});
        CORRIDOR_LABELS.push(() => here.setTooltipContent(ct.n[lang] + ' · ' + I18N[lang].corridorHere));
      } else {
        L.marker(ct.p, {icon:L.divIcon({className:'pin-wrap', html:'<span class="cor-node"></span>', iconSize:[12,12], iconAnchor:[6,6]}), interactive:false}).addTo(m);
        const ctTip = L.tooltip({permanent:true, direction:'top', className:'map-label cor-city', offset:[0,-5]}).setContent(ct.n[lang]).setLatLng(ct.p).addTo(m);
        CORRIDOR_LABELS.push(() => ctTip.setContent(ct.n[lang]));
      }
    });
  }
  function refreshCorridorLabels(){ CORRIDOR_LABELS.forEach(fn => { try{ fn(); }catch(e){} }); }
  // 景点实景图（AI 生成，按主题映射 18 景点）
  const SITE_IMG = {
    '0-0':'assets/sites/site-colorful.webp','0-1':'assets/sites/site-canyon.webp','0-2':'assets/sites/site-canyon.webp',
    '0-3':'assets/sites/site-alien.webp','0-4':'assets/sites/site-snow.webp','0-5':'assets/generated_illustrations/ref_shandan.webp',
    '1-0':'assets/sites/site-grotto.webp','1-1':'assets/sites/site-ruins.webp','1-2':'assets/sites/site-temple.webp',
    '1-3':'assets/sites/site-grotto.webp','1-4':'assets/sites/site-grotto.webp','1-5':'assets/sites/site-ruins.webp',
    '2-3':'assets/sites/site-street.webp','2-4':'assets/generated_illustrations/ref_heihe.webp','2-5':'assets/sites/site-colorful.webp',
    // 补点（沿用主题相近的现成实景，不新增素材，保证 28 站点图钉语言统一）
    '0-6':'assets/generated_illustrations/ref_shandan.webp','0-7':'assets/generated_illustrations/ref_heihe.webp',
    '1-6':'assets/sites/site-canyon.webp','1-7':'assets/sites/site-grotto.webp','1-8':'assets/sites/site-street.webp',
    '1-9':'assets/sites/site-ruins.webp','1-10':'assets/generated_illustrations/ref_shandan.webp',
    '2-6':'assets/sites/site-colorful.webp','2-7':'assets/generated_illustrations/ref_heihe.webp','2-8':'assets/sites/site-street.webp',
    '2-9':'assets/ui/illustrations/museum_3x2.webp',
    '2-10':'assets/ui/illustrations/wanshou_3x2.webp',
    '2-11':'assets/ui/illustrations/mingqing_3x2.webp',
    '2-12':'assets/ui/illustrations/ganzhoualley_3x2.webp',
    '2-13':'assets/ui/illustrations/xilai_3x2.webp',
  };
  SITE_IMG['3d-shenlu'] = SITE_IMG['0-5'];
  const NOW_ICONS = {
    '2-3':'assets/ui/illustrations/ganzhou_3x2.webp',
    '2-4':'assets/ui/illustrations/wetland_3x2.webp',
    '2-5':'assets/ui/illustrations/danxiakou_3x2.webp',
    '2-6':'assets/ui/illustrations/desert_3x2.webp',
    '2-7':'assets/ui/illustrations/lushuiwan_3x2.webp',
    '2-9':'assets/ui/illustrations/museum_3x2.webp',
    '2-10':'assets/ui/illustrations/wanshou_3x2.webp',
    '2-11':'assets/ui/illustrations/mingqing_3x2.webp',
    '2-12':'assets/ui/illustrations/ganzhoualley_3x2.webp',
    '2-13':'assets/ui/illustrations/xilai_3x2.webp'
  };
  function nowLabelContent(name, l, key){
    const src = key && NOW_ICONS[key];
    return src
      ? `<span class="tip-ico" style="background-image:url('${src}')"></span><span>${esc(name[l])}</span>`
      : name[l];
  }
  const PIN_REFS = {};
  function flashTap(el){
    if(!el || !document.body.classList.contains('codex-skin')) return;
    document.querySelectorAll('.site-pin.tapped,.model-pin-wrap.tapped').forEach(x => { if(x !== el) x.classList.remove('tapped'); });
    el.classList.add('tapped');
    clearTimeout(el.__tapTimer);
    el.__tapTimer = setTimeout(() => el.classList.remove('tapped'), 2600);
  }
  // 实景图钉：圆形照片 + 金边 + 图钉脚；带双语短名牌——海外观众一眼看懂「这是什么」
  function sitePinLabel(key){
    const s = SITES[key]; if(!s) return '';
    return localizedField(s, 'name');
  }
  function sitePinIcon(key){ return NOW_ICONS[key] || ''; }
  function photoIcon(key, small){
    const meta = modelBySiteKey(key);
    const img = SITE_IMG[key] || (meta && UI_ASSETS.silhouettes[meta.id]);
    if(!img) return pulseIcon();
    const s = SITES[key];
    const seq = +(key.split('-')[1] || 0);
    const w = small ? 30 : 44;
    const shownLabel = sitePinLabel(key);
    const labelIcon = sitePinIcon(key);
    const labelHTML = shownLabel
      ? `<i class="pin-label${small?' sm':''}${labelIcon?' has-icon':''}" data-label="${esc(shownLabel)}" data-icon="${labelIcon}"${labelIcon?` style="--pin-label-ico:url('${labelIcon}')"`:''}></i>`
      : '';
    return L.divIcon({className:'pin-wrap',
      html:`<span class="site-pin${small?' sm':''}${seq%2?' lab-up':''}" data-key="${key}"><i class="halo" aria-hidden="true"></i><i class="ph" style="background-image:url('${img}')"></i><i class="dot"></i>${isCleared(key) ? '<i class="rib" aria-hidden="true"></i>' : ''}${labelHTML}</span>`,
      iconSize:[w, w+10], iconAnchor:[w/2, w+10]});
  }
  // B5 · 通关缎带同步：盖章/撤销时实时增删图钉上的朱砂小缎带
  function syncPinRibbon(key, on){
    const ref = PIN_REFS[key];
    const el = ref && ref.getElement && ref.getElement();
    const pin = el && el.querySelector('.site-pin');
    if(!pin) return;
    const rib = pin.querySelector('.rib');
    if(on && !rib) pin.insertAdjacentHTML('beforeend','<i class="rib" aria-hidden="true"></i>');
    if(!on && rib) rib.remove();
  }
  function liftPin(key, on){
    const ref = PIN_REFS[key];
    if(ref && ref.setZIndexOffset) ref.setZIndexOffset(on ? 1000 : 0);
    const sp = ref && ref.getElement && ref.getElement();
    const el = sp && sp.querySelector('.site-pin');
    if(el) el.classList.toggle('lift', on);
  }
  function fmtCoord(pos){return pos[0].toFixed(2) + '°N ' + pos[1].toFixed(2) + '°E';}
  function indexSites(){
    SITES = {};
    MAP_KEYS.forEach(k => GEO[k].features.forEach(f => {
      if(f.properties.key){ f.properties._slice = k; SITES[f.properties.key] = f.properties; }
    }));
    // 神鹿公园（3D 模型站点）：补入 SITES 以统一打卡/明信片/说明逻辑
    if(!SITES['3d-shenlu']) SITES['3d-shenlu'] = {
      key:'3d-shenlu', _slice:'now', bookmark:false,
      name:{zh:'神鹿公园',en:'Shenlu Deer Park'},
      era:{zh:'祁连山 · 生态',en:'QILIAN · ECOLOGY'},
      desc:{zh:"雪山作屏，草原铺毯，鹿群在祁连脚下缓慢移动；木栈道穿过草甸，莲花塔立在开阔处。这里是张掖「塞上江南」的生态切片，也是项目第一个 Blender 立体沙盘。",en:"Snow mountains form a backdrop, grassland unrolls like a carpet, and deer move slowly at the foot of the Qilian; a boardwalk crosses the meadow and a lotus-viewing tower stands in the open. An ecological slice of Zhangye, and the project's first Blender sandbox."},
      pos:[38.91,100.02], zoom:11
    };
  }
  // P0-2 · 观测点类型 → I18N 键：geo=地质时间观测点 / civ=文明时间观测点 / now=当下观测点
  function viewpointKey(s){
    return {geo:'vpGeo', civ:'vpCiv', now:'vpNow'}[s && s._slice] || '';
  }
  function ringCentroid(ring){
    let x = 0, y = 0; const n = ring.length - 1;
    for(let i = 0; i < n; i++){ x += ring[i][0]; y += ring[i][1]; }
    return [x/n, y/n];
  }
  function shrinkRing(ring, k){
    const c = ringCentroid(ring);
    return ring.map(pt => [c[0] + (pt[0]-c[0])*k, c[1] + (pt[1]-c[1])*k]);
  }
  function isCodexSkin(){ return !!(document.body && document.body.classList.contains('codex-skin')); }
  function landformStyle(p, hover){
    if(isCodexSkin()) return {
      color:hover ? 'rgba(140,52,32,.46)' : 'rgba(140,52,32,.24)',
      weight:hover ? 1.4 : .9,
      opacity:hover ? .72 : .46,
      fillColor:p.band,
      fillOpacity:hover ? .065 : .022,
      dashArray:hover ? null : '2 5'
    };
    return {color:p.band, weight:hover ? 2.4 : 1.3, opacity:hover ? 1 : .85, fillColor:p.band, fillOpacity:hover ? .3 : .15};
  }
  function geoStyle(f, era){
    const p = f.properties;
    if(p.kind === 'landform') return landformStyle(p, false);
    if(p.kind === 'contour'){
      if(isCodexSkin()) return {color:'rgba(140,52,32,.2)', weight:.7, opacity:p.op * .62, fillColor:p.band, fillOpacity:0, dashArray:'2 6'};
      return {color:p.band, weight:1, opacity:p.op, fillColor:p.band, fillOpacity:0};
    }
    // 人文痕迹随时代表演化：地质层的古路像是岩层褶皱里的旧痕（极淡），文明层驼道清晰，当下层现代线鲜亮
    if(p.kind === 'route') return {color:p.color, weight:era === 'geo' ? 1.2 : 2.1,
      opacity:era === 'geo' ? .28 : era === 'civ' ? .9 : .82, dashArray:'6 8', className:'route-line trail-' + (era || 'civ')};
    if(p.kind === 'walk') return {color:'#8fd3e0', weight:2.2, opacity:.85, dashArray:'1 7', lineCap:'round'};
    return {};
  }
  function routePointAt(coords, frac){
    if(!coords || !coords.length) return null;
    if(coords.length === 1) return coords[0];
    const segs = []; let total = 0;
    for(let i=0;i<coords.length-1;i++){
      const a = coords[i], b = coords[i+1], d = Math.hypot(b[0]-a[0], b[1]-a[1]);
      segs.push(d); total += d;
    }
    let target = total * Math.max(0, Math.min(1, frac || 0)), acc = 0;
    for(let i=0;i<segs.length;i++){
      if(acc + segs[i] >= target){
        const r = segs[i] ? (target - acc) / segs[i] : 0;
        return [coords[i][0] + (coords[i+1][0] - coords[i][0]) * r,
                coords[i][1] + (coords[i+1][1] - coords[i][1]) * r];
      }
      acc += segs[i];
    }
    return coords[coords.length-1];
  }
  function bindFeature(f, layer, m){
    const p = f.properties;
    // hover 光晕：SVG path 加 drop-shadow（颜色跟随身份强调色），层叠岩壁「亮起来」
    const glow = on => {
      const el = layer.getElement && layer.getElement();
      if(el) el.style.filter = on ? `drop-shadow(0 0 9px ${(getComputedStyle(document.body).getPropertyValue('--idc-soft') || '').trim() || 'rgba(224,168,79,.75)'})` : '';
    };
    layer.on('click', e => {
      L.DomEvent.stopPropagation(e);
      // 炬火落在被点击的要素上
      const tb = m.getContainer().parentElement.querySelector('.torch') || m.getContainer().parentElement;
      if(tb){ tb.style.setProperty('--tx', e.containerPoint.x + 'px'); tb.style.setProperty('--ty', e.containerPoint.y + 'px'); }
      flashTap(layer.getElement && layer.getElement());
      if(modelBySiteKey(p.key)){
        try{ localStorage.setItem('zy_perceived','1'); }catch(e){}
        openIntel3D(p.key, layer.getElement && layer.getElement());
      }else openIntel(p.key, m, true);
    });
    if(p.kind === 'landform'){
      layer.on('mouseover', () => { if(layer.setStyle) layer.setStyle(landformStyle(p, true)); glow(true); liftPin(p.key, true); });
      layer.on('mouseout', () => { if(layer.setStyle) layer.setStyle(landformStyle(p, false)); glow(false); liftPin(p.key, false); });
    } else if(p.kind === 'route' || p.kind === 'walk'){
      const base = p.kind === 'walk' ? {weight:2.2, opacity:.85} : {weight:2.1, opacity:.9};
      layer.on('mouseover', () => { layer.setStyle({weight:3.2, opacity:1}); glow(true); });
      layer.on('mouseout', () => { layer.setStyle(base); glow(false); });
    } else {
      // 图钉 hover：照片立起
      layer.on('mouseover', () => liftPin(p.key, true));
      layer.on('mouseout', () => liftPin(p.key, false));
    }
    // 总览档下常显标签由 CSS 收起，悬停时临时放行（信息不丢、视觉不挤）
    const tempLabel = on => {
      const tip = layer.getTooltip && layer.getTooltip();
      const el = tip && tip.getElement && tip.getElement();
      if(el && el.classList.contains('perm-label')) el.classList.toggle('show-temp', on);
    };
    layer.on('mouseover', () => tempLabel(true));
    layer.on('mouseout', () => tempLabel(false));
    const anchor = p.pos || (layer.getBounds ? layer.getBounds().getCenter() : null);
    if(p.name && anchor){
      const isPin = p.kind === 'site' || p.kind === 'poi';
      // 密集区（lbl:'hover'）不常显标签；常显标签统一带 perm-label 供 LOD 管控
      const permanent = (p.kind === 'landform' || isPin) && p.lbl !== 'hover';
      const tipContent = nowLabelContent(p.name, lang, p.key);
      layer.bindTooltip(tipContent, permanent
        ? {permanent:true, direction:isPin ? 'right' : 'center', className:'map-label perm-label', offset:isPin ? [26,-34] : [0,-9], opacity:1}
        : {sticky:true, direction:'top', className:'map-label', opacity:1});
      labelObjs.push({layer, name:p.name, iconKey:p.key});
      if(p.kind === 'route' && p.tagAt != null && f.geometry && f.geometry.coordinates){
        const ll = routePointAt(f.geometry.coordinates, p.tagAt);
        if(ll){
          const tag = L.tooltip({permanent:true, direction:'top', className:'map-label route-tag',
            offset:p.tagOffset || [0,-6], opacity:1})
            .setContent(p.name[lang])
            .setLatLng([ll[1], ll[0]]).addTo(m);
          const el = tag.getElement && tag.getElement();
          if(el) el.style.setProperty('--tag-color', p.color || '#d45018');
          labelObjs.push({layer:tag, name:p.name});
        }
      }
    }
  }
  // 站点 → 立体模型映射：优先按名称识别，未命中时回落到所在层的代表模型
  function modelForSite(key, s){
    const n = ((s && s.name && s.name.zh) || '') + ' ' + ((s && s.name && s.name.en) || '');
    if(/丹霞|danxia/i.test(n)) return 'danxia';
    if(/马蹄|石窟|mati|grotto/i.test(n)) return 'mati';
    if(/鹿|湿地|deer|wetland/i.test(n)) return 'shenlu';
    if(/老城|大佛|鼓楼|会馆|老街|城楼|old town|buddha|tower|guild/i.test(n)) return 'oldtown';
    return SLICE_3D_DEFAULT[MAP_KEYS.indexOf(s && s._slice)] || MODELS_3D[0].id;
  }
  function modelBySiteKey(key){
    return MODELS_3D.find(m => m.site_key === key) || null;
  }
  function openIntel3D(key, el){
    const s = SITES[key]; if(!s) return;
    const i = MAP_KEYS.indexOf(s._slice); if(i < 0) return;
    const meta = modelBySiteKey(key);
    if(!meta) return;
    closeIntel(true);
    const pin = PIN_REFS[key] && PIN_REFS[key].getElement && PIN_REFS[key].getElement();
    const origin = pin || el;
    const box = document.querySelector(`[data-mode3d="${i}"]`)?.closest('.mapbox');
    if(box){
      box.classList.remove('revealing'); void box.offsetWidth; box.classList.add('revealing');
      setTimeout(() => box.classList.remove('revealing'), 900);
    }
    if(origin && origin.classList){
      const sitePin = origin.querySelector ? (origin.querySelector('.site-pin') || origin) : origin;
      sitePin.classList.add('revealing');
      setTimeout(() => sitePin.classList.remove('revealing'), 760);
    }
    setV3Origin(box, origin);
    activate3D(i, meta.id, origin);
  }
  // 情报卡（替代 Leaflet 默认 popup）
  function openIntel(key, map, fly){
    const s = SITES[key]; if(!s) return;
    const card = document.getElementById('intelCard'); if(!card) return;
    if(PIN_REFS[key] && PIN_REFS[key].setZIndexOffset) PIN_REFS[key].setZIndexOffset(1000);
    intelKey = key;
    try{ localStorage.setItem('zy_perceived','1'); }catch(e){}
    renderFiveSteps();
    const cleared = isCleared(key);
    // P1 · 通关 = 唯一主按钮；明信片是通关后的奖励动作，不再并列
    const star = (s.bookmark === false || !cleared) ? '' : `<button class="istar" onclick="mailPostcard('${key}')" title="${esc(I18N[lang].postcardWhy)}"><i class="bseal"></i>${esc(I18N[lang].postcard)}</button>`;
    const clearBtn = s.bookmark === false ? '' : `<button class="ipass ${cleared?'on':''}" onclick="toggleCleared('${key}')" title="${esc(I18N[lang].clearHint)}"><i class="bseal"></i>${esc(cleared ? I18N[lang].cleared : I18N[lang].clearStop)}</button>`;
    const seal = cleared ? `<span class="seal" style="background:#a8742a">${esc(I18N[lang].cleared)}</span>` : '';
    const v3Btn = modelBySiteKey(key) ? `<button class="iv3d" onclick="openIntel3D('${key}', this)">${esc(I18N[lang].intel3d)}</button>` : '';
    const img = SITE_IMG[key];
    // P0-2 · 观测点类型标签：轻量小签，落在 era 行之前，与通关打卡形成「可 check-list 的观测点」
    const vpKey = viewpointKey(s);
    const vpTag = vpKey ? `<span class="ivp vp-${s._slice}">${esc(I18N[lang][vpKey])}</span>` : '';
    // 层内年代锚点：微型岩片随地层配色，尺度标注让年代不只是一条文字
    const ly = s._slice || 'geo';
    const eraMark = `<i class="era-mark em-${ly}" aria-hidden="true"></i>`;
    const eraDepth = `<span class="era-depth">${esc(I18N[lang]['depth'+ly] || '')}</span>`;
    card.innerHTML = `<i class="pgrain"></i><i class="strata"></i><span class="bigstamp${cleared ? ' kept' : ''}">${esc(I18N[lang].cleared)}</span><i class="splot"></i><i class="splot"></i><i class="splot"></i>${img ? `<div class="iimg"><i class="tape tl"></i><i class="tape tr"></i><div class="ipf"><img src="${img}" alt="" data-alt="./${img}" onerror="if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=''}else{this.closest('.iimg').classList.add('noimg');this.remove()}"></div></div>` : ''}<div class="ier">${vpTag}${eraMark}${esc(s.era ? s.era[lang] : '')}${eraDepth}</div>
      <h4>${esc(s.name[lang])}</h4>
      ${v3Btn}
      <p>${esc(s.desc ? s.desc[lang] : '')}</p>
      <div class="imet">${s.pos ? fmtCoord(s.pos) + ' · ' : ''}${esc(I18N[lang].intelMeta)}</div>
      ${seal}
      <div class="iacts">${clearBtn}${star}<button class="iclose" onclick="closeIntel()" aria-label="${esc(I18N[lang].close)}">×</button></div>`;
    card.classList.add('open');
    document.getElementById('slices').classList.add('no-snap');
    if(fly && map && s.pos) map.panTo(s.pos, {animate:true, duration:0.55});
  }
  function closeIntel(silent){
    const prev = intelKey;
    intelKey = null;
    if(prev && PIN_REFS[prev] && PIN_REFS[prev].setZIndexOffset) PIN_REFS[prev].setZIndexOffset(0);
    const c = document.getElementById('intelCard');
    if(c) c.classList.remove('open');
    const sl = document.getElementById('slices');
    if(sl) sl.classList.remove('no-snap');
    // 用户手动关卡 = 中止导览；切片滚动触发的自动关卡（silent）不打断
    if(!silent && tour.on) stopTour();
  }
  function refreshIntel(){ if(intelKey !== null) openIntel(intelKey, null, false); }

  // ===== 时间切片内嵌 3D 沙盘（Three.js + Blender GLB） =====
  const MODEL_THUMBS = {"danxia":"atlas3d/assets/preview/small/danxia.jpg","mati":"atlas3d/assets/preview/small/mati.jpg","oldtown":"atlas3d/assets/preview/small/oldtown.jpg","shenlu":"atlas3d/assets/preview/small/shenlu.jpg"};
  const MODELS_3D = [
    {id:'danxia', zh:'七彩丹霞', en:'Colorful Danxia', glb:'atlas3d/assets/models/danxia.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'0-0'},
    {id:'mati', zh:'马蹄寺', en:'Mati Grottoes', glb:'atlas3d/assets/models/mati.glb', camera:{position:[0,8.5,16], target:[0,3.2,-2.0]}, site_key:'1-0'},
    {id:'oldtown', zh:'大佛寺老城', en:'Buddha & Old Town', glb:'atlas3d/assets/models/oldtown.glb', camera:{position:[12,9,12], target:[0,1.2,0]}},
    {id:'shenlu', zh:'神鹿公园', en:'Shenlu Deer Park', glb:'atlas3d/assets/models/shenlu.glb', camera:{position:[12.5,8.5,-13], target:[0,1,-0.6]}, site_key:'3d-shenlu'},
    {id:'binggou', zh:'冰沟丹霞', en:'Binggou Danxia', glb:'atlas3d/assets/models/binggou.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'0-1'},
    {id:'pingshanhu', zh:'平山湖大峡谷', en:'Pingshanhu Canyon', glb:'atlas3d/assets/models/pingshanhu.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'0-2'},
    {id:'interstellar', zh:'外星谷', en:'Interstellar Valley', glb:'atlas3d/assets/models/interstellar.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'0-3'},
    {id:'bars', zh:'巴尔斯雪山', en:'Bars Snow Mountain', glb:'atlas3d/assets/models/bars.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'0-4'},
    {id:'shandan', zh:'山丹军马场', en:'Shandan Horse Ranch', glb:'atlas3d/assets/models/shandan.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'0-5'},
    {id:'yanzhi', zh:'焉支山', en:'Yanzhi Mountain', glb:'atlas3d/assets/models/yanzhi.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'0-6'},
    {id:'heihe', zh:'黑河 · 弱水', en:'Heihe · The Weak Water', glb:'atlas3d/assets/models/heihe.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'0-7'},
    {id:'heishuiguo', zh:'黑水国遗址', en:'Heishuiguo Ruins', glb:'atlas3d/assets/models/heishuiguo.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'1-1'},
    {id:'dafo', zh:'大佛寺', en:'Giant Buddha Temple', glb:'atlas3d/assets/models/dafo.glb', camera:{position:[18,26,22], target:[0,1,0]}, site_key:'1-2'},
    {id:'zhenyuan', zh:'镇远楼', en:'Zhenyuan Tower', glb:'atlas3d/assets/models/zhenyuan.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'1-3'},
    {id:'shanxi', zh:'山西会馆', en:'Shanxi Guild Hall', glb:'atlas3d/assets/models/shanxi.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'1-4'},
    {id:'luotuo', zh:'骆驼城遗址', en:'Luotuo City Ruins', glb:'atlas3d/assets/models/luotuo.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'1-5'},
    {id:'biandu', zh:'扁都口 · 大斗拔谷', en:'Biandukou Pass', glb:'atlas3d/assets/models/biandu.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'1-6'},
    {id:'wenshushan', zh:'文殊山石窟群', en:'Wenshushan Grottoes', glb:'atlas3d/assets/models/wenshushan.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'1-7'},
    {id:'wulan', zh:'屋兰古镇 · 九曲黄河灯阵', en:'Wulan Old Town', glb:'atlas3d/assets/models/wulan.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'1-8'},
    {id:'xilu', zh:'西路军纪念馆', en:'West Route Army Memorial', glb:'atlas3d/assets/models/xilu.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'1-9'},
    {id:'yugur', zh:'裕固风情走廊', en:'Yugur Heritage Corridor', glb:'atlas3d/assets/models/yugur.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'1-10'},
    {id:'citywalk', zh:'Citywalk 起点', en:'City Walk Start', glb:'atlas3d/assets/models/citywalk.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}},
    {id:'craft', zh:'裕固族手作', en:'Yugur Craft', glb:'atlas3d/assets/models/craft.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}},
    {id:'noodle', zh:'张掖面馆', en:'A Noodle Shop', glb:'atlas3d/assets/models/noodle.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}},
    {id:'ganzhou', zh:'甘州市场', en:'Ganzhou Market', glb:'atlas3d/assets/models/ganzhou.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'2-3'},
    {id:'wetland', zh:'张掖国家湿地公园', en:'Zhangye National Wetland Park', glb:'atlas3d/assets/models/wetland.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'2-4'},
    {id:'danxiakou', zh:'丹霞口文旅小镇', en:'Danxiakou Town', glb:'atlas3d/assets/models/danxiakou.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'2-5'},
    {id:'desert', zh:'张掖国家沙漠体育公园', en:'Desert Sports Park', glb:'atlas3d/assets/models/desert.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'2-6'},
    {id:'lushuiwan', zh:'芦水湾生态景区', en:'Lushuiwan Lakes', glb:'atlas3d/assets/models/lushuiwan.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}, site_key:'2-7'},
    {id:'distillery', zh:'滨河九粮酒城', en:'Binhe Distillery Park', glb:'atlas3d/assets/models/distillery.glb', camera:{position:[13,9.5,13.5], target:[0,1.6,0]}},
  ];
  // 无对应地图站点的模型说明（神鹿公园）
  const MODEL_EXTRA_INFO = {
    shenlu:{name:{zh:'神鹿公园',en:'Shenlu Deer Park'}, era:{zh:'祁连山 · 生态',en:'QILIAN · ECOLOGY'},
      desc:{zh:"雪山作屏，草原铺毯，鹿群在祁连脚下缓慢移动；木栈道穿过草甸，莲花塔立在开阔处。这里是张掖「塞上江南」的生态切片，也是项目第一个 Blender 立体沙盘。",en:"Snow mountains form a backdrop, grassland unrolls like a carpet, and deer move slowly at the foot of the Qilian; a boardwalk crosses the meadow and a lotus-viewing tower stands in the open. An ecological slice of Zhangye, and the project's first Blender sandbox."},
      pos:[38.91,100.02]}
  };
  const SLICE_3D_DEFAULT = ['danxia','mati','shenlu'];
  // 地图上的 3D 入口：先看坐标图钉，点击后才进入对应模型
  const MODEL_MAP_PINS = {
    0:[{id:'danxia', pos:[38.98,100.07], label:'七彩丹霞', labelEn:'Colorful Danxia', anchor:56},
       {id:'shenlu', pos:[38.91,100.02], label:'神鹿公园', labelEn:'Shenlu Deer Park', anchor:0},
       {id:'mati', pos:[38.50,99.70], label:'马蹄寺石窟', labelEn:'Mati Grottoes'},
       {id:'oldtown', pos:[38.938,100.451], label:'大佛寺老城', labelEn:'Buddha & Old Town'}],
    1:[{id:'danxia', pos:[38.98,100.07], label:'七彩丹霞', labelEn:'Colorful Danxia', anchor:56},
       {id:'shenlu', pos:[38.91,100.02], label:'神鹿公园', labelEn:'Shenlu Deer Park', anchor:0},
       {id:'mati', pos:[38.50,99.70], label:'马蹄寺石窟', labelEn:'Mati Grottoes'},
       {id:'oldtown', pos:[38.938,100.451], label:'大佛寺老城', labelEn:'Buddha & Old Town'}],
    2:[{id:'shenlu', pos:[38.91,100.02], label:'神鹿公园', labelEn:'Shenlu Deer Park', anchor:0}]
  };
  Object.values(MODEL_MAP_PINS).forEach(arr => arr.forEach(p => { if(p.pos) p.pos = shrinkPos(p.pos); }));
  const MODEL_PIN_SITE = {danxia:'0-0', shenlu:'3d-shenlu', mati:'1-0', oldtown:'1-2'};
  function modelPinLabel(p){ return lang === 'en' ? (p.labelEn || p.label) : p.label; }
  if(MODEL_EXTRA_INFO.shenlu && MODEL_EXTRA_INFO.shenlu.pos) MODEL_EXTRA_INFO.shenlu.pos = shrinkPos(MODEL_EXTRA_INFO.shenlu.pos);
  const threeStates = {};
  let threeKit = null, threeKitPromise = null;
  // 3D 库（Three.js + OrbitControls + GLTFLoader）按需加载：只有首次切到 3D 模式才下载
  function loadThreeBundle(){
    if(threeKitPromise) return threeKitPromise;
    threeKitPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'assets/app/three.bundle.js';
      s.onload = () => resolve();
      s.onerror = () => { threeKitPromise = null; reject(new Error('Three bundle failed to load')); };
      document.head.appendChild(s);
    });
    return threeKitPromise;
  }
  async function ensureThreeKit(){
    if(threeKit) return threeKit;
    if(typeof THREE === 'undefined') await loadThreeBundle();
    if(typeof THREE === 'undefined') throw new Error('Three.js not loaded');
    threeKit = {THREE, OrbitControls:THREE.OrbitControls, GLTFLoader:THREE.GLTFLoader};
    return threeKit;
  }
  function dispose3DObject(obj){
    obj.traverse(o => {
      if(o.geometry) o.geometry.dispose();
      if(o.material){
        const list = Array.isArray(o.material) ? o.material : [o.material];
        list.forEach(m => m.dispose());
      }
    });
  }
  function resize3D(state){
    if(state.rebuilding) return;
    const w = state.host.clientWidth || state.host.parentElement.clientWidth;
    const h = state.host.clientHeight || state.host.parentElement.clientHeight;
    if(!w || !h) return;
    state.renderer.setSize(w, h, false);
    state.camera.aspect = w / h;
    state.camera.fov = h < 260 ? 52 : 40;
    state.camera.updateProjectionMatrix();
  }
  function rebuild3DState(i){
    const old = threeStates[i];
    if(old){
      old.rebuilding = true;
      old.active = false;
      try{ old.renderer.dispose(); }catch(e){}
      try{ old.renderer.forceContextLoss(); }catch(e){}
      const cv = old.renderer.domElement;
      if(cv && cv.parentNode) cv.parentNode.removeChild(cv);
    }
    const host = document.getElementById('v3stage'+i);
    const kit = threeKit;
    threeStates[i] = create3DState(i, host, kit);
    threeStates[i].active = true;
    return threeStates[i];
  }
  function create3DState(i, host, kit){
    const THREE = kit.THREE;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0c1016);
    scene.fog = new THREE.FogExp2(0x0c1016, 0.012);
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 200);
    const renderer = new THREE.WebGLRenderer({antialias:true, alpha:false});
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    if(THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
    if(THREE.ACESFilmicToneMapping){ renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1; }
    host.appendChild(renderer.domElement);
    const controls = new kit.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 6;
    controls.maxDistance = 48;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.autoRotate = false;
    // 环境光：暖金天光 + 深褐地面反光，拉开明暗层次
    scene.add(new THREE.HemisphereLight(0xfff0d0, 0x2a1810, 1.4));
    const key = new THREE.DirectionalLight(0xfff2d8, 1.8); key.position.set(10,-12,18); scene.add(key);
    const fill = new THREE.DirectionalLight(0xbcd8f0, 0.5); fill.position.set(-12,10,12); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffb088, 0.6); rim.position.set(-10,6,-14); scene.add(rim);
    const bounce = new THREE.DirectionalLight(0xffc978, 0.4); bounce.position.set(0,-14,4); scene.add(bounce);
    const grid = new THREE.GridHelper(60, 30, 0x6a5230, 0x241d14);
    grid.material.opacity = 0.12; grid.material.transparent = true; grid.position.y = -0.85; scene.add(grid);
    // 氛围粒子：缓慢上浮的暖色微光，增强灵动感
    const PARTICLES = 140, pos = new Float32Array(PARTICLES * 3), spd = new Float32Array(PARTICLES);
    for(let p = 0; p < PARTICLES; p++){
      pos[p*3] = (Math.random() - 0.5) * 30;
      pos[p*3+1] = Math.random() * 16 - 2;
      pos[p*3+2] = (Math.random() - 0.5) * 24;
      spd[p] = 0.15 + Math.random() * 0.35;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pMat = new THREE.PointsMaterial({color:0xffd9a0, size:0.11, transparent:true, opacity:0.55, depthWrite:false, blending:THREE.AdditiveBlending});
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);
    const state = {kit, host, scene, camera, renderer, controls, current:null, active:false, particles, spd, autoRotate:true, lastInteraction:0};
    renderer.domElement.addEventListener('pointerdown', () => { state.autoRotate = false; state.lastInteraction = performance.now(); });
    renderer.domElement.addEventListener('pointerup', () => {
      state.lastInteraction = performance.now();
      if(state.current) state.current.userData.baseRotY = state.current.rotation.y;
    });
    renderer.domElement.addEventListener('wheel', () => { state.lastInteraction = performance.now(); }, {passive:true});
    state.animate = () => {
      requestAnimationFrame(state.animate);
      if(!state.active) return;
      const now = performance.now();
      if(!state.autoRotate && now - state.lastInteraction > 5000) state.autoRotate = true;
      if(state.autoRotate && state.current){
        // 在基准角度附近来回轻摆，始终展示最佳面
        state.current.rotation.y = (state.current.userData.baseRotY || 0) + Math.sin(now * 0.00045) * 0.34;
        state.current.position.y = Math.sin(now * 0.0007) * 0.06;
      }
      if(state.current && state.current.userData.introStart){
        const t = Math.min(1, (now - state.current.userData.introStart) / 760);
        const e = 1 - Math.pow(1 - t, 3);
        const base = state.current.userData.baseScale;
        if(base) state.current.scale.copy(base).multiplyScalar(0.9 + 0.1 * e);
        if(t >= 1){
          if(base) state.current.scale.copy(base);
          state.current.userData.introStart = 0;
        }
      }
      const arr = state.particles.geometry.attributes.position.array;
      for(let p = 0; p < PARTICLES; p++){
        arr[p*3+1] += state.spd[p] * 0.012;
        if(arr[p*3+1] > 14) arr[p*3+1] = -2;
      }
      state.particles.geometry.attributes.position.needsUpdate = true;
      state.controls.update();
      state.renderer.render(state.scene, state.camera);
    };
    state.animate();
    if(window.ResizeObserver) new ResizeObserver(() => resize3D(state)).observe(host);
    return state;
  }
  function build3DSwitch(i, currentId){
    const sw = document.getElementById('modelSwitch'+i);
    if(!sw) return;
    sw.innerHTML = MODELS_3D.map(m => `<button type="button" data-model3d="${m.id}" class="${m.id === currentId ? 'on' : ''}">${esc(lang === 'en' ? m.en : m.zh)}</button>`).join('');
    sw.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const meta = MODELS_3D.find(m => m.id === btn.dataset.model3d);
        if(meta) load3DModel(i, meta);
      });
    });
  }
  const v3StatusState = {};
  function setV3Status(i, key, isErr){
    const el = document.getElementById('v3status'+i); if(!el) return;
    v3StatusState[i] = {key, isErr:!!isErr};
    const text = key ? (I18N[lang][key] || '') : '';
    if(!text){ el.hidden = true; return; }
    el.hidden = false;
    el.classList.toggle('err', !!isErr);
    el.querySelector('span').textContent = text;
  }
  function decodeDataURI(uri){
    const comma = uri.indexOf(','); if(comma < 0) throw new Error('invalid data uri');
    const head = uri.slice(0, comma), b64 = uri.slice(comma + 1);
    if(!/;base64/i.test(head)) throw new Error('not base64');
    const CH = 64 * 1024, parts = [];
    for(let p = 0; p < b64.length; p += CH) parts.push(atob(b64.slice(p, p + CH)));
    const bin = parts.join('');
    const bytes = new Uint8Array(bin.length);
    for(let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
    return bytes.buffer;
  }
  // 建模卡片说明：优先取站点说明，神鹿公园用独立数据
  let v3CurrentMeta = [null, null, null];
  function renderV3Info(i, meta){
    const box = document.getElementById('v3info'+i); if(!box || !meta) return;
    box.classList.remove('expanded');
    const _ex = box.querySelector('.vi-expand span'); if(_ex) _ex.textContent = I18N[lang].expand3d;
    const s = (meta.site_key && SITES[meta.site_key]) || MODEL_EXTRA_INFO[meta.id] || {};
    const vpKey = viewpointKey(s);
    const vp = box.querySelector('.vi-vp');
    if(vp){ vp.textContent = vpKey ? (I18N[lang][vpKey] || '') : ''; vp.hidden = !vpKey; }
    const em = box.querySelector('.vi-era-mark');
    if(em) em.style.background = s._slice === 'now' ? '#8fd3e0' : s._slice === 'civ' ? '#b03a24' : '#c2913e';
    const era = box.querySelector('.vi-era'); if(era) era.textContent = (s.era && s.era[lang]) || '';
    const name = box.querySelector('.vi-name'); if(name) name.textContent = (s.name && s.name[lang]) || (lang === 'en' ? meta.en : meta.zh);
    const coord = box.querySelector('.vi-coord'); if(coord) coord.textContent = s.pos ? fmtCoord(s.pos) + ' · ' + I18N[lang].v3Coord : I18N[lang].v3Coord;
    const desc = box.querySelector('.vi-desc'); if(desc) desc.textContent = (s.desc && s.desc[lang]) || '';
    const tags = box.querySelector('.vi-tags');
    if(tags) tags.innerHTML = (tagsForModel(meta) || []).map(t => `<span>${esc(t)}</span>`).join('');
    const pass = box.querySelector('.vi-pass'), star = box.querySelector('.vi-star');
    const key = meta.site_key;
    if(pass){
      pass.disabled = !key; pass.classList.toggle('on', !!key && isCleared(key));
      pass.querySelector('span').textContent = key ? (isCleared(key) ? I18N[lang].cleared : I18N[lang].clearStop) : '—';
      pass.onclick = key ? () => { toggleCleared(key); renderV3Info(i, meta); } : null;
    }
    if(star){
      star.disabled = !key || !isCleared(key);
      star.querySelector('span').textContent = I18N[lang].postcard;
      star.onclick = key && isCleared(key) ? () => mailPostcard(key) : null;
    }
  }
  function tagsForModel(meta){
    const TAGS = {
      danxia:{en:['STRATA','SANDSTONE','VIEWPOINT'], zh:['地层','砂岩','观景台']},
      mati:{en:['GROTTO','CLIFF','TEMPLE'], zh:['石窟','崖壁','寺院']},
      oldtown:{en:['BUDDHA','OLD TOWN','TOWER'], zh:['大佛','老城','古楼']},
      shenlu:{en:['SNOW MOUNTAIN','GRASSLAND','DEER'], zh:['雪山','草原','神鹿']}
    };
    return (TAGS[meta.id] && TAGS[meta.id][lang]) || [];
  }
  function refreshV3Info(){
    Object.keys(v3CurrentMeta).forEach(k => { if(v3CurrentMeta[k]) renderV3Info(+k, v3CurrentMeta[k]); });
  }
  function showV3Poster(i, meta){
    const stage = document.getElementById('v3stage'+i);
    if(!stage) return false;
    const silSrc = UI_ASSETS.silhouettes[meta.id];
    const posterSrc = UI_ASSETS.posters[meta.id];
    let sil = stage.querySelector('.v3-silhouette');
    if(silSrc){
      if(!sil){ sil = document.createElement('img'); sil.className = 'v3-silhouette'; stage.appendChild(sil); }
      sil.classList.remove('done','morph');
      if(sil.src !== new URL(silSrc, location.href).href) sil.src = silSrc;
      void sil.offsetWidth;
      sil.classList.add('morph');
    } else if(sil){
      sil.classList.add('done');
    }
    if(!posterSrc) return !!silSrc;
    let img = stage.querySelector('.v3-poster');
    if(!img){ img = document.createElement('img'); img.className = 'v3-poster waiting'; stage.appendChild(img); }
    img.classList.remove('done');
    img.classList.add('waiting');
    if(img.src !== new URL(posterSrc, location.href).href) img.src = posterSrc;
    setTimeout(() => {
      if(img && img.isConnected && !img.classList.contains('done')) img.classList.remove('waiting');
      if(sil && sil.isConnected) sil.classList.add('done');
    }, silSrc ? 360 : 0);
    return true;
  }
  function hideV3Poster(i){
    const stage = document.getElementById('v3stage'+i);
    if(!stage) return;
    const sil = stage.querySelector('.v3-silhouette');
    if(sil){ sil.classList.add('done'); setTimeout(() => { if(sil.parentNode) sil.parentNode.removeChild(sil); }, 660); }
    const img = stage.querySelector('.v3-poster');
    if(!img) return;
    img.classList.remove('waiting');
    img.classList.add('done');
    setTimeout(() => { if(img.parentNode) img.parentNode.removeChild(img); }, 560);
  }
  function showStaticFallback(i, meta){
    const stage = document.getElementById('v3stage'+i);
    if(!stage) return false;
    const poster = UI_ASSETS.posters[meta.id] || ((typeof MODEL_THUMBS !== 'undefined') && MODEL_THUMBS[meta.id]);
    const silhouette = UI_ASSETS.silhouettes[meta.id];
    const thumb = poster || silhouette;
    if(!thumb) return false;
    let img = stage.querySelector('.v3-static');
    if(!img){ img = document.createElement('img'); img.className = 'v3-static'; stage.appendChild(img); }
    img.classList.toggle('sil-fallback', !poster && !!silhouette);
    img.src = thumb;
    const t = document.getElementById('v3title'+i), en = document.getElementById('v3en'+i);
    if(t) t.textContent = lang === 'en' ? meta.en : meta.zh;
    if(en) en.textContent = '';
    v3CurrentMeta[i] = meta;
    renderV3Info(i, meta);
    build3DSwitch(i, meta.id);
    setV3Status(i, 'v3Static', false);
    return true;
  }
  function webglAvailable(kit){
    try{
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    }catch(e){ return false; }
  }

  // 程序化真实质感：灰度细节贴图，与材质原色相乘，保留色调但增加真实纹理
  const _realTexCache = {};
  function realisticTexture(kind, THREE){
    if(_realTexCache[kind]) return _realTexCache[kind];
    const cv = document.createElement('canvas'); cv.width = cv.height = 256;
    const cx = cv.getContext('2d', {willReadFrequently:true});
    const W = 256, H = 256;
    const rnd = (a,b) => a + Math.random()*(b-a);
    cx.fillStyle = '#ededed'; cx.fillRect(0,0,W,H);
    const id = cx.getImageData(0,0,W,H), d = id.data;
    const setv = (x,y,v) => { const k = ((y&255)*W+(x&255))*4; d[k]=d[k+1]=d[k+2]=Math.max(0,Math.min(255,v)); };
    if(kind === 'wood'){
      for(let y=0;y<H;y++) for(let x=0;x<W;x++) setv(x,y, 230 + 13*Math.sin(x*.17 + 2*Math.sin(y*.025)) + 7*Math.sin(x*.43));
    } else if(kind === 'roof'){
      for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const iy=y%20, ix=x%26; setv(x,y, iy<3?172 : iy>16?198 : 228+8*Math.cos(ix/26*6.283)); }
    } else if(kind === 'stone'){
      for(let y=0;y<H;y++) for(let x=0;x<W;x++) setv(x,y, 222 + 16*Math.sin(x*.08+y*.06) + 12*Math.sin(x*.23-y*.15));
    } else if(kind === 'wall'){
      for(let y=0;y<H;y++) for(let x=0;x<W;x++) setv(x,y, y%34<3?180 : 226+7*Math.sin(y*.3)+5*Math.sin(x*.11));
    } else if(kind === 'brick'){
      for(let y=0;y<H;y++) for(let x=0;x<W;x++){ const row=Math.floor(y/22), ox=(row%2)*16, iy=y%22, ix=(x+ox)%32; setv(x,y, (iy<2||ix<2)?165 : 226+6*Math.sin(row*2.1)); }
    } else if(kind === 'grass'){
      for(let y=0;y<H;y++) for(let x=0;x<W;x++) setv(x,y, 218 + 24*Math.sin(x*.37+y*.11) + 10*Math.sin(y*.83));
    } else if(kind === 'sand'){
      for(let y=0;y<H;y++) for(let x=0;x<W;x++) setv(x,y, 232 + 10*Math.sin(x*.09+y*.045) + 6*Math.sin(y*.21));
    } else if(kind === 'snow'){
      for(let y=0;y<H;y++) for(let x=0;x<W;x++) setv(x,y, 242 + rnd(-10,6));
    } else if(kind === 'clay'){
      for(let y=0;y<H;y++) for(let x=0;x<W;x++) setv(x,y, 222 + rnd(-18,12));
    } else if(kind === 'felt'){
      for(let y=0;y<H;y++) for(let x=0;x<W;x++) setv(x,y, 220 + 14*Math.sin(x*.6) + 8*Math.sin(y*.47));
    } else if(kind === 'water'){
      for(let y=0;y<H;y++) for(let x=0;x<W;x++) setv(x,y, 232 + 12*Math.sin(y*.16 + 3*Math.sin(x*.04)));
    } else {
      for(let y=0;y<H;y++) for(let x=0;x<W;x++) setv(x,y, 226 + rnd(-10,10));
    }
    cx.putImageData(id,0,0);
    if(kind !== 'snow' && kind !== 'water'){
      for(let k=0;k<2200;k++){ cx.fillStyle = 'rgba(80,80,80,' + rnd(.02,.08).toFixed(3) + ')'; cx.fillRect(Math.random()*W|0, Math.random()*H|0, 1, 1); }
    }
    const tex = new THREE.CanvasTexture(cv);
    if(THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    const rep = (kind==='roof'||kind==='brick') ? 2 : 3;
    tex.repeat.set(rep, rep);
    tex.anisotropy = 4;
    _realTexCache[kind] = tex;
    return tex;
  }
  // 按材质名套用真实质感（覆盖草原/沙地等被误用丹霞岩石纹理的材质）
  function applyRealisticMaterials(scene, THREE){
    const KINDS = {
      MAT_wood:'wood', MAT_roof:'roof', MAT_stone:'stone', MAT_wall:'wall', MAT_brick:'brick',
      MAT_grass:'grass', MAT_sand:'sand', MAT_snow:'snow', MAT_clay:'clay', MAT_felt:'felt',
      MAT_water:'water', MAT_food:'stone', MAT_cloth:'felt', MAT_lamp:'stone'
    };
    const TINTS = { MAT_grass:[0.42,0.66,0.36], MAT_sand:[0.86,0.76,0.56], MAT_snow:[0.92,0.96,1.0] };
    scene.traverse(o => {
      if(!o.isMesh) return;
      const arr = Array.isArray(o.material) ? o.material : [o.material];
      arr.forEach(m => {
        if(!m || !m.name) return;
        const kind = KINDS[m.name];
        if(!kind) return;
        m.map = realisticTexture(kind, THREE);
        const t = TINTS[m.name];
        if(t && m.color) m.color.setRGB(t[0], t[1], t[2]);
        m.needsUpdate = true;
      });
    });
  }

  // 用 canvas 增强纹理：提饱和度、对比度，并按色相做暖红/多彩偏移
  function vividTexture(tex, THREE, opt){
    try{
      const src = tex.image;
      if(!src || !src.width || !src.height) return tex;
      const c = document.createElement('canvas');
      c.width = src.width; c.height = src.height;
      const ctx = c.getContext('2d', {willReadFrequently:true});
      ctx.drawImage(src, 0, 0);
      const id = ctx.getImageData(0, 0, c.width, c.height), d = id.data;
      const sat = opt.sat || 1.5, con = opt.con || 1.12, warm = opt.warm || 0.0;
      for(let k = 0; k < d.length; k += 4){
        let r = d[k]/255, g = d[k+1]/255, b = d[k+2]/255;
        const lum = 0.299*r + 0.587*g + 0.114*b;
        r = lum + (r - lum) * sat;
        g = lum + (g - lum) * sat;
        b = lum + (b - lum) * sat;
        if(warm){ r += warm * 0.10; b -= warm * 0.08; }
        // 对比度围绕中灰
        r = (r - 0.5) * con + 0.5;
        g = (g - 0.5) * con + 0.5;
        b = (b - 0.5) * con + 0.5;
        d[k] = Math.max(0, Math.min(255, r * 255));
        d[k+1] = Math.max(0, Math.min(255, g * 255));
        d[k+2] = Math.max(0, Math.min(255, b * 255));
      }
      ctx.putImageData(id, 0, 0);
      const nt = new THREE.CanvasTexture(c);
      nt.colorSpace = THREE.SRGBColorSpace;
      nt.wrapS = tex.wrapS; nt.wrapT = tex.wrapT;
      return nt;
    }catch(e){ console.warn('vividTexture failed', e); return tex; }
  }
  // 丹霞：写实土色调色板（对照参考图：赭红/砖红为主 + 土金 + 灰蓝白条带）
  const DANXIA_STRATA = [
    [0.00, 0.36,0.09,0.06], [0.10, 0.60,0.11,0.06], [0.20, 0.80,0.16,0.08],
    [0.30, 0.88,0.34,0.10], [0.38, 0.90,0.52,0.16], [0.43, 0.26,0.28,0.30],
    [0.46, 0.76,0.13,0.07], [0.54, 0.82,0.16,0.08], [0.64, 0.62,0.09,0.05],
    [0.72, 0.88,0.30,0.10], [0.78, 0.42,0.40,0.38], [0.81, 0.82,0.17,0.07],
    [0.88, 0.82,0.17,0.07], [1.00, 0.88,0.40,0.13]
  ];
  function bakeDanxiaStrata(scene, THREE){
    const S = DANXIA_STRATA;
    const sample = t => {
      t = Math.max(0, Math.min(1, t));
      for(let j=0;j<S.length-1;j++){
        const a=S[j], b=S[j+1];
        if(t>=a[0] && t<=b[0]){
          const f=(t-a[0])/Math.max(1e-6,b[0]-a[0]);
          return [a[1]*(1-f)+b[1]*f, a[2]*(1-f)+b[2]*f, a[3]*(1-f)+b[3]*f];
        }
      }
      return [S[S.length-1][1],S[S.length-1][2],S[S.length-1][3]];
    };
    // 只给顶点数最多的地形主 mesh 上色；木桥/观景台等人工构件保持原色
    let terrain = null, maxVerts = 0;
    scene.traverse(o => {
      if(!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      const n = o.geometry.attributes.position.count;
      if(n > maxVerts){ maxVerts = n; terrain = o; }
    });
    if(!terrain) return;
    // 之前若被误染，先恢复白色（人工构件由各自材质控制）
    scene.traverse(o => {
      if(!o.isMesh || o === terrain || !o.geometry) return;
      const ca = o.geometry.attributes.color;
      if(ca){ for(let i=0;i<ca.count;i++){ ca.setXYZ(i,1,1,1); } ca.needsUpdate = true; }
    });
    const pos = terrain.geometry.attributes.position;
    const uv = terrain.geometry.attributes.uv;
    const nor = terrain.geometry.attributes.normal;
    const mats = Array.isArray(terrain.material)?terrain.material:[terrain.material];
    const map = mats[0] && mats[0].map;
    // 从原纹理采样的离屏 canvas（用于识别木桥/观景台的浅灰白区域）
    let sampler = null, texData = null, texW=0, texH=0;
    if(map && map.image && map.image.width){
      try{
        const cv = document.createElement('canvas');
        cv.width = map.image.width; cv.height = map.image.height;
        const cx = cv.getContext('2d', {willReadFrequently:true});
        cx.drawImage(map.image, 0, 0);
        texData = cx.getImageData(0,0,cv.width,cv.height).data;
        texW = cv.width; texH = cv.height;
        sampler = true;
      }catch(e){ sampler = null; }
    }
    let lo=1e9, hi=-1e9;
    for(let i=0;i<pos.count;i++){ const y=pos.getY(i); if(y<lo)lo=y; if(y>hi)hi=y; }
    const cols = new Float32Array(pos.count*3);
    // 主光方向（与场景 key light 一致：来自右上前方）
    const LX=0.45, LY=0.35, LZ=0.82;
    for(let i=0;i<pos.count;i++){
      const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i);
      let t=(y-lo)/Math.max(1e-6,hi-lo);
      // 层理随山体倾斜并弯曲：先加倾角，再叠加低频起伏，避免死板水平线
      t += 0.075*x + 0.045*z;
      t += 0.035*Math.sin(x*3.1 + z*2.2) + 0.020*Math.cos(z*4.0 - x*1.7);
      const c=sample(t);
      // 法线明暗：朝主光提亮，背光压暗，模拟真实光影质感
      let shade = 1.0;
      if(nor){
        const nd = nor.getX(i)*LX + nor.getY(i)*LY + nor.getZ(i)*LZ;
        shade = 0.95 + 0.33*Math.max(0, nd);  // 0.95（阴）~1.28（阳），进一步提亮山体底部
      }
      // 采样原纹理：灰白低饱和区（木桥/观景台）保留；其余用纹理明度做细节调制
      let isPale = false, texLum = 1.0;
      if(sampler && uv && texData){
        const u = uv.getX(i), v = uv.getY(i);
        const tx = Math.min(texW-1, Math.max(0, Math.floor(u*texW)));
        const ty = Math.min(texH-1, Math.max(0, Math.floor((1-v)*texH)));
        const o = (ty*texW + tx)*4;
        const r=texData[o]/255, g=texData[o+1]/255, b=texData[o+2]/255;
        const mx=Math.max(r,g,b), mn=Math.min(r,g,b);
        const sat=mx===0?0:(mx-mn)/mx;
        texLum = 0.80 + 0.42*(0.299*r+0.587*g+0.114*b); // 保留沟壑明暗，同时抬高暗部
        isPale = mx>0.78 && sat<0.14;   // 木桥/观景台浅灰白
      }
      // 图生模型自带的白色平台：法线朝上 + 最低高度 → 染成深色石质底座
      const ny = nor ? nor.getY(i) : 0;
      if(t < 0.08 && ny > 0.75){
        cols[i*3]=0.16; cols[i*3+1]=0.15; cols[i*3+2]=0.14;
      } else if(isPale){
        cols[i*3]=1; cols[i*3+1]=1; cols[i*3+2]=1;
      } else {
        const k = shade*texLum;
        cols[i*3]=Math.min(1,c[0]*k); cols[i*3+1]=Math.min(1,c[1]*k); cols[i*3+2]=Math.min(1,c[2]*k);
      }
    }
    terrain.geometry.setAttribute('color', new THREE.BufferAttribute(cols,3));
    mats.forEach(m=>{ m.vertexColors=true; m.needsUpdate=true; });
  }
  // 底座质感增强：深色石质 + 香槟金金属包边 + 微光嵌线（博物馆展台风）
  function enhancePlinth(scene, THREE){
    let stoneTex = null;
    const stoneTexture = () => {
      if(stoneTex) return stoneTex;
      const cv = document.createElement('canvas');
      cv.width = cv.height = 256;
      const cx = cv.getContext('2d', {willReadFrequently:true});
      cx.fillStyle = '#c9c3bb'; cx.fillRect(0,0,256,256);
      const id = cx.getImageData(0,0,256,256), d = id.data;
      for(let i=0;i<d.length;i+=4){
        const n = 208 + Math.random()*47;
        d[i] = d[i+1] = d[i+2] = n;
      }
      cx.putImageData(id,0,0);
      cx.strokeStyle = 'rgba(70,64,58,0.16)'; cx.lineWidth = 1;
      for(let k=0;k<14;k++){
        let y = Math.random()*256;
        cx.beginPath(); cx.moveTo(0,y);
        for(let x=0;x<=256;x+=16){ y += (Math.random()-0.5)*9; cx.lineTo(x,y); }
        cx.stroke();
      }
      stoneTex = new THREE.CanvasTexture(cv);
      if(THREE.SRGBColorSpace) stoneTex.colorSpace = THREE.SRGBColorSpace;
      stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping;
      stoneTex.repeat.set(4,3);
      return stoneTex;
    };
    let plinth = null;
    scene.traverse(o => {
      if(!o.isMesh || !o.name) return;
      const isGeo = o.name.startsWith('GEO-');
      const isBatch = o.name.startsWith('PLINTH_');
      if(!isGeo && !isBatch) return;
      const mats = Array.isArray(o.material)?o.material:[o.material];
      mats.forEach(m => {
        if(!m || !m.color) return;
        if(o.name === 'GEO-base_plinth' || o.name === 'PLINTH_base' || o.name === 'PLINTH_top'){
          // 该 Three 版本无颜色空间转换：颜色按线性值参与光照，必须给很小的数值才不会发灰
          m.color.setRGB(0.016,0.014,0.012);
          m.metalness = 0.08; m.roughness = 0.88;
          m.map = stoneTexture();
          m.bumpMap = stoneTexture(); m.bumpScale = 0.018;
          if(!isBatch) plinth = o;
        } else if(o.name.startsWith('GEO-strata_line') || o.name.startsWith('GEO-contour') || o.name.startsWith('PLINTH_rim')){
          m.color.setRGB(0.42,0.30,0.10);
          m.metalness = 0.9; m.roughness = 0.24;
          if(m.emissive){ m.emissive.setRGB(0.035,0.022,0.006); m.emissiveIntensity = 0.45; }
        } else if(o.name.startsWith('GEO-plinth_notch')){
          m.color.setRGB(0.006,0.005,0.004);
          m.metalness = 0.45; m.roughness = 0.48;
        }
        m.needsUpdate = true;
      });
    });
    if(!plinth || !plinth.parent || plinth.parent.getObjectByName('GEO-plinth_enhanced')) return;
    const parent = plinth.parent;
    const group = new THREE.Group();
    group.name = 'GEO-plinth_enhanced';
    group.position.copy(plinth.position);
    group.quaternion.copy(plinth.quaternion);
    group.scale.copy(plinth.scale);
    parent.add(group);
    const stoneMat = plinth.material;
    const top = new THREE.Mesh(plinth.geometry, stoneMat);
    top.name = 'GEO-plinth_inset';
    top.position.set(0,0.55,0);
    top.scale.set(0.94,0.10,0.94);
    group.add(top);
    const goldMat = new THREE.MeshStandardMaterial({
      color:new THREE.Color().setRGB(0.42,0.30,0.10),
      metalness:0.9, roughness:0.24,
      emissive:new THREE.Color().setRGB(0.035,0.022,0.006),
      emissiveIntensity:0.45
    });
    const barGeo = new THREE.BoxGeometry(1,1,1);
    const addBar = (x,y,z,sx,sy,sz) => {
      const b = new THREE.Mesh(barGeo, goldMat);
      b.position.set(x,y,z); b.scale.set(sx,sy,sz);
      group.add(b);
    };
    addBar(0,0.55,0.485,0.98,0.025,0.03);
    addBar(0,0.55,-0.485,0.98,0.025,0.03);
    addBar(0.485,0.55,0,0.03,0.025,0.96);
    addBar(-0.485,0.55,0,0.03,0.025,0.96);
    addBar(0,0.58,0.44,0.92,0.012,0.012);
    addBar(0,0.58,-0.44,0.92,0.012,0.012);
    addBar(0.44,0.58,0,0.012,0.012,0.86);
    addBar(-0.44,0.58,0,0.012,0.012,0.86);
  }
  // 丹霞专用：保留原纹理的色相差异（红/橙/黄/白层理），按色相分类增强，不打平层次
  function rgb2hsv(r,g,b){
    const mx=Math.max(r,g,b), mn=Math.min(r,g,b), d=mx-mn;
    let h=0;
    if(d>0){
      if(mx===r) h=((g-b)/d)%6;
      else if(mx===g) h=(b-r)/d+2;
      else h=(r-g)/d+4;
      h*=60; if(h<0) h+=360;
    }
    return [h, mx===0?0:d/mx, mx];
  }
  function hsv2rgb(h,s,v){
    const c=v*s, x=c*(1-Math.abs((h/60)%2-1)), m=v-c;
    let r,g,b;
    if(h<60){r=c;g=x;b=0;} else if(h<120){r=x;g=c;b=0;} else if(h<180){r=0;g=c;b=x;}
    else if(h<240){r=0;g=x;b=c;} else if(h<300){r=x;g=0;b=c;} else {r=c;g=0;b=x;}
    return [r+m,g+m,b+m];
  }
  function danxiaRecolor(tex, THREE){
    try{
      const src = tex.image;
      if(!src || !src.width || !src.height) return tex;
      const c = document.createElement('canvas');
      c.width = src.width; c.height = src.height;
      const ctx = c.getContext('2d', {willReadFrequently:true});
      ctx.drawImage(src, 0, 0);
      const id = ctx.getImageData(0,0,c.width,c.height), d = id.data;
      for(let k = 0; k < d.length; k += 4){
        let [h,s,v] = rgb2hsv(d[k]/255, d[k+1]/255, d[k+2]/255);
        let nh=h, ns=s, nv=v;
        if(v < 0.12){
          // 暗部：保留深褐，略提饱和
          ns = Math.min(1, s * 1.15);
        } else if(s < 0.16){
          // 浅灰白层：保留，避免被染成土色（这是丹霞的白色条带）
          ns = s * 0.85;
        } else if(h < 25 || h >= 340){
          // 红色系 → 赭红：色相收向 12°，提饱和
          nh = 12 + (h>=340? h-360 : h) * 0.35;
          ns = Math.min(1, s * 1.45);
        } else if(h < 50){
          // 橙黄系 → 保持橙黄，提饱和
          nh = 22 + (h - 25) * 0.85;
          ns = Math.min(1, s * 1.35);
        } else if(h < 70){
          // 黄色系 → 提饱和偏橙
          nh = 40 + (h - 50) * 0.6;
          ns = Math.min(1, s * 1.25);
        } else {
          // 绿/蓝（少量植被阴影）：压饱和避免抢色
          ns = s * 0.7;
        }
        nv = Math.max(0, Math.min(1, (v - 0.5) * 1.06 + 0.5));
        const [r,g,b] = hsv2rgb(nh, ns, nv);
        d[k]   = Math.max(0, Math.min(255, r*255));
        d[k+1] = Math.max(0, Math.min(255, g*255));
        d[k+2] = Math.max(0, Math.min(255, b*255));
      }
      ctx.putImageData(id, 0, 0);
      const nt = new THREE.CanvasTexture(c);
      nt.colorSpace = THREE.SRGBColorSpace;
      nt.wrapS = tex.wrapS; nt.wrapT = tex.wrapT;
      return nt;
    }catch(e){ console.warn('danxiaRecolor failed', e); return tex; }
  }
  async function load3DModel(i, meta){
    const state = threeStates[i];
    if(!state) return;
    const seq = (state.loadSeq = (state.loadSeq || 0) + 1);
    const revealStarted = performance.now();
    const stageEl = document.getElementById('v3stage'+i);
    if(!webglAvailable(state.kit)){ showStaticFallback(i, meta); return; }
    const hadModel = !!state.current;
    if(stageEl && hadModel) stageEl.classList.add('swapping');
    if(stageEl){ const old = stageEl.querySelector('.v3-static'); if(old) old.remove(); }
    if(state.current){ state.scene.remove(state.current); dispose3DObject(state.current); state.current = null; }
    showV3Poster(i, meta);
    setV3Status(i, 'v3Loading', false);
    try{
      let buf;
      if(/^data:/.test(meta.glb)) buf = decodeDataURI(meta.glb);
      else {
        const res = await fetch(meta.glb);
        if(!res.ok) throw new Error('HTTP ' + res.status + ' · ' + meta.glb);
        buf = await res.arrayBuffer();
      }
      const gltf = await new Promise((resolve, reject) => new state.kit.GLTFLoader().parse(buf, '', resolve, reject));
      if(seq !== state.loadSeq) return;
      state.current = gltf.scene;
      state.current.userData.baseRotY = state.current.rotation.y;
      state.current.userData.baseScale = state.current.scale.clone();
      state.current.userData.introStart = performance.now();
      // 丹霞：保留 GLB 原始纹理，叠加平滑层理顶点色，恢复自然褶皱与纹理细节
      if(meta.id === 'danxia') bakeDanxiaStrata(state.current, state.kit.THREE);
      // 统一沙盘质感：所有地形使用与丹霞一致的岩石 PBR 参数
      state.current.traverse(o => {
        if(!o.isMesh || !o.name || !o.name.startsWith('TERRAIN')) return;
        const mats = Array.isArray(o.material)?o.material:[o.material];
        mats.forEach(m => {
          if(!m) return;
          m.metalness = 0;
          m.roughness = 0.92;
          if(m.normalScale) m.normalScale.set(1.25,-1.25);
          m.needsUpdate = true;
        });
      });
      const hold = Math.max(0, 1050 - (performance.now() - revealStarted));
      if(hold) await new Promise(r => setTimeout(r, hold));
      if(seq !== state.loadSeq) return;
      state.scene.add(state.current);
      hideV3Poster(i);
      setV3Status(i, 'v3Done', false);
      setTimeout(() => { if(v3CurrentMeta[i] === meta) setV3Status(i, '', false); }, 1400);
      state.controls.enableDamping = false;
      state.camera.position.set(meta.camera.position[0], meta.camera.position[1], meta.camera.position[2]);
      state.controls.target.set(meta.camera.target[0], meta.camera.target[1], meta.camera.target[2]);
      state.camera.lookAt(state.controls.target);
      state.controls.update();
      state.controls.enableDamping = true;
      build3DSwitch(i, meta.id);
      const t = document.getElementById('v3title'+i), en = document.getElementById('v3en'+i);
      if(t) t.textContent = lang === 'en' ? meta.en : meta.zh;
      if(en) en.textContent = '';
      v3CurrentMeta[i] = meta;
      renderV3Info(i, meta);
      if(stageEl) requestAnimationFrame(() => stageEl.classList.remove('swapping'));
    }catch(err){
      if(seq !== state.loadSeq) return;
      console.error(err);
      state.retryMeta = meta;
      const reason = String(err && err.message || err || I18N[lang].v3Unknown);
      if(showStaticFallback(i, meta)) return;
      setV3Status(i, 'v3Fail', true);
      const st = document.getElementById('v3status'+i);
      if(st){ st.dataset.slice = String(i); st.title = reason; }
      const btn = document.querySelector(`[data-mode3d="${i}"]`);
      if(btn) btn.textContent = I18N[lang].mode3dFail;
    }
  }
  // 记录触发点的屏幕位置，让立体浮层从那枚坐标标的方向弹出
  function setV3Origin(box, el){
    if(!box || !el || !el.getBoundingClientRect) return;
    const r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    if(!b.width || !b.height) return;
    const px = (r.left + r.width/2) - (b.left + b.width/2);
    const py = (r.top + r.height/2) - (b.top + b.height/2);
    box.style.setProperty('--dx', (px * 0.42).toFixed(0) + 'px');
    box.style.setProperty('--dy', (py * 0.42 - 36).toFixed(0) + 'px');
  }
  function addModelPins(i, m){
    (MODEL_MAP_PINS[i] || []).forEach((p, pi) => {
      // 地理坐标较近的图钉用 iconAnchor 左右错开，避免默认缩放下互相遮挡
      const anchorX = p.anchor != null ? p.anchor : 28;
      const siteKey = MODEL_PIN_SITE[p.id];
      const img = (siteKey && SITE_IMG[siteKey]) || MODEL_THUMBS[p.id] || UI_ASSETS.silhouettes[p.id] || '';
      const icon = L.divIcon({
        className:'model-pin-wrap',
        html:`<span class="model-pin" data-model-id="${p.id}"><i class="ph" style="background-image:url('${esc(img)}')"></i><b>${esc(modelPinLabel(p))}</b></span>`,
        iconSize:[56,58],
        iconAnchor:[anchorX,56]
      });
      const marker = L.marker(p.pos, {icon, zIndexOffset:1200, title:modelPinLabel(p) + ' 3D'}).addTo(m);
      marker.on('click', e => {
        if(e && e.originalEvent) L.DomEvent.stopPropagation(e.originalEvent);
        flashTap(marker.getElement());
        setV3Origin(m.getContainer().closest('.mapbox'), marker.getElement());
        activate3D(i, p.id);
      });
    });
  }
  function deactivate3D(i){
    const btn = document.querySelector(`[data-mode3d="${i}"]`);
    const box = btn && btn.closest('.mapbox');
    if(!btn || !box) return;
    box.classList.remove('three-on');
    const sl = box.closest('.slice'); if(sl) sl.classList.remove('has-3d');
    if(threeStates[i]) threeStates[i].active = false;
    btn.textContent = I18N[lang].mode3d;
    const v = document.getElementById('view3d'+i); if(v) v.setAttribute('aria-hidden','true');
    const sh = document.getElementById('scrollHint'); if(sh) sh.classList.remove('v3hide');
    if(!document.querySelector('.mapbox.three-on')) document.body.classList.remove('v3-open');
  }
  async function activate3D(i, modelId, originEl){
    const btn = document.querySelector(`[data-mode3d="${i}"]`);
    const box = btn && btn.closest('.mapbox');
    if(!btn || !box) return;
    const wasOn = box.classList.contains('three-on');
    if(originEl) setV3Origin(box, originEl);
    if(!wasOn) btn.textContent = I18N[lang].mode3dLoading;
    try{
      const kit = await ensureThreeKit();
      if(!webglAvailable(kit)){
        const meta = MODELS_3D.find(m => m.id === (modelId || SLICE_3D_DEFAULT[i])) || MODELS_3D[0];
        box.classList.add('three-on');
        const sl = box.closest('.slice'); if(sl) sl.classList.add('has-3d');
        btn.textContent = I18N[lang].mode3dFlat;
        const v = document.getElementById('view3d'+i); if(v) v.setAttribute('aria-hidden','false');
        document.body.classList.add('v3-open');
        showStaticFallback(i, meta);
        return;
      }
      const host = document.getElementById('v3stage'+i);
      if(!threeStates[i]) threeStates[i] = create3DState(i, host, kit);
      const state = threeStates[i];
      state.active = true;
      if(!wasOn){
        box.classList.add('three-on');
        const sl = box.closest('.slice'); if(sl) sl.classList.add('has-3d');
        btn.textContent = I18N[lang].mode3dFlat;
        const v = document.getElementById('view3d'+i); if(v) v.setAttribute('aria-hidden','false');
        const sh = document.getElementById('scrollHint'); if(sh) sh.classList.add('v3hide');
        document.body.classList.add('v3-open');
        const hint = document.getElementById('v3hint'+i);
        if(hint){ hint.classList.remove('gone'); setTimeout(() => hint.classList.add('gone'), 4200); }
      }
      resize3D(state);
      const defaultId = modelId || SLICE_3D_DEFAULT[i] || MODELS_3D[0].id;
      const meta = MODELS_3D.find(m => m.id === defaultId) || MODELS_3D[0];
      const t = document.getElementById('v3title'+i), en = document.getElementById('v3en'+i);
      if(t) t.textContent = meta.zh;
      if(en) en.textContent = meta.en;
      await load3DModel(i, meta);
    }catch(err){
      console.error(err);
      const fallbackMeta = MODELS_3D.find(m => m.id === (modelId || SLICE_3D_DEFAULT[i])) || MODELS_3D[0];
      const ok = showStaticFallback(i, fallbackMeta);
      if(!ok) setV3Status(i, 'v3Fail', true);
      btn.textContent = ok ? I18N[lang].mode3dFlat : I18N[lang].mode3dFail;
    }
  }
  async function toggle3D(i){
    const box = document.querySelector(`[data-mode3d="${i}"]`)?.closest('.mapbox');
    if(box && box.classList.contains('three-on')) deactivate3D(i);
    else await activate3D(i);
  }
  function retryFailed3D(idx){
    const state = threeStates[idx];
    const meta = (state && state.retryMeta) || v3CurrentMeta[idx] || MODELS_3D[0];
    if(!webglAvailable(state && state.kit)){ showStaticFallback(idx, meta); return; }
    setV3Status(idx, 'v3Reloading', false);
    try{ rebuild3DState(idx); }catch(re){ console.error('rebuild failed', re); }
    load3DModel(idx, meta);
  }
  function init3D(){
    document.addEventListener('click', e => {
      if(!(e.target && e.target.closest)) return;
      const ex = e.target.closest('.vi-expand');
      if(ex){
        e.stopPropagation();
        const info = ex.closest('.v3-info'); if(!info) return;
        const on = info.classList.toggle('expanded');
        const lbl = ex.querySelector('span');
        if(lbl) lbl.textContent = on ? I18N[lang].collapse3d : I18N[lang].expand3d;
        return;
      }
      const st = e.target.closest('.v3-status.err');
      if(st){ e.stopPropagation(); retryFailed3D(+st.dataset.slice); return; }
      const stage = e.target.closest('.v3-stage');
      if(stage && stage.parentElement && stage.parentElement.querySelector('.v3-status.err')){
        const view = stage.parentElement;
        const m = view.id && view.id.match(/^view3d(\d+)$/);
        if(m){ e.stopPropagation(); retryFailed3D(+m[1]); }
      }
    });
    document.querySelectorAll('[data-mode3d]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        setV3Origin(btn.closest('.mapbox'), btn);
        toggle3D(+btn.dataset.mode3d);
      });
    });
    document.querySelectorAll('[data-v3close]').forEach(el => {
      el.addEventListener('click', e => { e.stopPropagation(); deactivate3D(+el.dataset.v3close); });
    });
    document.querySelectorAll('[data-v3fold]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const box = btn.closest('.view3d'); if(!box) return;
        const folded = box.classList.toggle('info-collapsed');
        const fold = box.querySelector('.vi-fold');
        if(fold) fold.textContent = folded ? '›' : '‹';
        setTimeout(() => { const s = threeStates[+btn.dataset.v3fold]; if(s) resize3D(s); }, 340);
      });
    });
    document.addEventListener('keydown', e => {
      if(e.key !== 'Escape') return;
      const on = document.querySelector('.mapbox.three-on');
      if(on){ const b = on.querySelector('[data-mode3d]'); if(b) deactivate3D(+b.dataset.mode3d); }
    });
  }
  function ensureMaps(){
    if(maps.length) return;
    initMaps();
    try{ applyIAFilter(); }catch(e){}
  }
  function initMaps(){
    indexSites();
    MAP_KEYS.forEach((key,i) => {
      const meta = MAP_META[i], fc = GEO[key];
      const home = homeView();
      const m = L.map('map'+i, {zoomControl:false, attributionControl:true, fadeAnimation:true,
        dragging:false, touchZoom:false, doubleClickZoom:false, boxZoom:false, keyboard:false,
        scrollWheelZoom:false}).setView(home.center, home.zoom);
      if(home.bounds) requestAnimationFrame(() => m.fitBounds(home.bounds, {padding:homePadding(), animate:false}));
      m.__home = home;
      m.__homeApplied = false;
      m.__fissureReady = false; // 避免初始化复位时误触发隐藏裂缝
      // 所有预览环境统一固定背景：只保留点击景点与自制缩放/复位控件
      m.dragging.disable(); m.touchZoom.disable(); m.doubleClickZoom.disable(); m.keyboard.disable(); m.scrollWheelZoom.disable();
      m.on('click', closeIntel);
      // P0-2 · 裂缝触发：只在手动拖拽/缩放/点击后判定，moveend 不绑定高频手势，不打断地图滚动
      m.on('dragstart zoomstart', () => { m.__fissureReady = true; });
      m.on('moveend', () => {
        if(!m.__fissureReady) return;
        checkFissures(i, m.getCenter(), m.getSize().divideBy(2), false);
      });
      m.on('click', e => {
        m.__fissureReady = true;
        checkFissures(i, e.latlng, e.containerPoint, true);
      });
      // 三层使用同一高程晕渲底图，切换时只换点位与叙事，背景保持固定
      m.createPane('hillshade');
      m.getPane('hillshade').style.zIndex = 210;
      m.getPane('hillshade').style.pointerEvents = 'none';
      m.getPane('hillshade').style.opacity = document.body.classList.contains('codex-skin') ? '.18' : '.82';
      L.tileLayer(SHADE_TILE, {pane:'hillshade', opacity:.82, attribution:'© Esri'}).addTo(m);
      L.tileLayer(meta.tile, {attribution:'© ' + meta.attr, opacity:meta.opacity}).addTo(m);

      // Ctrl/⌘ 按住时临时放行滚轮缩放（Leaflet 自行 preventDefault，不触发浏览器页面缩放）；全局只注册一次
      if(!window.__wheelGate){
        window.__wheelGate = true;
        const wheelGate = e => { maps.forEach(mm => { if(mm && mm.scrollWheelZoom) (e.ctrlKey || e.metaKey) ? mm.scrollWheelZoom.enable() : mm.scrollWheelZoom.disable(); }); };
        document.addEventListener('keydown', wheelGate);
        document.addEventListener('keyup', wheelGate);
      }

      // P0 · 主题化缩放/复位控件组（替代 Leaflet 默认控件）：＋ / － / 复位，键盘可达 + aria-label
      const mapbox = m.getContainer().closest('.mapbox');
      if(mapbox){
        const ctl = document.createElement('div');
        ctl.className = 'mapctl';
        ctl.innerHTML = `<button type="button" class="mc-btn" data-act="in" aria-label="${esc(I18N[lang].zoomIn)}">＋</button>`
          + `<button type="button" class="mc-btn" data-act="out" aria-label="${esc(I18N[lang].zoomOut)}">－</button>`
          + `<button type="button" class="mc-btn" data-act="reset" aria-label="${esc(I18N[lang].resetView)}">⌖</button>`;
        ctl.addEventListener('click', e => {
          const b = e.target.closest('.mc-btn'); if(!b) return;
          if(b.dataset.act === 'in') m.zoomIn();
          else if(b.dataset.act === 'out') m.zoomOut();
          else m.panTo(home.center, {animate:true, duration:0.55});
        });
        mapbox.appendChild(ctl);
        // B1 · 罗盘指针指向该层首页站点：home.center 为 [lat,lng]，偏角自北顺时针
        const nd = mapbox.querySelector('.c-needle');
        if(nd){
          const setBearing = () => {
            const c = m.getCenter();
            const ang = Math.atan2(home.center[1] - c.lng, home.center[0] - c.lat) * 180 / Math.PI;
            nd.style.transform = `rotate(${ang.toFixed(1)}deg)`;
          };
          m.on('move', setBearing); setBearing();
        }
      }

      // 炬火模式：光晕跟随指针，点击要素/空白时落在该点
      const box = document.querySelector('#slices .slice:nth-child(' + (i+1) + ') .mapbox') || m.getContainer().parentElement;
      if(box){
        box.addEventListener('mousemove', e => {
          const r = box.getBoundingClientRect();
          box.style.setProperty('--tx', (e.clientX - r.left) + 'px');
          box.style.setProperty('--ty', (e.clientY - r.top) + 'px');
        });
        box.addEventListener('mouseleave', () => { box.style.setProperty('--tx', '50%'); box.style.setProperty('--ty', '55%'); });
        m.on('click', e => { box.style.setProperty('--tx', e.containerPoint.x + 'px'); box.style.setProperty('--ty', e.containerPoint.y + 'px'); });
      }

      // 地貌叠层：内缩等高环，模拟岩层剖面
      const contours = [];
      fc.features.forEach(f => {
        if(f.properties.kind !== 'landform') return;
        [.82,.66,.50,.34].forEach((k,ci) => contours.push({
          type:'Feature',
          properties:{kind:'contour', band:f.properties.band, op:[.2,.16,.12,.08][ci]},
          geometry:{type:'Polygon', coordinates:[shrinkRing(f.geometry.coordinates[0], k)]}
        }));
        const pin = L.marker(f.properties.pos, {icon:photoIcon(f.properties.key, true)}).addTo(m);
        PIN_REFS[f.properties.key] = pin;
        bindFeature(f, pin, m);
      });
      if(contours.length) L.geoJSON({type:'FeatureCollection', features:contours}, {style:f => geoStyle(f, key), interactive:false}).addTo(m);
      L.geoJSON(fc, {
        style:f => geoStyle(f, key),
        pointToLayer:(f, latlng) => { const mk = L.marker(latlng, {icon:photoIcon(f.properties.key, key === 'civ')}); PIN_REFS[f.properties.key] = mk; return mk; },
        onEachFeature:(f, layer) => bindFeature(f, layer, m)
      }).addTo(m);

      // 3D 入口图钉：地图先显示，点击坐标后再打开对应立体模型
      addModelPins(i, m);

      if(key === 'civ' || key === 'now') initGlide(m, fc);
      renderCorridor(m, key);
      // 渐进式 LOD：缩放阈值按各层初始视角设定，站点全集自动生效（补点无需再改名单）
      // 总览（zoom < 阈值）→ 走廊骨架 + 统一小点；放大 → 照片图钉 + 常显标签
      const lodZoom = key === 'geo' ? 9 : key === 'civ' ? 8 : 12;
      const applyLod = () => {
        const detail = m.getZoom() >= lodZoom;
        m.getContainer().classList.toggle('lod-detail', detail);
        m.getContainer().classList.toggle('lod-overview', !detail);
      };
      m.on('zoomend', applyLod); applyLod();
      m.on('zoomend moveend', () => {
        clearTimeout(m.__zyDeoverlapT);
        m.__zyDeoverlapT = setTimeout(() => deoverlapPins(m), 80);
      });
      setTimeout(() => deoverlapPins(m), 120);
      // 测绘感：右下角坐标读数随地图移动实时刷新
      const coordEl = document.getElementById('coords'+i);
      if(coordEl) m.on('move', () => { const c = m.getCenter(); coordEl.textContent = fmtCoord([c.lat, c.lng]); });
      // 容器尺寸守卫：地图初始化时页面可能还 display:none（量到 0），用 ResizeObserver 在尺寸落定后自动铺满瓦片
      const mapBox = m.getContainer();
      if(window.ResizeObserver){ const ro = new ResizeObserver(() => settleMap(m)); ro.observe(mapBox); }
      maps.push(m);
    });
    setNarrativeChapter(0, 0, false);

    const slices = document.getElementById('slices');
    const hint = document.getElementById('scrollHint');
    const tP = document.getElementById('tProgress');
    // 三层年代色调目标值，转场时按滚动进度在相邻两层间插值
    const FILTERS = [
      {sep:.24,hue:-12,sat:1.4,con:1.07,bri:.94},
      {sep:.58,hue:14,sat:1,con:1.14,bri:.88},
      {sep:.34,hue:26,sat:1.05,con:1.06,bri:.98}
    ];
    slices.addEventListener('scroll', () => {
      const st = slices.scrollTop, ch = slices.clientHeight;
      // 顶部时间读数尺：尺度随滚动被揭开，读数在对数时间轴上实时插值
      const scrollTotal = slices.scrollHeight - ch;
      const sp = scrollTotal > 0 ? Math.max(0, Math.min(1, st / scrollTotal)) : 0;
      if(tP) tP.style.setProperty('--p', sp.toFixed(4));
      // 时间探针：随读数在地形上移动——仪表盘变成探针在岩层上钻探
      document.querySelectorAll('.slice').forEach(sl => {
        const probe = sl.querySelector('.time-probe');
        if(probe) probe.style.setProperty('--probe', sp.toFixed(4));
      });
      const rd = document.getElementById('tReadout');
      if(rd){ const v = timeReadout(sp); if(rd.textContent !== v) rd.textContent = v; }
      const idx = Math.round(st / ch);
      if(idx !== current && idx >= 0 && idx < SLICES.length){
        current = idx;
        if(document.body) document.body.dataset.era = SLICES[idx].cls;
        document.querySelectorAll('.timeaxis .tp').forEach((t,k) => {
          t.classList.toggle('on', k === idx);
          if(k === idx) t.setAttribute('aria-current','true'); else t.removeAttribute('aria-current');
        });
        document.querySelectorAll('.slice').forEach((sl,k) => sl.classList.toggle('on', k === idx));
        updateTimeAxis(idx); // 对数压缩尺的光带扫到当前地层段
        closeIntel(true); // 自动关卡：不打断导览（导览换章也要走这里）
        playSlice(idx);
      }
      const storySlice = Math.max(0, Math.min(SLICES.length - 1, Math.floor(st / Math.max(1, ch))));
      const local = Math.max(0, Math.min(1, (st - storySlice * ch) / Math.max(1, ch)));
      const cc = (NARRATIVE_CHAPTERS[storySlice] || []).length || 1;
      const chapterIdx = Math.min(cc - 1, Math.floor(local * cc));
      setNarrativeChapter(storySlice, chapterIdx, false);
      hint.classList.toggle('gone', st > 40);
      // 引导 · 常驻层间导航：随当前层刷新「下一层 / 回到起点」文案
      const pill = document.getElementById('nextPill');
      if(pill){
        const L = I18N[lang];
        const lb = idx < SLICES.length - 1 ? L.nextLayer + ' · ' + L['layer' + (idx + 1)] + ' ↓' : L.backTop + ' ↑';
        if(pill.dataset.lb !== lb){ pill.dataset.lb = lb; pill.textContent = lb; }
      }
      // P1 · 转场：相邻两层的年代色调连续插值 + 地层擦除——看到的是年代流过，不是滤镜跳变
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const fl = st / Math.max(1,ch), base = Math.floor(fl), frac = fl - base;
      const crossing = !reduce && frac > 0.04 && frac < 0.96 && base >= 0 && base < SLICES.length - 1;
      document.querySelectorAll('.slice').forEach((sl,k) => {
        // 年代色调插值：当前层向下一层靠拢，下一层从当前层过渡而来
        if(crossing && (k === base || k === base + 1)){
          const f = k === base ? frac : 1 - frac;
          const t = FILTERS[k], o = FILTERS[k === base ? base + 1 : base];
          const lerp = (a,b) => a + (b - a) * f * .85;
          sl.style.setProperty('--sep', lerp(t.sep,o.sep).toFixed(3));
          sl.style.setProperty('--hue', lerp(t.hue,o.hue).toFixed(1) + 'deg');
          sl.style.setProperty('--sat', lerp(t.sat,o.sat).toFixed(3));
          sl.style.setProperty('--con', lerp(t.con,o.con).toFixed(3));
          sl.style.setProperty('--bri', lerp(t.bri,o.bri).toFixed(3));
          const wipe = sl.querySelector('.strata-wipe');
          if(wipe){
            wipe.style.opacity = (Math.sin(f*Math.PI)*.62).toFixed(3);
            wipe.style.setProperty('--wipe', (f*100).toFixed(1)+'%');
            // 接缝随时间推进扫过：旧层向下、新层向上，两个时间切面在同一画面拼合
            wipe.style.setProperty('--seam', ((k === base ? f : 1-f)*100).toFixed(1)+'%');
          }
        } else {
          ['--sep','--hue','--sat','--con','--bri'].forEach(p => sl.style.removeProperty(p));
          const wipe = sl.querySelector('.strata-wipe');
          if(wipe) wipe.style.opacity = '0';
        }
        // 地图短暂同屏（交叉透明度）：两层时间在一个画面里并置
        const m = maps[k];
        if(m && m.getContainer()){
          let o = 1;
          if(crossing){ if(k === base) o = 1 - frac * .4; else if(k === base + 1) o = .6 + frac * .4; }
          m.getContainer().style.opacity = (o >= 1 ? '' : o.toFixed(2));
        }
        // 滚动视差：标题/篇章随滚动轻微位移；reduce-motion 用户保持静止
        if(!reduce){
          const p = (k*ch - st) / ch;
          const sig = sl.querySelector('.sig'), chap = sl.querySelector('.chap');
          if(sig) sig.style.transform = `translateY(${p*28}px)`;
          if(chap) chap.style.transform = `translateY(${p*18}px)`;
          // 叠合视差：岩层（上）与古道（下）差速反向位移——两层时间被拉开/合拢
          const ft = sl.querySelector('.fold-top'), fb = sl.querySelector('.fold-btm');
          if(ft) ft.style.transform = `scale(1.14) translateY(${(p*30).toFixed(1)}px)`;
          if(fb) fb.style.transform = `scale(1.08) translateY(${(p*-14).toFixed(1)}px)`;
        }
      });
    }, {passive:true});
  }

  // ================= 丝路行进光点 =================
  function pointOnPath(pts, t){
    const segs = pts.length - 1, x = Math.min(t, .9999) * segs, i = Math.floor(x), f = x - i;
    const a = pts[i], b = pts[i+1] || pts[i];
    return [a[0] + (b[0]-a[0])*f, a[1] + (b[1]-a[1])*f];
  }
  function initGlide(m, fc){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    fc.features.filter(f => f.properties.kind === 'route').forEach(f => {
      const pts = f.geometry.coordinates.map(c => [c[1], c[0]]);
      const dot = L.circleMarker(pts[0], {radius:2.4, weight:0, fillColor:f.properties.color, fillOpacity:1, interactive:false}).addTo(m);
      glide.push({pts, dot, t:Math.random()});
    });
    if(!glideTimer) glideTimer = setInterval(tickGlide, 90);
  }
  function tickGlide(){
    const tl = document.getElementById('timeline');
    if(!tl || !tl.classList.contains('active') || document.hidden) return;
    glide.forEach(g => { g.t += .0022; if(g.t > 1) g.t = 0; g.dot.setLatLng(pointOnPath(g.pts, g.t)); });
  }

  // ================= 图例 =================
  function buildLegend(i){
    const el = document.getElementById('legend'+i); if(!el) return;
    const key = MAP_KEYS[i], fc = GEO[key];
    let rows = '', title = '';
    const row = (color, text, dot) => `<div class="row" title="${esc(text)}" data-short="${esc(String(text).slice(0,2))}"><span class="sw ${dot?'dot':''}" style="background:${color}"></span><em>${esc(text)}</em></div>`;
    if(key === 'geo'){
      title = I18N[lang].lgGeo;
      fc.features.filter(f => f.properties.kind === 'landform').forEach(f => { rows += row(f.properties.band, f.properties.name[lang]); });
      rows += row('rgba(255,255,255,.4)', I18N[lang].lgSchematic);
    } else if(key === 'civ'){
      title = I18N[lang].lgCiv;
      fc.features.filter(f => f.properties.kind === 'route').forEach(f => { rows += row(f.properties.color, f.properties.name[lang]); });
      fc.features.filter(f => f.properties.kind === 'site').forEach(f => { rows += row('var(--gold)', f.properties.name[lang], true); });
    } else {
      title = I18N[lang].lgNow;
      fc.features.filter(f => f.properties.kind === 'walk').forEach(f => { rows += row('#8fd3e0', f.properties.name[lang]); });
      fc.features.filter(f => f.properties.kind === 'poi').forEach(f => { rows += row('var(--gold)', f.properties.name[lang], true); });
    }
    el.innerHTML = `<div class="lt">${esc(title)}</div>${rows}`;
  }

  // ================= 开场粒子 =================
  function initDust(){
    const c = document.getElementById('dust'), ctx = c.getContext('2d');
    let w, h, ps = [];
    function resize(){w = c.width = innerWidth; h = c.height = innerHeight;}
    resize(); addEventListener('resize', resize);
    const N = 70;
    for(let i=0;i<N;i++){
      const big = i < 12; // 前 12 颗为带辉光的「浮尘」
      ps.push({x:Math.random()*w, y:Math.random()*h,
        r: big ? Math.random()*1.6+2.2 : Math.random()*1.6+.4,
        vx:(Math.random()-.5)*.15, vy:-(Math.random()*.25+.05)*(big?.5:1),
        a:Math.random()*.6+.2, tw:Math.random()*Math.PI*2, big});
    }
    function tick(){
      ctx.clearRect(0,0,w,h);
      ps.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.tw += .02;
        if(p.y < -10){p.y = h+10; p.x = Math.random()*w;}
        if(p.x < -10) p.x = w+10; if(p.x > w+10) p.x = -10;
        const a = p.a * (0.6 + 0.4*Math.sin(p.tw));
        if(p.big){
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r*3.2);
          g.addColorStop(0, `rgba(255,214,160,${(a*.9).toFixed(3)})`);
          g.addColorStop(.4, `rgba(232,160,84,${(a*.35).toFixed(3)})`);
          g.addColorStop(1, 'rgba(232,160,84,0)');
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r*3.2, 0, Math.PI*2);
          ctx.fillStyle = g; ctx.fill();
        } else {
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
          ctx.fillStyle = `rgba(224,168,79,${a.toFixed(3)})`; ctx.fill();
        }
      });
      requestAnimationFrame(tick);
    }
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches) tick();
  }

  // ================= 众包国际传播 · 故事平台 =================
  const CONTRIB_KEY = 'zy_contributions';
  // 话题横幅：四幅程序化丹霞/丝路剪影（与情报卡兜底山景同语言）
  const BANNERS = {
    heritage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 150' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23f3d9a0'/%3E%3Cstop offset='.6' stop-color='%23e8a06a'/%3E%3Cstop offset='1' stop-color='%23c65f35'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='150' fill='url(%23a)'/%3E%3Ccircle cx='505' cy='56' r='28' fill='rgba(255,240,205,.85)'/%3E%3Cpath d='M0 106 L90 84 L170 104 L250 88 L330 106 L410 92 L490 108 L570 96 L640 106 L640 150 L0 150 Z' fill='%23a34a28' opacity='.85'/%3E%3Cpath d='M252 104 L252 60 L264 52 L276 60 L276 104 Z' fill='%237c351d'/%3E%3Crect x='246' y='68' width='36' height='6' fill='%237c351d'/%3E%3Crect x='244' y='82' width='40' height='6' fill='%237c351d'/%3E%3Cpath d='M0 130 L120 112 L260 130 L400 116 L540 132 L640 122 L640 150 L0 150 Z' fill='%236b2a15'/%3E%3C/svg%3E")`,
    exchange:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 150' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3ClinearGradient id='b' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23f6d8a8'/%3E%3Cstop offset='.55' stop-color='%23eeb277'/%3E%3Cstop offset='1' stop-color='%23d47a3f'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='150' fill='url(%23b)'/%3E%3Ccircle cx='320' cy='74' r='40' fill='rgba(255,243,210,.9)'/%3E%3Cpath d='M0 108 L110 92 L220 106 L330 90 L440 108 L550 94 L640 104 L640 150 L0 150 Z' fill='%23b0562e' opacity='.9'/%3E%3Cg fill='%23713a1c'%3E%3Cpath d='M96 116 q6 -9 12 0 q6 -9 12 0 l0 4 l-24 0 Z'/%3E%3Cpath d='M148 112 q6 -9 12 0 q6 -9 12 0 l0 4 l-24 0 Z'/%3E%3Cpath d='M204 116 q6 -9 12 0 q6 -9 12 0 l0 4 l-24 0 Z'/%3E%3C/g%3E%3Cpath d='M0 138 L140 124 L300 140 L460 126 L640 138 L640 150 L0 150 Z' fill='%238f3d22'/%3E%3C/svg%3E")`,
    life:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 150' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3ClinearGradient id='c' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23f2e2bd'/%3E%3Cstop offset='.6' stop-color='%23e3c189'/%3E%3Cstop offset='1' stop-color='%23c99a5e'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='150' fill='url(%23c)'/%3E%3Ccircle cx='150' cy='52' r='20' fill='%23b03a24' opacity='.8'/%3E%3Ccircle cx='335' cy='46' r='16' fill='%23b03a24' opacity='.65'/%3E%3Cpath d='M0 96 L60 82 L120 96 L180 80 L240 96 L300 82 L360 96 L420 80 L480 96 L540 82 L600 96 L640 88 L640 150 L0 150 Z' fill='%23a87944' opacity='.92'/%3E%3Cpath d='M0 124 L90 108 L200 126 L310 110 L430 128 L540 112 L640 124 L640 150 L0 150 Z' fill='%237c5428'/%3E%3C/svg%3E")`,
    beltroad:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 150' preserveAspectRatio='xMidYMid slice'%3E%3Cdefs%3E%3ClinearGradient id='d' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23dfe6d2'/%3E%3Cstop offset='.55' stop-color='%23b8c9a6'/%3E%3Cstop offset='1' stop-color='%237a9a6e'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='150' fill='url(%23d)'/%3E%3Cpath d='M0 100 L110 74 L230 98 L350 72 L470 100 L580 78 L640 92 L640 150 L0 150 Z' fill='%235f8560' opacity='.9'/%3E%3Cpath d='M0 150 C 180 122 170 96 320 100 C 470 104 480 76 640 66' stroke='%23f2ecdb' stroke-width='8' fill='none' stroke-dasharray='16 10' opacity='.9'/%3E%3Ccircle cx='320' cy='100' r='5' fill='%23e0a84f'/%3E%3Ccircle cx='480' cy='79' r='5' fill='%23e0a84f' opacity='.7'/%3E%3Cpath d='M0 134 L160 122 L340 136 L500 124 L640 132 L640 150 L0 150 Z' fill='%234e6e46'/%3E%3C/svg%3E")`
  };
  // C · 统一摄影配图（AI 实景 · 丹霞暖调，替代扁平 SVG）
  BANNERS.heritage = 'url("assets/banners/banner-heritage.webp")';
  BANNERS.exchange = 'url("assets/banners/banner-exchange.webp")';
  BANNERS.life = 'url("assets/banners/banner-life.webp")';
  BANNERS.beltroad = 'url("assets/banners/banner-beltroad.webp")';
  function loadStories(){
    let list = [];
    try{ list = JSON.parse(localStorage.getItem(CONTRIB_KEY) || '[]'); }catch(e){ list = []; }
    if(!list.length){
      try{
        const old = JSON.parse(localStorage.getItem('zy_stories') || '[]');
        if(old.length){
          list = old.map(s => ({id:s.id, title:s.name, author:s.name, origin:'', topic:'life', body:s.text, ts:s.ts||Date.now(), likes:s.likes||0, liked:s.liked||false}));
          localStorage.setItem(CONTRIB_KEY, JSON.stringify(list));
        }
      }catch(e){}
    }
    return list;
  }
  function saveStories(s){localStorage.setItem(CONTRIB_KEY, JSON.stringify(s)); renderSeals();}
  // ===== 多媒体基建：视频入 IndexedDB（大文件），图片压缩后随投稿存 localStorage =====
  function idbOpen(){return new Promise((res, rej) => {
    const r = indexedDB.open('zy_media', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('m');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });}
  async function idbPut(k, blob){const db = await idbOpen(); return new Promise((res, rej) => {
    const tx = db.transaction('m', 'readwrite'); tx.objectStore('m').put(blob, k);
    tx.oncomplete = res; tx.onerror = () => rej(tx.error);
  });}
  async function idbGet(k){const db = await idbOpen(); return new Promise((res, rej) => {
    const q = db.transaction('m', 'readonly').objectStore('m').get(k);
    q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error);
  });}
  async function idbDel(k){try{const db = await idbOpen(); const tx = db.transaction('m', 'readwrite'); tx.objectStore('m').delete(k);}catch(e){}}
  const vidUrls = {};
  async function getVidUrl(mid){let u = vidUrls[mid]; if(!u){const b = await idbGet(mid); if(!b) return null; u = URL.createObjectURL(b); vidUrls[mid] = u;} return u;}
  function compressImage(file, cb){
    const fr = new FileReader();
    fr.onload = () => { const im = new Image();
      im.onload = () => {
        const max = 1080; let w = im.width, h = im.height;
        if(w > max || h > max){ const r = Math.min(max / w, max / h); w = Math.round(w * r); h = Math.round(h * r); }
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        c.getContext('2d').drawImage(im, 0, 0, w, h);
        cb(c.toDataURL('image/jpeg', .72));
      };
      im.onerror = () => showToast(I18N[lang].mediaBad); im.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  function grabPoster(file){ // 抓视频第一帧做封面
    return new Promise((res, rej) => {
      const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.preload = 'metadata';
      v.onloadedmetadata = () => { try{ v.currentTime = Math.min(.4, (v.duration || 1) / 3); }catch(e){ res(''); } };
      v.onseeked = () => { try{
        const c = document.createElement('canvas'); const r = Math.min(320 / v.videoWidth, 320 / v.videoHeight);
        c.width = Math.round(v.videoWidth * r); c.height = Math.round(v.videoHeight * r);
        c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .6));
      }catch(e){ res(''); } };
      v.onerror = () => rej(new Error('meta')); v.src = URL.createObjectURL(file);
    });
  }
  // 相对时间：Intl.RelativeTimeFormat（按当前语言自动本地化）
  const RTF = {};
  function timeAgo(ts){
    const n = Number(ts);
    if(!Number.isFinite(n) || n <= 0) return '';
    const s = Math.max(0, Math.floor((Date.now() - n) / 1000));
    const rtf = RTF[lang] || (RTF[lang] = new Intl.RelativeTimeFormat(lang, {numeric:'auto'}));
    if(s < 60) return rtf.format(-s, 'second');
    if(s < 3600) return rtf.format(-Math.floor(s/60), 'minute');
    if(s < 86400) return rtf.format(-Math.floor(s/3600), 'hour');
    return rtf.format(-Math.floor(s/86400), 'day');
  }
  function topicName(id){const t = TOPICS.find(t => t.id === id); return t ? t[lang] : '';}
  function avatarOf(name){return `<span class="avatar">${esc([...(name || (lang === 'zh' ? '旅' : 'T'))][0])}</span>`;}
  function mediaBlock(s){
    const m = s.media || []; if(!m.length) return '';
    const n = Math.min(m.length, 4);
    return `<div class="smedia n${n}">${m.slice(0, 4).map((x, i) => x.t === 'img'
      ? `<button type="button" class="smi" aria-label="View media" onclick="openLightbox('${esc(s.id)}',${i})"><img src="${x.src}" loading="lazy" alt=""></button>`
      : `<button type="button" class="smi svid" aria-label="Play video" onclick="openLightbox('${esc(s.id)}',${i})"><img src="${x.poster || ''}" alt=""><i class="vplay"></i></button>`
    ).join('')}</div>`;
  }
  function bodyBlock(s){
    const clamp = (s.body || '').length > 100;
    return `<p class="body${clamp ? ' clamp' : ''}">${esc(s.body)}</p>${clamp ? `<button class="more" onclick="toggleMore(this)">${esc(I18N[lang].moreBtn)}</button>` : ''}`;
  }
  function toggleMore(btn){
    const p = btn.previousElementSibling; const on = p.classList.toggle('clamp');
    btn.textContent = on ? I18N[lang].moreBtn : I18N[lang].lessBtn;
  }
  function storyCard(s, i){
    return `<article class="story t-${esc(s.topic)}" data-id="${esc(s.id)}" style="animation-delay:${Math.min(i||0,8)*70}ms">
      <div class="shead">${avatarOf(s.author)}<div class="swho"><b>${esc(s.author)}</b><span>${s.origin ? esc(s.origin) + ' · ' : ''}${timeAgo(s.ts)}</span></div><span class="topic-tag">${esc(topicName(s.topic))}</span></div>
      <h3 class="headline">${esc(s.title)}</h3>
      ${bodyBlock(s)}
      ${mediaBlock(s)}
      <div class="acts">
        <button class="abtn like ${s.liked?'on':''}" onclick="likeStory('${s.id}')"><span class="heart">♥</span><span class="n">${s.likes||''}</span></button>
        <button class="abtn pickb ${s.picked?'on':''}" onclick="togglePick('${s.id}')">${s.picked?'★':'☆'} <span>${esc(s.picked?I18N[lang].unPick:I18N[lang].markPick)}</span></button>
        <button class="abtn shareb" onclick="shareStory('${s.id}')">↗ <span>${esc(I18N[lang].share)}</span></button>
        <button class="abtn del" onclick="deleteStory('${s.id}')" aria-label="${esc(I18N[lang].delStory)}">×</button>
      </div>
    </article>`;
  }
  function pickedCard(s, i){
    return `<article class="story featured t-${esc(s.topic)}" data-id="${esc(s.id)}" style="animation-delay:${Math.min(i||0,8)*70}ms">
      <div class="shead">${avatarOf(s.author)}<div class="swho"><b>${esc(s.author)}</b><span>${s.origin ? esc(s.origin) + ' · ' : ''}${timeAgo(s.ts)}</span></div><span class="topic-tag">★ ${esc(I18N[lang].pickedTag)}</span></div>
      <h3 class="headline">${esc(s.title)}</h3>
      ${bodyBlock(s)}
      ${mediaBlock(s)}
      <div class="acts">
        <button class="abtn like ${s.liked?'on':''}" onclick="likeStory('${s.id}')"><span class="heart">♥</span><span class="n">${s.likes||''}</span></button>
        <button class="abtn pickb on" onclick="togglePick('${s.id}')">★ <span>${esc(I18N[lang].unPick)}</span></button>
        <button class="abtn shareb" onclick="shareStory('${s.id}')">↗ <span>${esc(I18N[lang].share)}</span></button>
        <button class="abtn del" onclick="deleteStory('${s.id}')" aria-label="${esc(I18N[lang].delStory)}">×</button>
      </div>
    </article>`;
  }
  let wallFilterId = 'all';
  function matchesFilter(topic){ return wallFilterId === 'all' || topic === wallFilterId; }
  function buildWallFilter(){
    const p = document.getElementById('wallFilter'); if(!p) return;
    p.innerHTML = `<button type="button" data-id="all" class="${wallFilterId==='all'?'on':''}">${esc(I18N[lang].filterAll)}</button>` +
      TOPICS.map(t => `<button type="button" data-id="${t.id}" class="${wallFilterId===t.id?'on':''}">${esc(t[lang])}</button>`).join('');
    p.querySelectorAll('button').forEach(s => s.onclick = () => { wallFilterId = s.dataset.id; buildWallFilter(); renderWall(); });
  }
  function togglePick(id){
    const s = loadStories(); const it = s.find(x => x.id === id); if(!it) return;
    it.picked = !it.picked; saveStories(s); renderWall();
    const btn = document.querySelector(`.story[data-id="${id}"] .pick`);
    if(btn && it.picked) btn.classList.add('lit');
  }
  // ===== P2 叙事层 · 可见性差距（定性版，无具体数字，差距本身即论点） =====
  const VGAP = [
    {cls:'low', pct:92, city:{en:"Xi'an", zh:'西安'}, sub:{en:'Terracotta benchmark', zh:'兵马俑坐标'}, tag:{en:'Extensive coverage · guidebooks, apps, tours', zh:'报道密集 · 指南与线路齐全'}},
    {cls:'mid', pct:58, city:{en:'Dunhuang', zh:'敦煌'}, sub:{en:'Mogao gravity', zh:'莫高窟引力'}, tag:{en:'Moderate · often tied to the caves', zh:'中等 · 常附属于石窟叙事'}},
    {cls:'hot', pct:8, city:{en:'Zhangye', zh:'张掖'}, sub:{en:'The folded heart', zh:'褶皱之心'}, tag:{en:'Fragmented · scattered traces', zh:'碎片化 · 只言片语'}}
  ];
  const VG_TEXT = {
    kicker:{en:'Why this platform exists', zh:'为什么需要这个平台'},
    title:{en:'The Visibility Gap', zh:'可见性差距'},
    deck:{en:`In English-language coverage of the Hexi Corridor, one city takes the shelf. Zhangye — the most folded landscape of the corridor — survives as fragments: forum posts, a line in an old guidebook. The story exists. The coverage does not.`, zh:'在英文世界的河西走廊叙事里，一座城市占据了书架。而拥有走廊最复杂褶皱的张掖，只以碎片幸存——论坛的帖子、旧指南里的一行字。故事存在，报道缺席。'},
    note:{en:'A qualitative reading of English-language presence, not a statistic. The gap itself is the argument.', zh:'这是对英文报道存在感的定性对照，而非统计数据——差距本身即是论点。'},
    here:{en:'THIS PROJECT LIVES HERE', zh:'本项目就在这里'}
  };
  function renderVsgap(){
    const el = document.getElementById('vsgap'); if(!el) return;
    // P0-A · 步进点亮：三行对比依次显影（复用 reveal 观察器），差距被"读"出来而非一次摊开
    const rows = VGAP.map((r,i) => `<div class="vgap-row reveal ${r.cls}" style="transition-delay:${i * 0.18}s">
      <div class="vgap-city">${esc(r.city[lang])}<small>${esc(r.sub[lang])}</small></div>
      <div class="vgap-track"><div class="vgap-fill" data-w="${r.pct}"></div></div>
      <div class="vgap-tag">${esc(r.tag[lang])}${r.cls==='hot'?`<div class="vgap-here">${esc(VG_TEXT.here[lang])}</div>`:''}</div>
    </div>`).join('');
    el.innerHTML = `<div class="vsgap-kicker">${esc(VG_TEXT.kicker[lang])}</div>
      <div class="vsgap-title">${esc(VG_TEXT.title[lang])}</div>
      <div class="vsgap-deck">${esc(VG_TEXT.deck[lang])}</div>
      <div class="vsgap-rows">${rows}</div>
      <div class="vsgap-note">${esc(VG_TEXT.note[lang])}</div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.querySelectorAll('.vgap-fill').forEach(f => f.style.width = f.dataset.w + '%');
    }));
    observeReveals(); // 重建后的步进行重新纳入观察
  }
  // ===== P2 叙事层 · 多语轮播（一个故事，三种语言——再传播的闭环） =====
  const MLQ = {
    tag:{en:'Heritage', zh:'丝路遗产'},
    author:'Dr. Elena Ruiz', origin:{en:'Spain', zh:'西班牙'},
    label:{en:'ONE STORY · THREE LANGUAGES', zh:'一个故事 · 三种语言'},
    sub:{en:'The re-propagation loop: gathered in one tongue, retold in every other.', zh:'再传播的闭环：用一种语言汇聚，用每一种语言再讲述。'},
    langs:['en','zh','es'],
    chip:{en:'EN', zh:'中文', es:'ES'},
    body:{
      en:`The Danxia cliffs are not scenery — they are an archive. Every red band is a chapter written over 100 million years ago. I came for the rocks; I stayed for the silence between them.`,
      zh:`丹霞不是风景，是一卷档案。每一道红，都是一亿多年前写下的一章。我为石头而来，却为石间的寂静留下。`,
      es:`Los acantilados de Danxia no son paisaje: son un archivo. Cada franja roja es un capítulo escrito hace 200 millones de años. Vine por las rocas; me quedé por el silencio entre ellas.`
    }
  };
  let mlqTimer = null;
  function mlqShow(){
    const el = document.getElementById('mlq'); if(!el) return;
    const c = lang;
    el.innerHTML = `<div class="mlq-label">${esc(MLQ.label[c])}</div>
      <div class="mlq-sub">${esc(MLQ.sub[c])}</div>
      <div class="mlq-body in">${esc(MLQ.body[c] || MLQ.body.en)}</div>
      <div class="mlq-meta"><span class="topic-tag">${esc(MLQ.tag[c])}</span> ${esc(MLQ.author)} · ${esc(MLQ.origin[c])}</div>
      <div class="mlq-chips"><span class="mlq-chip on">${esc(c === 'zh' ? '中文' : 'EN')}</span></div>`;
  }
  function startMlq(){
    mlqShow();
    clearInterval(mlqTimer);
  }
  function renderWallStats(){
    const el = document.getElementById('wallStats'); if(!el) return;
    const stories = loadStories();
    const arts = [...FEATURED, ...stories];
    const regions = new Set(arts.map(a => a.origin ? (typeof a.origin === 'string' ? a.origin : a.origin[lang]) : '').filter(Boolean));
    const voices = new Set(arts.map(a => a.author).filter(Boolean));
    const kk = document.getElementById('wallKicker');
    if(kk) kk.innerHTML = I18N[lang].wallTimeKicker.replace('$1', `<em>${regions.size}</em>`);
    el.innerHTML = `<div class="ws"><b data-n="${arts.length}">0</b><span>${I18N[lang].statsStories}</span></div>` +
      `<div class="ws"><b data-n="${regions.size}">0</b><span>${I18N[lang].statsOrigins}</span></div>` +
      `<div class="ws"><b data-n="${voices.size}">0</b><span>${I18N[lang].statsVoices}</span></div>` +
      `<div class="ws-note">${I18N[lang].wallTimeKicker.replace('$1', `<em>${regions.size}</em>`)}</div>`;
    el.querySelectorAll('b').forEach(b => {
      const n = +b.dataset.n; if(!n){ b.textContent = n; return; }
      const t0 = performance.now();
      const step = t => { const p = Math.min(1, (t - t0) / 900); b.textContent = Math.round(n * (0.15 + 0.85 * p * p)); if(p < 1) requestAnimationFrame(step); else b.textContent = n; };
      requestAnimationFrame(step);
    });
  }
  function renderWall(){
    const stories = loadStories();
    const picked = stories.filter(s => s.picked && matchesFilter(s.topic));
    const rest = stories.filter(s => !s.picked && matchesFilter(s.topic));
    renderVsgap();
    startMlq();
    renderWallStats();
    document.getElementById('featuredList').innerHTML =
      FEATURED.filter(f => matchesFilter(f.topic)).map((f, i) => `<article class="story featured t-${esc(f.topic)}" style="animation-delay:${Math.min(i,8)*80}ms">
      <div class="sban" data-topic="${esc(f.topic)}"></div><span class="fseal">${esc(I18N[lang].featSeal)}</span>
      <div class="story-top"><span class="topic-tag">${esc(topicName(f.topic))}</span><span class="when">${esc(f.origin[lang])}</span></div>
      <h3 class="headline">${esc(f.title[lang])}</h3>
      <div class="byline">${esc(f.author)}</div>
      <p class="body">${esc(f.body[lang])}</p>
      <div class="acts"><button class="abtn shareb" onclick="shareFeatured('${esc(f.id)}')">↗ <span>${esc(I18N[lang].share)}</span></button></div>
    </article>`).join('') + picked.map(pickedCard).join('');
    // data-uri 背景经 DOM API 注入（避开 HTML style 属性的引号冲突）
    document.querySelectorAll('#featuredList .sban').forEach(el => {
      el.style.backgroundImage = BANNERS[el.dataset.topic] || BANNERS.heritage;
    });

    const cl = document.getElementById('contributionList');
    cl.innerHTML = rest.length
      ? rest.map(storyCard).join('')
      : `<div class="empty">${EMPTY_ART}${wallFilterId==='all' ? esc(I18N[lang].emptyWall) : I18N[lang].noMatch}${wallFilterId==='all' ? `<button class="empty-cta" onclick="openAdd()">${esc(I18N[lang].emptyCta)}</button>` : ''}</div>`;
  }
  function openAdd(){
    document.getElementById('addForm').classList.toggle('show');
    if(document.getElementById('addForm').classList.contains('show')){
      document.getElementById('cAuthor').value = I18N[lang].authorDefault;
    }
  }
  function goWall(){ // 文牒页尾：把通关见闻写上故事墙（跳转 + 自动展开投稿表单）
    show('wall');
    setTimeout(() => { const f = document.getElementById('addForm'); if(f && !f.classList.contains('show')) openAdd(); }, 700);
  }
  function updateCounter(){
    const n = 800 - document.getElementById('cBody').value.length;
    document.getElementById('counter').textContent = n + ' ' + (lang === 'zh' ? '字' : 'ch left');
  }
  // ===== 投稿媒体：选择 → 压缩/抓帧 → 缩略图预览 → 发布入库 =====
  let pendingMedia = [];
  function pickMedia(input){
    const files = [...input.files]; input.value = '';
    if(!files.length) return;
    for(const f of files){
      if(pendingMedia.length >= 4){ showToast(I18N[lang].mediaMax); break; }
      if(f.type.startsWith('image/')){
        compressImage(f, d => { pendingMedia.push({t:'img', src:d}); renderMediaPick(); });
      } else if(f.type.startsWith('video/')){
        if(f.size > 30 * 1024 * 1024){ showToast(I18N[lang].mediaBig); continue; }
        grabPoster(f).then(poster => { pendingMedia.push({t:'vid', blob:f, poster}); renderMediaPick(); })
          .catch(() => { pendingMedia.push({t:'vid', blob:f, poster:''}); renderMediaPick(); });
      } else showToast(I18N[lang].mediaBad);
    }
  }
  function renderMediaPick(){
    const box = document.getElementById('mpThumbs'); if(!box) return;
    box.innerHTML = pendingMedia.map((m, i) => `<div class="mth"><img src="${m.t === 'img' ? m.src : (m.poster || '')}" alt="">${m.t === 'vid' ? '<span class="mv">▶</span>' : ''}<button onclick="removePendingMedia(${i})" aria-label="${esc(I18N[lang].delMedia)}">×</button></div>`).join('');
    const add = document.querySelector('.mp-add'); if(add) add.style.display = pendingMedia.length >= 4 ? 'none' : '';
  }
  function removePendingMedia(i){ pendingMedia.splice(i, 1); renderMediaPick(); }
  function postStory(){
    const title = document.getElementById('cTitle').value.trim();
    const author = document.getElementById('cAuthor').value.trim();
    const origin = document.getElementById('cOrigin').value.trim();
    const body = document.getElementById('cBody').value.trim();
    if(!title || !body){showToast(lang === 'zh' ? '请填写标题和正文' : 'Please add a headline and your story'); return;}
    const sel = [...document.querySelectorAll('#topicsPick button')].find(x => x.classList.contains('on'));
    const topic = sel ? sel.dataset.id : 'life';
    const sid = 's' + Date.now() + Math.random().toString(36).slice(2,6);
    const media = [];
    for(const m of pendingMedia){
      if(m.t === 'img') media.push({t:'img', src:m.src});
      else { const mid = 'm_' + sid.slice(1) + '_' + media.length; idbPut(mid, m.blob).catch(()=>{}); media.push({t:'vid', idb:mid, poster:m.poster || ''}); }
    }
    const s = loadStories();
    s.unshift({id:sid, title, author:author||(lang==='zh'?'匿名旅人':'Anonymous'), origin, topic, body, ts:Date.now(), likes:0, liked:false, media});
    saveStories(s);
    pendingMedia = []; renderMediaPick();
    document.getElementById('cTitle').value = ''; document.getElementById('cOrigin').value = ''; document.getElementById('cBody').value = '';
    document.getElementById('addForm').classList.remove('show');
    updateCounter(); renderWall();
  }
  // ===== 灯箱：图片 / 视频放大观看 =====
  function openLightbox(sid, idx){
    const it = loadStories().find(x => x.id === sid); if(!it || !it.media || !it.media[idx]) return;
    const m = it.media[idx]; const body = document.getElementById('lbBody');
    if(m.t === 'img') body.innerHTML = `<img src="${m.src}" alt="">`;
    else { body.innerHTML = `<video controls autoplay playsinline></video>`; getVidUrl(m.idb).then(u => { if(u) body.querySelector('video').src = u; }); }
    document.getElementById('lbMask').classList.add('show');
  }
  function closeLightbox(){
    document.getElementById('lbMask').classList.remove('show');
    document.getElementById('lbBody').innerHTML = ''; // 停止视频播放
  }
  // ===== P0-2 · 分享闭环：体验 → 表达 → 上墙 → 精选 → 分享 → 回流 =====
  // Web 原型无法真唤起社交 App：点「分享」生成可传播的分享卡（深色调 + 金框 + 伪二维码 + Key Message 文案），
  // 弹层给两个兜底动作——复制文案 / 下载 PNG。二维码为确定性伪随机点阵 + 三个定位角（视觉占位，可换真码）。
  const SHARE_URL = location.href.split('#')[0].split('?')[0];
  let shareCanvas = null, shareText = '';
  function fallbackCopy(t){
    const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta);
    ta.select(); try{document.execCommand('copy');}catch(e){} ta.remove();
  }
  function drawQR(x, x0, y0, size, seedStr){
    let seed = 0; for(const ch of seedStr) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
    const rnd = () => { seed = (seed * 1103515245 + 12345) >>> 0; return (seed >>> 8) / 16777216; };
    const n = 21, cell = size / n;
    x.fillStyle = '#f6efdf'; x.fillRect(x0 - 5, y0 - 5, size + 10, size + 10);
    x.strokeStyle = 'rgba(74,44,18,.4)'; x.lineWidth = 1; x.strokeRect(x0 - 4.5, y0 - 4.5, size + 9, size + 9);
    x.fillStyle = '#171008';
    for(let r = 0; r < n; r++) for(let c = 0; c < n; c++){
      if((r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7)) continue;
      if(rnd() > .5) x.fillRect(x0 + c * cell + .5, y0 + r * cell + .5, cell - 1, cell - 1);
    }
    const finder = (fx, fy) => {
      x.fillStyle = '#171008'; x.fillRect(x0 + fx * cell, y0 + fy * cell, cell * 7, cell * 7);
      x.fillStyle = '#f6efdf'; x.fillRect(x0 + (fx + 1) * cell, y0 + (fy + 1) * cell, cell * 5, cell * 5);
      x.fillStyle = '#171008'; x.fillRect(x0 + (fx + 2) * cell, y0 + (fy + 2) * cell, cell * 3, cell * 3);
    };
    finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
  }
  function showShareModal(c, text){
    shareCanvas = c; shareText = text;
    document.getElementById('shareImg').src = c.toDataURL('image/png');
    document.getElementById('shareNote').textContent = I18N[lang].shareLine;
    document.getElementById('shareSub').textContent = I18N[lang].shareHint;
    document.getElementById('shareCopyBtn').textContent = I18N[lang].shareCopyBtn;
    document.getElementById('shareDlBtn').textContent = I18N[lang].shareDlBtn;
    document.getElementById('shareMask').classList.add('show');
  }
  function copyShareText(){
    const done = () => showToast(I18N[lang].shareCopied);
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(shareText).then(done).catch(() => { fallbackCopy(shareText); done(); });
    else { fallbackCopy(shareText); done(); }
  }
  function downloadShareCard(){
    if(!shareCanvas) return;
    const a = document.createElement('a'); a.download = 'zhangye-share-card.png'; a.href = shareCanvas.toDataURL('image/png'); a.click();
  }
  // ================= 统一牒面 drawPermit（A 轮：护照 / 我的护照 / 分享卡 三画布合一） =================
  // 一张牒面 = 牒头关防（随机倾角）+ 丹霞带 + 路线墨线 + 三印 + 二维码 + 出关火印
  function loadBandImg(cb){
    const band = new Image(); band.src = 'assets/banners/banner-danxia.webp';
    band.onload = () => cb(band); band.onerror = () => cb(null);
  }
  // 钤印随机倾角：真实的印从不两次落得一样
  function rndTilt(min, max){ return (min + Math.random() * (max - min)) * (Math.random() < .5 ? -1 : 1); }
  function permitSealDefs(){
    return [
      {zh:'山河', en:'Landscape', sealEn:'LAND', earned: clearedNames().length > 0},
      {zh:'市井', en:'Street', sealEn:'STREET', earned: loadDecodes().length > 0},
      {zh:'行记', en:'Travel-note', sealEn:'NOTE', earned: loadStories().length > 0}
    ];
  }
  function drawPermitSeal(x, cx, cy, s, seal){
    x.save(); x.translate(cx, cy); x.rotate(rndTilt(2, 6) * Math.PI / 180);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    if(seal.earned){
      x.globalAlpha = .84 + Math.random() * .12; // 墨色深浅每次微差
      x.fillStyle = '#b03a24'; x.fillRect(-s/2, -s/2, s, s);
      x.strokeStyle = 'rgba(243,226,194,.6)'; x.lineWidth = 1.5; x.strokeRect(-s/2 + 4, -s/2 + 4, s - 8, s - 8);
      x.fillStyle = '#f3e2c2';
      if(lang === 'zh'){
        x.font = '700 ' + Math.round(s * .34) + 'px "KaiTi","STKaiti", Georgia, serif';
        x.fillText(seal.zh[0], 0, -s/6); x.fillText(seal.zh[1], 0, s/6);
      } else {
        x.font = '700 ' + Math.round(s * .22) + 'px Georgia, serif';
        x.fillText(seal.sealEn || seal.en, 0, 0);
      }
    } else {
      x.setLineDash([3,3]); x.strokeStyle = 'rgba(176,58,36,.45)'; x.lineWidth = 1.5;
      x.strokeRect(-s/2, -s/2, s, s); x.setLineDash([]);
      x.fillStyle = 'rgba(176,58,36,.42)';
      if(lang === 'zh'){
        x.font = '700 ' + Math.round(s * .26) + 'px "KaiTi","STKaiti", Georgia, serif';
        x.fillText(seal.zh, 0, 0);
      }
    }
    x.restore();
  }
  // 路线墨线：底轨虚线为全程，实墨随已得印章数推进（出发 → 张掖 → 下一站）
  function drawPermitInk(x, y, n){
    const x0 = 80, x1 = 520, mx = x0 + (x1 - x0) * .52;
    x.setLineDash([2, 5]); x.strokeStyle = 'rgba(140,52,32,.35)'; x.lineWidth = 1.2;
    x.beginPath(); x.moveTo(x0, y); x.quadraticCurveTo((x0 + mx)/2, y - 7, mx, y); x.quadraticCurveTo((mx + x1)/2, y + 7, x1, y); x.stroke(); x.setLineDash([]);
    if(n > 0){
      x.strokeStyle = '#3a2c1a'; x.lineWidth = 2.4; x.lineCap = 'round';
      x.beginPath(); x.moveTo(x0, y); x.quadraticCurveTo((x0 + mx)/2, y - 7, mx, y);
      if(n >= 2) x.quadraticCurveTo((mx + x1)/2, y + 7, x1, y);
      x.stroke();
    }
    x.strokeStyle = 'rgba(140,52,32,.7)'; x.lineWidth = 1.5; x.beginPath(); x.arc(x0, y, 4, 0, Math.PI*2); x.stroke();
    x.fillStyle = '#b03a24'; x.beginPath(); x.arc(mx, y, 5, 0, Math.PI*2); x.fill();
    x.setLineDash([2,2]); x.beginPath(); x.arc(x1, y, 4, 0, Math.PI*2); x.stroke(); x.setLineDash([]);
    x.fillStyle = 'rgba(58,44,26,.55)'; x.font = '600 9px Georgia, serif'; x.fillText(lang === 'zh' ? '出发' : 'DEPART', x0, y + 16);
    x.fillStyle = 'rgba(140,52,32,.9)'; x.font = '700 10px "KaiTi","STKaiti", Georgia, serif'; x.fillText(lang === 'zh' ? '张掖' : 'ZHANGYE', mx, y - 12);
    x.fillStyle = 'rgba(58,44,26,.45)'; x.font = '600 9px Georgia, serif'; x.fillText(lang === 'zh' ? '酒泉 · 下一站' : 'JIUQUAN · NEXT', x1, y + 16);
  }
  function drawPermit(o, band){
    const c = document.createElement('canvas'); c.width = 600; c.height = 800;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0,0,0,800); g.addColorStop(0,'#ecddb8'); g.addColorStop(.55,'#dcc79a'); g.addColorStop(1,'#c8ad79');
    x.fillStyle = g; x.fillRect(0,0,600,800);
    x.strokeStyle = '#8c3420'; x.lineWidth = 3; x.strokeRect(28,28,544,744);
    x.setLineDash([6,5]); x.strokeStyle = 'rgba(140,52,32,.4)'; x.lineWidth = 1; x.strokeRect(40,40,520,720); x.setLineDash([]);
    // 牒头关防（红底大印 · 随机倾角）
    x.save(); x.translate(468,112); x.rotate(rndTilt(1.5, 4) * Math.PI / 180);
    x.fillStyle = '#b03a24'; x.fillRect(-80,-22,160,44);
    x.fillStyle = '#f3e2c2'; x.font = '700 14px "KaiTi","STKaiti", Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(lang === 'zh' ? '丝路通关文牒' : 'SILK ROAD PASSPORT', 0, 0); x.restore();
    x.textBaseline = 'alphabetic';
    // 丹霞地层带（有图用图，无图程序化地层）
    if(band){ x.drawImage(band, 0, 60, 1536, 320, 60, 140, 480, 86); }
    else { const bg = x.createLinearGradient(0,140,0,226); bg.addColorStop(0,'#c0392b'); bg.addColorStop(.5,'#e67e22'); bg.addColorStop(1,'#d7c8b4'); x.fillStyle = bg; x.fillRect(60,140,480,86); }
    x.strokeStyle = 'rgba(140,52,32,.4)'; x.lineWidth = 1.5; x.strokeRect(60,140,480,86);
    // 牒名
    x.fillStyle = '#3a2c1a'; x.textAlign = 'center'; x.font = '700 40px Georgia, serif'; x.fillText('ZHANGYE LAYERS', 300, 272);
    x.fillStyle = 'rgba(58,44,26,.6)'; x.font = '300 14px Georgia, serif'; x.fillText('WHERE TIME COLLAPSES', 300, 296);
    let ry = 552;
    if(o.mode === 'story'){
      // 行记块：朱砂小标题 + 标题两行 + 作者行 + 首句三行
      x.fillStyle = 'rgba(140,52,32,.85)'; x.font = '600 11px Georgia, serif';
      x.fillText(lang === 'zh' ? '行记 · FIELD NOTE' : 'FIELD NOTE · ZHANGYE LAYERS', 300, 324);
      x.font = '700 21px Georgia, "Microsoft YaHei", serif';
      const tl = wrapLines(x, o.story.title, 470);
      x.fillStyle = '#3a2c1a';
      tl.slice(0,2).forEach((ln,i) => x.fillText(ln, 300, 352 + i*30));
      const tEnd = 352 + Math.min(tl.length,2)*30;
      x.fillStyle = 'rgba(140,52,32,.85)'; x.font = '600 12px Georgia, serif';
      x.fillText((o.story.author || 'Anonymous') + (o.story.origin ? ' · ' + o.story.origin : '') + (o.story.topic ? ' · ' + o.story.topic : ''), 300, tEnd + 24);
      x.fillStyle = 'rgba(58,44,26,.65)'; x.font = '300 13px Georgia, "Microsoft YaHei", serif';
      wrapLines(x, firstSentence(o.story.body), 470).slice(0,3).forEach((ln,i) => x.fillText(ln, 300, tEnd + 50 + i*21));
      ry = 552;
    } else {
      x.fillStyle = 'rgba(140,52,32,.8)'; x.font = '600 13px Georgia, serif'; x.fillText(o.line, 300, 336);
      x.fillStyle = '#b03a24'; x.font = '700 34px "KaiTi","STKaiti", Georgia, serif'; x.fillText(o.name, 300, 374);
      x.fillStyle = 'rgba(58,44,26,.62)'; x.font = '300 17px Georgia, serif'; x.fillText(o.sub, 300, 404);
      if(o.from){
        x.fillStyle = '#3a2c1a'; x.font = '300 18px "Microsoft YaHei", "PingFang SC", sans-serif';
        x.fillText(o.from + '  →  ' + o.to, 300, 446);
        x.fillStyle = 'rgba(58,44,26,.6)'; x.font = '300 13px "Microsoft YaHei", "PingFang SC", sans-serif';
        wrapText(x, o.tag, 300, 478, 420, 22);
        // P2-V2 · 验讫档案随牒面带走（仅三印齐的出关牒面）
        if(o.file){
          x.fillStyle = 'rgba(58,44,26,.84)'; x.font = '600 12.5px Georgia, "KaiTi", serif';
          wrapText(x, o.file, 300, 522, 440, 20);
        }
        ry = 600;
      }
    }
    // 路线墨线 + 三印
    drawPermitInk(x, ry, permitSealDefs().filter(s => s.earned).length);
    const seals = permitSealDefs();
    const sy = ry + 78;
    seals.forEach((s2, i) => drawPermitSeal(x, 168 + i*132, sy, 54, s2));
    x.fillStyle = 'rgba(58,44,26,.5)'; x.font = '600 8px Georgia, serif';
    seals.forEach((s2, i) => { if(!s2.earned) x.fillText(s2.en, 168 + i*132, sy + 40); });
    // 二维码 + 话题
    drawQR(x, 70, 700, 60, SHARE_URL);
    x.textAlign = 'left';
    x.fillStyle = '#8c3420'; x.font = '600 18px Georgia, serif'; x.fillText('#ZhangyeLayers', 156, 724);
    x.fillStyle = 'rgba(58,44,26,.55)'; x.font = '300 10px Georgia, serif';
    x.fillText('SCAN · FIND YOUR OWN LAYER', 156, 744); x.fillText(SHARE_URL, 156, 760);
    // 关防火印：三印齐 → 烙「出关」；未齐 → 虚位以待
    x.textAlign = 'center';
    x.save(); x.translate(500, 724); x.rotate(rndTilt(4, 8) * Math.PI / 180);
    if(seals.every(s2 => s2.earned)){
      x.strokeStyle = '#b03a24'; x.lineWidth = 2.5; x.beginPath(); x.arc(0, 0, 26, 0, Math.PI*2); x.stroke();
      x.lineWidth = 1; x.beginPath(); x.arc(0, 0, 21, 0, Math.PI*2); x.stroke();
      x.fillStyle = '#b03a24'; x.font = '700 15px "KaiTi","STKaiti", Georgia, serif'; x.textBaseline = 'middle';
      x.fillText(lang === 'zh' ? '出关' : 'EXIT', 0, 0); x.textBaseline = 'alphabetic';
    } else {
      x.setLineDash([3,3]); x.strokeStyle = 'rgba(176,58,36,.35)'; x.lineWidth = 1.5;
      x.beginPath(); x.arc(0, 0, 26, 0, Math.PI*2); x.stroke(); x.setLineDash([]);
    }
    x.restore();
    x.fillStyle = 'rgba(58,44,26,.6)'; x.font = '300 12px Georgia, serif'; x.fillText('HEXI CORRIDOR · STATION 1 · ZHANGYE', 300, 790);
    if(o.download){ const a = document.createElement('a'); a.download = o.download; a.href = c.toDataURL('image/png'); a.click(); }
    else showShareModal(c, o.shareText);
  }
  function sharePassport(i){
    const h = visibleHeroes()[i];
    loadBandImg(band => drawPermit({mode:'passport', line:(lang === 'zh' ? '驼队行序 ' : 'CARAVAN No. ') + h.num, name:h.name[lang], sub:h.years[lang], shareText:I18N[lang].shareLine + ' ' + SHARE_URL}, band));
  }
  function shareMyPassport(){
    const d = myPassData();
    const allEarned = permitSealDefs().every(s => s.earned);
    if(!exitFileText) buildExitFile(); // 直接从牒页分享（未经仪式）也要有档案
    loadBandImg(band => drawPermit({mode:'passport', line:(lang === 'zh' ? '驼队行序 ' : 'CARAVAN No. ') + 'IV · ' + new Date().getFullYear(), name:d.name, sub:d.title, from:d.from || (lang === 'zh' ? '远方' : 'AFAR'), to:d.to, tag:(lang === 'zh' ? '验讫 · ' : 'CLEARED · ') + new Date().getFullYear(), file:allEarned ? exitFileText : '', shareText:I18N[lang].shareLine + ' ' + SHARE_URL}, band));
  }
  function drawWrappedText(x, text, x0, y0, maxW, lineH){
    let line = '', yy = y0;
    for(const ch of String(text || '')){
      const test = line + ch;
      if(x.measureText(test).width > maxW && line){ x.fillText(line, x0, yy); line = ch; yy += lineH; }
      else line = test;
    }
    if(line) x.fillText(line, x0, yy);
    return yy;
  }
  function openRouteReport(){
    const pts = routeStops(), d = myPassData(), thought = loadRouteThought();
    const c = document.createElement('canvas'); c.width = 720; c.height = 1080;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0,0,0,1080); g.addColorStop(0,'#efdfb9'); g.addColorStop(.55,'#dfc99b'); g.addColorStop(1,'#c8ad79');
    x.fillStyle = g; x.fillRect(0,0,720,1080);
    x.strokeStyle = 'rgba(124,45,29,.45)'; x.lineWidth = 2; x.strokeRect(30,30,660,1020);
    x.strokeStyle = 'rgba(124,45,29,.18)'; x.lineWidth = 1; x.strokeRect(42,42,636,996);
    x.fillStyle = '#7c2d1d'; x.font = '700 30px "KaiTi","STKaiti",Georgia,serif';
    x.fillText(lang === 'zh' ? '我的张掖路线报告' : 'MY ZHANGYE ROUTE', 64,108);
    x.fillStyle = 'rgba(74,44,18,.72)'; x.font = '600 14px Georgia,serif';
    x.fillText((lang === 'zh' ? '行者 · ' : 'TRAVELLER · ') + d.name + '   ' + d.title, 64,142);
    x.strokeStyle = 'rgba(124,45,29,.28)'; x.beginPath(); x.moveTo(64,166); x.lineTo(656,166); x.stroke();
    const x0=80, x1=640, y0=230, y1=540;
    if(pts.length){
      const lngs=pts.map(p=>p.lng), lats=pts.map(p=>p.lat);
      const minL=Math.min(...lngs), maxL=Math.max(...lngs), minA=Math.min(...lats), maxA=Math.max(...lats);
      const cp=pts.map(p=>({x:x0+((p.lng-minL)/((maxL-minL)||1))*(x1-x0), y:y0+((maxA-p.lat)/((maxA-minA)||1))*(y1-y0), name:p.name}));
      x.setLineDash([4,6]); x.strokeStyle='rgba(140,52,32,.28)'; x.lineWidth=2;
      x.beginPath(); cp.forEach((p,i)=>i?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y)); x.stroke(); x.setLineDash([]);
      x.strokeStyle='#8c3420'; x.lineWidth=3; x.beginPath(); cp.forEach((p,i)=>i?x.lineTo(p.x,p.y):x.moveTo(p.x,p.y)); x.stroke();
      cp.forEach((p,i)=>{
        x.fillStyle='#f7e9c8'; x.strokeStyle='#8c3420'; x.lineWidth=2;
        x.beginPath(); x.arc(p.x,p.y,7,0,Math.PI*2); x.fill(); x.stroke();
        x.fillStyle='rgba(58,44,26,.72)'; x.font='600 11px "KaiTi","STKaiti",Georgia,serif';
        x.fillText((i+1)+' '+p.name, p.x+11, p.y+4);
      });
    } else {
      x.fillStyle='rgba(74,44,18,.55)'; x.font='italic 16px "KaiTi","STKaiti",Georgia,serif';
      x.fillText(lang === 'zh' ? '路线尚未显影。' : 'Your route has not been revealed yet.', 80,300);
    }
    const decs=loadDecodes().filter(z=>z.sticker||UI_ASSETS.stickers[z.sign]);
    x.fillStyle='#7c2d1d'; x.font='700 16px "KaiTi","STKaiti",Georgia,serif';
    x.fillText(lang === 'zh' ? '烟火贴纸' : 'STREET STICKERS', 64,620);
    decs.slice(0,4).forEach((z,i)=>{
      const cx=92+i*142, cy=680;
      x.fillStyle='rgba(176,58,36,.08)'; x.strokeStyle='rgba(140,52,32,.42)'; x.lineWidth=1.5;
      x.beginPath(); x.arc(cx,cy,34,0,Math.PI*2); x.fill(); x.stroke();
      x.fillStyle='#7c2d1d'; x.font='600 11px "KaiTi","STKaiti",Georgia,serif'; x.textAlign='center';
      x.fillText(String(z.sign).slice(0,5), cx, cy+4); x.textAlign='left';
    });
    x.fillStyle='#7c2d1d'; x.font='700 16px "KaiTi","STKaiti",Georgia,serif';
    x.fillText(lang === 'zh' ? '这一路的一句话' : 'ONE LINE FOR THE ROAD', 64,770);
    x.fillStyle='rgba(58,44,26,.84)'; x.font='italic 18px "KaiTi","STKaiti",Georgia,serif';
    drawWrappedText(x, thought || (lang === 'zh' ? '这一路，让我想起……' : 'This route reminds me of…'), 64,806,560,30);
    drawQR(x,64,958,64,SHARE_URL);
    x.fillStyle='rgba(74,44,18,.55)'; x.font='600 11px Georgia,serif';
    x.fillText(I18N[lang].shareKicker, 150,990); x.fillText(SHARE_URL, 150,1008);
    showShareModal(c, I18N[lang].shareLine + ' ' + SHARE_URL);
  }
  function firstSentence(t){
    const s = String(t); const m = s.slice(0, 220).search(/[。.!?!？](\s|$)/);
    return m > 24 ? s.slice(0, m + 1) : s.slice(0, 150);
  }
  // 故事分享并入统一牒面（行记块）
  function permitStoryShare(s){
    loadBandImg(band => drawPermit({mode:'story', story:s, shareText:I18N[lang].shareLine + '\n「' + s.title + '」— ' + (s.author || 'Anonymous') + ' · ZHANGYE LAYERS'}, band));
  }
  // 「分享」= 真实动作：生成牒面弹层（复制文案 / 下载 PNG）
  function shareStory(id){
    const it = loadStories().find(x => x.id === id); if(!it) return;
    permitStoryShare({title: it.title, author: it.author, origin: it.origin || '', topic: topicName(it.topic), body: it.body || ''});
  }
  function shareFeatured(fid){
    const f = FEATURED.find(x => x.id === fid); if(!f) return;
    permitStoryShare({title: f.title[lang], author: f.author, origin: f.origin[lang], topic: topicName(f.topic), body: f.body[lang]});
  }
  function likeStory(id){
    const s = loadStories(); const it = s.find(x => x.id === id); if(!it) return;
    it.liked = !it.liked; it.likes = Math.max(0, (it.likes||0) + (it.liked ? 1 : -1));
    saveStories(s); renderWall();
    const btn = document.querySelector(`.story[data-id="${id}"] .like`);
    if(btn && it.liked) btn.classList.add('burst');
  }
  function deleteStory(id){
    const s = loadStories(); const idx = s.findIndex(x => x.id === id); if(idx < 0) return;
    const removed = s.splice(idx, 1)[0];
    (removed.media || []).filter(m => m.t === 'vid').forEach(m => idbDel(m.idb)); // 清理视频大文件
    saveStories(s); renderWall();
    showToast(I18N[lang].toastDeleted, I18N[lang].undo, () => {
      const cur = loadStories(); cur.splice(idx, 0, removed); saveStories(cur); renderWall();
    });
  }

  // ================= 滚动 reveal =================
  let revealIO = null;
  function observeReveals(){
    if(!('IntersectionObserver' in window)){ document.querySelectorAll('.reveal').forEach(el => el.classList.add('in')); return; }
    if(!revealIO) revealIO = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if(!en.isIntersecting) return;
        en.target.classList.add('in');
        revealIO.unobserve(en.target);
        // P2-V2 · 读新闻也有收成：可见性差距三行全部读完 → 解锁隐藏探险家卡
        if(en.target.classList.contains('vgap-row')){
          const rows = document.querySelectorAll('#vsgap .vgap-row');
          if(rows.length && [...rows].every(r => r.classList.contains('in'))) unlockHiddenHero();
        }
      });
    }, {threshold:.12});
    document.querySelectorAll('.reveal:not(.in)').forEach(el => revealIO.observe(el));
  }
  function unlockHiddenHero(){
    try{ if(localStorage.getItem('zy_vgap_read')) return; localStorage.setItem('zy_vgap_read','1'); }catch(e){ return; }
    buildHeroes();
    showToast(I18N[lang].heroUnlocked);
  }

  // ================= Toast =================
  let toastTimer = null, toastAction = null;
  function showToast(msg, actLabel, actFn){
    const t = document.getElementById('toast'), b = document.getElementById('toastAct');
    if(!t) return;
    document.getElementById('toastMsg').textContent = msg;
    if(actLabel){ b.style.display = ''; b.textContent = actLabel; toastAction = actFn; }
    else { b.style.display = 'none'; toastAction = null; }
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.classList.remove('show'); toastAction = null; }, actLabel ? 5000 : 2600);
  }

  // ================= 主题换肤 =================
  const THEMES = ['danxia', 'desert', 'celadon', 'night'];
  function applyTheme(t){
    if(!THEMES.includes(t)) t = 'danxia';
    document.body.dataset.theme = t;
    try{ localStorage.setItem('zy_theme', t); }catch(e){}
  }
  function cycleTheme(){
    const cur = document.body.dataset.theme || 'danxia';
    const t = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
    applyTheme(t);
    const btn = document.getElementById('themeBtn');
    if(btn) btn.title = I18N[lang]['theme' + THEMES.indexOf(t)];
    showToast(I18N[lang]['theme' + THEMES.indexOf(t)]);
  }

  // ================= 通关文牒 =================
  function passIdentityHtml(d, year){
    return `<section class="pass-identity"><i class="pass-step" aria-hidden="true">01</i>
      <span class="scroll-title" data-i18n="passTitle"></span><span class="stamp" style="transform:rotate(${rndTilt(2,7).toFixed(1)}deg)">张掖</span>
      <h2 data-i18n="brandName">ZHANGYE LAYERS</h2>
      <div class="passband"></div>
      <div class="cnum">${esc(lang === 'zh' ? '驼队行序' : 'CARAVAN No.')} IV · ${esc(year)}</div>
      <div class="who"><small>${lang === 'zh' ? '行者' : 'TRAVELLER'}</small>${esc(d.name)}</div>
      <div class="years"><small>${lang === 'zh' ? '当前称号' : 'RANK'}</small>${esc(d.title)}</div>
      <div class="route">${esc(d.from)} → ${esc(d.to)}<br>${esc(I18N[lang].myTag)}</div>
    </section>`;
  }
  function passProgressHtml(){
    const c = loadCleared();
    const themeDone = THEME_KEYS.filter(t => {
      const total = Object.keys(THEME_MAP).filter(k => THEME_MAP[k] === t).length;
      const n = Object.keys(THEME_MAP).filter(k => THEME_MAP[k] === t && c.includes(k)).length;
      return n >= Math.min(3, total);
    }).length;
    const routeStats = Object.keys(ROUTES).map(id => ({r:ROUTES[id], done:ROUTES[id].stops.filter(k => c.includes(k)).length}));
    const routeDone = routeStats.filter(x => x.done === x.r.stops.length).length;
    const complete = routeStats.length > 0 && routeDone === routeStats.length;
    const stateKey = !c.length ? 'unsealed' : (complete ? 'complete' : 'ongoing');
    const stateTitle = stateKey === 'unsealed'
      ? (lang === 'zh' ? '文牒待启' : 'UNSEALED')
      : stateKey === 'complete'
        ? (lang === 'zh' ? '行旅已成' : 'JOURNEY COMPLETE')
        : (lang === 'zh' ? '行旅中' : 'IN JOURNEY');
    const ctaText = stateKey === 'unsealed'
      ? (lang === 'zh' ? '去时间切片点亮第一站' : 'Reveal your first stop')
      : stateKey === 'complete'
        ? (lang === 'zh' ? '生成分享报告' : 'Generate report')
        : (lang === 'zh' ? '继续收集' : 'Keep exploring');
    const ctaAction = stateKey === 'complete' ? 'saveAndOpenRouteReport()' : "show('timeline')";
    let focus;
    if(!c.length) focus = lang === 'zh' ? '第一枚印还在等你。去时间切片点亮任意站点。' : 'Your first seal is waiting. Reveal any site on the Time Slice map.';
    else if(complete) focus = lang === 'zh' ? '四条关防已集齐，可以生成你的行旅报告。' : 'All route seals collected. Generate your travel report.';
    else {
      const near = routeStats.filter(x => x.done > 0 && x.done < x.r.stops.length).sort((a,b) => (b.done/b.r.stops.length)-(a.done/a.r.stops.length))[0];
      focus = near
        ? (lang === 'zh' ? `${iaText(near.r.host)}线还差 ${near.r.stops.length - near.done} 站。` : `${iaText(near.r.host)} route: ${near.r.stops.length - near.done} stops left.`)
        : (lang === 'zh' ? `已走过 ${c.length} 站。继续沿主题或人物路线收集。` : `${c.length} stops revealed. Keep collecting by theme or route.`);
    }
    const names = clearedNames();
    const recent = names.length
      ? `<div class="ps-recent"><span>${lang === 'zh' ? '最近印迹' : 'RECENT SEALS'}</span><span>${esc(names.slice(0,3).join(' · '))}${names.length > 3 ? ` · +${names.length - 3}` : ''}</span></div>`
      : '';
    return `<section class="pass-summary"><p class="ps-state">${esc(stateTitle)}</p>
      <div class="ps-head"><span><i class="pass-step" aria-hidden="true">02</i>${lang === 'zh' ? '张掖行旅总览' : 'JOURNEY AT A GLANCE'}</span><b>${new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {year:'numeric'}).format(new Date())}</b></div>
      <div class="ps-metrics">
        <div class="ps-metric"><b>${c.length}</b><span>${lang === 'zh' ? '站足迹' : 'STOPS'}</span></div>
        <div class="ps-metric"><b>${themeDone}/4</b><span>${lang === 'zh' ? '主题章' : 'THEME SEALS'}</span></div>
        <div class="ps-metric"><b>${routeDone}/4</b><span>${lang === 'zh' ? '路线关防' : 'ROUTE SEALS'}</span></div>
      </div>
      <p class="ps-focus">${esc(focus)}</p>
      ${recent}
      <button type="button" class="ps-cta" onclick="${ctaAction}">${esc(ctaText)}</button>
    </section>`;
  }
  function passClearedHtml(){
    const names = clearedNames();
    if(!names.length) return '';
    const preview = names.slice(0,4).join(' · ') + (names.length > 4 ? ` · ${lang === 'zh' ? '等' : 'and'} ${names.length} ${lang === 'zh' ? '站' : 'stops'}` : '');
    return `<details class="pass-cleared"><summary><span>${esc(I18N[lang].clearedKicker)} · ${names.length} ${esc(I18N[lang].passSeals)}</span></summary><div class="pc-l">${esc(preview)}</div></details>`;
  }
  function passThemeHtml(){
    const c = loadCleared();
    let doneCount = 0;
    const items = THEME_KEYS.map(t => {
      const total = Object.keys(THEME_MAP).filter(k => THEME_MAP[k] === t).length;
      const n = Object.keys(THEME_MAP).filter(k => THEME_MAP[k] === t && c.includes(k)).length;
      const done = n >= Math.min(3, total); if(done) doneCount++;
      return `<div class="ia-stamp ${done ? 'on' : ''}"><i aria-hidden="true">${done ? '✦' : '○'}</i><b>${esc(iaText(THEME_LABEL[t]))}</b><span>${Math.min(n, total)}/${total}</span></div>`;
    }).join('');
    return `<details class="pass-ia"><summary><span>${lang === 'zh' ? '主题章' : 'THEME SEALS'}</span><b>${doneCount}/4 ${lang === 'zh' ? '已开启' : 'OPEN'}</b></summary><div class="pi-grid">${items}</div></details>`;
  }
  function passRouteHtml(){
    const c = loadCleared();
    let doneCount = 0;
    const items = Object.keys(ROUTES).map(id => {
      const r = ROUTES[id], done = r.stops.filter(k => c.includes(k)).length, complete = done === r.stops.length;
      if(complete) doneCount++;
      return `<div class="ia-route ${complete ? 'on' : ''}"><b>${esc(iaText(r.host))}</b><span>${esc(iaText(r.title))}</span><em>${done}/${r.stops.length}${complete ? ' · ' + esc(iaText(r.seal)) : ''}</em></div>`;
    }).join('');
    return `<details class="pass-ia"><summary><span>${lang === 'zh' ? '路线关防' : 'ROUTE SEALS'}</span><b>${doneCount}/4 ${lang === 'zh' ? '已集齐' : 'CLEARED'}</b></summary><div class="pi-grid">${items}</div></details>`;
  }
  function passSealsHtml(){
    const list = loadDecodes().filter(x => x.sticker || UI_ASSETS.stickers[x.sign]);
    const stickers = list.map(x => {
      const src = x.sticker || UI_ASSETS.stickers[x.sign];
      return `<span class="pd-sticker"><img src="${src}" alt="" width="22" height="22">${esc(savedSignLabel(x.sign))}</span>`;
    }).join('');
    const strip = stickers
      ? `<div class="seal-stickers"><span>${lang === 'zh' ? '行旅拾遗' : 'FIELD STICKERS'}</span><div class="pd-stickers">${stickers}</div></div>`
      : '';
    return `<section class="pass-seals"><div class="pass-layer-head"><i class="pass-step" aria-hidden="true">03</i><b>${lang === 'zh' ? '关防' : 'SEALS'}</b><em>${lang === 'zh' ? '主题章与人物路线，都是行旅证据' : 'Theme and route seals are your proof of travel'}</em></div>
      ${passThemeHtml()}
      ${passRouteHtml()}
      ${strip}</section>`;
  }
  function passJourneyHtml(){
    return `<section class="pass-journey"><div class="pass-layer-head"><i class="pass-step" aria-hidden="true">04</i><b>${lang === 'zh' ? '路线与落款' : 'ROUTE & SIGNATURE'}</b><em>${lang === 'zh' ? '把走过的路写成一句话' : 'Turn your route into one line'}</em></div>${routeReplayHtml()}</section>`;
  }
  function passDecodesHtml(){
    const list = loadDecodes();
    if(!list.length) return '';
    const stickers = list.map(x => {
      const src = x.sticker || UI_ASSETS.stickers[x.sign];
      if(!src) return '';
      return `<span class="pd-sticker"><img src="${src}" alt="" width="22" height="22">${esc(savedSignLabel(x.sign))}</span>`;
    }).join('');
    return `<details class="pass-decodes"><summary><span>${esc(I18N[lang].decKicker)} · ${list.length} ${esc(I18N[lang].decSeals)}</span></summary><div class="pd-l">${esc(list.map(x => savedSignLabel(x.sign)).join(' · '))}</div>${stickers ? `<div class="pd-stickers">${stickers}</div>` : ''}</details>`;
  }
  function loadRouteThought(){ try{ return localStorage.getItem('zy_route_thought') || ''; }catch(e){ return ''; } }
  function saveRouteThought(){
    const el = document.getElementById('routeThought'); if(!el) return;
    try{ localStorage.setItem('zy_route_thought', el.value.trim()); }catch(e){}
    makeMyPoster(); showToast(lang === 'zh' ? '这句话已落进文牒' : 'Your line is sealed in the passport');
  }
  function saveAndOpenRouteReport(){
    const el = document.getElementById('routeThought');
    if(el){ try{ localStorage.setItem('zy_route_thought', el.value.trim()); }catch(e){} }
    makeMyPoster(); openRouteReport();
  }
  function routeStops(){
    const keys = loadCleared();
    if(!keys.length) return [];
    const pts = keys.map(k => {
      const s = SITES[k]; if(!s || !s.pos) return null;
      const p = shrinkPos(s.pos);
      return {key:k, name:(s.name && s.name[lang]) || s.name?.zh || k, lat:p[0], lng:p[1]};
    }).filter(Boolean);
    if(!pts.length) return [];
    const lngs = pts.map(p => p.lng), lats = pts.map(p => p.lat);
    let minL = Math.min(...lngs), maxL = Math.max(...lngs), minA = Math.min(...lats), maxA = Math.max(...lats);
    if(maxL - minL < .001){ minL -= .001; maxL += .001; }
    if(maxA - minA < .001){ minA -= .001; maxA += .001; }
    pts.forEach((p, i) => {
      p.x = 12 + ((p.lng - minL) / (maxL - minL)) * 176;
      p.y = 10 + ((maxA - p.lat) / (maxA - minA)) * 62;
      p.delay = (i * .16).toFixed(2);
    });
    return pts;
  }
  function routeStickerHtml(){
    const list = loadDecodes().filter(x => x.sticker || UI_ASSETS.stickers[x.sign]);
    if(!list.length) return '';
    return `<div class="rr-stickers">${list.map(x => {
      const src = x.sticker || UI_ASSETS.stickers[x.sign];
      return `<span class="rr-sticker"><img src="${src}" alt="" width="17" height="17">${esc(savedSignLabel(x.sign))}</span>`;
    }).join('')}</div>`;
  }
  function routeReplayHtml(){
    const pts = routeStops(), thought = loadRouteThought();
    const title = lang === 'zh' ? '我的路线' : 'MY ROUTE';
    if(!pts.length) return `<div class="route-report"><div class="rr-head"><b>${title}</b><span>${lang === 'zh' ? '尚未开始' : 'Not started'}</span></div>
      <p class="rr-empty">${lang === 'zh' ? '还没有盖章。去时间切片点亮第一处站点，路线会自己长出来。' : 'No seals yet. Reveal a site on the Time Slice map to grow your route.'}</p>
      <button type="button" class="rr-empty-cta" onclick="show('timeline')">${lang === 'zh' ? '回到时间切片' : 'Back to Time Slice'}</button></div>`;
    const d = pts.map((p,i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const dots = pts.map(p => `<circle class="rr-dot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3" style="animation-delay:${p.delay}s"></circle>`).join('');
    const revisit = lang === 'zh' ? '回看 ' : 'Revisit ';
    const preview = pts.slice(0,4).map(p => `<button type="button" class="rr-stop" onclick="revisitSite('${esc(p.key)}')" title="${revisit}${esc(p.name)}" aria-label="${revisit}${esc(p.name)}">${esc(p.name)}</button>`).join('')
      + (pts.length > 4 ? `<span class="rr-more" aria-hidden="true">+${pts.length - 4}</span>` : '');
    return `<div class="route-report"><div class="rr-head"><b>${title}</b><span>${pts.length} ${lang === 'zh' ? '站足迹' : 'STOPS'}</span></div>
      <svg class="rr-map" viewBox="0 0 200 82" preserveAspectRatio="none" aria-hidden="true"><path class="rr-track" d="${d}"></path><path class="rr-line" pathLength="100" d="${d}"></path>${dots}</svg>
      <div class="rr-route-list" role="group" aria-label="${lang === 'zh' ? '已走过的路线节点，点击可回看' : 'Revealed route stops, click to revisit'}">${preview}</div>
      ${routeStickerHtml()}
      <label class="rr-label" for="routeThought">${lang === 'zh' ? '这一路，最像张掖的一句话' : 'One line that feels like Zhangye'}</label>
      <textarea id="routeThought" class="rr-note" placeholder="${lang === 'zh' ? '这一路，让我想起……' : 'This route reminds me of…'}">${esc(thought)}</textarea>
      <div class="rr-actions"><button type="button" class="rr-primary" onclick="saveAndOpenRouteReport()">${lang === 'zh' ? '落笔并生成分享报告' : 'Seal & share report'}</button><button type="button" class="rr-secondary" onclick="saveRouteThought()">${lang === 'zh' ? '只保存' : 'Save only'}</button></div></div>`;
  }
  function revisitSite(key){
    const s = SITES[key]; if(!s) return;
    const si = MAP_KEYS.indexOf(s._slice); if(si < 0) return;
    show('timeline');
    const slices = document.getElementById('slices');
    if(slices && typeof slices.scrollTo === 'function') slices.scrollTo({top: si * slices.clientHeight, behavior:'smooth'});
    setTimeout(() => {
      try{ activateSlice(si); }catch(e){}
      try{ liftPin(key, true); setTimeout(() => liftPin(key, false), 2200); }catch(e){}
      try{ openIntel(key, maps[si], true); }catch(e){ openIntel(key, null, false); }
    }, slices ? 520 : 0);
  }
  function makePoster(i, opener){
    const h = visibleHeroes()[i], box = document.getElementById('samplePoster');
    box.dataset.open = i; delete box.dataset.mypass; box.style.display = 'block';
    box.innerHTML = `<div class="scroll"><div class="scroll-rod"></div><div class="scroll-paper"><div class="pass">
      <span class="scroll-title" data-i18n="passTitle"></span><span class="stamp" style="transform:rotate(${rndTilt(2,7).toFixed(1)}deg)">张掖</span>
      <h2 data-i18n="brandName">ZHANGYE LAYERS</h2>
      <div class="passband"></div>
      <div class="cnum">${esc(lang === 'zh' ? '驼队行序' : 'CARAVAN No.')} ${h.num}</div>
      <div class="who">${h.name[lang]}</div><div class="years">${h.years[lang]}</div>
      <div class="route" data-i18n="posterTagline"></div>
      ${passClearedHtml()}
    </div></div><div class="scroll-rod"></div></div>`;
    localize(box);
    document.getElementById('ssTitle').textContent = `${esc(heroVal(h.name))} · ${esc(I18N[lang].passTitle)}`;
    if(opener) sampleSheetOpener = opener;
    document.getElementById('sampleSheet').classList.add('show');
    requestAnimationFrame(()=>document.getElementById('sampleSheet').querySelector('.ss-close').focus());
  }
  function closeSampleSheet(){
    const s = document.getElementById('sampleSheet'); if(!s) return;
    s.classList.remove('show');
    const opener = sampleSheetOpener; sampleSheetOpener = null; restoreSheetFocus(opener);
  }
  function switchSampleToForm(){
    const opener = sampleSheetOpener;
    closeSampleSheet();
    openPassForm(opener);
  }
  function wrapText(ctx, text, x, y, maxW, lh){
    let line = '';
    for(const ch of text){
      const t = line + ch;
      if(ctx.measureText(t).width > maxW && line){ctx.fillText(line, x, y); line = ch; y += lh;}
      else line = t;
    }
    ctx.fillText(line, x, y);
  }
  function wrapLines(ctx, text, maxW){
    const lines = []; let line = '';
    for(const ch of String(text)){
      const t = line + ch;
      if(ctx.measureText(t).width > maxW && line){lines.push(line); line = ch;}
      else line = t;
    }
    if(line) lines.push(line);
    return lines;
  }
  function downloadPassport(i){
    const h = HEROES[i];
    loadBandImg(band => drawPermit({mode:'passport', line:(lang === 'zh' ? '驼队行序 ' : 'CARAVAN No. ') + h.num, name:h.name[lang], sub:h.years[lang], download:'zhangye-passport.png'}, band));
  }

  // ================= 我的专属护照 =================
  let passSheetOpener = null, sampleSheetOpener = null, passFormNeedsReset = true;
  function trapSheetFocus(sheet, e){
    if(e.key !== 'Tab') return;
    const items = [...sheet.querySelectorAll('button,input,[href],[tabindex]:not([tabindex="-1"])')].filter(el => !el.disabled && el.offsetParent !== null);
    if(!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }
  function restoreSheetFocus(opener){
    if(opener && document.contains(opener) && opener.offsetParent !== null) opener.focus();
  }
  function openPassForm(opener){
    const s = document.getElementById('passSheet'); if(!s) return;
    if(opener) passSheetOpener = opener;
    else if(!passSheetOpener) passSheetOpener = document.activeElement;
    s.classList.add('show');
    const card = document.querySelector('.my-pass'); if(card) card.classList.add('is-open');
    if(passFormNeedsReset){
      document.getElementById('pfName').value = '';
      document.getElementById('pfFrom').value = '';
      document.getElementById('pfTo').value = lang === 'zh' ? '张掖' : 'Zhangye';
      passFormNeedsReset = false;
    }
    requestAnimationFrame(()=>document.getElementById('pfName').focus());
  }
  function closePassForm(){
    const s = document.getElementById('passSheet'); if(!s) return;
    s.classList.remove('show');
    const card = document.querySelector('.my-pass'); if(card) card.classList.remove('is-open');
    const opener = passSheetOpener; passSheetOpener = null; restoreSheetFocus(opener);
  }
  function myPassData(){
    return {
      name: document.getElementById('pfName').value.trim() || I18N[lang].authorDefault,
      from: document.getElementById('pfFrom').value.trim(),
      to: document.getElementById('pfTo').value.trim() || (lang === 'zh' ? '张掖' : 'Zhangye'),
      title: sealRank(sealCount())[lang] // 称号 = 印数，不需手填
    };
  }
  function makeMyPoster(fromSubmit){
    const btn = document.querySelector('#passForm .pf-actions .post');
    if(fromSubmit && btn && !btn.disabled){
      btn.disabled = true; btn.textContent = I18N[lang].genPassBusy;
      setTimeout(()=>finishMyPoster(btn), 260);
      return;
    }
    finishMyPoster(btn);
  }
  function finishMyPoster(btn){
    const d = myPassData(), box = document.getElementById('posterBox');
    closePassForm(); closeSampleSheet();
    passFormNeedsReset = true;
    const year = new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {year:'numeric'}).format(new Date());
    buildJournalData(); // 施工指令 6：出关/生成文牒时同步刷新游记快照
    box.dataset.mypass = '1'; delete box.dataset.open; box.style.display = 'block';
    box.innerHTML = `<div class="scroll"><div class="scroll-rod"></div><div class="scroll-paper"><div class="pass">
      ${passIdentityHtml(d, year)}
      ${passClearedHtml()}
      <div class="pass-acts">
        <button class="save-btn primary" onclick="downloadMyPassport()"><span data-i18n="savePass"></span></button>
        <button class="save-btn ghost" onclick="shareMyPassport()"><span data-i18n="sharePassBtn"></span></button>
      </div>
    </div></div><div class="scroll-rod"></div></div>`;
    localize(box);
    box.scrollIntoView({behavior:'smooth', block:'nearest'});
    showToast(I18N[lang].genPassDone);
    if(btn) setTimeout(()=>{ btn.disabled = false; btn.textContent = I18N[lang].genPass; }, 1200);
  }
  function downloadMyPassport(){
    const d = myPassData();
    loadBandImg(band => drawPermit({mode:'passport', line:(lang === 'zh' ? '驼队行序 ' : 'CARAVAN No. ') + 'IV · ' + new Date().getFullYear(), name:d.name, sub:d.title, from:d.from || (lang === 'zh' ? '远方' : 'AFAR'), to:d.to, tag:(lang === 'zh' ? '验讫 · ' : 'CLEARED · ') + new Date().getFullYear(), download:'my-zhangye-passport.png'}, band));
  }
  // 施工指令 6：游记摘要随牒面下载（复用 drawPermit 的 o.file 排版，不改画布结构）
  function downloadJournalPassport(){
    const d = myPassData(), t = journalText(loadJournal(), lang);
    loadBandImg(band => drawPermit({mode:'passport', line:(lang === 'zh' ? '驼队行序 ' : 'CARAVAN No. ') + 'IV · ' + new Date().getFullYear(), name:d.name, sub:d.title,
      from:d.from || (lang === 'zh' ? '远方' : 'AFAR'), to:d.to, tag:(lang === 'zh' ? '验讫 · ' : 'CLEARED · ') + new Date().getFullYear(),
      file:t.land, download:'my-zhangye-journal.png'}, band));
  }

  // ================= 分享海报（传播回流） =================
  // ================= 称号：印数即称号（B 轮：删四套身份称号，一套叙事贯穿） =================
  const SEAL_STEPS = [0, 3, 6, 9, 12];
  const SEAL_RANKS = [
    {en:'Newcomer', zh:'初行客'},
    {en:'Traveller', zh:'过客'},
    {en:'Courier', zh:'信使'},
    {en:'Deputy Envoy', zh:'副使'},
    {en:'Protector-General', enShort:'Guardian', zh:'都护'}
  ];
  function sealCount(){return clearedNames().length + loadDecodes().length + loadStories().length;}
  function sealRank(total){
    let k = 0;
    SEAL_STEPS.forEach((s,i) => { if(total >= s) k = i; });
    return SEAL_RANKS[Math.min(k, SEAL_RANKS.length - 1)];
  }

  // ================= 我的丝路足迹（P1 三合一：并入「通关」，zy_cleared 为唯一收藏体系） =================
  function loadFootprints(){return loadCleared().map(k => SITES[k] ? {key:k, name:SITES[k].name, era:SITES[k].era} : null).filter(Boolean);}
  function saveFootprints(){/* 旧接口保留兼容：写入已统一走 zy_cleared */}
  function isFootprint(key){return isCleared(key);}
  function toggleFootprint(key){toggleCleared(key);}
  function removeFootprint(key){const c = loadCleared().filter(x => x !== key); saveCleared(c); renderClearedBox(); renderFpBadge(); refreshIntel(); syncPinRibbon(key, false); renderIA(); refreshMyPass();}
  function clearFootprints(){saveCleared([]); renderClearedBox(); renderFpBadge(); refreshIntel(); renderIA(); refreshMyPass();}

  // ================= 已通关（盖通关章 → 记入通关文牒旅行日志） =================
  function loadCleared(){
    let c;
    try{ c = JSON.parse(localStorage.getItem('zy_cleared') || '[]'); }catch(e){ c = []; }
    // 一次性迁移：旧足迹 keys 并入通关列表，随后移除旧 key
    try{
      const fp = JSON.parse(localStorage.getItem('zy_footprints') || '[]');
      if(Array.isArray(fp) && fp.length){
        let merged = false;
        fp.forEach(x => { const k = x && x.key; if(k && !c.includes(k)){ c.push(k); merged = true; } });
        if(merged) localStorage.setItem('zy_cleared', JSON.stringify(c));
        localStorage.removeItem('zy_footprints');
      }
    }catch(e){}
    return c;
  }
  function saveCleared(c){localStorage.setItem('zy_cleared', JSON.stringify(c));}
  function isCleared(key){return loadCleared().includes(key);}
  let ltTimer = null;
  function totalStops(){return Object.values(SITES).filter(s => s.pos && s.bookmark !== false).length;}
  function showLogToast(key, total){
    const s = SITES[key]; const t = document.getElementById('logToast'); if(!s || !t) return;
    window.__ltKey = key;
    document.getElementById('ltTitle').textContent = s.name[lang];
    document.getElementById('ltSub').textContent = total === 1 ? I18N[lang].questStamped : I18N[lang].logSub.replace('$1', total).replace('$2', totalStops());
    document.querySelector('.logtoast .lt-go').textContent = total === 1 ? I18N[lang].questStampedAct : I18N[lang].goJournal;
    const bar = document.getElementById('ltBar');
    bar.style.transition = 'none'; bar.style.width = '0';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      bar.style.transition = ''; bar.style.width = Math.min(100, Math.round(total / Object.keys(SITES).length * 100)) + '%';
    }));
    t.classList.add('show');
    clearTimeout(ltTimer);
    ltTimer = setTimeout(() => t.classList.remove('show'), 4200);
  }
  function toggleCleared(key){
    const mk = SITES[key]; if(!mk) return;
    let c = loadCleared();
    const before = c.slice();
    const adding = !c.includes(key);
    if(adding){ c.push(key); }
    else { c = c.filter(x => x !== key); showToast(mk.name[lang] + ' · ' + I18N[lang].removedToast); }
    saveCleared(c); renderClearedBox(); refreshIntel(); syncPinRibbon(key, adding); renderIA(); refreshMyPass(); renderQuest();
    if(adding){
      showLogToast(key, c.length);
      const ic = document.getElementById('intelCard');
      if(ic && intelKey === key){
        ic.classList.add('stamp-anim');
        // 砸落动画结束后：章固定留在卡片上（无震颤，重点在印面本身）
        setTimeout(() => { const bs = ic.querySelector('.bigstamp'); if(bs){ bs.classList.add('kept'); bs.style.transform = 'scale(1) rotate(' + rndTilt(2, 6).toFixed(1) + 'deg)'; } }, 920);
        setTimeout(() => ic.classList.remove('stamp-anim'), 1600);
      }
    }
  }
  function themeCompleteWith(c, t){
    const keys = Object.keys(THEME_MAP).filter(k => THEME_MAP[k] === t);
    return keys.filter(k => c.includes(k)).length >= Math.min(3, keys.length);
  }
  function routeCompleteWith(c, id){
    const r = ROUTES[id];
    return !!r && r.stops.length > 0 && r.stops.every(k => c.includes(k));
  }
  function announcePassMilestones(before, after){
    const msgs = [];
    THEME_KEYS.forEach(t => {
      if(!themeCompleteWith(before, t) && themeCompleteWith(after, t)){
        msgs.push(`${iaText(THEME_LABEL[t])} · ${lang === 'zh' ? '主题章开启' : 'Theme seal unlocked'}`);
      }
    });
    Object.keys(ROUTES).forEach(id => {
      if(!routeCompleteWith(before, id) && routeCompleteWith(after, id)){
        msgs.push(`${iaText(ROUTES[id].host)} · ${lang === 'zh' ? '路线关防集齐' : 'Route seal cleared'}`);
      }
    });
    const box = document.getElementById('posterBox');
    if(box && box.dataset.mypass){
      const summary = box.querySelector('.pass-summary');
      if(summary){
        summary.classList.remove('milestone'); void summary.offsetWidth; summary.classList.add('milestone');
        setTimeout(() => summary.classList.remove('milestone'), 1000);
      }
      box.querySelectorAll('.ps-metric').forEach(m => {
        m.classList.remove('gain'); void m.offsetWidth; m.classList.add('gain');
        setTimeout(() => m.classList.remove('gain'), 800);
      });
    }
    if(msgs.length) showToast(msgs.join(' · '), lang === 'zh' ? '查看文牒' : 'Open passport', () => { show('story'); makeMyPoster(); });
  }
  // ================= 寄张明信片（P1：通关后的奖励动作，纯产出不另记收藏） =================
  function mailPostcard(key){
    const s = SITES[key]; if(!s) return;
    drawPostcard(key, c => showPostcardModal(key, c));
  }
  function showPostcardModal(key, c){
    const s = SITES[key]; if(!s) return;
    const im = document.getElementById('pcImg');
    im.src = c.toDataURL('image/png'); im.dataset.key = key;
    document.getElementById('pcTitle').textContent = I18N[lang].pcTitle.replace('$1', s.name[lang]);
    document.getElementById('pcSub').textContent = I18N[lang].pcSub;
    document.getElementById('pcSave').textContent = I18N[lang].pcSave;
    document.getElementById('pcDone').textContent = I18N[lang].pcDone;
    document.getElementById('pcMask').classList.add('show');
  }
  function savePostcard(){
    const im = document.getElementById('pcImg'); if(!im.src) return;
    const a = document.createElement('a');
    a.download = 'postcard-' + (im.dataset.key || 'zhangye').replace(/[^a-z0-9]/gi, '-') + '.png';
    a.href = im.src; a.click();
  }
  function drawPostcard(key, cb){
    const s = SITES[key]; if(!s) return;
    const c = document.createElement('canvas'); c.width = 640; c.height = 440;
    const x = c.getContext('2d');
    const finish = () => { if(cb) cb(c); };
    const meta = () => {
      const dt = new Intl.DateTimeFormat('en-GB', {day:'2-digit', month:'short', year:'numeric'}).format(new Date());
      // 底部文字区：地名（楷体）+ 时代 + 日志落款
      x.textAlign = 'left';
      x.fillStyle = '#3a2c1a'; x.font = '700 36px "KaiTi","STKaiti", Georgia, serif';
      x.fillText(s.name[lang], 26, 372);
      x.fillStyle = '#8c3420'; x.font = '700 13px "KaiTi","STKaiti", Georgia, serif';
      x.fillText((s.era ? s.era[lang] : '').toUpperCase(), 26, 398);
      x.fillStyle = 'rgba(58,44,26,.55)'; x.font = '300 11px Georgia, serif';
      x.fillText('TRAVEL JOURNAL · ZHANGYE LAYERS', 26, 420);
      // 中缝虚线（明信片对折线）
      x.setLineDash([2, 5]); x.strokeStyle = 'rgba(140,52,32,.4)'; x.beginPath(); x.moveTo(400, 332); x.lineTo(400, 424); x.stroke(); x.setLineDash([]);
      // 右上邮票（齿孔边框 + 丹霞色渐变）
      const sx = 540, sy = 36;
      x.fillStyle = '#f9f3e6'; x.fillRect(sx, sy, 76, 96);
      x.strokeStyle = 'rgba(74,44,18,.5)'; x.setLineDash([4, 3]); x.strokeRect(sx + .5, sy + .5, 75, 95); x.setLineDash([]);
      const sg = x.createLinearGradient(sx, sy + 12, sx + 64, sy + 84);
      sg.addColorStop(0, '#c0392b'); sg.addColorStop(.45, '#e67e22'); sg.addColorStop(.75, '#d7c8b4'); sg.addColorStop(1, '#3a7d5c');
      x.fillStyle = sg; x.fillRect(sx + 10, sy + 12, 56, 54);
      x.fillStyle = 'rgba(74,44,18,.7)'; x.font = '700 9px Georgia, serif'; x.textAlign = 'center';
      x.fillText('ZHANGYE', sx + 38, sy + 82);
      // 圆形邮戳（压在邮票左下角）
      x.save(); x.translate(508, 118); x.rotate(-.14);
      x.strokeStyle = 'rgba(90,54,26,.8)'; x.lineWidth = 2;
      x.beginPath(); x.arc(0, 0, 40, 0, Math.PI * 2); x.stroke();
      x.lineWidth = 1; x.beginPath(); x.arc(0, 0, 34, 0, Math.PI * 2); x.stroke();
      x.fillStyle = 'rgba(90,54,26,.85)'; x.textAlign = 'center';
      x.font = '700 10px Georgia, serif'; x.fillText('ZHANGYE', 0, -12);
      x.font = '700 12px Georgia, serif'; x.fillText(dt, 0, 8);
      x.font = '300 8px Georgia, serif'; x.fillText('HEXI CORRIDOR', 0, 24);
      x.restore();
    };
    const img = SITE_IMG[key];
    const im = new Image();
    im.onload = () => {
      x.fillStyle = '#f6efdf'; x.fillRect(0, 0, 640, 440);
      x.save(); x.beginPath(); x.rect(24, 24, 592, 292); x.clip();
      const r = Math.max(592 / im.width, 292 / im.height);
      x.drawImage(im, 24 + (592 - im.width * r) / 2, 24 + (292 - im.height * r) / 2, im.width * r, im.height * r);
      x.restore();
      x.strokeStyle = 'rgba(74,44,18,.4)'; x.strokeRect(24.5, 24.5, 591, 291);
      meta(); finish();
    };
    im.onerror = () => { // 无图兜底：程序化丹霞山景
      x.fillStyle = '#f6efdf'; x.fillRect(0, 0, 640, 440);
      const g = x.createLinearGradient(0, 24, 0, 316);
      g.addColorStop(0, '#f4e0b2'); g.addColorStop(.5, '#eeb277'); g.addColorStop(1, '#d4703f');
      x.fillStyle = g; x.fillRect(24, 24, 592, 292);
      const hill = (pts, col) => { x.fillStyle = col; x.beginPath(); x.moveTo(24, 316); pts.forEach(p => x.lineTo(p[0], p[1])); x.lineTo(616, 316); x.closePath(); x.fill(); };
      hill([[24,240],[120,190],[220,244],[330,182],[440,246],[540,196],[616,240]], '#b0562e');
      hill([[24,272],[140,226],[260,276],[400,230],[520,280],[616,244]], '#8f3d22');
      hill([[24,306],[160,266],[300,310],[450,270],[616,306]], '#6b2a18');
      x.strokeStyle = 'rgba(74,44,18,.4)'; x.strokeRect(24.5, 24.5, 591, 291);
      meta(); finish();
    };
    im.src = img || '';
    if(!img) im.onerror();
  }
  // 极简通关进度：印数即称号——七套重叠进度合并为这一条（唯一进度指标）
  function renderPassMeter(){
    const wrap = document.getElementById('passMeter'); if(!wrap) return;
    const n = clearedNames().length;
    const total = MAP_KEYS.reduce((sum, layer) => sum + ((GEO[layer] && GEO[layer].features || [])
      .filter(f => f.properties && f.properties.key && f.properties.pos && f.properties.bookmark !== false).length), 0);
    const sc = sealCount(), rk = sealRank(sc);
    const three = permitSealDefs().filter(s => s.earned).length;
    const rank = document.getElementById('pmRank'), count = document.getElementById('pmCount');
    const fill = document.getElementById('pmFill'), hint = document.getElementById('pmHint'), go = document.getElementById('pmGo');
    if(rank) rank.textContent = rk[lang];
    // 数字拆成「大号章数 / 总数 关防印」，强化数字层级
    if(count){
      count.innerHTML = `<b>${n}</b> / ${total} ${esc(lang === 'zh' ? '枚站点关防印' : 'site seals')}`;
    }
    if(fill) fill.style.width = (total ? Math.min(100, n / total * 100) : 0).toFixed(1) + '%';
    // 五阶称号刻度：等分 5 段，已达成阶点亮，当前阶朱砂高亮
    let step = 0; SEAL_STEPS.forEach((s,i) => { if(sc >= s) step = i; });
    const ticks = document.getElementById('pmTicks');
    if(ticks){
      ticks.innerHTML = SEAL_STEPS.map((_,i) => `<b class="${i <= step ? 'on' : ''}${i === step ? ' now' : ''}" style="left:${i * 25}%"></b>`).join('');
    }
    const labels = document.getElementById('pmLabels');
    if(labels){
      labels.innerHTML = SEAL_RANKS.map((r,i) => `<span class="${i <= step ? 'on' : ''}${i === step ? ' now' : ''}">${esc((lang === 'en' && r.enShort) ? r.enShort : r[lang])}</span>`).join('');
    }
    if(hint){
      const stampPart = n === 0 ? I18N[lang].pmEmpty
        : (n >= total && total > 0 ? I18N[lang].pmDone : I18N[lang].pmGoing.replace('$1', n));
      const sealPart = lang === 'zh' ? `三印 ${three}/3 · 称号 ${rk[lang]}` : `Seals ${three}/3 · ${rk[lang]}`;
      hint.textContent = `${stampPart} · ${sealPart}`;
    }
    if(go){ go.textContent = I18N[lang].pmGo; go.classList.toggle('show', n < total); }
  }
  function renderClearedBox(){
    const el = document.getElementById('clearedBox'); if(!el) return;
    const c = loadCleared();
    const chips = c.map(k => { const s = SITES[k]; return s ? `<span class="cchip">${esc(s.name[lang])}</span>` : ''; }).join('');
    el.innerHTML = `<div class="ck"><span data-i18n="clearedKicker"></span><b>${c.length} ${esc(I18N[lang].passSeals)}</b></div>
      <div class="cchips">${chips || `<span class="cempty" data-i18n="clearedEmpty"></span>`}</div>`;
    localize(el);
    renderPassMeter();
  }
  function clearedNames(){return loadCleared().map(k => SITES[k] ? SITES[k].name[lang] : null).filter(Boolean);}
  // 统一刷新入口：故事墙投稿/解码后调用，收敛为只刷新唯一进度条
  function renderSeals(){
    renderPassMeter();
    const all = permitSealDefs().every(s => s.earned);
    if(!all){ try{ localStorage.removeItem('zy_exit_seen'); }catch(e){} return; }
    try{ if(localStorage.getItem('zy_exit_seen') === '1') return; localStorage.setItem('zy_exit_seen','1'); }catch(e){}
    setTimeout(() => { try{ playExitRite(); }catch(e){} }, 420);
  }

  // ================= 施工指令 6 · P0-1 印谱收藏墙（整合展示层，复用现有数据，不新增存储） =================
  // 三组数据源：三印 permitSealDefs / 称号 sealRank+SEAL_RANKS / 探险家 visibleHeroes
  function collectorCounts(){
    const seals = permitSealDefs().filter(s => s.earned).length;
    const total = sealCount();
    let rankStep = 0; SEAL_STEPS.forEach((s,i) => { if(total >= s) rankStep = i + 1; });
    const heroes = visibleHeroes().length;
    return {seals, rankStep, heroes, got: seals + rankStep + heroes, max: 3 + 5 + 4, total, rankIndex: rankStep - 1};
  }
  function renderCollectorWall(){
    const box = document.getElementById('wallMask'); if(!box) return;
    const L = I18N[lang], c = collectorCounts();
    // 进度汇总（计数可解释：三印 + 当前称号阶 + 已解锁探险家）
    const prog = document.getElementById('cwProgress');
    if(prog) prog.innerHTML = `<b>${L.cwProgress.replace('$1', c.got).replace('$2', c.max)}</b>`;
    const brk = box.querySelector('.cw-break') || (() => {
      const d = document.createElement('div'); d.className = 'cw-break';
      prog.parentNode.insertBefore(d, prog.nextSibling); return d;
    })();
    brk.textContent = L.cwBreakdown.replace('$1', c.seals).replace('$2', c.rankStep).replace('$3', c.heroes);
    const cmp = box.querySelector('.cw-complete');
    if(c.got >= c.max){
      if(!cmp){ const d = document.createElement('div'); d.className = 'cw-complete'; d.textContent = L.cwComplete; document.getElementById('cwSeals').parentNode.insertBefore(d, document.getElementById('cwSeals')); }
      else cmp.textContent = L.cwComplete;
    } else if(cmp) cmp.remove();
    // 组① 三印
    const sealCh = ['山', '市', '记'];
    document.getElementById('cwSeals').innerHTML = `<div class="cw-gh"><span>${esc(L.cwGroupSeals)}</span><b>${c.seals}/3</b></div><div class="cw-row">` +
      permitSealDefs().map((s,i) => `<div class="cw-seal${s.earned ? ' on' : ''}"><span class="cw-ch">${sealCh[i]}</span>${esc(s[lang])}</div>`).join('') + `</div>`;
    // 组② 称号五阶（当前高亮）
    document.getElementById('cwRanks').innerHTML = `<div class="cw-gh"><span>${esc(L.cwGroupRanks)}</span><b>${c.rankStep}/5</b></div><div class="cw-row">` +
      SEAL_RANKS.map((r,i) => `<div class="cw-rank${i < c.rankStep ? ' on' : ''}${i === c.rankIndex ? ' now' : ''}">${esc((lang === 'en' && r.enShort) ? r.enShort : r[lang])}</div>`).join('') + `</div>`;
    // 组③ 探险家（含隐藏卡：visibleHeroes 之外的显示剪影）
    const unlocked = visibleHeroes();
    document.getElementById('cwHeroes').innerHTML = `<div class="cw-gh"><span>${esc(L.cwGroupHeroes)}</span><b>${c.heroes}/4</b></div><div class="cw-row">` +
      HEROES.map(h => {
        const on = unlocked.indexOf(h) >= 0;
        return on
          ? `<div class="cw-av"><div class="cw-face"><img src="${h.img}" alt=""></div>${esc(h.name[lang])}</div>`
          : `<div class="cw-av lock"><div class="cw-face">?</div>${esc(L.cwLocked)}</div>`;
      }).join('') + `</div>`;
    localize(box);
  }
  function openCollectorWall(){ renderCollectorWall(); document.getElementById('wallMask').classList.add('show'); }
  function closeCollectorWall(){ document.getElementById('wallMask').classList.remove('show'); }

  // ================= 施工指令 6 · P0-2 个性化游记（规则模板，不接 AI） =================
  // 存「数据快照」而非成品文本：切语言时按当前 lang 重新生成，永远与真实行为一致
  function buildJournalData(){
    const d = {
      ts: Date.now(),
      stops: clearedNames(),
      signs: loadDecodes().map(x => savedSignLabel(x.sign)),
      stories: loadStories().length,
      rank: sealRank(sealCount())[lang],
      rankEn: sealRank(sealCount()).en, rankZh: sealRank(sealCount()).zh,
      seals: sealCount()
    };
    try{ localStorage.setItem('zy_journal', JSON.stringify(d)); }catch(e){}
    return d;
  }
  function loadJournal(){
    let d = null;
    try{ d = JSON.parse(localStorage.getItem('zy_journal') || 'null'); }catch(e){}
    // 无快照时按当前行为即时生成一份（新用户触发也不空）
    return (d && typeof d === 'object') ? d : buildJournalData();
  }
  function journalText(d, l){
    d = d || loadJournal(); l = l || lang;
    const zh = l === 'zh', L = I18N[l];
    const rank = zh ? (d.rankZh || d.rank) : (d.rankEn || d.rank);
    // ① 由头：新闻体（第三人称），保留验讫档案的叙事起点
    const lead = L.jLead.replace('$1', rank).replace('$2', d.seals || 0);
    // ② 足迹：真实通关站点
    const stops = Array.isArray(d.stops) ? d.stops : [];
    let foot;
    if(!stops.length) foot = L.jFootEmpty;
    else if(stops.length === 1) foot = L.jFootOne.replace('$1', stops[0]);
    else foot = L.jFoot.replace('$1', stops[0]).replace('$2', stops[1] + (stops.length > 2 ? (zh ? ' 等' : ' and more') : ''));
    // ③ 发现：真实破译招牌
    const signs = Array.isArray(d.signs) ? d.signs : [];
    const find = signs.length ? L.jFind.replace('$1', signs.slice(0,2).join(zh ? '与' : ' and ')) : L.jFindEmpty;
    // ④ 落点：称号 + 分享钩子
    const land = L.jLand.replace('$1', rank);
    return {lead, foot, find, land, full: [lead, foot, find, land].join('\n')};
  }
  function renderJournal(){
    const mask = document.getElementById('journalMask'); if(!mask) return;
    const d = loadJournal(), t = journalText(d, lang), body = document.getElementById('jrBody');
    if(body) body.innerHTML = `<p class="jr-para jr-lead">${esc(t.lead)}</p><p class="jr-para">${esc(t.foot)}</p><p class="jr-para">${esc(t.find)}</p><p class="jr-para jr-land">${esc(t.land)}</p>`;
    localize(mask);
  }
  function openJournal(){ buildJournalData(); renderJournal(); document.getElementById('journalMask').classList.add('show'); }
  function closeJournal(){ document.getElementById('journalMask').classList.remove('show'); }
  function copyJournal(){
    const t = journalText(loadJournal(), lang).full;
    const done = () => showToast(I18N[lang].jCopied);
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done).catch(() => { fallbackCopy(t); done(); });
    else { fallbackCopy(t); done(); }
  }

  // P2-V2 · 验讫档案：按真实数据生成第三人称新闻体短讯（仪式弹层 + 复制带走 + 我的牒面画布）
  let exitFileText = '';
  function buildExitFile(){
    const c = clearedNames().length, d = loadDecodes().length, w = loadStories().length, n = sealCount();
    const rank = sealRank(n)[lang];
    exitFileText = lang === 'zh'
      ? `一位「${rank}」于今日验讫出关——通关站点 ${c} 处，破译招牌 ${d} 块，留下行记 ${w} 篇，共得印 ${n} 枚。下一站：酒泉。`
      : `A "${rank}" cleared the gate today — ${c} stops stamped, ${d} signs decoded, ${w} notes left behind. ${n} seals in all. Next station: Jiuquan.`;
    const t = document.getElementById('exitFileText');
    if(t) t.textContent = exitFileText;
    const btn = document.getElementById('exitCopyBtn');
    if(btn) btn.textContent = I18N[lang].exitCopy;
  }
  function copyExitFile(){
    if(!exitFileText) buildExitFile();
    const done = () => showToast(I18N[lang].exitCopied);
    if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(exitFileText).then(done).catch(() => { fallbackCopy(exitFileText); done(); });
    else { fallbackCopy(exitFileText); done(); }
  }
  function playExitRite(){
    const v = document.getElementById('exitVeil'); if(!v) return;
    localize(v);
    buildExitFile();
    const s = document.getElementById('exitSeal');
    if(s){ s.style.animation = ''; s.style.transform = ''; }
    v.classList.remove('show'); void v.offsetWidth; // 重放时重启动画
    v.classList.add('show');
    setTimeout(() => { if(s){ s.style.animation = 'none'; s.style.transform = 'scale(1) rotate(' + rndTilt(2,6).toFixed(1) + 'deg)'; } }, 950);
  }
  function closeExitRite(share){
    const v = document.getElementById('exitVeil'); if(v) v.classList.remove('show');
    if(share) shareMyPassport();
  }
  // A 轮 · 路线墨线：实墨随三印（通关/解码/行记）推进，1.2s 缓动生长
  function renderRouteInk(){
    const ink = document.getElementById('riInk'); if(!ink) return;
    const n = (clearedNames().length > 0 ? 1 : 0) + (loadDecodes().length > 0 ? 1 : 0) + (loadStories().length > 0 ? 1 : 0);
    const L = ink.getTotalLength();
    ink.style.strokeDasharray = L; ink.style.strokeDashoffset = L * (1 - n / 3);
  }
  function renderFpBadge(){const n = loadFootprints().length; const el = document.getElementById('fpBadge'); if(el) el.querySelector('.n').textContent = n; renderQuest();}
  // P1 · 足迹面板已删：顶栏 ★ 直达通关文牒页，收集成果一站回看

  // ================= 解码器 =================
  // 选择式扫描：点选附近招牌进取景框，扫描结果与所选严格对应（消灭"莫名其妙"的随机轮换）
  function buildSignPick(){
    const el = document.getElementById('signPick'); if(!el) return;
    el.innerHTML = `<div class="spk-lab">${esc(I18N[lang].signPick)}</div><div class="spk-row">${DECODES.map((d,i) => `<button type="button" class="spk${i===decodeIdx?' on':''}" data-i="${i}" aria-pressed="${i===decodeIdx}">${esc(signLabel(d))}</button>`).join('')}</div>`;
    el.querySelectorAll('.spk').forEach(s => s.onclick = e => { e.stopPropagation(); decodeIdx = +s.dataset.i; renderDecode(); decodeNow(); });
  }
  function renderRebuildLine(d){
    const el = document.getElementById('rebuildLine'), sent = document.getElementById('rebuildSentence');
    if(el) el.innerHTML = [['rbNear','near'],['rbFrom','from'],['rbFar','far']].map(([key,field]) =>
      `<div class="rb-node"><small>${esc(I18N[lang][key])}</small><b>${esc(d[field][lang])}</b></div>`).join('');
    if(sent) sent.textContent = d.rebuild[lang];
  }
  function renderDecode(){
    const d = DECODES[decodeIdx];
    document.getElementById('scanSign').textContent = signLabel(d);
    document.getElementById('decodeTitleBox').textContent = d.title[lang];
    document.getElementById('decodeDescBox').textContent = d.desc[lang];
    renderRebuildLine(d);
    const dbox = document.getElementById('decodeBox');
    if(dbox && dbox.classList.contains('pop')) document.querySelectorAll('#rebuildLine .rb-node').forEach(n => n.classList.add('lit'));
    let preview = dbox && dbox.querySelector('.food-sticker-preview');
    const savedSticker = loadDecodes().find(x => x.sign === d.sign && x.sticker);
    const stickerSrc = (savedSticker && savedSticker.sticker) || UI_ASSETS.stickers[d.sign];
    if(preview){
      preview.hidden = !stickerSrc;
      if(stickerSrc) preview.innerHTML = `<img class="fst-img" src="${stickerSrc}" alt="" loading="lazy" decoding="async"><div><div class="fst-cap">${esc(d.title[lang])} · ${lang === 'zh' ? '烟火贴纸' : 'STREET STICKER'}</div><div class="fst-sub">${lang === 'zh' ? '已按整站朱砂与暖金体系风格化，可直接盖入通关文牒。' : 'Styled in cinnabar and gold, ready for your passport.'}</div></div>`;
    } else if(preview === null && dbox && stickerSrc){
      preview = document.createElement('div');
      preview.className = 'food-sticker-preview';
      preview.innerHTML = `<img class="fst-img" src="${stickerSrc}" alt="" loading="lazy" decoding="async"><div><div class="fst-cap">${esc(d.title[lang])} · ${lang === 'zh' ? '烟火贴纸' : 'STREET STICKER'}</div><div class="fst-sub">${lang === 'zh' ? '已按整站朱砂与暖金体系风格化，可直接盖入通关文牒。' : 'Styled in cinnabar and gold, ready for your passport.'}</div></div>`;
      const saveBtn = document.getElementById('decSave');
      if(saveBtn) dbox.insertBefore(preview, saveBtn); else dbox.appendChild(preview);
    }
    document.querySelectorAll('#signPick .spk').forEach((s,i) => s.classList.toggle('on', i === decodeIdx));
    const btn = document.getElementById('decSave');
    if(btn){
      const done = loadDecodes().some(x => x.sign === d.sign);
      btn.classList.toggle('done', done);
      btn.textContent = done ? I18N[lang].decSaved : I18N[lang].decSave;
    }
    // 切语言时同步正在展开的鉴定题面（已判定的选项按钮只换文案，不重置状态）
    const qz = document.getElementById('dquiz'), opts = document.getElementById('dqOpts'), quiz = DQUIZ[decodeIdx];
    if(qz && !qz.hidden && opts && quiz){
      document.getElementById('dqQ').textContent = quiz.q[lang];
      opts.querySelectorAll('button').forEach((b,i) => { if(quiz.opts[i]) b.textContent = quiz.opts[i].t[lang]; });
      const v = document.getElementById('dqVerdict');
      if(!v.hidden) v.textContent = quizHit ? I18N[lang].quizRight : I18N[lang].quizMiss + ' · ' + quiz.opts[quiz.right].t[lang];
    }
  }
  let quizPick = null, quizHit = null, quizRevealTimer = null, rebuildTimers = [];
  function clearRebuildGlow(){
    rebuildTimers.forEach(clearTimeout); rebuildTimers = [];
    document.querySelectorAll('#rebuildLine .rb-node').forEach(n => n.classList.remove('lit'));
  }
  function revealAnswer(){
    const box = document.getElementById('decodeBox'); if(!box) return;
    box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
    clearRebuildGlow();
    document.querySelectorAll('#rebuildLine .rb-node').forEach((n,i) => {
      rebuildTimers.push(setTimeout(() => n.classList.add('lit'), 160 + i * 240));
    });
    box.scrollIntoView({behavior:'smooth', block:'nearest'});
  }
  function decodeNow(){
    const d = DECODES[decodeIdx], quiz = DQUIZ[decodeIdx];
    const box = document.getElementById('decodeBox'), qz = document.getElementById('dquiz');
    if(!box || !qz) { revealAnswer(); return; }
    clearTimeout(quizRevealTimer); clearRebuildGlow(); // 切小事时取消上一题的待揭晓与连线点亮
    const already = loadDecodes().some(x => x.sign === d.sign);
    // 已重建的小事不再重复辨认，直接揭晓；新小事先辨认来路
    qz.hidden = !!already;
    if(!already){
      quizPick = null; quizHit = null;
      document.getElementById('dqQ').textContent = quiz.q[lang];
      const opts = document.getElementById('dqOpts');
      opts.classList.remove('locked');
      opts.innerHTML = quiz.opts.map((o,i) => `<button type="button" data-i="${i}" onclick="pickDecode(${i})">${esc(o.t[lang])}</button>`).join('');
      const v = document.getElementById('dqVerdict'); v.hidden = true; v.className = 'dq-verdict';
      box.classList.remove('pop');
      return;
    }
    qz.hidden = true;
    revealAnswer();
  }
  function pickDecode(i){
    const quiz = DQUIZ[decodeIdx];
    const opts = document.getElementById('dqOpts'), box = document.getElementById('decodeBox');
    if(!quiz || !opts || opts.classList.contains('locked')) return;
    opts.classList.add('locked');
    quizPick = i; quizHit = (i === quiz.right);
    const btns = opts.querySelectorAll('button');
    btns.forEach((b,bi) => b.classList.add(bi === quiz.right ? 'ok' : 'bad'));
    const v = document.getElementById('dqVerdict');
    v.hidden = false;
    v.className = 'dq-verdict ' + (quizHit ? 'hit' : 'miss');
    v.textContent = quizHit ? I18N[lang].quizRight : I18N[lang].quizMiss + ' · ' + quiz.opts[quiz.right].t[lang];
    // 让判词先落定，再揭答案——答案这时才有分量（切招牌会取消此计时器）
    const at = decodeIdx;
    quizRevealTimer = setTimeout(() => { if(decodeIdx === at) revealAnswer(); }, 900);
  }
  function makeFoodSticker(input){
    const file = input && input.files && input.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const data = String(reader.result || '');
      const result = document.getElementById('stickerResult'), img = document.getElementById('stickerPreview');
      if(img) img.src = data;
      if(result) result.classList.add('has-photo');
      const sign = lang === 'zh' ? '我的美食贴纸' : 'My Food Sticker';
      const list = loadDecodes();
      const at = list.findIndex(x => x.sign === sign);
      const item = {sign, ts:Date.now(), hit:true, sticker:data};
      if(at >= 0) list[at] = item; else list.push(item);
      saveDecodes(list);
      renderDecodesBox(); renderPassDecodes();
      showToast(lang === 'zh' ? '美食贴纸已生成并记入文牒' : 'Sticker saved to your passport');
    };
    reader.readAsDataURL(file);
  }
  function nextDecode(){decodeIdx = (decodeIdx + 1) % DECODES.length; renderDecode(); decodeNow();}
  // ===== 解码拾遗：解码成果记入通关文牒（行走章 + 认知印记 + 表达故事 三线合一） =====
  function loadDecodes(){try{return JSON.parse(localStorage.getItem('zy_decodes') || '[]');}catch(e){return [];}}
  function saveDecodes(d){localStorage.setItem('zy_decodes', JSON.stringify(d));}
  function saveDecode(){
    const d = DECODES[decodeIdx];
    const list = loadDecodes();
    if(!list.some(x => x.sign === d.sign)){ list.push({sign:d.sign, ts:Date.now(), hit:(quizHit === null ? null : !!quizHit)}); saveDecodes(list); }
    showToast(I18N[lang].rebuiltToast);
    renderDecode();
    renderDecodesBox();
    renderPassDecodes();
  }
  function renderDecodesBox(){
    const el = document.getElementById('decodesBox'); if(!el) return;
    const list = loadDecodes();
    el.innerHTML = `<div class="ck"><span>${esc(I18N[lang].decKicker)}</span><b>${list.length} ${esc(I18N[lang].decSeals)}</b></div>
      <div class="cchips">${list.map(x => {
        const src = x.sticker || UI_ASSETS.stickers[x.sign];
        const cls = `cchip${x.hit === false ? ' miss' : ''}${src ? ' has-sticker' : ''}`;
        const style = src ? ` style="--chip-sticker:url('${src}')"` : '';
        const title = x.hit === false ? ` title="${esc(I18N[lang].quizMiss)}"` : '';
        return `<span class="${cls}"${style}${title}>${esc(savedSignLabel(x.sign))}</span>`;
      }).join('') || `<span class="cempty">${esc(I18N[lang].decEmpty)}</span>`}</div>`;
    renderSeals();
  }
  // 若文牒卷轴正打开，实时刷新其解码拾遗区块
  function renderPassDecodes(){
    const box = document.getElementById('posterBox');
    if(!box || box.style.display === 'none' || !box.innerHTML) return;
    const open = box.dataset.open;
    if(open !== undefined && open !== null && open !== '') makePoster(+open);
    else if(box.dataset.mypass !== undefined) makeMyPoster();
    const sp = document.getElementById('samplePoster');
    if(sp && sp.dataset.open !== undefined && document.getElementById('sampleSheet').classList.contains('show')) makePoster(+sp.dataset.open);
  }

  // ================= 启动 =================
  const boot = () => {
    buildNavs(); buildSlices(); buildTimeAxis(); buildTopics(); buildHeroes(); buildSignPick(); renderDecodesBox(); renderSeals(); renderTodayCard();
    document.querySelector('.slice')?.classList.add('on');
    document.querySelectorAll('.lang-toggle button').forEach(s => s.onclick = () => setLang(s.dataset.lang));
    document.getElementById('cBody').addEventListener('input', updateCounter);
    document.getElementById('toastAct').onclick = () => {
      if(toastAction) toastAction();
      clearTimeout(toastTimer); toastAction = null;
      document.getElementById('toast').classList.remove('show');
    };
    indexSites(); init3D(); initDust(); observeReveals(); renderIA();
    const tourBtn = document.getElementById('tourBtn');
    if(tourBtn) tourBtn.onclick = startTour;
    setTourBtn();
    activateSlice(0);
    let fitTimer = null;
    addEventListener('resize', () => {
      clearTimeout(fitTimer);
      fitTimer = setTimeout(() => {
        const m = maps[current]; if(!m || !m.__home) return;
        m.invalidateSize({pan:false});
        if(m.__home.bounds) m.fitBounds(m.__home.bounds, {padding:homePadding(), animate:false});
      }, 160);
    });
    renderClearedBox(); initSplashParallax();
    applyTheme((function(){ try{ return localStorage.getItem('zy_theme') || 'danxia'; }catch(e){ return 'danxia'; } })());
    let savedLang = 'en';
    try{ savedLang = localStorage.getItem('zy_lang') || 'en'; }catch(e){}
    setLang(savedLang === 'zh' ? 'zh' : 'en');
    setTourBtn();
    renderSeals();
    // 启动页鼠标视差
    const sp = document.getElementById('splashStrata'), dust = document.getElementById('dust');
    addEventListener('mousemove', e => {
      if(!document.getElementById('splash').classList.contains('active')) return;
      const mx = e.clientX/innerWidth - .5, my = e.clientY/innerHeight - .5;
      sp.style.transform = `translate(${mx*18}px, ${my*12}px)`;
      dust.style.transform = `translate(${mx*-12}px, ${my*-8}px)`;
    });
    // P1 · 深链直达：带 hash 进入时跳过启动页直达目标页（刷新/分享链接不丢位置）
    const initial = location.hash.slice(1);
    if(PAGE_ORDER.includes(initial) && initial !== 'splash') show(initial);
    // P1 · 浏览器后退/前进跟随 hash
    window.addEventListener('hashchange', () => {
      const h = location.hash.slice(1);
      if(PAGE_ORDER.includes(h) && !document.getElementById(h).classList.contains('active')) show(h);
    });
    // P0 · Esc 关闭任意弹层（明信片 / 分享卡 / 灯箱 / 身份选择 / 情报卡）
    document.addEventListener('keydown', e => {
      if(e.key !== 'Escape') return;
      ['shareMask','pcMask','lbMask','exitVeil','wallMask','journalMask'].forEach(id => { const el = document.getElementById(id); if(el) el.classList.remove('show'); });
      if(document.getElementById('passSheet')?.classList.contains('show')) closePassForm();
      if(document.getElementById('sampleSheet')?.classList.contains('show')) closeSampleSheet();
      closeIntel();
    });
    // 引导 · 层间导航按钮：点击翻向下一层，末层回起点
    const np = document.getElementById('nextPill');
    if(np) np.onclick = () => {
      const s = document.getElementById('slices');
      const cur = Math.round(s.scrollTop / s.clientHeight);
      cur < SLICES.length - 1 ? scrollSlice(cur + 1) : scrollSlice(0);
    };
    // 引导 · 键盘翻层：↓/PageDown 下一层，↑/PageUp 上一层（仅时间切片页，未聚焦输入框时）
    document.addEventListener('keydown', e => {
      if(!document.getElementById('timeline').classList.contains('active')) return;
      const t = e.target;
      if(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      const down = e.key === 'ArrowDown' || e.key === 'PageDown';
      const up = e.key === 'ArrowUp' || e.key === 'PageUp';
      if(!down && !up) return;
      e.preventDefault();
      const s = document.getElementById('slices');
      const cur = Math.round(s.scrollTop / s.clientHeight);
      const ni = Math.max(0, Math.min(SLICES.length - 1, cur + (down ? 1 : -1)));
      if(ni !== cur) scrollSlice(ni);
    });
    // 站点详情图/贴纸图改为点开时按需加载（原先 boot 后全量预加载约 4.6MB，会在启动页与首屏抢带宽）
  };
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
(() => {
  const NOTE_DEFS = [
    { key: 'noteGeo', label: 'ng' },
    { key: 'noteEra', label: 'ne' },
    { key: 'noteHuman', label: 'nh' }
  ];
  const RITUAL_KEYS = new Set(['0-0', '1-0', '1-2']);
  const baseOpenIntel = window.openIntel;
  const baseCloseIntel = window.closeIntel;
  let docent = null;
  let verify = null;

  const T = (k, fallback) => (I18N[lang] && I18N[lang][k]) || fallback || k;
  const E = v => esc(v == null ? '' : String(v));

  function narrativeNotes(s){
    const text = s && s.desc && s.desc[lang] ? String(s.desc[lang]) : '';
    if(!text) return ['', '', ''];
    const parts = (text.match(/[^。！？；.!?;]+[。！？；.!?;]?/g) || [])
      .map(x => x.trim()).filter(Boolean);
    if(parts.length >= 4){
      const cut1 = Math.max(1, Math.ceil(parts.length * .4));
      const cut2 = Math.min(parts.length - 1, Math.max(cut1 + 1, parts.length - 2));
      return [
        parts.slice(0, cut1).join(' '),
        parts.slice(cut1, cut2).join(' '),
        parts.slice(cut2).join(' ')
      ];
    }
    if(parts.length === 3) return parts;
    if(parts.length === 2) return [parts[0], '', parts[1]];
    return [text, '', ''];
  }

  function sliceSeal(s){
    const n = {geo:0, civ:1, now:2}[s && s._slice];
    return E(I18N[lang]['pgSeal' + (n || 0)] || '');
  }

  function stopDocent(){
    if(docent && docent.timer) clearInterval(docent.timer);
    docent = null;
    const card = document.getElementById('intelCard');
    if(card){
      card.classList.remove('docent-on');
      const p = card.querySelector('.docent');
      if(p) p.hidden = true;
    }
  }

  function renderDocent(){
    if(!docent) return;
    const card = document.getElementById('intelCard'); if(!card) return;
    const p = card.querySelector('.docent'); if(!p) return;
    const dots = p.querySelectorAll('.docent-dot');
    dots.forEach((d, i) => d.classList.toggle('on', i <= docent.step));
    const cap = p.querySelector('.docent-caption');
    if(cap) cap.textContent = docent.notes[docent.step] || T('docentEmpty', 'No narration for this stop.');
    const play = p.querySelector('[data-act="dplay"]');
    if(play) play.textContent = docent.playing ? T('docentPlay', 'Pause') : T('docentResume', 'Resume');
    const spot = card.querySelector('.docent-spot');
    if(spot){
      const spots = [['34%', '42%'], ['58%', '34%'], ['46%', '62%']];
      spot.style.setProperty('--sx', spots[docent.step][0]);
      spot.style.setProperty('--sy', spots[docent.step][1]);
    }
  }

  function startDocent(key){
    const s = SITES[key]; if(!s) return;
    const card = document.getElementById('intelCard'); if(!card) return;
    const p = card.querySelector('.docent'); if(!p) return;
    if(docent && docent.key === key && docent.timer){
      stopDocent();
      return;
    }
    stopDocent();
    docent = {key, step:0, playing:true, notes:narrativeNotes(s), timer:null};
    p.hidden = false;
    card.classList.add('docent-on');
    renderDocent();
    docent.timer = setInterval(() => {
      if(!docent) return;
      if(docent.step >= NOTE_DEFS.length - 1){
        docent.playing = false;
        if(docent.timer) clearInterval(docent.timer);
        docent.timer = null;
        renderDocent();
        return;
      }
      docent.step += 1;
      renderDocent();
    }, 4600);
  }

  function stopVerify(){
    verify = null;
    const card = document.getElementById('intelCard');
    if(card){
      card.classList.remove('verifying');
      const v = card.querySelector('.verify');
      if(v) v.hidden = true;
    }
  }

  function beginVerify(key){
    if(verify) return;
    const card = document.getElementById('intelCard'); if(!card) return;
    const v = card.querySelector('.verify'); if(!v) return;
    stopDocent();
    verify = {key, step:0, done:false, hits:0};
    v.hidden = false;
    card.classList.add('verifying');
    renderVerify();
  }

  function renderVerify(){
    if(!verify) return;
    const card = document.getElementById('intelCard'); if(!card) return;
    const stage = card.querySelector('.verify-stage'); if(!stage) return;
    const key = verify.key;
    const s = SITES[key];
    let html = '';
    if(verify.step === 0){
      html = `<div class="verify-label">${E(T('verifyWipe', 'Wipe away the dust'))}</div>
        <div class="verify-photo" style="background-image:url('${E(SITE_IMG[key] || '')}')"><i></i></div>
        <input class="verify-range wipe" type="range" min="0" max="100" value="0" aria-label="${E(T('verifyWipe', 'Wipe away the dust'))}">
        <div class="verify-hint">${E(T('verifyHintWipe', 'Drag to reveal the scene'))}</div>`;
    } else if(verify.step === 1){
      html = `<div class="verify-label">${E(T('verifyAlign', 'Align the time marker'))}</div>
        <input class="verify-range align" type="range" min="0" max="100" value="12" aria-label="${E(T('verifyAlign', 'Align the time marker'))}">
        <div class="verify-axis"><b class="verify-target"></b><i class="verify-marker"></i></div>
        <div class="verify-hint">${E(T('verifyHintAlign', 'Drag the marker onto the gold notch'))}</div>`;
    } else {
      html = `<div class="verify-label">${E(T('verifyHotspot', 'Light up three observations'))}</div>
        <div class="verify-hotspots">
          <button type="button" class="vhot" data-h="0" aria-label="${E(T('verifyHotspot', 'Light up three observations'))}">1</button>
          <button type="button" class="vhot" data-h="1" aria-label="${E(T('verifyHotspot', 'Light up three observations'))}">2</button>
          <button type="button" class="vhot" data-h="2" aria-label="${E(T('verifyHotspot', 'Light up three observations'))}">3</button>
        </div>
        <div class="verify-hint">${E(T('verifyHintHotspot', 'Tap each observation point'))}</div>`;
    }
    html += `<div class="verify-actions">
      <button type="button" class="vbtn" data-act="vclose">${E(T('docentExit', 'Exit'))}</button>
      <button type="button" class="vbtn" data-act="vnext" disabled>${E(T('verifyNext', 'Continue'))}</button>
    </div>`;
    stage.innerHTML = html;
    stage.style.setProperty('--wipe', '0%');
    stage.style.setProperty('--align', '12%');
    verify.done = false;

    const next = stage.querySelector('[data-act="vnext"]');
    const pass = () => {
      verify.done = true;
      if(next){
        next.disabled = false;
        next.textContent = verify.step === NOTE_DEFS.length - 1
          ? E(T('verifyDone', 'Stamp the passport')) : E(T('verifyNext', 'Continue'));
      }
    };
    const fail = () => {
      verify.done = false;
      if(next){ next.disabled = true; next.textContent = E(T('verifyNext', 'Continue')); }
    };

    const wipe = stage.querySelector('.verify-range.wipe');
    if(wipe) wipe.addEventListener('input', () => {
      const v = +wipe.value;
      stage.style.setProperty('--wipe', v + '%');
      v >= 85 ? pass() : fail();
    });
    const align = stage.querySelector('.verify-range.align');
    if(align) align.addEventListener('input', () => {
      const v = +align.value;
      stage.style.setProperty('--align', v + '%');
      Math.abs(v - 68) <= 6 ? pass() : fail();
    });
    stage.querySelectorAll('.vhot').forEach(h => h.addEventListener('click', () => {
      if(h.classList.contains('hit')) return;
      h.classList.add('hit');
      verify.hits += 1;
      if(verify.hits >= 3) pass();
    }));

    next.addEventListener('click', () => {
      if(!verify || !verify.done) return;
      if(verify.step < NOTE_DEFS.length - 1){
        verify.step += 1;
        renderVerify();
      } else {
        const keyToClear = verify.key;
        stopVerify();
        toggleCleared(keyToClear);
      }
    });
    stage.querySelector('[data-act="vclose"]').addEventListener('click', stopVerify);
    if(s) {
      const hint = stage.querySelector('.verify-hint');
      if(hint && verify.step === 0) hint.setAttribute('aria-live', 'polite');
    }
  }

  function bindIntelUI(key){
    const card = document.getElementById('intelCard'); if(!card) return;
    card.querySelectorAll('.note-tab').forEach(tab => tab.addEventListener('click', () => {
      const i = +tab.dataset.note;
      card.querySelectorAll('.note-tab').forEach(x => x.classList.toggle('on', x === tab));
      card.querySelectorAll('.note-item').forEach((x, xi) => x.classList.toggle('on', xi === i));
    }));
    card.querySelectorAll('[data-act]').forEach(btn => {
      if(btn.__passportBound) return;
      btn.__passportBound = true;
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const act = btn.dataset.act;
        if(act === 'clear'){
          if(RITUAL_KEYS.has(key) && !isCleared(key)) beginVerify(key);
          else toggleCleared(key);
        } else if(act === 'close') closeIntel();
        else if(act === 'docent') startDocent(key);
        else if(act === 'dprev' && docent){
          docent.step = Math.max(0, docent.step - 1); renderDocent();
        } else if(act === 'dnext' && docent){
          docent.step = Math.min(NOTE_DEFS.length - 1, docent.step + 1); renderDocent();
        } else if(act === 'dplay' && docent){
          docent.playing = !docent.playing;
          if(docent.playing){
            if(!docent.timer) docent.timer = setInterval(() => {
              if(!docent) return;
              if(docent.step >= NOTE_DEFS.length - 1){
                docent.playing = false;
                if(docent.timer) clearInterval(docent.timer);
                docent.timer = null; renderDocent(); return;
              }
              docent.step += 1; renderDocent();
            }, 4600);
          } else if(docent.timer){
            clearInterval(docent.timer); docent.timer = null;
          }
          renderDocent();
        } else if(act === 'dexit') stopDocent();
      });
    });
  }

  window.openIntel = function(key, map, fly){
    const s = SITES[key]; if(!s) return;
    const card = document.getElementById('intelCard'); if(!card) return;
    stopDocent(); stopVerify();
    if(PIN_REFS[key] && PIN_REFS[key].setZIndexOffset) PIN_REFS[key].setZIndexOffset(1000);
    intelKey = key;
    try{ localStorage.setItem('zy_perceived','1'); }catch(e){}
    renderFiveSteps();
    const cleared = isCleared(key);
    const notes = narrativeNotes(s);
    const star = (s.bookmark === false || !cleared) ? '' : `<button class="istar" onclick="mailPostcard('${key}')" title="${E(I18N[lang].postcardWhy)}"><i class="bseal"></i>${E(I18N[lang].postcard)}</button>`;
    const clearBtn = s.bookmark === false ? '' : `<button class="ipass ${cleared ? 'on' : ''}" data-act="clear" title="${E(I18N[lang].clearHint)}"><i class="bseal"></i>${E(cleared ? I18N[lang].cleared : I18N[lang].clearStop)}</button>`;
    const seal = cleared ? `<span class="seal" style="background:#a8742a">${E(I18N[lang].cleared)}</span>` : '';
    const v3Btn = modelBySiteKey(key) ? `<button class="iv3d" onclick="openIntel3D('${key}', this)">${E(I18N[lang].intel3d)}</button>` : '';
    const img = SITE_IMG[key];
    const vpKey = viewpointKey(s);
    const vpTag = vpKey ? `<span class="ivp vp-${s._slice}">${E(I18N[lang][vpKey])}</span>` : '';
    const ly = s._slice || 'geo';
    const eraMark = `<i class="era-mark em-${ly}" aria-hidden="true"></i>`;
    const eraDepth = `<span class="era-depth">${E(I18N[lang]['depth' + ly] || '')}</span>`;
    const tabs = NOTE_DEFS.map((n, i) => `<button type="button" class="note-tab${i === 0 ? ' on' : ''}" data-note="${i}">${E(T(n.key, ''))}</button>`).join('');
    const items = NOTE_DEFS.map((n, i) => `<div class="note-item${i === 0 ? ' on' : ''}"><span class="nl">${E(T(n.key, ''))}</span><p>${E(notes[i] || T('docentEmpty', ''))}</p></div>`).join('');

    card.innerHTML = `<i class="pgrain"></i><i class="strata"></i><span class="bigstamp${cleared ? ' kept' : ''}">${E(I18N[lang].cleared)}</span><i class="splot"></i><i class="splot"></i><i class="splot"></i>
      ${img ? `<div class="iimg"><i class="tape tl"></i><i class="tape tr"></i><div class="ipf"><img src="${img}" alt="" data-alt="./${img}" onerror="if(this.dataset.alt){this.src=this.dataset.alt;this.dataset.alt=''}else{this.closest('.iimg').classList.add('noimg');this.remove()}"></div><i class="docent-spot" aria-hidden="true"></i></div>` : ''}
      <div class="passport-top"><span class="passport-kicker">${E(T('passportPage', 'PASSPORT PAGE'))} · ${sliceSeal(s)}</span><button type="button" class="docent-btn" data-act="docent">${E(T('docentStart', 'HEAR THE DOCENT'))}</button></div>
      <div class="ier">${vpTag}${eraMark}${E(s.era ? s.era[lang] : '')}${eraDepth}</div>
      <h4>${E(s.name[lang])}</h4>
      ${v3Btn}
      <div class="page-notes"><div class="note-tabs">${tabs}</div><div class="note-body">${items}</div></div>
      <div class="docent" hidden><div class="docent-head"><span>${E(T('docentKicker', 'DOCENT'))}</span><div class="docent-prog"><i class="docent-dot on"></i><i class="docent-dot"></i><i class="docent-dot"></i></div></div>
        <div class="docent-caption"></div>
        <div class="docent-ctrls"><button type="button" data-act="dprev">${E(T('docentPrev', 'Prev'))}</button><button type="button" data-act="dplay">${E(T('docentPlay', 'Pause'))}</button><button type="button" data-act="dnext">${E(T('docentNext', 'Next'))}</button><button type="button" data-act="dexit">${E(T('docentExit', 'Exit'))}</button></div>
      </div>
      <div class="verify" hidden><div class="verify-head">${E(T('verifyTitle', 'BORDER CHECK'))}</div><div class="verify-stage"></div></div>
      <div class="imet">${s.pos ? fmtCoord(s.pos) + ' · ' : ''}${E(I18N[lang].intelMeta)}</div>
      ${seal}
      <div class="iacts">${clearBtn}${star}<button type="button" class="iclose" data-act="close" aria-label="${E(I18N[lang].close)}">×</button></div>`;
    card.classList.add('open');
    document.getElementById('slices').classList.add('no-snap');
    bindIntelUI(key);
    if(fly && map && s.pos) map.panTo(s.pos, {animate:true, duration:0.55});
  };

  window.closeIntel = function(silent){
    stopDocent(); stopVerify();
    return baseCloseIntel(silent);
  };
})();
(() => {
  const T = (k, fallback) => (I18N[lang] && I18N[lang][k]) || fallback || k;
  const E = v => esc(v == null ? '' : String(v));
  const NOTE_DEFS = [
    { key: 'noteGeo' },
    { key: 'noteEra' },
    { key: 'noteHuman' }
  ];
  const v3Docent = {};

  function v3Notes(meta){
    const s = (meta && meta.site_key && SITES[meta.site_key]) || (meta && MODEL_EXTRA_INFO[meta.id]) || {};
    const text = s.desc && s.desc[lang] ? String(s.desc[lang]) : '';
    if(!text) return ['', '', ''];
    const parts = (text.match(/[^。！？；.!?;]+[。！？；.!?;]?/g) || [])
      .map(x => x.trim()).filter(Boolean);
    if(parts.length >= 4){
      const c1 = Math.max(1, Math.ceil(parts.length * .4));
      const c2 = Math.min(parts.length - 1, Math.max(c1 + 1, parts.length - 2));
      return [parts.slice(0, c1).join(' '), parts.slice(c1, c2).join(' '), parts.slice(c2).join(' ')];
    }
    if(parts.length === 3) return parts;
    if(parts.length === 2) return [parts[0], '', parts[1]];
    return [text, '', ''];
  }

  function v3Seal(s){
    const n = {geo:0, civ:1, now:2}[s && s._slice];
    return E(I18N[lang]['pgSeal' + (n || 0)] || '');
  }

  function stopV3Docent(i){
    const d = v3Docent[i];
    if(d && d.timer) clearInterval(d.timer);
    delete v3Docent[i];
    const box = document.getElementById('v3info' + i);
    if(box){
      const p = box.querySelector('.v3-docent');
      if(p) p.hidden = true;
    }
  }

  function renderV3Docent(i){
    const d = v3Docent[i]; if(!d) return;
    const box = document.getElementById('v3info' + i); if(!box) return;
    const p = box.querySelector('.v3-docent'); if(!p) return;
    p.querySelectorAll('.v3-doc-dot').forEach((dot, di) => dot.classList.toggle('on', di <= d.step));
    const cap = p.querySelector('.v3-doc-cap');
    if(cap) cap.textContent = d.notes[d.step] || T('docentEmpty', 'No narration for this stop.');
    const play = p.querySelector('[data-v3doc="play"]');
    if(play) play.textContent = d.playing ? T('docentPlay', 'Pause') : T('docentResume', 'Resume');
  }

  function startV3Docent(i, meta){
    const box = document.getElementById('v3info' + i); if(!box) return;
    const p = box.querySelector('.v3-docent'); if(!p) return;
    if(v3Docent[i] && v3Docent[i].timer){ stopV3Docent(i); return; }
    stopV3Docent(i);
    v3Docent[i] = {step:0, playing:true, notes:v3Notes(meta), timer:null};
    p.hidden = false;
    renderV3Docent(i);
    v3Docent[i].timer = setInterval(() => {
      const d = v3Docent[i]; if(!d) return;
      if(d.step >= NOTE_DEFS.length - 1){
        d.playing = false;
        if(d.timer) clearInterval(d.timer);
        d.timer = null;
        renderV3Docent(i);
        return;
      }
      d.step += 1;
      renderV3Docent(i);
    }, 4600);
  }

  function bindV3UI(i, meta){
    const box = document.getElementById('v3info' + i); if(!box) return;
    box.querySelectorAll('.v3-note-tab').forEach(tab => tab.addEventListener('click', () => {
      const n = +tab.dataset.v3note;
      box.querySelectorAll('.v3-note-tab').forEach(x => x.classList.toggle('on', x === tab));
      box.querySelectorAll('.v3-note-item').forEach((x, xi) => x.classList.toggle('on', xi === n));
    }));
    const dBtn = box.querySelector('.v3-docent-btn');
    if(dBtn) dBtn.addEventListener('click', () => startV3Docent(i, meta));
    box.querySelectorAll('[data-v3doc]').forEach(btn => btn.addEventListener('click', () => {
      const d = v3Docent[i]; if(!d) return;
      const act = btn.dataset.v3doc;
      if(act === 'prev'){ d.step = Math.max(0, d.step - 1); renderV3Docent(i); }
      if(act === 'next'){ d.step = Math.min(NOTE_DEFS.length - 1, d.step + 1); renderV3Docent(i); }
      if(act === 'exit'){ stopV3Docent(i); }
      if(act === 'play'){
        d.playing = !d.playing;
        if(d.playing && !d.timer){
          d.timer = setInterval(() => {
            const cur = v3Docent[i]; if(!cur) return;
            if(cur.step >= NOTE_DEFS.length - 1){
              cur.playing = false;
              if(cur.timer) clearInterval(cur.timer);
              cur.timer = null; renderV3Docent(i); return;
            }
            cur.step += 1; renderV3Docent(i);
          }, 4600);
        } else if(!d.playing && d.timer){
          clearInterval(d.timer); d.timer = null;
        }
        renderV3Docent(i);
      }
    }));
  }

  window.renderV3Info = function(i, meta){
    const box = document.getElementById('v3info' + i); if(!box || !meta) return;
    stopV3Docent(i);
    box.classList.remove('expanded');
    const s = (meta.site_key && SITES[meta.site_key]) || MODEL_EXTRA_INFO[meta.id] || {};
    const notes = v3Notes(meta);
    const vpKey = viewpointKey(s);
    const vpText = vpKey ? E(T(vpKey, '')) : '';
    const eraText = (s.era && s.era[lang]) || '';
    const nameText = (s.name && s.name[lang]) || (lang === 'en' ? meta.en : meta.zh);
    const coordText = s.pos ? fmtCoord(s.pos) + ' · ' + I18N[lang].v3Coord : I18N[lang].v3Coord;
    const tabs = NOTE_DEFS.map((n, ni) => `<button type="button" class="v3-note-tab${ni === 0 ? ' on' : ''}" data-v3note="${ni}">${E(T(n.key, ''))}</button>`).join('');
    const items = NOTE_DEFS.map((n, ni) => `<p class="vi-desc v3-note-item${ni === 0 ? ' on' : ''}" data-v3note="${ni}">${E(notes[ni] || T('docentEmpty', ''))}</p>`).join('');
    const tagHtml = (tagsForModel(meta) || []).map(t => `<span>${E(t)}</span>`).join('');
    const key = meta.site_key;
    const passText = key ? (isCleared(key) ? I18N[lang].cleared : I18N[lang].clearStop) : '—';

    box.innerHTML = `<div class="vi-scroll">
      <div class="v3-page-top"><span class="v3-page-kicker">${E(T('passportPage', 'PASSPORT PAGE'))} · ${v3Seal(s)}</span><button type="button" class="v3-docent-btn">${E(T('docentStart', 'HEAR THE DOCENT'))}</button></div>
      <div class="vi-kicker"><span class="vi-vp"${vpText ? '' : ' hidden'}>${vpText}</span><i class="vi-era-mark" style="background:${s._slice === 'now' ? '#8fd3e0' : s._slice === 'civ' ? '#b03a24' : '#c2913e'}"></i><span class="vi-era">${E(eraText)}</span></div>
      <h5 class="vi-name">${E(nameText)}</h5>
      <div class="vi-coord">${E(coordText)}</div>
      <div class="v3-note-tabs">${tabs}</div>
      <div class="v3-note-body">${items}</div>
      <div class="v3-docent" hidden>
        <div class="v3-doc-head"><span>${E(T('docentKicker', 'DOCENT'))}</span><div class="v3-doc-dots"><i class="v3-doc-dot on"></i><i class="v3-doc-dot"></i><i class="v3-doc-dot"></i></div></div>
        <div class="v3-doc-cap"></div>
        <div class="v3-doc-ctrls"><button type="button" data-v3doc="prev">${E(T('docentPrev', 'Prev'))}</button><button type="button" data-v3doc="play">${E(T('docentPlay', 'Pause'))}</button><button type="button" data-v3doc="next">${E(T('docentNext', 'Next'))}</button><button type="button" data-v3doc="exit">${E(T('docentExit', 'Exit'))}</button></div>
      </div>
      <button class="vi-expand" type="button"><span>${E(I18N[lang].expand3d)}</span><i>⌄</i></button>
      <div class="vi-tags">${tagHtml}</div>
      <div class="vi-acts"><button class="vi-pass" type="button"${key ? '' : ' disabled'}><i></i><span>${E(passText)}</span></button><button class="vi-star" type="button"${key && isCleared(key) ? '' : ' disabled'}><i></i><span>${E(I18N[lang].postcard)}</span></button></div>
    </div>`;

    const pass = box.querySelector('.vi-pass'), star = box.querySelector('.vi-star');
    if(pass) pass.classList.toggle('on', !!key && isCleared(key));
    if(pass && key) pass.onclick = () => { toggleCleared(key); renderV3Info(i, meta); };
    if(star && key && isCleared(key)) star.onclick = () => mailPostcard(key);
    bindV3UI(i, meta);
  };
})();
(() => {
  const T = (k, fallback) => (I18N[lang] && I18N[lang][k]) || fallback || k;
  const E = v => esc(v == null ? '' : String(v));
  const baseOpenIntel = window.openIntel;
  const RITUAL_KEYS = new Set(['0-0', '1-0', '1-2']);
  const SLICE_NO = {geo:0, civ:1, now:2};

  function notesOf(s){
    const text = s && s.desc && s.desc[lang] ? String(s.desc[lang]) : '';
    if(!text) return ['', '', ''];
    const parts = (text.match(/[^。！？；.!?;]+[。！？；.!?;]?/g) || [])
      .map(x => x.trim()).filter(Boolean);
    if(parts.length >= 4){
      const c1 = Math.max(1, Math.ceil(parts.length * .4));
      const c2 = Math.min(parts.length - 1, Math.max(c1 + 1, parts.length - 2));
      return [parts.slice(0, c1).join(' '), parts.slice(c1, c2).join(' '), parts.slice(c2).join(' ')];
    }
    if(parts.length === 3) return parts;
    if(parts.length === 2) return [parts[0], '', parts[1]];
    return [text, '', ''];
  }

  function decorateIntel(key){
    const card = document.getElementById('intelCard'); if(!card) return;
    const s = SITES[key]; if(!s) return;
    const meta = modelBySiteKey(key);
    const sil = meta && UI_ASSETS.silhouettes[meta.id];
    const seq = Object.keys(SITES).indexOf(key);
    const no = seq >= 0 ? seq + 1 : 1;
    const gateText = T('gateNo', 'GATE $1').replace('$1', String(no).padStart(2, '0'));
    const ticketText = T('ticketNo', 'No. $1').replace('$1', String(no).padStart(3, '0'));

    let stage = card.querySelector('.iimg');
    if(!stage){
      stage = document.createElement('div');
      stage.className = 'iimg no-photo';
      stage.innerHTML = '<i class="tape tl"></i><i class="tape tr"></i><div class="ipf"></div>';
      const top = card.querySelector('.passport-top');
      if(top) top.insertAdjacentElement('beforebegin', stage);
    }
    stage.classList.add('showcase-stage');
    const ipf = stage.querySelector('.ipf'); if(!ipf) return;
    const photo = ipf.querySelector('img');
    if(photo) photo.classList.add('showcase-photo');
    if(!ipf.querySelector('.showcase-ridges')) ipf.insertAdjacentHTML('afterbegin', '<i class="showcase-ridges"></i>');
    if(sil && !ipf.querySelector('.showcase-sil')) ipf.insertAdjacentHTML('beforeend', `<img class="showcase-sil" src="${E(sil)}" alt="">`);
    if(!ipf.querySelector('.showcase-light')) ipf.insertAdjacentHTML('beforeend', '<i class="showcase-light"></i>');

    const notes = notesOf(s);
    const quote = (notes[0] || '').slice(0, 30);
    if(!stage.querySelector('.showcase-type')){
      stage.insertAdjacentHTML('beforeend', `<div class="showcase-type"><b class="ch-no">${String(no).padStart(2, '0')}</b><span class="en-vert">${E((s.name && s.name.en) || '')}</span><em class="pull">${E(quote)}</em></div>`);
    }

    const kicker = card.querySelector('.passport-kicker');
    if(kicker && !kicker.querySelector('.ticket-no')){
      kicker.innerHTML = `<span class="ticket-no">${E(ticketText + ' · ' + gateText)}</span>` + E(kicker.textContent);
    }

    const top = card.querySelector('.passport-top');
    if(top && !card.querySelector('.specimen-strip')){
      const ly = s._slice || 'geo';
      const sn = SLICE_NO[ly] || 0;
      const depth = I18N[lang]['depth' + ly] || '';
      const vert = I18N[lang]['sliceVert' + sn] || '';
      const tags = (meta && tagsForModel(meta) || []).slice(0, 3).map(t => `<span>${E(t)}</span>`).join('');
      const strip = document.createElement('div');
      strip.className = 'specimen-strip';
      strip.innerHTML = `<div class="spec-head"><b>${E(T('specimen', 'SPECIMEN'))}</b><span>${E(vert)}</span></div>
        <div class="spec-strata"><i class="s0"></i><i class="s1"></i><i class="s2"></i></div>
        <div class="spec-main"><span class="spec-time">${E(depth)}</span><span class="spec-tags">${tags}</span></div>
        <div class="spec-compass">${E(T('north', 'N'))}</div>
        <div class="spec-scale"><i></i><span>${E(T('specScale', '1.7 m'))}</span></div>`;
      top.insertAdjacentElement('afterend', strip);
    }

    const acts = card.querySelector('.iacts');
    if(acts && !acts.querySelector('.stamp-grid')){
      const sn = SLICE_NO[s._slice || 'geo'] || 0;
      const count = loadCleared().filter(k => SLICE_NO[(SITES[k] && SITES[k]._slice) || 'geo'] === sn).length;
      acts.insertAdjacentHTML('afterbegin', `<span class="stamp-grid" title="${E(I18N[lang].collect)}">${[0,1,2].map(i => `<i class="${i < count ? 'on' : ''}"></i>`).join('')}</span>`);
    }

    if(RITUAL_KEYS.has(key) && isCleared(key) && sil && !ipf.querySelector('.showcase-hotspots')){
      ipf.insertAdjacentHTML('beforeend', `<i class="color-patch p0"></i><i class="color-patch p1"></i><i class="color-patch p2"></i>
        <div class="showcase-hotspots"><button type="button" data-hs="0">1</button><button type="button" data-hs="1">2</button><button type="button" data-hs="2">3</button></div>`);
      ipf.querySelectorAll('.showcase-hotspots button').forEach(btn => btn.addEventListener('click', () => {
        const i = +btn.dataset.hs;
        btn.classList.toggle('on');
        const patch = ipf.querySelectorAll('.color-patch')[i];
        if(patch) patch.classList.toggle('on', btn.classList.contains('on'));
      }));
    }
  }

  window.openIntel = function(key, map, fly){
    const result = baseOpenIntel(key, map, fly);
    decorateIntel(key);
    return result;
  };
})();
(() => {
  const T = (k, fallback) => (I18N[lang] && I18N[lang][k]) || fallback || k;
  const E = v => esc(v == null ? '' : String(v));
  const NOTE_KEYS = ['noteGeo', 'noteEra', 'noteHuman'];
  const SLICE_NO = {geo:0, civ:1, now:2};
  let showDoc = null;
  let overlay = null;

  function notesOf(s){
    const text = s && s.desc && s.desc[lang] ? String(s.desc[lang]) : '';
    if(!text) return ['', '', ''];
    const parts = (text.match(/[^。！？；.!?;]+[。！？；.!?;]?/g) || [])
      .map(x => x.trim()).filter(Boolean);
    if(parts.length >= 4){
      const c1 = Math.max(1, Math.ceil(parts.length * .4));
      const c2 = Math.min(parts.length - 1, Math.max(c1 + 1, parts.length - 2));
      return [parts.slice(0, c1).join(' '), parts.slice(c1, c2).join(' '), parts.slice(c2).join(' ')];
    }
    if(parts.length === 3) return parts;
    if(parts.length === 2) return [parts[0], '', parts[1]];
    return [text, '', ''];
  }

  function keyForModel(i, modelId){
    const defaults = typeof SLICE_3D_DEFAULT !== 'undefined' ? SLICE_3D_DEFAULT : [];
    const m = MODELS_3D.find(x => x.id === modelId) || MODELS_3D.find(x => x.id === defaults[i]);
    return (m && m.site_key) || Object.keys(SITES)[i] || Object.keys(SITES)[0];
  }

  function stopShowDoc(){
    if(showDoc && showDoc.timer) clearInterval(showDoc.timer);
    showDoc = null;
  }

  function renderShowDoc(){
    if(!showDoc || !overlay) return;
    const p = overlay.querySelector('.docent'); if(!p) return;
    p.querySelectorAll('.docent-dot').forEach((d, i) => d.classList.toggle('on', i <= showDoc.step));
    const cap = p.querySelector('.docent-caption');
    if(cap) cap.textContent = showDoc.notes[showDoc.step] || T('docentEmpty', 'No narration for this stop.');
    const play = p.querySelector('[data-sdoc="play"]');
    if(play) play.textContent = showDoc.playing ? T('docentPlay', 'Pause') : T('docentResume', 'Resume');
  }

  function startShowDoc(){
    if(!overlay || !overlay.dataset.key) return;
    if(showDoc && showDoc.timer){ stopShowDoc(); return; }
    const s = SITES[overlay.dataset.key]; if(!s) return;
    const p = overlay.querySelector('.docent'); if(!p) return;
    stopShowDoc();
    showDoc = {step:0, playing:true, notes:notesOf(s), timer:null};
    p.hidden = false;
    renderShowDoc();
    showDoc.timer = setInterval(() => {
      if(!showDoc) return;
      if(showDoc.step >= NOTE_KEYS.length - 1){
        showDoc.playing = false;
        if(showDoc.timer) clearInterval(showDoc.timer);
        showDoc.timer = null; renderShowDoc(); return;
      }
      showDoc.step += 1; renderShowDoc();
    }, 4600);
  }

  function closeShowcase(){
    stopShowDoc();
    if(overlay) overlay.classList.remove('open');
  }

  function renderShowcase(key, opts){
    const s = SITES[key]; if(!s) return;
    const clarify = !!(opts && opts.clarify);
    const meta = modelBySiteKey(key);
    const sil = meta && UI_ASSETS.silhouettes[meta.id];
    const img = SITE_IMG[key];
    const notes = notesOf(s);
    const seq = Object.keys(SITES).indexOf(key);
    const no = seq >= 0 ? seq + 1 : 1;
    const gate = T('gateNo', 'GATE $1').replace('$1', String(no).padStart(2, '0'));
    const ticket = T('ticketNo', 'No. $1').replace('$1', String(no).padStart(3, '0'));
    const ly = s._slice || 'geo';
    const sn = SLICE_NO[ly] || 0;
    const depth = I18N[lang]['depth' + ly] || '';
    const vert = I18N[lang]['sliceVert' + sn] || '';
    const tags = (meta && tagsForModel(meta) || []).slice(0, 3).map(t => `<span>${E(t)}</span>`).join('');
    const cleared = isCleared(key);
    const stampCount = loadCleared().filter(k => SLICE_NO[(SITES[k] && SITES[k]._slice) || 'geo'] === sn).length;
    const vpKey = viewpointKey(s);
    const vpText = vpKey ? E(I18N[lang][vpKey]) : '';
    const era = s.era && s.era[lang] ? E(s.era[lang]) : '';
    const tabs = NOTE_KEYS.map((k, i) => `<button type="button" class="note-tab${i === 0 ? ' on' : ''}" data-snote="${i}">${E(T(k, ''))}</button>`).join('');
    const items = NOTE_KEYS.map((k, i) => `<div class="note-item${i === 0 ? ' on' : ''}"><span class="nl">${E(T(k, ''))}</span><p>${E(notes[i] || T('docentEmpty', ''))}</p></div>`).join('');

    if(!overlay){
      overlay = document.createElement('div');
      overlay.id = 'cardShowcase';
      overlay.className = 'showcase-overlay';
      document.body.appendChild(overlay);
      overlay.addEventListener('click', e => { if(e.target.classList.contains('sc-backdrop')) closeShowcase(); });
      document.addEventListener('keydown', e => { if(e.key === 'Escape' && overlay.classList.contains('open')) closeShowcase(); });
    }
    stopShowDoc();
    overlay.dataset.key = key;
    overlay.innerHTML = `<div class="sc-backdrop"></div>
      <div class="intel showcase-card open">
        <i class="pgrain"></i><i class="strata"></i><span class="bigstamp${cleared ? ' kept' : ''}">${E(I18N[lang].cleared)}</span>
        <button type="button" class="sc-close" data-sact="close" aria-label="${E(I18N[lang].close)}">×</button>
        <div class="iimg showcase-stage"><i class="tape tl"></i><i class="tape tr"></i>
          <div class="ipf">
            ${img ? `<img class="showcase-photo" src="${E(img)}" alt="">` : ''}
            ${sil ? `<img class="showcase-sil" src="${E(sil)}" alt="">` : ''}
            <i class="showcase-ridges"></i><i class="showcase-light"></i>
          </div>
          <div class="showcase-type"><b class="ch-no">${String(no).padStart(2, '0')}</b><span class="en-vert">${E((s.name && s.name.en) || '')}</span><em class="pull">${E((notes[0] || '').slice(0, 34))}</em></div>
        </div>
        <div class="sc-body">
          <div class="passport-top"><span class="passport-kicker"><span class="ticket-no">${E(ticket + ' · ' + gate)}</span> ${E(T('passportPage', 'PASSPORT PAGE'))} · ${E(I18N[lang]['pgSeal' + sn] || '')}</span><button type="button" class="docent-btn" data-sact="docent">${E(T('docentStart', 'HEAR THE DOCENT'))}</button></div>
          <div class="specimen-strip"><div class="spec-head"><b>${E(T('specimen', 'SPECIMEN'))}</b><span>${E(vert)}</span></div>
            <div class="spec-strata"><i class="s0"></i><i class="s1"></i><i class="s2"></i></div>
            <div class="spec-main"><span class="spec-time">${E(depth)}</span><span class="spec-tags">${tags}</span></div>
            <div class="spec-compass">${E(T('north', 'N'))}</div>
            <div class="spec-scale"><i></i><span>${E(T('specScale', '1.7 m'))}</span></div>
          </div>
          <div class="ier">${vpText ? `<span class="ivp">${vpText}</span>` : ''}<i class="era-mark"></i>${era}</div>
          <h4>${E(s.name[lang])}</h4>
          <div class="page-notes"><div class="note-tabs">${tabs}</div><div class="note-body">${items}</div></div>
          <div class="docent" hidden><div class="docent-head"><span>${E(T('docentKicker', 'DOCENT'))}</span><div class="docent-prog"><i class="docent-dot on"></i><i class="docent-dot"></i><i class="docent-dot"></i></div></div>
            <div class="docent-caption"></div>
            <div class="docent-ctrls"><button type="button" data-sdoc="prev">${E(T('docentPrev', 'Prev'))}</button><button type="button" data-sdoc="play">${E(T('docentPlay', 'Pause'))}</button><button type="button" data-sdoc="next">${E(T('docentNext', 'Next'))}</button><button type="button" data-sdoc="exit">${E(T('docentExit', 'Exit'))}</button></div>
          </div>
          <div class="imet">${s.pos ? fmtCoord(s.pos) + ' · ' : ''}${E(I18N[lang].intelMeta)}</div>
          <div class="iacts"><span class="stamp-grid" title="${E(I18N[lang].collect)}">${[0,1,2].map(i => `<i class="${i < stampCount ? 'on' : ''}"></i>`).join('')}</span>
            <button type="button" class="ipass${cleared ? ' on' : ''}" data-sact="clear"><i class="bseal"></i>${E(cleared ? I18N[lang].cleared : I18N[lang].clearStop)}</button>
          </div>
        </div>
      </div>`;
    // 任何一次重绘都补回水彩插画：盖章后不能退回半透明占位图（旧版会整片发白）
    if(typeof window.injectShowcaseIllustration === 'function') window.injectShowcaseIllustration(key, overlay);
    if(overlay.classList.contains('open')) overlay.classList.add('no-fade');
    else overlay.classList.remove('no-fade');
    overlay.classList.add('open');
    const ill = overlay.querySelector('.illustration-scene');
    if(ill){
      if(clarify){
        ill.classList.add('veiled');
        requestAnimationFrame(() => requestAnimationFrame(() => {
          ill.classList.remove('veiled'); ill.classList.add('clarify');
        }));
      }else if(!cleared) ill.classList.add('veiled');
      ill.addEventListener('click', () => {
        if(ill.classList.contains('veiled')){ ill.classList.remove('veiled'); ill.classList.add('clarify'); return; }
        ill.classList.toggle('focused');
      });
    }

    overlay.querySelectorAll('[data-snote]').forEach(btn => btn.addEventListener('click', () => {
      const i = +btn.dataset.snote;
      overlay.querySelectorAll('[data-snote]').forEach(x => x.classList.toggle('on', x === btn));
      overlay.querySelectorAll('.note-item').forEach((x, xi) => x.classList.toggle('on', xi === i));
    }));
    overlay.querySelectorAll('[data-sact]').forEach(btn => btn.addEventListener('click', () => {
      const act = btn.dataset.sact;
      if(act === 'close') closeShowcase();
      if(act === 'docent') startShowDoc();
      if(act === 'clear'){
        const was = isCleared(key);
        toggleCleared(key);
        renderShowcase(key, {clarify: !was && isCleared(key)});
      }
    }));
    overlay.querySelectorAll('[data-sdoc]').forEach(btn => btn.addEventListener('click', () => {
      if(!showDoc) return;
      const act = btn.dataset.sdoc;
      if(act === 'prev'){ showDoc.step = Math.max(0, showDoc.step - 1); renderShowDoc(); }
      if(act === 'next'){ showDoc.step = Math.min(NOTE_KEYS.length - 1, showDoc.step + 1); renderShowDoc(); }
      if(act === 'exit'){ stopShowDoc(); const p = overlay.querySelector('.docent'); if(p) p.hidden = true; }
      if(act === 'play'){
        showDoc.playing = !showDoc.playing;
        if(showDoc.playing && !showDoc.timer){
          showDoc.timer = setInterval(() => {
            if(!showDoc) return;
            if(showDoc.step >= NOTE_KEYS.length - 1){
              showDoc.playing = false;
              if(showDoc.timer) clearInterval(showDoc.timer);
              showDoc.timer = null; renderShowDoc(); return;
            }
            showDoc.step += 1; renderShowDoc();
          }, 4600);
        } else if(!showDoc.playing && showDoc.timer){
          clearInterval(showDoc.timer); showDoc.timer = null;
        }
        renderShowDoc();
      }
    }));
  }

  function openShowcase(key){ renderShowcase(key); }

  window.activate3D = function(i, modelId, originEl){
    openShowcase(keyForModel(i, modelId));
    return Promise.resolve();
  };
  window.openIntel3D = function(key, el){ openShowcase(key); };
  window.deactivate3D = function(i){ closeShowcase(); };
  window.toggle3D = function(i){
    if(overlay && overlay.classList.contains('open')) closeShowcase();
    else openShowcase(keyForModel(i));
    return Promise.resolve();
  };

  document.querySelectorAll('[data-mode3d]').forEach(b => { b.textContent = I18N[lang].mode3d; });
  document.querySelectorAll('.iv3d').forEach(b => { b.textContent = I18N[lang].intel3d; });
})();
(() => {
  const ACCENTS = {
    '0-0':'#c85a34', '0-1':'#b95b3c', '0-2':'#d08a4a', '0-3':'#8f6f5e',
    '0-4':'#80b1c6', '0-5':'#74a05c', '0-6':'#c45a6b', '0-7':'#5a9aa6',
    '1-0':'#c08a4a', '1-1':'#a9794f', '1-2':'#c9963f', '1-3':'#b34a35',
    '1-4':'#9a5b4c', '1-5':'#c9a063', '1-6':'#6c9a7a', '1-7':'#b07a4e',
    '1-8':'#d0663d', '1-9':'#b23a32', '1-10':'#4e9a9a',
    '2-3':'#c08a4a',
    '2-4':'#5e9e9a', '2-5':'#c46a45', '2-6':'#c9a35b', '2-7':'#5e9db0',
    '2-9':'#8a7d63',
    '2-10':'#b27a43', '2-11':'#b5573f', '2-12':'#c07845', '2-13':'#8f7a5a',
    '3d-shenlu':'#6fa58e'
  };

  function rgb(hex){
    const h = String(hex || '').replace('#','');
    const s = h.length === 3 ? h.split('').map(x => x + x).join('') : h;
    const n = parseInt(s || 'c2913e', 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgba(hex, a){
    const c = rgb(hex);
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
  }
  function darken(hex, f){
    const c = rgb(hex).map(v => Math.round(v * f).toString(16).padStart(2, '0'));
    return '#' + c.join('');
  }
  function accentOf(key){ return ACCENTS[key] || '#c2913e'; }

  function applyAccent(root, key){
    if(!root) return;
    const a = accentOf(key);
    root.style.setProperty('--accent', a);
    root.style.setProperty('--accent-deep', darken(a, .68));
    root.style.setProperty('--accent-soft', rgba(a, .3));
    root.style.setProperty('--accent-glow', rgba(a, .62));
  }

  const baseOpenIntel = window.openIntel;
  const baseRenderV3Info = window.renderV3Info;
  const baseOpenIntel3D = window.openIntel3D;
  const baseActivate3D = window.activate3D;
  const baseToggle3D = window.toggle3D;

  window.openIntel = function(key, map, fly){
    const r = baseOpenIntel(key, map, fly);
    applyAccent(document.getElementById('intelCard'), key);
    return r;
  };
  window.renderV3Info = function(i, meta){
    const r = baseRenderV3Info(i, meta);
    applyAccent(document.getElementById('v3info' + i), meta && meta.site_key);
    return r;
  };
  window.openIntel3D = function(key, el){
    const r = baseOpenIntel3D(key, el);
    const o = document.getElementById('cardShowcase');
    applyAccent(o && o.querySelector('.showcase-card'), o && o.dataset.key);
    return r;
  };
  window.activate3D = function(i, modelId, originEl){
    const r = baseActivate3D(i, modelId, originEl);
    const o = document.getElementById('cardShowcase');
    applyAccent(o && o.querySelector('.showcase-card'), o && o.dataset.key);
    return r;
  };
  window.toggle3D = function(i){
    const r = baseToggle3D(i);
    const o = document.getElementById('cardShowcase');
    applyAccent(o && o.querySelector('.showcase-card'), o && o.dataset.key);
    return r;
  };
  const baseSetLang = window.setLang;
  window.setLang = function(l){
    const r = baseSetLang(l);
    const o = document.getElementById('cardShowcase');
    if(o && o.classList.contains('open') && o.dataset.key) openIntel3D(o.dataset.key);
    return r;
  };

  applyAccent(document.getElementById('intelCard'), typeof intelKey !== 'undefined' ? intelKey : null);
})();
(() => {
  const SCENE = {
    '0-0':'ridge', '0-1':'ridge', '0-2':'ridge', '0-3':'desert', '0-4':'snow',
    '0-5':'grass', '0-6':'ridge', '0-7':'river', '1-0':'grotto', '1-1':'ruin',
    '1-2':'temple', '1-3':'tower', '1-4':'gate', '1-5':'ruin', '1-6':'grass',
    '1-7':'grotto', '1-8':'lantern', '1-9':'memorial', '1-10':'craft',
    '2-3':'market', '2-4':'wetland',
    '2-5':'ridge', '2-6':'desert', '2-7':'wetland', '2-9':'town',
    '2-10':'temple', '2-11':'market', '2-12':'food', '2-13':'temple',
    '3d-shenlu':'deer'
  };
  const CLASSES = ['ridge','snow','grass','river','wetland','grotto','temple','ruin','tower','gate','market','town','lantern','desert','memorial','craft','food','deer','distillery'].map(x => 'scene-' + x);

  function applyScene(root, key){
    if(!root) return;
    CLASSES.forEach(c => root.classList.remove(c));
    root.classList.add('scene-' + (SCENE[key] || 'ridge'));
  }

  const baseOpenIntel = window.openIntel;
  const baseOpenIntel3D = window.openIntel3D;
  const baseActivate3D = window.activate3D;
  const baseToggle3D = window.toggle3D;
  const baseRenderV3Info = window.renderV3Info;

  window.openIntel = function(key, map, fly){
    const r = baseOpenIntel(key, map, fly);
    applyScene(document.getElementById('intelCard'), key);
    return r;
  };
  window.openIntel3D = function(key, el){
    const r = baseOpenIntel3D(key, el);
    const o = document.getElementById('cardShowcase');
    applyScene(o && o.querySelector('.showcase-card'), o && o.dataset.key);
    return r;
  };
  window.activate3D = function(i, modelId, originEl){
    const r = baseActivate3D(i, modelId, originEl);
    const o = document.getElementById('cardShowcase');
    applyScene(o && o.querySelector('.showcase-card'), o && o.dataset.key);
    return r;
  };
  window.toggle3D = function(i){
    const r = baseToggle3D(i);
    const o = document.getElementById('cardShowcase');
    applyScene(o && o.querySelector('.showcase-card'), o && o.dataset.key);
    return r;
  };
  window.renderV3Info = function(i, meta){
    const r = baseRenderV3Info(i, meta);
    applyScene(document.getElementById('v3info' + i), meta && meta.site_key);
    return r;
  };

  applyScene(document.getElementById('intelCard'), typeof intelKey !== 'undefined' ? intelKey : null);
})();
(() => {
  Object.assign(UI_ASSETS.silhouettes, {
    'w-city':'assets/ui/sil_citywalk.webp',
    'r-polo':'assets/ui/sil_luotuo.webp',
    'r-xuan':'assets/ui/sil_zhenyuan.webp',
    'r-qian':'assets/ui/sil_dafo.webp',
    'r-hsr':'assets/ui/sil_oldtown.webp'
  });
  const SCENE = {
    'w-city':'town', 'r-polo':'desert', 'r-xuan':'temple',
    'r-qian':'temple', 'r-hsr':'town'
  };
  const CLASSES = ['ridge','snow','grass','river','wetland','grotto','temple','ruin','tower','gate','market','town','lantern','desert','memorial','craft','food','deer','distillery'].map(x => 'scene-' + x);

  function ensurePreview(key){
    const o = document.getElementById('cardShowcase'); if(!o) return;
    const c = o.querySelector('.showcase-card'); if(!c) return;
    CLASSES.forEach(x => c.classList.remove(x));
    c.classList.add('scene-' + (SCENE[key] || 'ridge'));
    const ipf = c.querySelector('.ipf');
    if(ipf && !c.querySelector('.showcase-sil') && UI_ASSETS.silhouettes[key]){
      ipf.insertAdjacentHTML('beforeend', `<img class="showcase-sil" src="${UI_ASSETS.silhouettes[key]}" alt="">`);
    }
  }

  const baseOpenIntel = window.openIntel;
  const baseOpenIntel3D = window.openIntel3D;

  window.openIntel = function(key, map, fly){
    const r = baseOpenIntel(key, map, fly);
    const card = document.getElementById('intelCard');
    if(card && !card.querySelector('.showcase-sil') && UI_ASSETS.silhouettes[key]){
      const ipf = card.querySelector('.ipf');
      if(ipf) ipf.insertAdjacentHTML('beforeend', `<img class="showcase-sil" src="${UI_ASSETS.silhouettes[key]}" alt="">`);
    }
    return r;
  };
  window.openIntel3D = function(key, el){
    const r = baseOpenIntel3D(key, el);
    ensurePreview(key);
    return r;
  };

  if(typeof intelKey !== 'undefined' && intelKey) window.openIntel(intelKey, null, false);
})();
(() => {
  const ILLUSTRATIONS = {
    '0-0': {
      src: 'assets/ui/illustrations/danxia_3x2.webp',
      fallback: ['assets/danxia_3x2.webp','danxia_3x2.png','assets/danxia-ridge.webp'],
      inscription: 'illInscriptionDanxia'
    },
    '0-1': {
      src: 'assets/ui/illustrations/binggou_3x2.webp',
      fallback: ['assets/binggou_3x2.webp','binggou_3x2.png'],
      inscription: 'illInscriptionBinggou'
    },
    '0-2': {
      src: 'assets/ui/illustrations/pingshanhu_3x2.webp',
      fallback: ['assets/pingshanhu_3x2.webp','pingshanhu_3x2.png'],
      inscription: 'illInscriptionPingshanhu'
    },
    '0-3': {
      src: 'assets/ui/illustrations/waixinggu_3x2.webp',
      fallback: ['assets/waixinggu_3x2.webp','waixinggu_3x2.png'],
      inscription: 'illInscriptionWaixinggu'
    },
    '0-4': {
      src: 'assets/ui/illustrations/baers_3x2.webp',
      fallback: ['assets/baers_3x2.webp','baers_3x2.png'],
      inscription: 'illInscriptionBaers'
    },
    '0-5': {
      src: 'assets/ui/illustrations/shandan_3x2.webp',
      fallback: ['assets/shandan_3x2.webp','shandan_3x2.png'],
      inscription: 'illInscriptionShandan'
    },
    '0-6': {
      src: 'assets/ui/illustrations/yanzhi_3x2.webp',
      fallback: ['assets/yanzhi_3x2.webp','yanzhi_3x2.png'],
      inscription: 'illInscriptionYanzhi'
    },
    '0-7': {
      src: 'assets/ui/illustrations/heihe_3x2.webp',
      fallback: ['assets/heihe_3x2.webp','heihe_3x2.png'],
      inscription: 'illInscriptionHeihe'
    },
    '1-0': {
      src: 'assets/ui/illustrations/mati_3x2.webp',
      fallback: ['assets/mati_3x2.webp','mati_3x2.png'],
      inscription: 'illInscriptionMati'
    },
    '1-1': {
      src: 'assets/ui/illustrations/heishuiguo_3x2.webp',
      fallback: ['assets/heishuiguo_3x2.webp','heishuiguo_3x2.png'],
      inscription: 'illInscriptionHeishuiguo'
    },
    '1-2': {
      src: 'assets/ui/illustrations/dafo_3x2.webp',
      fallback: ['assets/dafo_3x2.webp','dafo_3x2.png'],
      inscription: 'illInscriptionDafo'
    },
    '1-3': {
      src: 'assets/ui/illustrations/zhenyuan_3x2.webp',
      fallback: ['assets/zhenyuan_3x2.webp','zhenyuan_3x2.png'],
      inscription: 'illInscriptionZhenyuan'
    },
    '1-4': {
      src: 'assets/ui/illustrations/shanxi_3x2.webp',
      fallback: ['assets/shanxi_3x2.webp','shanxi_3x2.png'],
      inscription: 'illInscriptionShanxi'
    },
    '1-5': {
      src: 'assets/ui/illustrations/luotuo_3x2.webp',
      fallback: ['assets/luotuo_3x2.webp','luotuo_3x2.png'],
      inscription: 'illInscriptionLuotuo'
    },
    '1-6': {
      src: 'assets/ui/inline_047_9a1f6b39.webp',
      fallback: ['assets/biandu_3x2.png','biandu_3x2.png']
    },
    '1-7': {
      src: 'assets/ui/illustrations/wenshushan_3x2.webp',
      fallback: ['assets/ui/inline_048_4bed7aa1.webp','assets/wenshushan_3x2.png','wenshushan_3x2.png']
    },
    '1-8': {
      src: 'assets/ui/illustrations/wulan_3x2.webp',
      fallback: ['assets/ui/inline_049_086ab577.webp','assets/wulan_3x2.png','wulan_3x2.png']
    },
    '1-9': {
      src: 'assets/ui/illustrations/xilu_3x2.webp',
      fallback: ['assets/ui/inline_050_a42589a6.webp','assets/xilu_3x2.png','xilu_3x2.png']
    },
    '1-10': {
      src: 'assets/ui/illustrations/yugur_3x2.webp',
      fallback: ['assets/ui/inline_051_16c2dda0.webp','assets/yugur_3x2.png','yugur_3x2.png']
    }
,
    '2-9': {
      src: 'assets/ui/illustrations/museum_3x2.webp',
      fallback: ['generated-images/museum2d9_fallback.jpg']
    }
,
    '2-3': {
      src: 'assets/ui/illustrations/ganzhou_3x2.webp',
      fallback: ['generated-images/ganzhou2d3_fallback.jpg']
    }
,
    '2-4': {
      src: 'assets/ui/illustrations/wetland_3x2.webp',
      fallback: ['generated-images/wetland2d4_fallback.jpg']
    }
,
    '2-5': {
      src: 'assets/ui/illustrations/danxiakou_3x2.webp',
      fallback: ['generated-images/danxiakou2d5_fallback.jpg']
    }
,
    '2-6': {
      src: 'assets/ui/illustrations/desert_3x2.webp',
      fallback: ['generated-images/desert2d6_fallback.jpg']
    }
,
    '2-7': {
      src: 'assets/ui/illustrations/lushuiwan_3x2.webp',
      fallback: ['generated-images/lushuiwan2d7_fallback.jpg']
    }
,
    '2-10': {
      src: 'assets/ui/illustrations/wanshou_3x2.webp',
      fallback: ['assets/ui/inline_058_7aba51a6.webp']
    },
    '2-11': {
      src: 'assets/ui/illustrations/mingqing_3x2.webp',
      fallback: ['assets/ui/inline_059_310581e0.webp']
    },
    '2-12': {
      src: 'assets/ui/illustrations/ganzhoualley_3x2.webp',
      fallback: ['assets/ui/inline_060_0db10a76.webp']
    },
    '2-13': {
      src: 'assets/ui/illustrations/xilai_3x2.webp',
      fallback: ['assets/ui/inline_061_c21e8637.webp']
    }
  };
  const E = v => esc(v == null ? '' : String(v));

  function injectIllustration(key, root){
    if(!root) return;
    if(root.querySelector('.illustration-scene')) return;
    const photo = root.querySelector('.showcase-photo'); if(!photo) return;
    const cfg = ILLUSTRATIONS[key] || {};
    const meta = modelBySiteKey(key);
    const src = cfg.src || SITE_IMG[key] || (meta && UI_ASSETS.silhouettes[meta.id]);
    if(!src) return;
    const box = document.createElement('div');
    const fallback = cfg.fallback || [];
    const inscription = cfg.inscription
      ? (I18N[lang][cfg.inscription] || '')
      : (SITES[key] ? localizedField(SITES[key], 'name') : '');
    const withVer = p => p && p.indexOf('data:') === 0 ? p : p + '?v=20261208ba';
    box.className = 'illustration-scene';
    box.innerHTML = `<img src="${E(withVer(src))}" alt="" decoding="async" data-fallback="${E(fallback.join('|'))}"><i class="ill-light" aria-hidden="true"></i><span class="ill-inscription">${E(inscription)}</span><span class="ill-hint" data-i18n="illFocusHint">${E(I18N[lang].illFocusHint || '')}</span>`;
    const illImg = box.querySelector('img');
    illImg.addEventListener('error', function(){
      const list = (this.dataset.fallback || '').split('|').filter(Boolean);
      const next = list.shift();
      if(next){
        this.dataset.fallback = list.join('|');
        this.src = withVer(next);
      }
    });
    photo.replaceWith(box);
    const sil = root.querySelector('.showcase-sil');
    if(sil) sil.remove();
  }
  window.injectShowcaseIllustration = injectIllustration;

  const baseOpenIntel = window.openIntel;
  const baseOpenIntel3D = window.openIntel3D;
  const baseActivate3D = window.activate3D;
  const baseToggle3D = window.toggle3D;

  window.openIntel = function(key, map, fly){
    const r = baseOpenIntel(key, map, fly);
    injectIllustration(key, document.getElementById('intelCard'));
    return r;
  };
  window.openIntel3D = function(key, el){
    const r = baseOpenIntel3D(key, el);
    const o = document.getElementById('cardShowcase');
    injectIllustration(o && o.dataset.key, o && o.querySelector('.showcase-card'));
    return r;
  };
  window.activate3D = function(i, modelId, originEl){
    const r = baseActivate3D(i, modelId, originEl);
    const o = document.getElementById('cardShowcase');
    injectIllustration(o && o.dataset.key, o && o.querySelector('.showcase-card'));
    return r;
  };
  window.toggle3D = function(i){
    const r = baseToggle3D(i);
    const o = document.getElementById('cardShowcase');
    injectIllustration(o && o.dataset.key, o && o.querySelector('.showcase-card'));
    return r;
  };
})();
(() => {
  const SKIP = ['pgrain','strata','bigstamp','splot','iimg'];

  function wrapIntelRight(){
    const card = document.getElementById('intelCard');
    if(!card || card.querySelector('.intel-right')) return;
    const stage = card.querySelector('.iimg.showcase-stage');
    if(!stage) return;
    const right = document.createElement('div');
    right.className = 'intel-right';
    Array.from(card.children).forEach(el => {
      if(el === stage) return;
      if(SKIP.some(c => el.classList.contains(c))) return;
      right.appendChild(el);
    });
    card.appendChild(right);
  }

  const baseOpenIntel = window.openIntel;
  window.openIntel = function(key, map, fly){
    const r = baseOpenIntel(key, map, fly);
    wrapIntelRight();
    return r;
  };

  if(typeof intelKey !== 'undefined' && intelKey) wrapIntelRight();
})();

  // ================= 首访目标动线 · 四步任务条（点景点 → 读故事 → 盖章 → 生成文牒） =================
  const QUEST_KEYS = ['quest1','quest2','quest3','quest4'];
  const QUEST_SITE = '0-0';
  function questFlag(k){ try{ return localStorage.getItem(k) === '1'; }catch(e){ return false; } }
  function questStep(){
    const box = document.getElementById('posterBox');
    const made = !!(box && box.dataset.mypass !== undefined);
    if(!questFlag('zy_perceived')) return 1;
    if(!questFlag('zy_quest_read')) return 2;
    if(loadCleared().length < 1) return 3;
    return made ? 5 : 4;
  }
  function syncQuestNav(){
    const st = questStep(), target = st >= 4 ? 'story' : 'timeline', n = loadCleared().length;
    document.querySelectorAll('.nav button').forEach(b => b.classList.toggle('nav-step', b.dataset.page === target));
    document.querySelectorAll('.nav .nav-n').forEach(el => el.textContent = n);
  }
  function syncQuestPin(){
    const st = questStep();
    document.body.dataset.quest = String(Math.min(st, 4));
    document.querySelectorAll('.site-pin.suggest').forEach(p => p.classList.remove('suggest'));
    if(st <= 2){
      const pin = document.querySelector('.site-pin[data-key="' + QUEST_SITE + '"]');
      if(pin) pin.classList.add('suggest');
    }
    const empty = document.getElementById('questEmpty');
    if(empty) empty.classList.toggle('show', st <= 3);
  }
  function renderQuest(){
    const steps = document.getElementById('questSteps'), tip = document.getElementById('questTip'), go = document.getElementById('questGo');
    if(!steps || !tip || !go) return;
    const st = questStep(), L = I18N[lang], done = st > 4;
    steps.innerHTML = QUEST_KEYS.map((k,i) => {
      const n = i + 1, cls = n < st ? 'done' : n === st ? 'now' : '';
      return `<button type="button" class="qstep ${cls}" data-step="${n}" onclick="questFocus(${n})" aria-label="${esc(L[k])}"><i class="qn">${n < st ? '✓' : n}</i><span class="ql">${esc(L[k])}</span></button>`;
    }).join('');
    tip.textContent = L['questTip' + (done ? 5 : st)] || '';
    go.textContent = done ? L.questGoDone : L.questGo;
    syncQuestNav(); syncQuestPin();
  }
  function questFocus(step){
    const st = Number(step) || questStep();
    if(st >= 4){ show('story'); setTimeout(() => { try{ makeMyPoster(); }catch(e){} }, 240); return; }
    show('timeline');
    const slices = document.getElementById('slices');
    if(slices && typeof slices.scrollTo === 'function') slices.scrollTo({top:0, behavior:'smooth'});
    setTimeout(() => {
      try{ activateSlice(0); }catch(e){}
      if(st === 1){
        try{ liftPin(QUEST_SITE, true); setTimeout(() => liftPin(QUEST_SITE, false), 2600); }catch(e){}
      }else{
        try{ revisitSite(QUEST_SITE); }catch(e){}
      }
    }, 320);
  }
  let questReadTimer = null;
  function markQuestRead(){
    if(questFlag('zy_quest_read')) return;
    try{ localStorage.setItem('zy_quest_read','1'); }catch(e){}
    renderQuest();
  }
  function scheduleQuestRead(){
    clearTimeout(questReadTimer);
    if(questFlag('zy_quest_read')) return;
    questReadTimer = setTimeout(() => {
      const c = document.getElementById('intelCard'), s = document.getElementById('cardShowcase');
      if((c && c.classList.contains('open')) || (s && s.classList.contains('open'))) markQuestRead();
    }, 1600);
  }
  function toggleQuestFilter(){
    const b = document.getElementById('questFilter'), p = document.getElementById('iaPanel');
    if(!b || !p) return;
    const open = !p.classList.contains('show');
    p.classList.toggle('show', open);
    b.setAttribute('aria-expanded', String(open));
    if(open) renderIA();
    setTimeout(() => { try{ maps.forEach(settleMap); }catch(e){} }, 60);
  }
  const baseQuestOpenIntel = window.openIntel, baseQuestOpenIntel3D = window.openIntel3D;
  function questCardOpened(){
    try{ localStorage.setItem('zy_perceived','1'); }catch(e){}
    renderQuest(); scheduleQuestRead();
  }
  window.openIntel = function(key, map, fly){
    const r = baseQuestOpenIntel(key, map, fly);
    questCardOpened();
    return r;
  };
  window.openIntel3D = function(key, el){
    const r = baseQuestOpenIntel3D(key, el);
    questCardOpened();
    return r;
  };
  document.addEventListener('click', e => {
    if(e.target.closest && e.target.closest('#intelCard .note-tab,#cardShowcase .note-tab,#intelCard .docent-btn,#cardShowcase .docent-btn,#intelCard .vi-expand,#cardShowcase .vi-expand')) markQuestRead();
  }, true);
  window.addEventListener('load', () => { renderQuest(); });
