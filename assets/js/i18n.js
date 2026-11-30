// Site-wide language switcher.
// Korean lives in the HTML; this file holds the other four languages.
// Elements opt in with data-i18n="key" (text) or data-i18n-alt="key" (image alt).
(function () {
  var LANGS = ['ko', 'en', 'ja', 'zh-Hans', 'zh-Hant'];
  var STORE_KEY = 'iw-lang';

  var T = {
    'nav.about':   { en: 'About', ja: '紹介', 'zh-Hans': '介绍', 'zh-Hant': '介紹' },
    'nav.apps':    { en: 'Apps', ja: 'アプリ', 'zh-Hans': '应用', 'zh-Hant': 'App' },
    'link.privacy':{ en: 'Privacy policy', ja: 'プライバシーポリシー', 'zh-Hans': '隐私政策', 'zh-Hant': '隱私權政策' },

    // Home
    'home.title':  { en: 'INDIGO WHALE', ja: 'INDIGO WHALE', 'zh-Hans': 'INDIGO WHALE', 'zh-Hant': 'INDIGO WHALE' },
    'home.h1':     { en: 'We make apps you’ll want to keep around.',
                     ja: 'ずっと使い続けたくなるアプリを作っています。',
                     'zh-Hans': '我们在做让人想一直用下去的应用。',
                     'zh-Hant': '我們在做讓人想一直用下去的 App。' },
    'home.lead':   { en: 'Hi, we’re INDIGO WHALE. We’re a small studio that makes smartphone apps ourselves, from the first idea all the way to release. Right now we’re busy getting our first app, AirDream, ready.',
                     ja: 'こんにちは、INDIGO WHALEです。企画からリリースまで、スマートフォンアプリを自分たちの手で作っている小さな開発チームです。いまは最初のアプリ「AirDream」を準備しています。',
                     'zh-Hans': '你好，我们是 INDIGO WHALE。一个从策划到上架都亲手制作手机应用的小团队。现在正在认真准备我们的第一款应用 AirDream。',
                     'zh-Hant': '你好，我們是 INDIGO WHALE。一個從企劃到上架都親手製作手機 App 的小團隊。現在正在認真準備第一款 App「AirDream」。' },
    'home.cta':    { en: 'See AirDream', ja: 'AirDreamを見る', 'zh-Hans': '看看 AirDream', 'zh-Hant': '看看 AirDream' },
    'home.about1': { en: 'Our name comes from a whale drifting slowly through a deep indigo sea. Rather than putting out lots of apps quickly, we’d like to make one at a time and keep polishing it, so it becomes something you keep close for a long while.',
                     ja: '名前は、深い藍色の海をゆったり泳ぐクジラから付けました。たくさん、早く出すよりも、ひとつずつ丁寧に手を入れながら、長くそばに置いて使えるアプリを作りたいと思っています。',
                     'zh-Hans': '名字来自一头在深靛蓝色大海里悠闲游动的鲸鱼。比起又多又快地推出，我们更想一次只做一款，慢慢打磨，做成能长久陪在你身边的应用。',
                     'zh-Hant': '名字來自一頭在深靛藍色大海裡悠閒游動的鯨魚。比起又多又快地推出，我們更想一次只做一款，慢慢打磨，做成能長久陪在你身邊的 App。' },
    'home.about2': { en: 'We make the artwork, sounds and screens in our apps ourselves wherever we can, and we leave out permissions and data collection that aren’t really needed. Feeling at ease while you use an app matters most.',
                     ja: 'アプリの絵や音、画面づくりも、できるだけ自分たちで手がけています。本当に必要ではない権限やデータ収集は入れないようにしています。使う人が安心できることが、いちばん大切だと思うから。',
                     'zh-Hans': '应用里的画面、声音和界面，我们也尽量自己来做。不是真正需要的权限和数据收集，我们都不会加进去。毕竟，用的人安心最重要。',
                     'zh-Hant': 'App 裡的圖畫、聲音和畫面，我們也盡量自己來做。不是真正需要的權限和資料蒐集，我們都不會加進去。畢竟，用的人安心最重要。' },
    'home.pill':   { en: 'Android · Coming soon', ja: 'Android・近日公開', 'zh-Hans': 'Android · 即将推出', 'zh-Hant': 'Android · 即將推出' },
    'home.ad':     { en: 'An app that lets you take a flight at home. Play the cabin sound and watch the clouds drift past the window.',
                     ja: 'おうちで飛行機に乗れるアプリです。機内の音を流しながら、窓の外の雲を眺められます。',
                     'zh-Hans': '一款在家就能坐飞机的应用。放着机舱的声音，看看窗外的云。',
                     'zh-Hant': '一款在家就能搭飛機的 App。放著機艙的聲音，看看窗外的雲。' },
    'home.more':   { en: 'Learn more', ja: '詳しく見る', 'zh-Hans': '了解更多', 'zh-Hant': '了解更多' },
    'home.next':   { en: 'Next app', ja: '次のアプリ', 'zh-Hans': '下一款应用', 'zh-Hant': '下一款 App' },
    'home.nextp':  { en: 'We’re working on our next app too. When it’s ready, you’ll see it here first.',
                     ja: '次のアプリも作っています。完成したら、まずここでお知らせしますね。',
                     'zh-Hans': '下一款应用也在制作中。做好了会第一时间放在这里。',
                     'zh-Hant': '下一款 App 也在製作中。做好了會第一時間放在這裡。' },

    // AirDream
    'ad.title':    { en: 'AirDream | A flight with cabin sounds, at home',
                     ja: 'AirDream | おうちで機内の音と空の旅',
                     'zh-Hans': 'AirDream | 在家听着机舱声音去旅行',
                     'zh-Hant': 'AirDream | 在家聽著機艙聲音去旅行' },
    'ad.pill':     { en: 'Android · Coming soon to Google Play', ja: 'Android・Google Playで近日公開', 'zh-Hans': 'Android · 即将在 Google Play 推出', 'zh-Hant': 'Android · 即將在 Google Play 推出' },
    'ad.lead':     { en: 'An app that lets you take a flight at home. Get your ticket and take off: the cabin hum starts, and clouds slowly drift past your window.',
                     ja: 'おうちで飛行機に乗れるアプリです。チケットを切って出発すると機内の音が流れ、窓の外をゆっくり雲が流れていきます。',
                     'zh-Hans': '一款在家就能坐飞机的应用。买好机票出发，机舱的声音缓缓响起，窗外的云慢慢飘过。',
                     'zh-Hant': '一款在家就能搭飛機的 App。買好機票出發，機艙的聲音緩緩響起，窗外的雲慢慢飄過。' },
    'ad.cta':      { en: 'Look around', ja: '画面を見てみる', 'zh-Hans': '看看界面', 'zh-Hant': '看看畫面' },
    'ad.windowAlt':{ en: 'AirDream home screen: a globe showing the route from Seoul to New York, with a list of flights', ja: 'AirDreamのホーム画面。地球儀の上にソウルからニューヨークへの航路と便の一覧が表示されています', 'zh-Hans': 'AirDream 首页：地球仪上显示从首尔到纽约的航线和航班列表', 'zh-Hant': 'AirDream 首頁：地球儀上顯示從首爾到紐約的航線與航班列表' },
    'ad.why1':     { en: 'Ever notice how easy it is to fall asleep on a plane? It’s probably that low hum of the engines. We wanted to hear that sound at home, so we made this app.',
                     ja: '飛行機に乗ると、なぜかよく眠れませんか？きっとエンジンの低いゴーッという音のおかげです。その音を家でも聞きたくて、このアプリを作りました。',
                     'zh-Hans': '一坐上飞机就特别容易睡着，对吧？大概是因为引擎那低沉的嗡嗡声。想在家里也听到这个声音，所以做了这款应用。',
                     'zh-Hant': '一搭上飛機就特別容易睡著，對吧？大概是因為引擎那低沉的嗡嗡聲。想在家裡也聽到這個聲音，所以做了這款 App。' },
    'ad.why2':     { en: 'Pick where you’re flying from and to, and the flight lasts as long as the real one. Seoul to New York takes about 14 hours, Jeju a little over an hour. Study, work, or simply sleep through it.',
                     ja: '出発地と目的地を選ぶと、実際の飛行時間だけフライトが続きます。ソウルからニューヨークなら14時間ほど、済州島なら1時間ちょっと。そのあいだ勉強しても、仕事をしても、ぐっすり眠ってもかまいません。',
                     'zh-Hans': '选好出发地和目的地，航程就会按真实的飞行时间进行。首尔到纽约大约 14 个小时，到济州一个多小时。这段时间里学习、工作，或者好好睡一觉都可以。',
                     'zh-Hant': '選好出發地和目的地，航程就會按照真實的飛行時間進行。首爾到紐約大約 14 個小時，到濟州一個多小時。這段時間裡讀書、工作，或是好好睡一覺都可以。' },
    'ad.t1':  { en: 'Boarding pass', ja: '搭乗券', 'zh-Hans': '登机牌', 'zh-Hant': '登機證' },
    'ad.t1p': { en: 'Pick an airport on the map or from the list, choose a flight, and your boarding pass appears. Tear it off with your finger and you’re on your way.',
                ja: '地図やリストから空港を選んで便を決めると、搭乗券が出てきます。指でビリッと切れば出発です。',
                'zh-Hans': '在地图或列表里选好机场和航班，登机牌就出来了。用手指把它撕开，就出发啦。',
                'zh-Hant': '在地圖或清單裡選好機場和航班，登機證就出來了。用手指把它撕開，就出發囉。' },
    'ad.t2':  { en: 'The view outside', ja: '窓の外の景色', 'zh-Hans': '窗外风景', 'zh-Hant': '窗外風景' },
    'ad.t2p': { en: 'Watch the view from takeoff to landing. Drag the screen to look around, as if you were turning your head.',
                ja: '離陸から着陸まで、窓の外を眺められます。画面をドラッグすると、顔を向けるように見る方向が変わります。',
                'zh-Hans': '从起飞到降落都能看窗外的风景。拖动屏幕，视角就会像转头一样跟着变化。',
                'zh-Hant': '從起飛到降落都能看窗外的風景。拖曳畫面，視角就會像轉頭一樣跟著改變。' },
    'ad.t3':  { en: 'Weather and time of day', ja: '天気と時間帯', 'zh-Hans': '天气和时段', 'zh-Hant': '天氣與時段' },
    'ad.t3p': { en: 'Choose clear skies, rain, snow or a thunderstorm, and set it to day, evening, dawn or night. You can change the amount of cloud too.',
                ja: '晴れ・雨・雪・雷雨から選べて、昼・夕方・夜明け・夜も決められます。雲の量も別に調整できます。',
                'zh-Hans': '可以选晴天、雨、雪、雷雨，也能设成白天、傍晚、黎明或夜晚。云量也能单独调整。',
                'zh-Hant': '可以選晴天、雨、雪、雷雨，也能設成白天、傍晚、黎明或夜晚。雲量也能另外調整。' },
    'ad.t4':  { en: 'Sound', ja: '音', 'zh-Hans': '声音', 'zh-Hant': '聲音' },
    'ad.t4p': { en: 'The engine hum mixes with takeoff and landing sounds, rain and the distant rumble of thunder. It keeps playing with the screen off.',
                ja: 'エンジン音に、離着陸の音や雨音、遠くでゴロゴロ鳴る雷の音が重なります。画面を消しても音は流れ続けます。',
                'zh-Hans': '引擎声里混着起降声、雨声，还有远处隆隆的雷声。关掉屏幕，声音也会继续播放。',
                'zh-Hant': '引擎聲裡混著起降聲、雨聲，還有遠處轟隆隆的雷聲。關掉螢幕，聲音也會繼續播放。' },
    'ad.t5':  { en: 'Map', ja: '地図', 'zh-Hans': '地图', 'zh-Hant': '地圖' },
    'ad.t5p': { en: 'See on the map where you’re flying right now.', ja: 'いまどのあたりを飛んでいるか、地図で確認できます。', 'zh-Hans': '在地图上看看现在飞到哪里了。', 'zh-Hant': '在地圖上看看現在飛到哪裡了。' },
    'ad.t6':  { en: 'Logbook', ja: '記録', 'zh-Hans': '记录', 'zh-Hant': '紀錄' },
    'ad.t6p': { en: 'Every flight you take is saved in your logbook. Save the flights you like and take them again any time.',
                ja: '乗ったフライトは記録に残ります。気に入った便は保存しておいて、また乗れます。',
                'zh-Hans': '飞过的航班都会留下记录。喜欢的航班可以先存起来，下次再坐。',
                'zh-Hant': '飛過的航班都會留下紀錄。喜歡的航班可以先存起來，下次再搭。' },
    'ad.t7':  { en: 'No internet needed', ja: 'インターネット不要', 'zh-Hans': '无需联网', 'zh-Hant': '不需網路' },
    'ad.t7p': { en: 'The app doesn’t use the internet or collect personal information. No ads either, so just relax.',
                ja: 'インターネットを使わず、個人情報も集めません。広告もないので、安心して使ってください。',
                'zh-Hans': '不使用网络，也不收集个人信息。没有广告，放心使用吧。',
                'zh-Hant': '不使用網路，也不蒐集個人資料。沒有廣告，放心使用吧。' },

    // Screens gallery and viewer
    'shots.label': { en: 'App screens, swipe sideways', ja: 'アプリの画面。横にスワイプしてご覧ください', 'zh-Hans': '应用界面，左右滑动查看', 'zh-Hant': 'App 畫面，左右滑動查看' },
    'shot.1': { en: 'Home screen', ja: 'ホーム画面', 'zh-Hans': '首页', 'zh-Hant': '首頁' },
    'shot.2': { en: 'Boarding pass screen', ja: '搭乗券の画面', 'zh-Hans': '登机牌界面', 'zh-Hant': '登機證畫面' },
    'shot.3': { en: 'Window view by day', ja: '昼の窓の画面', 'zh-Hans': '白天的窗外画面', 'zh-Hant': '白天的窗外畫面' },
    'shot.4': { en: 'Window view in the evening', ja: '夕方の窓の画面', 'zh-Hans': '傍晚的窗外画面', 'zh-Hant': '傍晚的窗外畫面' },
    'shot.5': { en: 'Runway in the rain', ja: '雨の滑走路の画面', 'zh-Hans': '雨中跑道画面', 'zh-Hant': '雨中跑道畫面' },
    'shot.6': { en: 'Satellite map by day', ja: '昼の衛星地図の画面', 'zh-Hans': '白天的卫星地图', 'zh-Hant': '白天的衛星地圖' },
    'shot.7': { en: 'Satellite map at night', ja: '夜の衛星地図の画面', 'zh-Hans': '夜晚的卫星地图', 'zh-Hant': '夜晚的衛星地圖' },
    'shot.8': { en: 'Trip log screen', ja: '旅の記録の画面', 'zh-Hans': '旅行记录界面', 'zh-Hant': '旅行紀錄畫面' },
    'ui.viewer': { en: 'Enlarged screen', ja: '画面の拡大表示', 'zh-Hans': '放大查看界面', 'zh-Hant': '放大檢視畫面' },
    'ui.close': { en: 'Close', ja: '閉じる', 'zh-Hans': '关闭', 'zh-Hant': '關閉' },

    // 404
    'nf.title': { en: 'Page not found | INDIGO WHALE', ja: 'ページが見つかりません | INDIGO WHALE', 'zh-Hans': '找不到页面 | INDIGO WHALE', 'zh-Hant': '找不到頁面 | INDIGO WHALE' },
    'nf.h1':    { en: 'Oops, we can’t find that page.', ja: 'あれ、ページが見つかりません。', 'zh-Hans': '哎呀，找不到这个页面。', 'zh-Hant': '哎呀，找不到這個頁面。' },
    'nf.p':     { en: 'The address may have changed, or the page doesn’t exist. Shall we head back to the start?',
                  ja: 'アドレスが変わったか、存在しないページです。最初の画面に戻ってみませんか？',
                  'zh-Hans': '网址可能变了，或者页面不存在。回到首页看看吧？',
                  'zh-Hant': '網址可能變了，或是頁面不存在。回到首頁看看吧？' },
    'nf.btn':   { en: 'Back to start', ja: 'トップへ', 'zh-Hans': '回到首页', 'zh-Hant': '回到首頁' }
  };

  function normalize(code) {
    if (!code) return null;
    var l = String(code).toLowerCase();
    if (l.indexOf('ko') === 0) return 'ko';
    if (l.indexOf('ja') === 0) return 'ja';
    if (l.indexOf('en') === 0) return 'en';
    if (l.indexOf('zh') === 0) return /hant|tw|hk|mo/.test(l) ? 'zh-Hant' : 'zh-Hans';
    return null;
  }

  function stored() {
    try { return normalize(localStorage.getItem(STORE_KEY)); } catch (e) { return null; }
  }
  function store(lang) {
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* private mode: language just isn't remembered */ }
  }
  function fromBrowser() {
    var langs = navigator.languages || [navigator.language];
    for (var i = 0; i < langs.length; i++) {
      var n = normalize(langs[i]);
      if (n) return n;
    }
    return 'ko';
  }
  function fromUrl() {
    var q = new URLSearchParams(location.search).get('lang');
    return normalize(q) || normalize(location.hash.slice(1));
  }

  var textEls = Array.prototype.slice.call(document.querySelectorAll('[data-i18n]'));
  var altEls = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-alt]'));
  var labelEls = Array.prototype.slice.call(document.querySelectorAll('[data-i18n-label]'));
  labelEls.forEach(function (el) { el.setAttribute('data-ko-label', el.getAttribute('aria-label') || ''); });
  textEls.forEach(function (el) { el.setAttribute('data-ko', el.textContent); });
  altEls.forEach(function (el) { el.setAttribute('data-ko-alt', el.getAttribute('alt') || ''); });

  var policies = Array.prototype.slice.call(document.querySelectorAll('.policy'));
  var pickers = Array.prototype.slice.call(document.querySelectorAll('.lang-picker select'));
  if (policies.length) document.documentElement.classList.add('lang-ready');

  function apply(lang) {
    document.documentElement.lang = lang;
    textEls.forEach(function (el) {
      var entry = T[el.getAttribute('data-i18n')];
      el.textContent = (lang !== 'ko' && entry && entry[lang]) || el.getAttribute('data-ko');
    });
    altEls.forEach(function (el) {
      var entry = T[el.getAttribute('data-i18n-alt')];
      el.setAttribute('alt', (lang !== 'ko' && entry && entry[lang]) || el.getAttribute('data-ko-alt'));
    });
    labelEls.forEach(function (el) {
      var entry = T[el.getAttribute('data-i18n-label')];
      el.setAttribute('aria-label', (lang !== 'ko' && entry && entry[lang]) || el.getAttribute('data-ko-label'));
    });
    if (policies.length) {
      var shown = null;
      policies.forEach(function (p) {
        var match = p.getAttribute('lang') === lang;
        p.hidden = !match;
        if (match) shown = p;
      });
      if (shown) document.title = shown.getAttribute('data-title');
    }
    pickers.forEach(function (s) { s.value = lang; });
  }

  pickers.forEach(function (s) {
    s.addEventListener('change', function () {
      var lang = normalize(s.value) || 'ko';
      store(lang);
      apply(lang);
    });
  });

  var initial = fromUrl() || stored() || fromBrowser();
  if (LANGS.indexOf(initial) === -1) initial = 'ko';
  if (fromUrl()) store(initial);
  apply(initial);
})();
