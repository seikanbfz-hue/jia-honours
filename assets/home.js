// Keep language switching available when browser storage is unavailable.
    let siteLanguage = 'zh';
    try { siteLanguage = localStorage.getItem('jia_site_lang') || 'zh'; } catch (_) {}
    if (!['zh', 'ja', 'en'].includes(siteLanguage)) siteLanguage = 'zh';
    const requestedLanguage = new URLSearchParams(window.location.search).get('lang');
    if (['zh', 'ja', 'en'].includes(requestedLanguage)) siteLanguage = requestedLanguage;
    function readSiteLanguage() { return siteLanguage; }
    function writeSiteLanguage(lang) {
      siteLanguage = ['zh', 'ja', 'en'].includes(lang) ? lang : 'zh';
      try { localStorage.setItem('jia_site_lang', siteLanguage); } catch (_) {}
    }

    let authReturnFocus = null;
    let authBackground = [];
    let authBodyOverflow = '';
    let authCodePending = false;
    function activateAuthDialog() {
      const modal = document.getElementById('authModal');
      if (!modal.classList.contains('active')) {
        authReturnFocus = document.activeElement;
        authBodyOverflow = document.body.style.overflow;
        authBackground = Array.from(document.body.children)
          .filter(el => el !== modal && !['SCRIPT', 'STYLE'].includes(el.tagName))
          .map(el => ({ el, inert: el.inert }));
        authBackground.forEach(({ el }) => { el.inert = true; });
      }
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      document.getElementById(mode === 'register' ? 'fullName' : 'email')?.focus();
    }
    function deactivateAuthDialog() {
      const modal = document.getElementById('authModal');
      if (!modal.classList.contains('active')) return;
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      authBackground.forEach(({ el, inert }) => { el.inert = inert; });
      authBackground = [];
      document.body.style.overflow = authBodyOverflow;
      const returnTarget = [authReturnFocus, document.getElementById('memberMenuToggle'), document.getElementById('menuToggle'), document.getElementById('loginTop')].find(el => el?.isConnected && el.getClientRects().length);
      returnTarget?.focus();
      document.getElementById('password').value = '';
      document.getElementById('verificationCode').value = '';
    }
    function refreshAuthBusy() {
      const busy = authRequestPending || authCodePending;
      ['loginTab', 'registerTab', 'forgotPasswordBtn', 'backToLoginBtn', 'submitBtn'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.disabled = busy;
      });
      document.querySelectorAll('#authModal input').forEach(input => { input.readOnly = busy; });
      document.getElementById('phoneCountryCode').disabled = busy || mode !== 'register';
      document.getElementById('sendCodeBtn').disabled = busy || verificationCountdown > 0;
      document.getElementById('authModal').setAttribute('aria-busy', String(busy));
    }
    document.addEventListener('keydown', event => {
      const modal = document.getElementById('authModal');
      if (event.key !== 'Tab' || !modal.classList.contains('active')) return;
      const controls = Array.from(modal.querySelectorAll('a[href], button, input, select, textarea, iframe, [tabindex]'))
        .filter(el => !el.disabled && el.tabIndex >= 0 && el.getClientRects().length);
      const first = controls[0], last = controls[controls.length - 1];
      if (!first) return;
      if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
        event.preventDefault(); first.focus();
      }
    });

    const I18N = {
  "zh": {
    "title": "贾氏勋章官方网站｜大龙凤章 · 龙凤章",
    "ribbonLeft": "私人荣誉 · 礼仪纪念 · 公益实践 · 文化传承",
    "ribbonRight": "官方邮箱：jia.honours@gmail.com",
    "brandTitle": "贾氏勋章官网",
    "brandSub": "大龙凤章 · 龙凤章",
    "navOrigin": "历史渊源",
    "navHonours": "勋章制度",
    "navTitles": "名誉称号",
    "navNews": "新闻公告",
    "navContact": "联系方式",
    "navMember": "会员中心",
    "login": "登录",
    "register": "注册",
    "logout": "退出",
    "memberCenter": "会员中心",
    "enterMember": "进入会员中心",
    "heroKicker": "贾氏家族私人荣誉体系",
    "heroTitle": "贾氏勋章",
    "heroLead": "贾氏家族以大龙凤章与龙凤章铭记情谊，表彰在公益事业、文化传承与国际交流中作出贡献的人士。",
    "heroBtn1": "了解勋章制度",
    "heroBtn2": "观看宣传片",
    "seal1": "礼仪纪念",
    "seal2": "公益与友好",
    "seal3": "私人荣誉",
    "heroCaptionTitle": "大龙凤章 · 大项链级",
    "heroCaptionSub": "大龙凤章最高等级章饰的整体陈列",
    "originKicker": "Our Origins",
    "originTitle": "历史渊源与制度性质",
    "originLead": "贾氏家族将周代贾国的历史记忆和家族文化传统视为这套荣誉制度的象征性源头。今天，家族借此表达谢意、纪念情谊，鼓励公益实践和国际交流。",
    "evidence1Title": "历史记忆",
    "evidence1Text": "周代贾国与“贾伯”的历史记忆，是家族传统叙事中的象征源流。",
    "evidence2Title": "礼仪表达",
    "evidence2Text": "以正式礼仪表达感谢、纪念、合作及公益精神。",
    "evidence3Title": "私人性质",
    "evidence3Text": "这套私人荣誉不属于国家荣典，不赋予官方身份、职业资格或法律特权。",
    "evidence4Title": "档案记录",
    "evidence4Text": "家族通过公告和制度资料记录重要事项。会员资料仅供内部管理。",
    "honoursKicker": "The Honours",
    "honoursTitle": "勋章与奖章制度",
    "honoursLead": "大龙凤章分六个等级，表彰重要贡献。龙凤章分金、银两级，用以致谢和纪念。",
    "orderSeq": "勋章序列",
    "orderTitle": "大龙凤章",
    "orderEn": "Order of the Great Dragon and Phoenix",
    "orderText": "大龙凤章是本体系的高阶勋章，授予在公益事业、国际交流、友好合作、文化传承或家族礼仪建设方面作出重要贡献的人士。",
    "orderIcon": "勋",
    "gradeGrand": "大项链级",
    "grade1": "一等",
    "grade2": "二等",
    "grade3": "三等",
    "grade4": "四等",
    "grade5": "五等",
    "medalSeq": "奖章序列",
    "medalTitle": "龙凤章",
    "medalEn": "Medal of the Dragon and Phoenix",
    "medalText": "龙凤章旨在感谢受章者的关怀、支持与服务，见证彼此的友谊与合作，纪念重要时刻和共同取得的成果。",
    "medalIcon": "奖",
    "gold": "金级",
    "silver": "银级",
    "titlesKicker": "Honorary Titles",
    "titlesTitle": "名誉称号制度",
    "titlesLead": "名誉称号用于本体系内部的礼仪称谓与纪念表达。公爵为发起人专用的礼仪称号；对外授予范围限于名誉侯爵及以下。相关称号不构成国家认可的贵族身份、法律地位、社会特权或世袭权利。",
    "dignitiesTitle": "名誉称号",
    "dignitiesText": "名誉称号用于礼仪、纪念与正式称谓。对外使用时，应明确说明其私人荣誉性质，避免引起有关官方身份或法律地位的误解。",
    "marquis": "名誉侯爵",
    "count": "名誉伯爵",
    "viscount": "名誉子爵",
    "baron": "名誉男爵",
    "knight": "名誉骑士",
    "rulesTitle": "授予原则",
    "rulesText": "名誉骑士称号可与五等大龙凤章一并授予。勋章等级和名誉称号分别审议，获授勋章并不自动取得相应称号。",
    "privateHonour": "私人荣誉",
    "commemorativeUse": "纪念用途",
    "noPublicPower": "不具官方地位",
    "newsKicker": "News & Notices",
    "newsTitle": "贾氏动态与公告",
    "newsLead": "这里发布贾氏动态、制度公告和会员通知。登录后可查看会员专属内容。",
    "publicMembers": "Public / Members",
    "newsIntroTitle": "贾氏动态与正式通知",
    "newsIntroText": "公开新闻面向所有访客发布；会员限定通知用于会务联络、活动安排与制度更新。",
    "publicNews": "公开发布",
    "memberNews": "会员限定",
    "lockedMembersTitle": "会员限定通知",
    "lockedMembersText": "登录后，可在本栏查看会员限定的通知与活动信息。",
    "newsFallbackTitle": "贾氏勋章官方网站正式上线",
    "newsFallbackText": "贾氏勋章官方网站于2026年7月9日正式上线。愿本站成为记录礼仪、传达谢意、延续文化与联结友谊的长期窗口。感谢各界持续关注。网站仍在逐步完善，如有建议或发现疏漏，敬请通过官方邮箱联系大龙凤勋章评议会。",
    "founderKicker": "Founder Profile",
    "founderTitle": "发起人履历",
    "time2016Title": "2016",
    "time2016Text": "2016年赴日本留学，此后长期在日本学习与生活。",
    "kansaiTitle": "关西大学",
    "kansaiText": "毕业于关西大学，并持续参与跨文化交流、国际合作与社会公益实践。",
    "publicServiceTitle": "公益实践",
    "publicServiceText": "长期参与慈善事业，推动国际交流与合作。",
    "contactKicker": "Official Contact",
    "contactTitle": "联系评议会",
    "contactLead": "本网站暂不公开发起人的姓名、电话号码等个人信息。有关网站内容、新闻公告、会员事务及制度说明，可通过官方邮箱联系大龙凤勋章评议会。",
    "contactOfficeLabel": "联系机构",
    "contactOffice": "大龙凤勋章评议会",
    "officialEmailLabel": "官方邮箱",
    "applicationTitle": "推荐、申报与审查",
    "applicationText": "本体系不接受以取得荣誉为目的的个人自行申请。涉及受勋候选人、名誉称号及其他正式事项的推荐或申报，须向大龙凤勋章评议会提交履历及相关说明材料，由评议会进行详细审查并决定是否受理。",
    "memberCtaTitle": "会员中心",
    "memberCtaText": "注册用户可在会员中心完善资料、查看账户状态，并在登录后通过本页“新闻公告”栏目查看会员通知。填写会员资料不构成授勋申请。",
    "footerBrandSub": "私人荣誉与礼仪纪念体系",
    "privacy": "隐私说明",
    "terms": "会员使用说明",
    "contactPage": "查看联系方式",
    "authKicker": "Member Access",
    "loginTitle": "会员登录",
    "registerTitle": "会员注册",
    "resetTitle": "重置密码",
    "tabLogin": "登录",
    "tabRegister": "注册",
    "forgotPassword": "忘记密码？",
    "backToLogin": "返回登录",
    "nameLabel": "姓名",
    "emailLabel": "电子邮箱",
    "emailConfirmLabel": "再次确认邮箱",
    "phoneCountryLabel": "国家或地区电话区号",
    "phoneNumberLabel": "电话号码",
    "verificationLabel": "邮箱验证码",
    "resetVerificationLabel": "密码重置验证码",
    "sendCode": "发送验证码",
    "sendResetCode": "发送重置验证码",
    "resendCode": "重新发送",
    "passwordLabel": "密码",
    "newPasswordLabel": "新密码",
    "submitLogin": "登录",
    "submitRegister": "完成注册",
    "submitReset": "更新密码",
    "authNote": "注册资料仅用于账户验证、会员联络与网站安全，并依照隐私保护原则处理。",
    "privacyLink": "隐私说明",
    "termsLink": "会员使用说明",
    "logoAlt": "贾氏勋章标志",
    "heroImageAlt": "大龙凤章大项链级整体陈列",
    "metaDescription": "贾氏勋章官方网站，介绍大龙凤章、龙凤章、名誉称号、贾氏动态及相关礼仪制度。",
    "mobileMenu": "菜单",
    "closeMenu": "关闭菜单",
    "backToTop": "返回顶部",
    "footerOffice": "大龙凤勋章评议会",
    "footerCopyright": "© 2026 贾氏勋章官方网站。版权所有。",
    "gradeGuide": "查看六个等级的实物总览"
  },
  "ja": {
    "title": "賈氏勲章公式サイト｜大龍鳳章・龍鳳章",
    "ribbonLeft": "私的栄誉 · 儀礼と記念 · 公益活動 · 文化継承",
    "ribbonRight": "公式メールアドレス：jia.honours@gmail.com",
    "brandTitle": "賈氏勲章公式サイト",
    "brandSub": "大龍鳳章・龍鳳章",
    "navOrigin": "由来",
    "navHonours": "勲章制度",
    "navTitles": "名誉称号",
    "navNews": "お知らせ",
    "navContact": "お問い合わせ",
    "navMember": "会員ページ",
    "login": "ログイン",
    "register": "新規登録",
    "logout": "ログアウト",
    "memberCenter": "会員ページ",
    "enterMember": "会員ページへ",
    "heroKicker": "賈氏一族の私的な顕彰制度",
    "heroTitle": "賈氏勲章",
    "heroLead": "賈氏一族は、大龍鳳章と龍鳳章を通じて友好の絆を記念し、公益活動や文化の継承、国際交流に尽くした方々をたたえます。",
    "heroBtn1": "勲章制度を見る",
    "heroBtn2": "紹介映像を見る",
    "seal1": "儀礼と記念",
    "seal2": "公益と友好",
    "seal3": "私的な栄誉",
    "heroCaptionTitle": "大龍鳳章・大頸飾級",
    "heroCaptionSub": "大龍鳳章の最高位にあたる頸飾の全体展示",
    "originKicker": "Our Origins",
    "originTitle": "制度の由来と位置づけ",
    "originLead": "この制度は、周代の賈国にまつわる歴史の記憶と賈氏一族の文化的伝統を象徴的なよりどころとしています。感謝の気持ちを伝え、友好の絆を記念し、公益活動や国際交流を奨励するために設けられた私的な顕彰制度です。",
    "evidence1Title": "歴史的背景",
    "evidence1Text": "周代の賈国と「賈伯」にまつわる記憶を、賈家の歴史を語る象徴的な源流としています。",
    "evidence2Title": "儀礼と記念",
    "evidence2Text": "感謝、記念、協力、公益の精神を正式な儀礼によって表します。",
    "evidence3Title": "私的な制度",
    "evidence3Text": "国の栄典には当たらず、公的な身分、職業資格、法律上の特権を与えるものではありません。",
    "evidence4Title": "記録と案内",
    "evidence4Text": "お知らせや制度に関する資料を通じて、主な出来事を記録しています。会員情報は内部で管理します。",
    "honoursKicker": "The Honours",
    "honoursTitle": "勲章・賞章制度",
    "honoursLead": "大龍鳳章は、顕著な功績をたたえる六つの等級からなる勲章です。感謝と記念のために贈る龍鳳章には、金級と銀級があります。",
    "orderSeq": "勲章",
    "orderTitle": "大龍鳳章",
    "orderEn": "Order of the Great Dragon and Phoenix",
    "orderText": "大龍鳳章は、公益活動、国際交流、友好親善、文化の継承、賈氏一族の儀礼の整備において、顕著な功績を挙げた方に贈る上位の勲章です。",
    "orderIcon": "勲",
    "gradeGrand": "大頸飾級",
    "grade1": "一等",
    "grade2": "二等",
    "grade3": "三等",
    "grade4": "四等",
    "grade5": "五等",
    "medalSeq": "賞章",
    "medalTitle": "龍鳳章",
    "medalEn": "Medal of the Dragon and Phoenix",
    "medalText": "龍鳳章は、ご支援やご協力、奉仕活動に感謝し、友好の絆や大切な節目、ともに成し遂げたことを記念して贈る賞章です。",
    "medalIcon": "賞",
    "gold": "金級",
    "silver": "銀級",
    "titlesKicker": "Honorary Titles",
    "titlesTitle": "名誉称号制度",
    "titlesLead": "名誉称号は、本制度における儀礼上の呼称および記念のために設けられています。公爵の称号は発起人本人のみが用い、対外的に授与する称号は名誉侯爵以下に限ります。これらは、国家により認められた貴族身分、法的地位、社会的特権、世襲権を生じさせるものではありません。",
    "dignitiesTitle": "名誉称号",
    "dignitiesText": "儀礼、記念、正式な呼称のために用いる称号です。対外的に用いる際は、私的な栄誉であることを明確にし、公的な身分や法的地位を伴うとの誤解を招かない表現を基本とします。",
    "marquis": "名誉侯爵",
    "count": "名誉伯爵",
    "viscount": "名誉子爵",
    "baron": "名誉男爵",
    "knight": "名誉騎士",
    "rulesTitle": "授与の原則",
    "rulesText": "名誉騎士の称号は、五等大龍鳳章と併せて授与されることがあります。勲章の等級と名誉称号は別々に審議され、受章によって称号が自動的に与えられることはありません。",
    "privateHonour": "私的な栄誉",
    "commemorativeUse": "記念用途",
    "noPublicPower": "公的な地位を伴わない",
    "newsKicker": "News & Notices",
    "newsTitle": "賈家からのニュース・お知らせ",
    "newsLead": "賈氏一族の活動や制度に関するお知らせを掲載します。会員限定のお知らせはログイン後にご覧いただけます。",
    "publicMembers": "Public / Members",
    "newsIntroTitle": "賈家の動向と公式のお知らせ",
    "newsIntroText": "一般公開の記事は対外向けの発表に、会員限定のお知らせは会務連絡、行事案内、制度更新に用います。",
    "publicNews": "一般公開",
    "memberNews": "会員限定",
    "lockedMembersTitle": "会員限定のお知らせ",
    "lockedMembersText": "ログインすると、この欄で会員限定のお知らせや行事情報をご覧いただけます。",
    "newsFallbackTitle": "賈氏勲章公式サイト開設のお知らせ",
    "newsFallbackText": "賈氏勲章公式サイトを2026年7月9日に正式に開設いたしました。本サイトが、儀礼を記録し、感謝を伝え、文化を受け継ぎ、友好を育むための継続的な窓口となることを願っております。日頃よりご関心をお寄せいただき、ありがとうございます。本サイトは引き続き整備を進めております。お気づきの点やご意見がございましたら、公式メールアドレス宛てに大龍鳳章評議会までお寄せください。",
    "founderKicker": "Founder Profile",
    "founderTitle": "発起人略歴",
    "time2016Title": "2016",
    "time2016Text": "2016年に日本へ留学し、以来、日本で学び、生活してきました。",
    "kansaiTitle": "関西大学",
    "kansaiText": "関西大学を卒業し、異文化交流、国際協力、社会貢献に継続して取り組んでいます。",
    "publicServiceTitle": "公益活動",
    "publicServiceText": "継続的に慈善活動に取り組み、国際交流と協力を推進。",
    "contactKicker": "Official Contact",
    "contactTitle": "評議会へのお問い合わせ",
    "contactLead": "本サイトでは、発起人の氏名や電話番号などの個人情報を公開していません。サイトの内容、ニュース、会員に関する事項、制度の説明については、公式メールアドレス宛てに大龍鳳章評議会までお問い合わせください。",
    "contactOfficeLabel": "連絡窓口",
    "contactOffice": "大龍鳳章評議会",
    "officialEmailLabel": "公式メールアドレス",
    "applicationTitle": "推薦・申出と審査",
    "applicationText": "栄誉の取得を目的とする本人からの申請は受け付けていません。授与候補者、名誉称号その他の正式な事項に関する推薦または申出には、略歴書および関係資料の提出が必要です。大龍鳳章評議会が内容を詳しく審査し、受理するかどうかを決定します。",
    "memberCtaTitle": "会員ページ",
    "memberCtaText": "登録会員は会員ページで情報を登録・更新し、アカウントの状態を確認できます。会員向けのお知らせは、ログイン後にトップページの「ニュース・お知らせ」でご覧いただけます。会員情報の登録は勲章の申請ではありません。",
    "footerBrandSub": "私的な栄誉・記念制度",
    "privacy": "個人情報の取扱い",
    "terms": "会員機能の利用案内",
    "contactPage": "お問い合わせの詳細を見る",
    "authKicker": "Member Access",
    "loginTitle": "会員ログイン",
    "registerTitle": "新規会員登録",
    "resetTitle": "パスワードを再設定",
    "tabLogin": "ログイン",
    "tabRegister": "新規登録",
    "forgotPassword": "パスワードをお忘れですか？",
    "backToLogin": "ログインに戻る",
    "nameLabel": "氏名",
    "emailLabel": "メールアドレス",
    "emailConfirmLabel": "メールアドレス（確認）",
    "phoneCountryLabel": "国・地域の国番号",
    "phoneNumberLabel": "電話番号",
    "verificationLabel": "メール認証コード",
    "resetVerificationLabel": "再設定用認証コード",
    "sendCode": "認証コードを送信",
    "sendResetCode": "再設定コードを送信",
    "resendCode": "再送信",
    "passwordLabel": "パスワード",
    "newPasswordLabel": "新しいパスワード",
    "submitLogin": "ログイン",
    "submitRegister": "登録を完了する",
    "submitReset": "パスワードを更新",
    "authNote": "登録情報は、アカウントの確認、会員への連絡、サイトの安全管理のために、個人情報保護の原則に従って取り扱います。",
    "privacyLink": "個人情報の取扱い",
    "termsLink": "会員機能の利用案内",
    "logoAlt": "賈氏勲章の紋章",
    "heroImageAlt": "大龍鳳章・大頸飾級の全体展示",
    "metaDescription": "大龍鳳章、龍鳳章、名誉称号、賈家からのニュース、関連する儀礼制度を紹介する賈氏勲章公式サイトです。",
    "mobileMenu": "メニュー",
    "closeMenu": "メニューを閉じる",
    "backToTop": "ページ上部へ",
    "footerOffice": "大龍鳳章評議会",
    "footerCopyright": "© 2026 賈氏勲章公式サイト. All rights reserved.",
    "gradeGuide": "全6等級の実物を見る"
  },
  "en": {
    "title": "Jia Honours Official Website | Order of the Great Dragon and Phoenix · Medal of the Dragon and Phoenix",
    "ribbonLeft": "Private Honours · Ceremony and Remembrance · Public Service · Cultural Continuity",
    "ribbonRight": "Official email: jia.honours@gmail.com",
    "brandTitle": "Jia Honours",
    "brandSub": "Order of the Great Dragon and Phoenix · Medal of the Dragon and Phoenix",
    "navOrigin": "Origins",
    "navHonours": "Honours",
    "navTitles": "Honorary Titles",
    "navNews": "News",
    "navContact": "Contact",
    "navMember": "Member Area",
    "login": "Log in",
    "register": "Register",
    "logout": "Log out",
    "memberCenter": "Member Area",
    "enterMember": "Go to Member Area",
    "heroKicker": "Jia family honours",
    "heroTitle": "Jia Honours",
    "heroLead": "The Jia family’s private honours celebrate friendship and recognise contributions to public service, cultural heritage and international exchange.",
    "heroBtn1": "Explore honours",
    "heroBtn2": "Watch film",
    "seal1": "Ceremony & Remembrance",
    "seal2": "Public Service & Friendship",
    "seal3": "Private Honours",
    "heroCaptionTitle": "Order of the Great Dragon and Phoenix · Grand Collar",
    "heroCaptionSub": "Full presentation of the highest class of the Order",
    "originKicker": "Jia family history",
    "originTitle": "Origins and Purpose",
    "originLead": "The Jia family draws inspiration from its traditions and the memory of the state of Jia during the Zhou dynasty. Today, its privately established honours express gratitude, commemorate friendships and encourage public service and international exchange.",
    "evidence1Title": "Historical Memory",
    "evidence1Text": "The State of Jia and the historical title Jia Bo serve as symbolic references within the historical tradition of the Jia family.",
    "evidence2Title": "Ceremonial Expression",
    "evidence2Text": "Formal ceremony gives expression to gratitude, remembrance, cooperation and public service.",
    "evidence3Title": "Private Status",
    "evidence3Text": "These private honours confer no official status, professional qualification or legal privilege. They are independent of state honours.",
    "evidence4Title": "Documented Record",
    "evidence4Text": "Notices and documents record the history of the honours. Membership records are kept for internal use.",
    "honoursKicker": "The collection",
    "honoursTitle": "Orders and Medals",
    "honoursLead": "The Order has six grades and recognises outstanding contributions. The Medal is awarded in Gold or Silver to express gratitude and mark significant occasions.",
    "orderSeq": "Order",
    "orderTitle": "Order of the Great Dragon and Phoenix",
    "orderEn": "Order of the Great Dragon and Phoenix",
    "orderText": "The family’s senior distinction recognises outstanding contributions to public service, international exchange, friendship and cooperation, cultural heritage or the ceremonial traditions of the Jia family.",
    "orderIcon": "O",
    "gradeGrand": "Grand Collar",
    "grade1": "First Class",
    "grade2": "Second Class",
    "grade3": "Third Class",
    "grade4": "Fourth Class",
    "grade5": "Fifth Class",
    "medalSeq": "Medal",
    "medalTitle": "Medal of the Dragon and Phoenix",
    "medalEn": "Medal of the Dragon and Phoenix",
    "medalText": "The Medal expresses gratitude for support, cooperation, service and friendship. It also commemorates important milestones and shared achievements.",
    "medalIcon": "M",
    "gold": "Gold Grade",
    "silver": "Silver Grade",
    "titlesKicker": "Ceremonial distinctions",
    "titlesTitle": "Honorary Title System",
    "titlesLead": "Honorary titles serve as ceremonial forms of address and expressions of commemoration within the system. The title of Duke is reserved for the founder; titles conferred on others are limited to Honorary Marquis and below. They create no state-recognised nobility, legal status, social privilege or hereditary right.",
    "dignitiesTitle": "Honorary Titles",
    "dignitiesText": "These titles are used in ceremonies, for commemoration and as formal forms of address. Public use should make their private nature clear and avoid implying official status or legal standing.",
    "marquis": "Honorary Marquis",
    "count": "Honorary Count",
    "viscount": "Honorary Viscount",
    "baron": "Honorary Baron",
    "knight": "Honorary Knight",
    "rulesTitle": "Principles of Conferment",
    "rulesText": "The title of Honorary Knight may accompany the Fifth Class of the Order. Grades and titles are considered separately. No title follows automatically from a grade.",
    "privateHonour": "Private honours",
    "commemorativeUse": "Commemorative use",
    "noPublicPower": "No official status",
    "newsKicker": "Updates",
    "newsTitle": "Jia Honours News & Notices",
    "newsLead": "Read family news and updates to the honours system. Log in to see notices for members.",
    "publicMembers": "Public / Members",
    "newsIntroTitle": "Jia Honours Updates and Official Notices",
    "newsIntroText": "Public news is available to all visitors, while member-only notices cover membership administration, event arrangements and updates to the honours system.",
    "publicNews": "Public",
    "memberNews": "Members only",
    "lockedMembersTitle": "Member-only notice",
    "lockedMembersText": "Log in to view member-only notices and event information in this section.",
    "newsFallbackTitle": "Launch of the Jia Honours Official Website",
    "newsFallbackText": "The Jia Honours official website was formally launched on 9 July 2026. We hope it will provide a lasting record of ceremonies, a way to express gratitude, and a place to preserve cultural traditions and strengthen friendships. Thank you for your continued interest. As we continue to improve the website, please send any suggestions or corrections to the Council of the Order of the Great Dragon and Phoenix at the official email address.",
    "founderKicker": "Founder Profile",
    "founderTitle": "Founder Profile",
    "time2016Title": "2016",
    "time2016Text": "The founder went to Japan to study in 2016 and has spent many years studying and living there.",
    "kansaiTitle": "Kansai University",
    "kansaiText": "A graduate of Kansai University, the founder continues to take part in cross-cultural exchange, international cooperation and public-service activities.",
    "publicServiceTitle": "Public Service",
    "publicServiceText": "The founder has long supported charitable work and international cooperation.",
    "contactKicker": "Official Contact",
    "contactTitle": "Contact the Council",
    "contactLead": "The website does not publish the founder’s name, telephone number, or other private details. Questions concerning the website, official notices, membership, or the honours system may be directed to the Council through the official email address.",
    "contactOfficeLabel": "Contact office",
    "contactOffice": "Council of the Order of the Great Dragon and Phoenix",
    "officialEmailLabel": "Official email",
    "applicationTitle": "Nominations, Submissions and Review",
    "applicationText": "Applications made by individuals to obtain an honour for themselves are not accepted. Formal nominations or submissions concerning prospective recipients, honorary titles or related matters must include a curriculum vitae and supporting information. The Council will review the material in detail and decide whether to accept the submission.",
    "memberCtaTitle": "Member Area",
    "memberCtaText": "Registered users can complete or update their profile and view their account status in the member area. After logging in, they can read member notices in the News & Notices section of this page. Completing a member profile does not constitute an application for an honour.",
    "footerBrandSub": "Private Honours and Commemorative System",
    "privacy": "Privacy Notice",
    "terms": "Member Guidelines",
    "contactPage": "View Contact Information",
    "authKicker": "Member Access",
    "loginTitle": "Member Login",
    "registerTitle": "Member Registration",
    "resetTitle": "Reset Password",
    "tabLogin": "Log in",
    "tabRegister": "Register",
    "forgotPassword": "Forgot your password?",
    "backToLogin": "Back to login",
    "nameLabel": "Full name",
    "emailLabel": "Email address",
    "emailConfirmLabel": "Confirm email address",
    "phoneCountryLabel": "Country or region calling code",
    "phoneNumberLabel": "Phone number",
    "verificationLabel": "Email verification code",
    "resetVerificationLabel": "Password-reset code",
    "sendCode": "Send verification code",
    "sendResetCode": "Send reset code",
    "resendCode": "Resend",
    "passwordLabel": "Password",
    "newPasswordLabel": "New password",
    "submitLogin": "Log in",
    "submitRegister": "Complete registration",
    "submitReset": "Update password",
    "authNote": "Registration details are used only for account verification, member communications and website security, and are handled in accordance with the privacy notice.",
    "privacyLink": "Privacy Notice",
    "termsLink": "Member Guidelines",
    "logoAlt": "Emblem of Jia Honours",
    "heroImageAlt": "Full display of the Grand Collar of the Order of the Great Dragon and Phoenix",
    "metaDescription": "The official Jia Honours website, presenting the Order of the Great Dragon and Phoenix, the Medal of the Dragon and Phoenix, honorary titles, Jia Honours news and related ceremonial information.",
    "mobileMenu": "Menu",
    "closeMenu": "Close menu",
    "backToTop": "Back to top",
    "footerOffice": "Council of the Order of the Great Dragon and Phoenix",
    "footerCopyright": "© 2026 Jia Honours Official Website. All rights reserved.",
    "gradeGuide": "View all six grades"
  }
};
    const FORM_PLACEHOLDERS = {
  "zh": {
    "placeholderFullName": "用于会员账户显示",
    "placeholderConfirmEmail": "再次输入电子邮箱",
    "placeholderPhoneNumber": "例如：8012345678",
    "placeholderVerificationCode": "6位验证码",
    "placeholderPassword": "至少 8 个字符"
  },
  "ja": {
    "placeholderFullName": "会員アカウントに表示されます",
    "placeholderConfirmEmail": "メールアドレスを再入力",
    "placeholderPhoneNumber": "例：8012345678",
    "placeholderVerificationCode": "6桁のコード",
    "placeholderPassword": "8文字以上"
  },
  "en": {
    "placeholderFullName": "Displayed in your member account",
    "placeholderConfirmEmail": "Enter your email address again",
    "placeholderPhoneNumber": "Example: 8012345678",
    "placeholderVerificationCode": "6-digit code",
    "placeholderPassword": "At least 8 characters"
  }
};
    const MESSAGE_I18N = {
  "zh": {},
  "ja": {
    "请先输入邮箱。": "先にメールアドレスを入力してください。",
    "请输入有效邮箱地址。": "有効なメールアドレスを入力してください。",
    "两次输入的邮箱不一致。": "メールアドレスが一致していません。",
    "请查收注册验证码。如果该邮箱已注册，请直接登录或重置密码。": "会員登録用の認証コードをご確認ください。登録済みの方はログインするか、パスワードを再設定してください。",
    "验证码发送失败。": "認証コードを送信できませんでした。",
    "请填写姓名、邮箱、确认邮箱、电话、验证码和密码。": "氏名、メールアドレス、確認用メールアドレス、電話番号、認証コード、パスワードを入力してください。",
    "请输入邮箱和密码。": "メールアドレスとパスワードを入力してください。",
    "注册成功，正在进入会员中心。": "登録が完了しました。会員ページへ移動します。",
    "登录成功。": "ログインしました。",
    "操作失败。": "処理を完了できませんでした。",
    "请求失败。": "通信に失敗しました。",
    "邮箱验证码不正确。": "メール認証コードが正しくありません。",
    "邮箱验证码已过期，请重新发送。": "メール認証コードの有効期限が切れています。新しいコードを取得してください。",
    "验证码发送过于频繁，请稍后再试。": "認証コードの送信回数が多すぎます。しばらくしてからお試しください。",
    "请输入有效电话号码。": "有効な電話番号を入力してください。",
    "这个邮箱已经注册，可以直接登录。": "このメールアドレスはすでに登録されています。ログインしてください。",
    "邮箱或密码不正确。": "メールアドレスまたはパスワードが正しくありません。",
    "如果该邮箱已注册，您将收到重置验证码。": "登録済みのメールアドレスに再設定用の認証コードをお送りします。",
    "密码已更新，请重新登录。": "パスワードを更新しました。新しいパスワードでログインしてください。",
    "请输入邮箱、验证码和新密码。": "メールアドレス、認証コード、新しいパスワードを入力してください。",
    "安全验证未完成，请重试。": "セキュリティ確認を完了してから、もう一度お試しください。",
    "请求超时，请稍后重试。": "通信がタイムアウトしました。しばらくしてからお試しください。",
    "服务器返回了无效响应。": "サーバーから正しい応答を受信できませんでした。",
    "操作过于频繁，请稍后再试。": "操作回数が多すぎます。しばらくしてからお試しください。",
    "验证码尝试次数过多，请重新获取。": "認証コードの試行回数を超えました。新しいコードを取得してください。",
    "验证码不正确、已过期或已失效。": "認証コードが正しくないか、有効期限切れ、または無効です。",
    "验证码已失效，请重新获取。": "認証コードは無効です。新しいコードを取得してください。",
    "验证码应为 6 位数字。": "認証コードは6桁の数字で入力してください。",
    "密码长度需要为 8 至 128 位。": "パスワードは8～128文字で入力してください。",
    "请选择有效的国家或地区电话区号。": "有効な国・地域の国番号を選択してください。",
    "为保护账户安全，请使用密码重置功能设置新密码。": "アカウント保護のため、パスワード再設定から新しいパスワードを設定してください。",
    "请完成人机验证后重试。": "セキュリティ確認を完了してから再試行してください。",
    "人机验证未通过，请重试。": "セキュリティ確認に失敗しました。もう一度お試しください。",
    "人机验证服务暂时不可用，请稍后再试。": "セキュリティ確認サービスを一時的に利用できません。しばらくしてからお試しください。",
    "邮件服务暂时不可用，请稍后再试。": "メールサービスを一時的に利用できません。しばらくしてからお試しください。",
    "请求来源验证失败，请刷新页面后重试。": "リクエスト元を確認できませんでした。ページを再読み込みしてお試しください。",
    "服务暂时不可用，请稍后再试。": "サービスを一時的に利用できません。しばらくしてからお試しください。",
    "请输入有效姓名。": "有効な氏名を入力してください。",
    "请求格式不正确。": "リクエスト形式が正しくありません。",
    "请求内容过大。": "送信内容が大きすぎます。",
    "请求必须使用 JSON 格式。": "リクエスト形式が正しくありません。",
    "登录失败，请稍后再试。": "ログインできませんでした。しばらくしてからお試しください。",
    "注册失败，请稍后再试。": "登録できませんでした。しばらくしてからお試しください。",
    "验证码发送失败，请稍后再试。": "認証コードを送信できませんでした。しばらくしてからお試しください。",
    "密码重置验证码发送失败，请稍后再试。": "再設定用コードを送信できませんでした。しばらくしてからお試しください。",
    "密码重置失败，请稍后再试。": "パスワードを再設定できませんでした。しばらくしてからお試しください。",
    "新闻读取失败，请稍后再试。": "お知らせを読み込めませんでした。しばらくしてからもう一度お試しください。",
    "账户状态读取失败，请稍后再试。": "アカウントの状態を確認できませんでした。しばらくしてからもう一度お試しください。",
    "退出失败，请稍后再试。": "ログアウトできませんでした。しばらくしてからもう一度お試しください。"
  },
  "en": {
    "请先输入邮箱。": "Please enter your email address first.",
    "请输入有效邮箱地址。": "Please enter a valid email address.",
    "两次输入的邮箱不一致。": "The email addresses do not match.",
    "请查收注册验证码。如果该邮箱已注册，请直接登录或重置密码。": "Check your inbox for a registration code. If you already have an account, log in or reset your password.",
    "验证码发送失败。": "The verification code could not be sent.",
    "请填写姓名、邮箱、确认邮箱、电话、验证码和密码。": "Please enter your name, email address, phone number, verification code and password, and confirm your email address.",
    "请输入邮箱和密码。": "Please enter your email address and password.",
    "注册成功，正在进入会员中心。": "Registration complete. Redirecting to the member area.",
    "登录成功。": "You are now logged in.",
    "操作失败。": "The operation could not be completed.",
    "请求失败。": "The request failed.",
    "邮箱验证码不正确。": "The email verification code is incorrect.",
    "邮箱验证码已过期，请重新发送。": "The email verification code has expired. Please request a new one.",
    "验证码发送过于频繁，请稍后再试。": "Too many verification codes have been requested. Please try again later.",
    "请输入有效电话号码。": "Please enter a valid phone number.",
    "这个邮箱已经注册，可以直接登录。": "This email address is already registered. Please log in.",
    "邮箱或密码不正确。": "The email address or password is incorrect.",
    "如果该邮箱已注册，您将收到重置验证码。": "If this email address is registered, you will receive a password reset code.",
    "密码已更新，请重新登录。": "Your password has been updated. Please log in with the new password.",
    "请输入邮箱、验证码和新密码。": "Please enter your email address, verification code, and new password.",
    "安全验证未完成，请重试。": "Please complete the security check and try again.",
    "请求超时，请稍后重试。": "The request timed out. Please try again shortly.",
    "服务器返回了无效响应。": "The server returned an invalid response.",
    "操作过于频繁，请稍后再试。": "Too many attempts have been made. Please try again later.",
    "验证码尝试次数过多，请重新获取。": "Too many incorrect codes were entered. Please request a new code.",
    "验证码不正确、已过期或已失效。": "The verification code is incorrect, expired, or no longer valid.",
    "验证码已失效，请重新获取。": "The verification code is no longer valid. Please request a new code.",
    "验证码应为 6 位数字。": "The verification code must contain six digits.",
    "密码长度需要为 8 至 128 位。": "The password must be between 8 and 128 characters long.",
    "请选择有效的国家或地区电话区号。": "Please select a valid country or region calling code.",
    "为保护账户安全，请使用密码重置功能设置新密码。": "To protect your account, please use password reset to set a new password.",
    "请完成人机验证后重试。": "Please complete the security check and try again.",
    "人机验证未通过，请重试。": "The security check was not successful. Please try again.",
    "人机验证服务暂时不可用，请稍后再试。": "The security-check service is temporarily unavailable. Please try again later.",
    "邮件服务暂时不可用，请稍后再试。": "The email service is temporarily unavailable. Please try again later.",
    "请求来源验证失败，请刷新页面后重试。": "The request source could not be verified. Refresh the page and try again.",
    "服务暂时不可用，请稍后再试。": "The service is temporarily unavailable. Please try again later.",
    "请输入有效姓名。": "Please enter a valid name.",
    "请求格式不正确。": "The request format is invalid.",
    "请求内容过大。": "The request is too large.",
    "请求必须使用 JSON 格式。": "The request format is invalid.",
    "登录失败，请稍后再试。": "Login failed. Please try again later.",
    "注册失败，请稍后再试。": "Registration failed. Please try again later.",
    "验证码发送失败，请稍后再试。": "The verification code could not be sent. Please try again later.",
    "密码重置验证码发送失败，请稍后再试。": "The password-reset code could not be sent. Please try again later.",
    "密码重置失败，请稍后再试。": "The password could not be reset. Please try again later.",
    "账户状态读取失败，请稍后再试。": "Your account status could not be loaded. Please try again later.",
    "退出失败，请稍后再试。": "You could not be logged out. Please try again later.",
    "新闻读取失败，请稍后再试。": "News could not be loaded. Please try again later."
  }
};
    const COUNTRY_CODES = [{"iso": "JP", "code": "+81", "zh": "日本", "ja": "日本", "en": "Japan"}, {"iso": "CN", "code": "+86", "zh": "中国", "ja": "中国", "en": "China"}, {"iso": "US", "code": "+1", "zh": "美国", "ja": "アメリカ合衆国", "en": "United States"}, {"iso": "HK", "code": "+852", "zh": "中国香港特别行政区", "ja": "中華人民共和国香港特別行政区", "en": "Hong Kong SAR China"}, {"iso": "MO", "code": "+853", "zh": "中国澳门特别行政区", "ja": "中華人民共和国マカオ特別行政区", "en": "Macao SAR China"}, {"iso": "TW", "code": "+886", "zh": "台湾", "ja": "台湾", "en": "Taiwan"}, {"iso": "KR", "code": "+82", "zh": "韩国", "ja": "韓国", "en": "South Korea"}, {"iso": "SG", "code": "+65", "zh": "新加坡", "ja": "シンガポール", "en": "Singapore"}, {"iso": "GB", "code": "+44", "zh": "英国", "ja": "イギリス", "en": "United Kingdom"}, {"iso": "FR", "code": "+33", "zh": "法国", "ja": "フランス", "en": "France"}, {"iso": "DE", "code": "+49", "zh": "德国", "ja": "ドイツ", "en": "Germany"}, {"iso": "IT", "code": "+39", "zh": "意大利", "ja": "イタリア", "en": "Italy"}, {"iso": "AU", "code": "+61", "zh": "澳大利亚", "ja": "オーストラリア", "en": "Australia"}, {"iso": "CA", "code": "+1", "zh": "加拿大", "ja": "カナダ", "en": "Canada"}, {"iso": "AF", "code": "+93", "zh": "阿富汗", "ja": "アフガニスタン", "en": "Afghanistan"}, {"iso": "AL", "code": "+355", "zh": "阿尔巴尼亚", "ja": "アルバニア", "en": "Albania"}, {"iso": "DZ", "code": "+213", "zh": "阿尔及利亚", "ja": "アルジェリア", "en": "Algeria"}, {"iso": "AS", "code": "+1", "zh": "美属萨摩亚", "ja": "米領サモア", "en": "American Samoa"}, {"iso": "AD", "code": "+376", "zh": "安道尔", "ja": "アンドラ", "en": "Andorra"}, {"iso": "AO", "code": "+244", "zh": "安哥拉", "ja": "アンゴラ", "en": "Angola"}, {"iso": "AI", "code": "+1", "zh": "安圭拉", "ja": "アンギラ", "en": "Anguilla"}, {"iso": "AG", "code": "+1", "zh": "安提瓜和巴布达", "ja": "アンティグア・バーブーダ", "en": "Antigua & Barbuda"}, {"iso": "AR", "code": "+54", "zh": "阿根廷", "ja": "アルゼンチン", "en": "Argentina"}, {"iso": "AM", "code": "+374", "zh": "亚美尼亚", "ja": "アルメニア", "en": "Armenia"}, {"iso": "AW", "code": "+297", "zh": "阿鲁巴", "ja": "アルバ", "en": "Aruba"}, {"iso": "AT", "code": "+43", "zh": "奥地利", "ja": "オーストリア", "en": "Austria"}, {"iso": "AZ", "code": "+994", "zh": "阿塞拜疆", "ja": "アゼルバイジャン", "en": "Azerbaijan"}, {"iso": "BS", "code": "+1", "zh": "巴哈马", "ja": "バハマ", "en": "Bahamas"}, {"iso": "BH", "code": "+973", "zh": "巴林", "ja": "バーレーン", "en": "Bahrain"}, {"iso": "BD", "code": "+880", "zh": "孟加拉国", "ja": "バングラデシュ", "en": "Bangladesh"}, {"iso": "BB", "code": "+1", "zh": "巴巴多斯", "ja": "バルバドス", "en": "Barbados"}, {"iso": "BY", "code": "+375", "zh": "白俄罗斯", "ja": "ベラルーシ", "en": "Belarus"}, {"iso": "BE", "code": "+32", "zh": "比利时", "ja": "ベルギー", "en": "Belgium"}, {"iso": "BZ", "code": "+501", "zh": "伯利兹", "ja": "ベリーズ", "en": "Belize"}, {"iso": "BJ", "code": "+229", "zh": "贝宁", "ja": "ベナン", "en": "Benin"}, {"iso": "BM", "code": "+1", "zh": "百慕大", "ja": "バミューダ", "en": "Bermuda"}, {"iso": "BT", "code": "+975", "zh": "不丹", "ja": "ブータン", "en": "Bhutan"}, {"iso": "BO", "code": "+591", "zh": "玻利维亚", "ja": "ボリビア", "en": "Bolivia"}, {"iso": "BA", "code": "+387", "zh": "波斯尼亚和黑塞哥维那", "ja": "ボスニア・ヘルツェゴビナ", "en": "Bosnia & Herzegovina"}, {"iso": "BW", "code": "+267", "zh": "博茨瓦纳", "ja": "ボツワナ", "en": "Botswana"}, {"iso": "BR", "code": "+55", "zh": "巴西", "ja": "ブラジル", "en": "Brazil"}, {"iso": "IO", "code": "+246", "zh": "英属印度洋领地", "ja": "英領インド洋地域", "en": "British Indian Ocean Territory"}, {"iso": "VG", "code": "+1", "zh": "英属维尔京群岛", "ja": "英領ヴァージン諸島", "en": "British Virgin Islands"}, {"iso": "BN", "code": "+673", "zh": "文莱", "ja": "ブルネイ", "en": "Brunei"}, {"iso": "BG", "code": "+359", "zh": "保加利亚", "ja": "ブルガリア", "en": "Bulgaria"}, {"iso": "BF", "code": "+226", "zh": "布基纳法索", "ja": "ブルキナファソ", "en": "Burkina Faso"}, {"iso": "BI", "code": "+257", "zh": "布隆迪", "ja": "ブルンジ", "en": "Burundi"}, {"iso": "KH", "code": "+855", "zh": "柬埔寨", "ja": "カンボジア", "en": "Cambodia"}, {"iso": "CM", "code": "+237", "zh": "喀麦隆", "ja": "カメルーン", "en": "Cameroon"}, {"iso": "CV", "code": "+238", "zh": "佛得角", "ja": "カーボベルデ", "en": "Cape Verde"}, {"iso": "BQ", "code": "+599", "zh": "荷属加勒比区", "ja": "オランダ領カリブ", "en": "Caribbean Netherlands"}, {"iso": "KY", "code": "+1", "zh": "开曼群岛", "ja": "ケイマン諸島", "en": "Cayman Islands"}, {"iso": "CF", "code": "+236", "zh": "中非共和国", "ja": "中央アフリカ共和国", "en": "Central African Republic"}, {"iso": "TD", "code": "+235", "zh": "乍得", "ja": "チャド", "en": "Chad"}, {"iso": "CL", "code": "+56", "zh": "智利", "ja": "チリ", "en": "Chile"}, {"iso": "CX", "code": "+61", "zh": "圣诞岛", "ja": "クリスマス島", "en": "Christmas Island"}, {"iso": "CC", "code": "+61", "zh": "科科斯（基林）群岛", "ja": "ココス(キーリング)諸島", "en": "Cocos (Keeling) Islands"}, {"iso": "CO", "code": "+57", "zh": "哥伦比亚", "ja": "コロンビア", "en": "Colombia"}, {"iso": "KM", "code": "+269", "zh": "科摩罗", "ja": "コモロ", "en": "Comoros"}, {"iso": "CG", "code": "+242", "zh": "刚果（布）", "ja": "コンゴ共和国(ブラザビル)", "en": "Congo - Brazzaville"}, {"iso": "CD", "code": "+243", "zh": "刚果（金）", "ja": "コンゴ民主共和国(キンシャサ)", "en": "Congo - Kinshasa"}, {"iso": "CK", "code": "+682", "zh": "库克群岛", "ja": "クック諸島", "en": "Cook Islands"}, {"iso": "CR", "code": "+506", "zh": "哥斯达黎加", "ja": "コスタリカ", "en": "Costa Rica"}, {"iso": "HR", "code": "+385", "zh": "克罗地亚", "ja": "クロアチア", "en": "Croatia"}, {"iso": "CU", "code": "+53", "zh": "古巴", "ja": "キューバ", "en": "Cuba"}, {"iso": "CW", "code": "+599", "zh": "库拉索", "ja": "キュラソー", "en": "Curaçao"}, {"iso": "CY", "code": "+357", "zh": "塞浦路斯", "ja": "キプロス", "en": "Cyprus"}, {"iso": "CZ", "code": "+420", "zh": "捷克", "ja": "チェコ", "en": "Czechia"}, {"iso": "CI", "code": "+225", "zh": "科特迪瓦", "ja": "コートジボワール", "en": "Côte d’Ivoire"}, {"iso": "DK", "code": "+45", "zh": "丹麦", "ja": "デンマーク", "en": "Denmark"}, {"iso": "DJ", "code": "+253", "zh": "吉布提", "ja": "ジブチ", "en": "Djibouti"}, {"iso": "DM", "code": "+1", "zh": "多米尼克", "ja": "ドミニカ国", "en": "Dominica"}, {"iso": "DO", "code": "+1", "zh": "多米尼加共和国", "ja": "ドミニカ共和国", "en": "Dominican Republic"}, {"iso": "EC", "code": "+593", "zh": "厄瓜多尔", "ja": "エクアドル", "en": "Ecuador"}, {"iso": "EG", "code": "+20", "zh": "埃及", "ja": "エジプト", "en": "Egypt"}, {"iso": "SV", "code": "+503", "zh": "萨尔瓦多", "ja": "エルサルバドル", "en": "El Salvador"}, {"iso": "GQ", "code": "+240", "zh": "赤道几内亚", "ja": "赤道ギニア", "en": "Equatorial Guinea"}, {"iso": "ER", "code": "+291", "zh": "厄立特里亚", "ja": "エリトリア", "en": "Eritrea"}, {"iso": "EE", "code": "+372", "zh": "爱沙尼亚", "ja": "エストニア", "en": "Estonia"}, {"iso": "SZ", "code": "+268", "zh": "斯威士兰", "ja": "エスワティニ", "en": "Eswatini"}, {"iso": "ET", "code": "+251", "zh": "埃塞俄比亚", "ja": "エチオピア", "en": "Ethiopia"}, {"iso": "FK", "code": "+500", "zh": "福克兰群岛", "ja": "フォークランド諸島", "en": "Falkland Islands"}, {"iso": "FO", "code": "+298", "zh": "法罗群岛", "ja": "フェロー諸島", "en": "Faroe Islands"}, {"iso": "FJ", "code": "+679", "zh": "斐济", "ja": "フィジー", "en": "Fiji"}, {"iso": "FI", "code": "+358", "zh": "芬兰", "ja": "フィンランド", "en": "Finland"}, {"iso": "GF", "code": "+594", "zh": "法属圭亚那", "ja": "仏領ギアナ", "en": "French Guiana"}, {"iso": "PF", "code": "+689", "zh": "法属波利尼西亚", "ja": "仏領ポリネシア", "en": "French Polynesia"}, {"iso": "GA", "code": "+241", "zh": "加蓬", "ja": "ガボン", "en": "Gabon"}, {"iso": "GM", "code": "+220", "zh": "冈比亚", "ja": "ガンビア", "en": "Gambia"}, {"iso": "GE", "code": "+995", "zh": "格鲁吉亚", "ja": "ジョージア", "en": "Georgia"}, {"iso": "GH", "code": "+233", "zh": "加纳", "ja": "ガーナ", "en": "Ghana"}, {"iso": "GI", "code": "+350", "zh": "直布罗陀", "ja": "ジブラルタル", "en": "Gibraltar"}, {"iso": "GR", "code": "+30", "zh": "希腊", "ja": "ギリシャ", "en": "Greece"}, {"iso": "GL", "code": "+299", "zh": "格陵兰", "ja": "グリーンランド", "en": "Greenland"}, {"iso": "GD", "code": "+1", "zh": "格林纳达", "ja": "グレナダ", "en": "Grenada"}, {"iso": "GP", "code": "+590", "zh": "瓜德罗普", "ja": "グアドループ", "en": "Guadeloupe"}, {"iso": "GU", "code": "+1", "zh": "关岛", "ja": "グアム", "en": "Guam"}, {"iso": "GT", "code": "+502", "zh": "危地马拉", "ja": "グアテマラ", "en": "Guatemala"}, {"iso": "GG", "code": "+44", "zh": "根西岛", "ja": "ガーンジー", "en": "Guernsey"}, {"iso": "GN", "code": "+224", "zh": "几内亚", "ja": "ギニア", "en": "Guinea"}, {"iso": "GW", "code": "+245", "zh": "几内亚比绍", "ja": "ギニアビサウ", "en": "Guinea-Bissau"}, {"iso": "GY", "code": "+592", "zh": "圭亚那", "ja": "ガイアナ", "en": "Guyana"}, {"iso": "HT", "code": "+509", "zh": "海地", "ja": "ハイチ", "en": "Haiti"}, {"iso": "HN", "code": "+504", "zh": "洪都拉斯", "ja": "ホンジュラス", "en": "Honduras"}, {"iso": "HU", "code": "+36", "zh": "匈牙利", "ja": "ハンガリー", "en": "Hungary"}, {"iso": "IS", "code": "+354", "zh": "冰岛", "ja": "アイスランド", "en": "Iceland"}, {"iso": "IN", "code": "+91", "zh": "印度", "ja": "インド", "en": "India"}, {"iso": "ID", "code": "+62", "zh": "印度尼西亚", "ja": "インドネシア", "en": "Indonesia"}, {"iso": "IR", "code": "+98", "zh": "伊朗", "ja": "イラン", "en": "Iran"}, {"iso": "IQ", "code": "+964", "zh": "伊拉克", "ja": "イラク", "en": "Iraq"}, {"iso": "IE", "code": "+353", "zh": "爱尔兰", "ja": "アイルランド", "en": "Ireland"}, {"iso": "IM", "code": "+44", "zh": "马恩岛", "ja": "マン島", "en": "Isle of Man"}, {"iso": "IL", "code": "+972", "zh": "以色列", "ja": "イスラエル", "en": "Israel"}, {"iso": "JM", "code": "+1", "zh": "牙买加", "ja": "ジャマイカ", "en": "Jamaica"}, {"iso": "JE", "code": "+44", "zh": "泽西岛", "ja": "ジャージー", "en": "Jersey"}, {"iso": "JO", "code": "+962", "zh": "约旦", "ja": "ヨルダン", "en": "Jordan"}, {"iso": "KZ", "code": "+7", "zh": "哈萨克斯坦", "ja": "カザフスタン", "en": "Kazakhstan"}, {"iso": "KE", "code": "+254", "zh": "肯尼亚", "ja": "ケニア", "en": "Kenya"}, {"iso": "KI", "code": "+686", "zh": "基里巴斯", "ja": "キリバス", "en": "Kiribati"}, {"iso": "XK", "code": "+383", "zh": "科索沃", "ja": "コソボ", "en": "Kosovo"}, {"iso": "KW", "code": "+965", "zh": "科威特", "ja": "クウェート", "en": "Kuwait"}, {"iso": "KG", "code": "+996", "zh": "吉尔吉斯斯坦", "ja": "キルギス", "en": "Kyrgyzstan"}, {"iso": "LA", "code": "+856", "zh": "老挝", "ja": "ラオス", "en": "Laos"}, {"iso": "LV", "code": "+371", "zh": "拉脱维亚", "ja": "ラトビア", "en": "Latvia"}, {"iso": "LB", "code": "+961", "zh": "黎巴嫩", "ja": "レバノン", "en": "Lebanon"}, {"iso": "LS", "code": "+266", "zh": "莱索托", "ja": "レソト", "en": "Lesotho"}, {"iso": "LR", "code": "+231", "zh": "利比里亚", "ja": "リベリア", "en": "Liberia"}, {"iso": "LY", "code": "+218", "zh": "利比亚", "ja": "リビア", "en": "Libya"}, {"iso": "LI", "code": "+423", "zh": "列支敦士登", "ja": "リヒテンシュタイン", "en": "Liechtenstein"}, {"iso": "LT", "code": "+370", "zh": "立陶宛", "ja": "リトアニア", "en": "Lithuania"}, {"iso": "LU", "code": "+352", "zh": "卢森堡", "ja": "ルクセンブルク", "en": "Luxembourg"}, {"iso": "MG", "code": "+261", "zh": "马达加斯加", "ja": "マダガスカル", "en": "Madagascar"}, {"iso": "MW", "code": "+265", "zh": "马拉维", "ja": "マラウイ", "en": "Malawi"}, {"iso": "MY", "code": "+60", "zh": "马来西亚", "ja": "マレーシア", "en": "Malaysia"}, {"iso": "MV", "code": "+960", "zh": "马尔代夫", "ja": "モルディブ", "en": "Maldives"}, {"iso": "ML", "code": "+223", "zh": "马里", "ja": "マリ", "en": "Mali"}, {"iso": "MT", "code": "+356", "zh": "马耳他", "ja": "マルタ", "en": "Malta"}, {"iso": "MH", "code": "+692", "zh": "马绍尔群岛", "ja": "マーシャル諸島", "en": "Marshall Islands"}, {"iso": "MQ", "code": "+596", "zh": "马提尼克", "ja": "マルティニーク", "en": "Martinique"}, {"iso": "MR", "code": "+222", "zh": "毛里塔尼亚", "ja": "モーリタニア", "en": "Mauritania"}, {"iso": "MU", "code": "+230", "zh": "毛里求斯", "ja": "モーリシャス", "en": "Mauritius"}, {"iso": "YT", "code": "+262", "zh": "马约特", "ja": "マヨット", "en": "Mayotte"}, {"iso": "MX", "code": "+52", "zh": "墨西哥", "ja": "メキシコ", "en": "Mexico"}, {"iso": "FM", "code": "+691", "zh": "密克罗尼西亚", "ja": "ミクロネシア連邦", "en": "Micronesia"}, {"iso": "MD", "code": "+373", "zh": "摩尔多瓦", "ja": "モルドバ", "en": "Moldova"}, {"iso": "MC", "code": "+377", "zh": "摩纳哥", "ja": "モナコ", "en": "Monaco"}, {"iso": "MN", "code": "+976", "zh": "蒙古", "ja": "モンゴル", "en": "Mongolia"}, {"iso": "ME", "code": "+382", "zh": "黑山", "ja": "モンテネグロ", "en": "Montenegro"}, {"iso": "MS", "code": "+1", "zh": "蒙特塞拉特", "ja": "モントセラト", "en": "Montserrat"}, {"iso": "MA", "code": "+212", "zh": "摩洛哥", "ja": "モロッコ", "en": "Morocco"}, {"iso": "MZ", "code": "+258", "zh": "莫桑比克", "ja": "モザンビーク", "en": "Mozambique"}, {"iso": "MM", "code": "+95", "zh": "缅甸", "ja": "ミャンマー (ビルマ)", "en": "Myanmar (Burma)"}, {"iso": "NA", "code": "+264", "zh": "纳米比亚", "ja": "ナミビア", "en": "Namibia"}, {"iso": "NR", "code": "+674", "zh": "瑙鲁", "ja": "ナウル", "en": "Nauru"}, {"iso": "NP", "code": "+977", "zh": "尼泊尔", "ja": "ネパール", "en": "Nepal"}, {"iso": "NL", "code": "+31", "zh": "荷兰", "ja": "オランダ", "en": "Netherlands"}, {"iso": "NC", "code": "+687", "zh": "新喀里多尼亚", "ja": "ニューカレドニア", "en": "New Caledonia"}, {"iso": "NZ", "code": "+64", "zh": "新西兰", "ja": "ニュージーランド", "en": "New Zealand"}, {"iso": "NI", "code": "+505", "zh": "尼加拉瓜", "ja": "ニカラグア", "en": "Nicaragua"}, {"iso": "NE", "code": "+227", "zh": "尼日尔", "ja": "ニジェール", "en": "Niger"}, {"iso": "NG", "code": "+234", "zh": "尼日利亚", "ja": "ナイジェリア", "en": "Nigeria"}, {"iso": "NU", "code": "+683", "zh": "纽埃", "ja": "ニウエ", "en": "Niue"}, {"iso": "NF", "code": "+672", "zh": "诺福克岛", "ja": "ノーフォーク島", "en": "Norfolk Island"}, {"iso": "KP", "code": "+850", "zh": "朝鲜", "ja": "北朝鮮", "en": "North Korea"}, {"iso": "MK", "code": "+389", "zh": "北马其顿", "ja": "北マケドニア", "en": "North Macedonia"}, {"iso": "MP", "code": "+1", "zh": "北马里亚纳群岛", "ja": "北マリアナ諸島", "en": "Northern Mariana Islands"}, {"iso": "NO", "code": "+47", "zh": "挪威", "ja": "ノルウェー", "en": "Norway"}, {"iso": "OM", "code": "+968", "zh": "阿曼", "ja": "オマーン", "en": "Oman"}, {"iso": "PK", "code": "+92", "zh": "巴基斯坦", "ja": "パキスタン", "en": "Pakistan"}, {"iso": "PW", "code": "+680", "zh": "帕劳", "ja": "パラオ", "en": "Palau"}, {"iso": "PS", "code": "+970", "zh": "巴勒斯坦领土", "ja": "パレスチナ自治区", "en": "Palestinian Territories"}, {"iso": "PA", "code": "+507", "zh": "巴拿马", "ja": "パナマ", "en": "Panama"}, {"iso": "PG", "code": "+675", "zh": "巴布亚新几内亚", "ja": "パプアニューギニア", "en": "Papua New Guinea"}, {"iso": "PY", "code": "+595", "zh": "巴拉圭", "ja": "パラグアイ", "en": "Paraguay"}, {"iso": "PE", "code": "+51", "zh": "秘鲁", "ja": "ペルー", "en": "Peru"}, {"iso": "PH", "code": "+63", "zh": "菲律宾", "ja": "フィリピン", "en": "Philippines"}, {"iso": "PL", "code": "+48", "zh": "波兰", "ja": "ポーランド", "en": "Poland"}, {"iso": "PT", "code": "+351", "zh": "葡萄牙", "ja": "ポルトガル", "en": "Portugal"}, {"iso": "PR", "code": "+1", "zh": "波多黎各", "ja": "プエルトリコ", "en": "Puerto Rico"}, {"iso": "QA", "code": "+974", "zh": "卡塔尔", "ja": "カタール", "en": "Qatar"}, {"iso": "RO", "code": "+40", "zh": "罗马尼亚", "ja": "ルーマニア", "en": "Romania"}, {"iso": "RU", "code": "+7", "zh": "俄罗斯", "ja": "ロシア", "en": "Russia"}, {"iso": "RW", "code": "+250", "zh": "卢旺达", "ja": "ルワンダ", "en": "Rwanda"}, {"iso": "RE", "code": "+262", "zh": "留尼汪", "ja": "レユニオン", "en": "Réunion"}, {"iso": "WS", "code": "+685", "zh": "萨摩亚", "ja": "サモア", "en": "Samoa"}, {"iso": "SM", "code": "+378", "zh": "圣马力诺", "ja": "サンマリノ", "en": "San Marino"}, {"iso": "SA", "code": "+966", "zh": "沙特阿拉伯", "ja": "サウジアラビア", "en": "Saudi Arabia"}, {"iso": "SN", "code": "+221", "zh": "塞内加尔", "ja": "セネガル", "en": "Senegal"}, {"iso": "RS", "code": "+381", "zh": "塞尔维亚", "ja": "セルビア", "en": "Serbia"}, {"iso": "SC", "code": "+248", "zh": "塞舌尔", "ja": "セーシェル", "en": "Seychelles"}, {"iso": "SL", "code": "+232", "zh": "塞拉利昂", "ja": "シエラレオネ", "en": "Sierra Leone"}, {"iso": "SX", "code": "+1", "zh": "荷属圣马丁", "ja": "シント・マールテン", "en": "Sint Maarten"}, {"iso": "SK", "code": "+421", "zh": "斯洛伐克", "ja": "スロバキア", "en": "Slovakia"}, {"iso": "SI", "code": "+386", "zh": "斯洛文尼亚", "ja": "スロベニア", "en": "Slovenia"}, {"iso": "SB", "code": "+677", "zh": "所罗门群岛", "ja": "ソロモン諸島", "en": "Solomon Islands"}, {"iso": "SO", "code": "+252", "zh": "索马里", "ja": "ソマリア", "en": "Somalia"}, {"iso": "ZA", "code": "+27", "zh": "南非", "ja": "南アフリカ", "en": "South Africa"}, {"iso": "SS", "code": "+211", "zh": "南苏丹", "ja": "南スーダン", "en": "South Sudan"}, {"iso": "ES", "code": "+34", "zh": "西班牙", "ja": "スペイン", "en": "Spain"}, {"iso": "LK", "code": "+94", "zh": "斯里兰卡", "ja": "スリランカ", "en": "Sri Lanka"}, {"iso": "BL", "code": "+590", "zh": "圣巴泰勒米", "ja": "サン・バルテルミー", "en": "St. Barthélemy"}, {"iso": "SH", "code": "+290", "zh": "圣赫勒拿", "ja": "セントヘレナ", "en": "St. Helena"}, {"iso": "KN", "code": "+1", "zh": "圣基茨和尼维斯", "ja": "セントクリストファー・ネーヴィス", "en": "St. Kitts & Nevis"}, {"iso": "LC", "code": "+1", "zh": "圣卢西亚", "ja": "セントルシア", "en": "St. Lucia"}, {"iso": "MF", "code": "+590", "zh": "法属圣马丁", "ja": "サン・マルタン", "en": "St. Martin"}, {"iso": "PM", "code": "+508", "zh": "圣皮埃尔和密克隆群岛", "ja": "サンピエール島・ミクロン島", "en": "St. Pierre & Miquelon"}, {"iso": "VC", "code": "+1", "zh": "圣文森特和格林纳丁斯", "ja": "セントビンセント及びグレナディーン諸島", "en": "St. Vincent & Grenadines"}, {"iso": "SD", "code": "+249", "zh": "苏丹", "ja": "スーダン", "en": "Sudan"}, {"iso": "SR", "code": "+597", "zh": "苏里南", "ja": "スリナム", "en": "Suriname"}, {"iso": "SJ", "code": "+47", "zh": "斯瓦尔巴和扬马延", "ja": "スバールバル諸島・ヤンマイエン島", "en": "Svalbard & Jan Mayen"}, {"iso": "SE", "code": "+46", "zh": "瑞典", "ja": "スウェーデン", "en": "Sweden"}, {"iso": "CH", "code": "+41", "zh": "瑞士", "ja": "スイス", "en": "Switzerland"}, {"iso": "SY", "code": "+963", "zh": "叙利亚", "ja": "シリア", "en": "Syria"}, {"iso": "ST", "code": "+239", "zh": "圣多美和普林西比", "ja": "サントメ・プリンシペ", "en": "São Tomé & Príncipe"}, {"iso": "TJ", "code": "+992", "zh": "塔吉克斯坦", "ja": "タジキスタン", "en": "Tajikistan"}, {"iso": "TZ", "code": "+255", "zh": "坦桑尼亚", "ja": "タンザニア", "en": "Tanzania"}, {"iso": "TH", "code": "+66", "zh": "泰国", "ja": "タイ", "en": "Thailand"}, {"iso": "TL", "code": "+670", "zh": "东帝汶", "ja": "東ティモール", "en": "Timor-Leste"}, {"iso": "TG", "code": "+228", "zh": "多哥", "ja": "トーゴ", "en": "Togo"}, {"iso": "TK", "code": "+690", "zh": "托克劳", "ja": "トケラウ", "en": "Tokelau"}, {"iso": "TO", "code": "+676", "zh": "汤加", "ja": "トンガ", "en": "Tonga"}, {"iso": "TT", "code": "+1", "zh": "特立尼达和多巴哥", "ja": "トリニダード・トバゴ", "en": "Trinidad & Tobago"}, {"iso": "TN", "code": "+216", "zh": "突尼斯", "ja": "チュニジア", "en": "Tunisia"}, {"iso": "TM", "code": "+993", "zh": "土库曼斯坦", "ja": "トルクメニスタン", "en": "Turkmenistan"}, {"iso": "TC", "code": "+1", "zh": "特克斯和凯科斯群岛", "ja": "タークス・カイコス諸島", "en": "Turks & Caicos Islands"}, {"iso": "TV", "code": "+688", "zh": "图瓦卢", "ja": "ツバル", "en": "Tuvalu"}, {"iso": "TR", "code": "+90", "zh": "土耳其", "ja": "トルコ", "en": "Türkiye"}, {"iso": "VI", "code": "+1", "zh": "美属维尔京群岛", "ja": "米領ヴァージン諸島", "en": "U.S. Virgin Islands"}, {"iso": "UG", "code": "+256", "zh": "乌干达", "ja": "ウガンダ", "en": "Uganda"}, {"iso": "UA", "code": "+380", "zh": "乌克兰", "ja": "ウクライナ", "en": "Ukraine"}, {"iso": "AE", "code": "+971", "zh": "阿拉伯联合酋长国", "ja": "アラブ首長国連邦", "en": "United Arab Emirates"}, {"iso": "UY", "code": "+598", "zh": "乌拉圭", "ja": "ウルグアイ", "en": "Uruguay"}, {"iso": "UZ", "code": "+998", "zh": "乌兹别克斯坦", "ja": "ウズベキスタン", "en": "Uzbekistan"}, {"iso": "VU", "code": "+678", "zh": "瓦努阿图", "ja": "バヌアツ", "en": "Vanuatu"}, {"iso": "VA", "code": "+39", "zh": "梵蒂冈", "ja": "バチカン市国", "en": "Vatican City"}, {"iso": "VE", "code": "+58", "zh": "委内瑞拉", "ja": "ベネズエラ", "en": "Venezuela"}, {"iso": "VN", "code": "+84", "zh": "越南", "ja": "ベトナム", "en": "Vietnam"}, {"iso": "WF", "code": "+681", "zh": "瓦利斯和富图纳", "ja": "ウォリス・フツナ", "en": "Wallis & Futuna"}, {"iso": "EH", "code": "+212", "zh": "西撒哈拉", "ja": "西サハラ", "en": "Western Sahara"}, {"iso": "YE", "code": "+967", "zh": "也门", "ja": "イエメン", "en": "Yemen"}, {"iso": "ZM", "code": "+260", "zh": "赞比亚", "ja": "ザンビア", "en": "Zambia"}, {"iso": "ZW", "code": "+263", "zh": "津巴布韦", "ja": "ジンバブエ", "en": "Zimbabwe"}, {"iso": "AX", "code": "+358", "zh": "奥兰群岛", "ja": "オーランド諸島", "en": "Åland Islands"}];

    Object.assign(I18N.zh, {galleryStar:'大龙凤章 · 星章细节', galleryBadge:'大龙凤章 · 垂饰细节', galleryCollar:'大项链级 · 侧面陈列'});
    Object.assign(I18N.ja, {galleryStar:'大龍鳳章 · 星章の意匠', galleryBadge:'大龍鳳章 · 頸飾の章飾', galleryCollar:'大頸飾級 · 側面からの展示'});
    Object.assign(I18N.en, {galleryStar:'The Order · Breast Star', galleryBadge:'The Order · Collar Badge', galleryCollar:'Grand Collar · Side View'});
    MESSAGE_I18N.ja['网络连接失败，请检查网络后重试。'] = 'ネットワークに接続できません。接続状況を確認して、もう一度お試しください。';
    MESSAGE_I18N.en['网络连接失败，请检查网络后重试。'] = 'Unable to connect. Check your internet connection and try again.';
    let CURRENT_LANG = readSiteLanguage();
    let mode = 'login';
    let verificationCountdownTimer = null;
    let verificationCountdown = 0, verificationResendAt = 0;
    let NEWS_CACHE = null;
    let NEWS_FAILED = false;
    let AUTHENTICATED = false;
    let TURNSTILE_CONFIG_LOADED = false;
    let turnstileConfigPromise = null;
    let TURNSTILE_ENABLED = false;
    let TURNSTILE_SITE_KEY = '';
    let turnstileWidgetId = null;
    let turnstileWidgetSize = '';
    let turnstileToken = '';
    let turnstileScriptPromise = null;
    let authRequestPending = false;

    const FALLBACK_NEWS = [{
      id: 'launch-fallback',
      visibility: 'public',
      publishedAt: '2026-07-09',
      titleZh: I18N.zh.newsFallbackTitle,
      titleJa: I18N.ja.newsFallbackTitle,
      titleEn: I18N.en.newsFallbackTitle,
      bodyZh: I18N.zh.newsFallbackText,
      bodyJa: I18N.ja.newsFallbackText,
      bodyEn: I18N.en.newsFallbackText
    }];

    function t(key) {
      const pack = I18N[CURRENT_LANG] || I18N.zh;
      return pack[key] || I18N.zh[key] || key;
    }
    function translateMessage(text) {
      const key = String(text || '');
      if (CURRENT_LANG === 'zh') return key;
      return (MESSAGE_I18N[CURRENT_LANG] && MESSAGE_I18N[CURRENT_LANG][key]) || key;
    }
    function setLanguage(lang) {
      CURRENT_LANG = ['zh', 'ja', 'en'].includes(lang) ? lang : 'zh';
      const pack = I18N[CURRENT_LANG] || I18N.zh;
      document.documentElement.lang = CURRENT_LANG === 'zh' ? 'zh-CN' : CURRENT_LANG;
      document.title = pack.title || I18N.zh.title;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription && pack.metaDescription) metaDescription.setAttribute('content', pack.metaDescription);
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (pack[key]) el.textContent = pack[key];
      });
      document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        const key = el.getAttribute('data-i18n-alt');
        if (pack[key]) el.setAttribute('alt', pack[key]);
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const placeholderPack = FORM_PLACEHOLDERS[CURRENT_LANG] || FORM_PLACEHOLDERS.zh;
        if (placeholderPack[key]) el.setAttribute('placeholder', placeholderPack[key]);
      });
      document.querySelectorAll('.lang-select').forEach(select => { select.value = CURRENT_LANG; });
      const mobileNav = document.getElementById('mobileNav');
      const menuToggle = document.getElementById('menuToggle');
      if (mobileNav?.classList.contains('open') && menuToggle) menuToggle.textContent = '×';
      refreshCodeCountdown();
      writeSiteLanguage(CURRENT_LANG);
      if (document.getElementById('sessionMsg')?.classList.contains('error')) showSessionError(true);
      if (window.JiaVisionFilm) window.JiaVisionFilm.render(CURRENT_LANG);
      renderCountryCodes(CURRENT_LANG);
      setMode(mode, true);
      if (window.turnstile && turnstileWidgetId !== null) {
        try { window.turnstile.remove(turnstileWidgetId); } catch (e) {}
        turnstileWidgetId = null;
        turnstileWidgetSize = '';
        turnstileToken = '';
        if (document.getElementById('authModal')?.classList.contains('active')) ensureTurnstileWidget().catch(() => {});
      }
      const labels = { zh: ['关闭对话框', '选择语言', '打开菜单', '关闭菜单'], ja: ['ダイアログを閉じる', '言語を選択', 'メニューを開く', 'メニューを閉じる'], en: ['Close dialog', 'Choose language', 'Open menu', 'Close menu'] }[readSiteLanguage()];
      const navLabels = { zh: ['主导航', '移动端导航', '贾氏勋章首页'], ja: ['メインナビゲーション', 'モバイルナビゲーション', '賈氏勲章 トップページ'], en: ['Main navigation', 'Mobile navigation', 'Jia Honours home'] }[readSiteLanguage()];
      document.querySelectorAll('.navlinks').forEach(el => el.setAttribute('aria-label', navLabels[0]));
      document.querySelectorAll('#mobileNav, #memberMobileNav').forEach(el => { el.setAttribute('role', 'navigation'); el.setAttribute('aria-label', navLabels[1]); });
      document.querySelectorAll('a.brand').forEach(el => el.setAttribute('aria-label', navLabels[2]));
      document.querySelector('[data-auth-close]')?.setAttribute('aria-label', labels[0]);
      document.querySelectorAll('.lang-select').forEach(el => el.setAttribute('aria-label', labels[1]));
      const navButton = document.getElementById('memberMenuToggle') || document.getElementById('menuToggle');
      if (navButton) navButton.setAttribute('aria-label', labels[navButton.getAttribute('aria-expanded') === 'true' ? 3 : 2]);
      const message = document.getElementById('authMsg');
      if (message?.dataset.message) showMsg(message.dataset.message, message.classList.contains('ok'));
      renderNews();
    }
    function renderCountryCodes(lang = CURRENT_LANG) {
      const select = document.getElementById('phoneCountryCode');
      if (!select) return;
      const current = select.value || 'JP|+81';
      select.innerHTML = COUNTRY_CODES.map(item => {
        const name = item[lang] || item.en;
        const value = `${item.iso}|${item.code}`;
        return `<option value="${value}">${item.code}　${name}</option>`;
      }).join('');
      select.value = COUNTRY_CODES.some(item => `${item.iso}|${item.code}` === current) ? current : 'JP|+81';
    }
    async function apiRequest(path, options = {}, timeoutMs = 15000) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const response = await fetch(path, {
          ...options,
          credentials: 'include',
          headers: { 'Content-Type': 'application/json', 'X-Requested-With': 'fetch', ...(options.headers || {}) },
          signal: options.signal || controller.signal
        }).catch(error => {
          if (error?.name === 'AbortError') throw error;
          throw new Error('网络连接失败，请检查网络后重试。');
        });
        const contentType = response.headers.get('Content-Type') || '';
        if (!contentType.toLowerCase().includes('application/json')) {
          throw new Error('服务器返回了无效响应。');
        }
        let data;
        try { data = await response.json(); } catch (e) { throw new Error('服务器返回了无效响应。'); }
        if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('服务器返回了无效响应。');
        if (!response.ok) { const error = new Error(data.error || '请求失败。'); error.status = response.status; throw error; }
        return data;
      } catch (error) {
        if (error && error.name === 'AbortError') throw new Error('请求超时，请稍后重试。');
        throw error;
      } finally {
        clearTimeout(timer);
      }
    }

    async function loadTurnstileConfig() {
      if (TURNSTILE_CONFIG_LOADED) return;
      if (turnstileConfigPromise) return turnstileConfigPromise;
      turnstileConfigPromise = (async () => {
        try {
          const config = await apiRequest('/api/config', { method: 'GET' });
          TURNSTILE_ENABLED = Boolean(config.turnstileEnabled && config.turnstileSiteKey);
          TURNSTILE_SITE_KEY = config.turnstileSiteKey || '';
          TURNSTILE_CONFIG_LOADED = true;
        } catch (error) {
          TURNSTILE_CONFIG_LOADED = false;
          throw error;
        } finally {
          turnstileConfigPromise = null;
        }
      })();
      return turnstileConfigPromise;
    }

    function loadTurnstileScript() {
      if (window.turnstile) return Promise.resolve();
      if (turnstileScriptPromise) return turnstileScriptPromise;
      turnstileScriptPromise = new Promise((resolve, reject) => {
        const existing = document.querySelector('script[data-jia-turnstile]');
        const script = existing || document.createElement('script');
        const fail = () => { clearTimeout(timer); reject(new Error('安全验证未完成，请重试。')); };
        const timer = setTimeout(fail, 15000);
        script.addEventListener('load', () => {
          clearTimeout(timer);
          if (window.turnstile) resolve(); else fail();
        }, { once: true });
        script.addEventListener('error', fail, { once: true });
        if (!existing) {
          script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
          script.async = true;
          script.defer = true;
          script.dataset.jiaTurnstile = '1';
          document.head.appendChild(script);
        }
      });
      turnstileScriptPromise = turnstileScriptPromise.catch(error => {
        document.querySelector('script[data-jia-turnstile]')?.remove();
        turnstileScriptPromise = null;
        throw error;
      });
      return turnstileScriptPromise;
    }

    async function ensureTurnstileWidget() {
      await loadTurnstileConfig();
      const container = document.getElementById('turnstileContainer');
      if (!container || !TURNSTILE_ENABLED) {
        if (container) container.classList.add('hidden');
        return;
      }
      container.classList.remove('hidden');
      await loadTurnstileScript();
      if (!window.turnstile) throw new Error('安全验证未完成，请重试。');
      const widgetSize = container.clientWidth >= 300 ? 'flexible' : 'compact';
      if (turnstileWidgetId !== null && turnstileWidgetSize !== widgetSize) {
        try { window.turnstile.remove(turnstileWidgetId); } catch (e) {}
        turnstileWidgetId = null;
        turnstileWidgetSize = '';
        turnstileToken = '';
      }
      if (turnstileWidgetId === null) {
        turnstileWidgetId = window.turnstile.render(container, {
          sitekey: TURNSTILE_SITE_KEY,
          size: widgetSize,
          action: 'auth',
          theme: 'light',
          language: CURRENT_LANG === 'zh' ? 'zh-cn' : CURRENT_LANG,
          callback: token => { turnstileToken = token || ''; },
          'expired-callback': () => { turnstileToken = ''; },
          'error-callback': () => { turnstileToken = ''; }
        });
        turnstileWidgetSize = widgetSize;
      }
    }

    function resetTurnstile() {
      turnstileToken = '';
      if (window.turnstile && turnstileWidgetId !== null) {
        try { window.turnstile.reset(turnstileWidgetId); } catch (e) {}
      }
    }

    async function securityToken() {
      await ensureTurnstileWidget();
      if (TURNSTILE_ENABLED && !turnstileToken) {
        showMsg('安全验证未完成，请重试。');
        return null;
      }
      return turnstileToken;
    }
    function openAuth(nextMode) {
      refreshCodeCountdown();
      setMode(nextMode || 'login');
      renderCountryCodes(CURRENT_LANG);
      activateAuthDialog();
      ensureTurnstileWidget().catch(() => showMsg('安全验证未完成，请重试。'));
    }
    function closeAuth() {
      deactivateAuthDialog();
      showMsg('');
      resetTurnstile();
    }
    function setMode(nextMode, quiet=false) {
      if (!quiet && (authRequestPending || authCodePending)) return;
      mode = ['login','register','reset'].includes(nextMode) ? nextMode : 'login';
      const isRegister = mode === 'register';
      const isReset = mode === 'reset';
      document.getElementById('loginTab').setAttribute('aria-pressed', String(mode === 'login'));
      document.getElementById('registerTab').setAttribute('aria-pressed', String(isRegister));
      const loginTab = document.getElementById('loginTab');
      const registerTab = document.getElementById('registerTab');
      if (loginTab) loginTab.classList.toggle('active', mode === 'login');
      if (registerTab) registerTab.classList.toggle('active', isRegister);
      document.getElementById('nameLabel')?.classList.toggle('hidden', !isRegister);
      document.getElementById('emailConfirmLabel')?.classList.toggle('hidden', !isRegister);
      document.getElementById('phoneGroup')?.classList.toggle('hidden', !isRegister);
      document.getElementById('verificationLabel')?.classList.toggle('hidden', !(isRegister || isReset));
      document.getElementById('forgotPasswordBtn')?.classList.toggle('hidden', mode !== 'login');
      document.getElementById('backToLoginBtn')?.classList.toggle('hidden', !isReset);
      document.getElementById('phoneCountryCode').disabled = !isRegister || authCodePending || authRequestPending;
      const required = {
        fullName: isRegister,
        emailConfirm: isRegister,
        phoneNumber: isRegister,
        verificationCode: isRegister || isReset
      };
      Object.entries(required).forEach(([id, value]) => {
        const field = document.getElementById(id);
        if (field) { field.required = value; field.disabled = !value; }
      });
      const authTitle = document.getElementById('authTitle');
      const submitBtn = document.getElementById('submitBtn');
      const password = document.getElementById('password');
      const passwordLabel = document.getElementById('passwordLabelText');
      const verificationText = document.getElementById('verificationLabelText');
      if (authTitle) authTitle.textContent = isRegister ? t('registerTitle') : (isReset ? t('resetTitle') : t('loginTitle'));
      if (submitBtn) submitBtn.textContent = isRegister ? t('submitRegister') : (isReset ? t('submitReset') : t('submitLogin'));
      if (passwordLabel) passwordLabel.textContent = isReset ? t('newPasswordLabel') : t('passwordLabel');
      if (verificationText) verificationText.textContent = isReset ? t('resetVerificationLabel') : t('verificationLabel');
      if (password) password.autocomplete = isRegister || isReset ? 'new-password' : 'current-password';
      const sendCodeBtn = document.getElementById('sendCodeBtn');
      if (sendCodeBtn && verificationCountdown <= 0) sendCodeBtn.textContent = isReset ? t('sendResetCode') : t('sendCode');
      resetTurnstile();
      if (!quiet) { showMsg(''); if (document.getElementById('authModal').classList.contains('active')) document.getElementById(isRegister ? 'fullName' : 'email').focus(); }
    }
    function showMsg(text, ok=false) {
      const el = document.getElementById('authMsg');
      if (!el) return;
      el.dataset.message = text || '';
      el.textContent = text ? translateMessage(text) : '';
      el.className = 'msg' + (text ? (ok ? ' ok' : ' error') : '');
    }
    function getSelectedPhoneCountry() {
      const raw = document.getElementById('phoneCountryCode')?.value || 'JP|+81';
      const [iso, code] = raw.split('|');
      return { iso, code };
    }
    function refreshCodeCountdown() {
      const btn = document.getElementById('sendCodeBtn');
      verificationCountdown = Math.max(0, Math.ceil((verificationResendAt - Date.now()) / 1000));
      if (verificationCountdown > 0) btn.textContent = `${t('resendCode')} (${verificationCountdown}s)`;
      else {
        clearInterval(verificationCountdownTimer);
        btn.textContent = t(verificationResendAt ? 'resendCode' : mode === 'reset' ? 'sendResetCode' : 'sendCode');
      }
      btn.disabled = authRequestPending || authCodePending || verificationCountdown > 0;
    }

    function setCodeButtonCountdown(seconds) {
      verificationResendAt = Date.now() + seconds * 1000;
      clearInterval(verificationCountdownTimer);
      refreshCodeCountdown();
      verificationCountdownTimer = setInterval(refreshCodeCountdown, 1000);
    }

    async function sendVerificationCode() {
      if (authRequestPending || authCodePending) return;
      const requestMode = mode;
      const requestRevision = accountRevision;
      const email = document.getElementById('email').value.trim().toLowerCase();
      const emailConfirm = document.getElementById('emailConfirm').value.trim().toLowerCase();
      if (!email) return showMsg('请先输入邮箱。');
      if (!document.getElementById('email').checkValidity()) return showMsg('请输入有效邮箱地址。');
      if (mode === 'register' && emailConfirm && email !== emailConfirm) return showMsg('两次输入的邮箱不一致。');
      const btn = document.getElementById('sendCodeBtn');
      if (!btn || btn.disabled) return;
      btn.disabled = true;
      authCodePending = true;
      refreshAuthBusy();
      try {
        const token = await securityToken();
        if (requestRevision !== accountRevision || token === null) return;
        const resetMode = requestMode === 'reset';
        await apiRequest(resetMode ? '/api/auth/send-reset-code' : '/api/auth/send-code', {
          method: 'POST',
          body: JSON.stringify({ email, lang: readSiteLanguage(), turnstileToken: token })
        });
        if (accountRevision !== requestRevision) return;
        showMsg(resetMode ? '如果该邮箱已注册，您将收到重置验证码。' : '请查收注册验证码。如果该邮箱已注册，请直接登录或重置密码。', true);
        setCodeButtonCountdown(60);
      } catch (err) {
        if (accountRevision !== requestRevision) return;
        showMsg(err.message || '验证码发送失败。');
      } finally {
        authCodePending = false;
        refreshAuthBusy();
        resetTurnstile();
        if (verificationCountdown <= 0) {
          btn.disabled = false;
          btn.textContent = mode === 'reset' ? t('sendResetCode') : t('sendCode');
        }
      }
    }
    async function submitAuth(e) {
      e.preventDefault();
      if (authRequestPending || authCodePending) return;
      const requestMode = mode;
      const requestRevision = accountRevision;
      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim().toLowerCase();
      const emailConfirm = document.getElementById('emailConfirm').value.trim().toLowerCase();
      const password = document.getElementById('password').value;
      const verificationCode = document.getElementById('verificationCode').value.trim();
      const phone = getSelectedPhoneCountry();
      const phoneNumber = document.getElementById('phoneNumber').value.trim();
      const submitBtn = document.getElementById('submitBtn');
      authRequestPending = true;
      refreshAuthBusy();
      if (submitBtn) submitBtn.disabled = true;
      try {
        const token = await securityToken();
        if (requestRevision !== accountRevision || token === null) return;
        if (requestMode === 'register') {
          if (!fullName || !email || !emailConfirm || !phoneNumber || !verificationCode || !password) {
            return showMsg('请填写姓名、邮箱、确认邮箱、电话、验证码和密码。');
          }
          if (email !== emailConfirm) return showMsg('两次输入的邮箱不一致。');
          await apiRequest('/api/auth/register', {
            method: 'POST',
            body: JSON.stringify({ fullName, email, emailConfirm, password, verificationCode, phoneCountryIso: phone.iso, phoneCountryCode: phone.code, phoneNumber, turnstileToken: token })
          });
          if (accountRevision !== requestRevision) return;
          showMsg('注册成功，正在进入会员中心。', true);
          signalAccountChange('login');
          window.location.href = '/member?lang=' + CURRENT_LANG;
        } else if (requestMode === 'reset') {
          if (!email || !verificationCode || !password) return showMsg('请输入邮箱、验证码和新密码。');
          await apiRequest('/api/auth/reset-password', {
            method: 'POST',
            body: JSON.stringify({ email, verificationCode, password, turnstileToken: token })
          });
          if (accountRevision !== requestRevision) return;
          signalAccountChange('reset');
          forgetSession();
          showMsg('密码已更新，请重新登录。', true);
          document.getElementById('verificationCode').value = '';
          document.getElementById('password').value = '';
          setMode('login', true);
        } else {
          if (!email || !password) return showMsg('请输入邮箱和密码。');
          await apiRequest('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password, turnstileToken: token }) });
          if (accountRevision !== requestRevision) return;
          showMsg('登录成功。', true);
          signalAccountChange('login');
          window.location.href = '/member?lang=' + CURRENT_LANG;
        }
      } catch (err) {
        if (accountRevision !== requestRevision) return;
        showMsg(err.message || '操作失败。');
      } finally {
        authRequestPending = false;
        refreshAuthBusy();
        refreshCodeCountdown();
        if (submitBtn) submitBtn.disabled = false;
        resetTurnstile();
      }
    }
    function showSessionError(error) {
      const box = document.getElementById('sessionMsg');
      box.replaceChildren();
      box.className = error ? 'wrap msg error' : 'wrap msg';
      if (!error) return;
      const labels = {
        zh: ['账户服务暂时不可用，请检查网络后重试。', '重试'],
        ja: ['アカウントサービスに接続できません。通信環境を確認して再試行してください。', '再試行'],
        en: ['Account services are unavailable. Check your connection and try again.', 'Retry']
      }[readSiteLanguage()];
      box.append(document.createTextNode(labels[0] + ' '));
      const retry = document.createElement('button');
      retry.type = 'button'; retry.className = 'text-action'; retry.textContent = labels[1];
      retry.addEventListener('click', refreshSession);
      box.append(retry);
    }
    // Invalidate stale requests before replacing any account-only announcements.
    let sessionRevision = 0;
    let accountRevision = 0;
    let newsRevision = 0;
    let signingOut = false;
    function signalAccountChange(type) {
      try { localStorage.setItem('jia_auth_event', JSON.stringify({type, nonce: Date.now() + '-' + Math.random()})); } catch (_) {}
    }
    function forgetSession() {
      ++accountRevision;
      ++sessionRevision;
      ++newsRevision;
      NEWS_CACHE = NEWS_CACHE?.filter(item => item.visibility === 'public') ?? null;
      updateAccount(false);
      renderNews();
    }
    function refreshSession() {
      const version = ++sessionRevision;
      newsRevision++;
      return renderSession(version).then(() => {
        if (version === sessionRevision) return loadNews();
      });
    }
    async function logout() {
      if (signingOut) return;
      signingOut = true;
      forgetSession();
      const version = sessionRevision;
      try {
        await apiRequest('/api/auth/logout', { method: 'POST', body: JSON.stringify({}) });
        signalAccountChange('logout');
        await refreshSession();
      } catch (error) {
        if (version !== sessionRevision) return;
        // Keep the sign-out action available if the server never confirmed logout.
        updateAccount(true);
        showSessionError(error);
      } finally { signingOut = false; }
    }
    async function renderSession(version = sessionRevision) {
      try {
        const data = await apiRequest('/api/auth/me', { method: 'GET' });
        if (version !== sessionRevision) return;
        showSessionError(null);
        updateAccount(Boolean(data?.user?.id));
      } catch (error) {
        if (version !== sessionRevision) return;
        updateAccount(false);
        showSessionError(error);
      }
    }
    function updateAccount(user) {
      AUTHENTICATED = user;
      const ids = {
        login: ['loginTop','mobileLoginTop'],
        register: ['registerTop','mobileRegisterTop'],
        member: ['memberTop','mobileMemberTop'],
        logout: ['logoutTop','mobileLogoutTop']
      };
      ids.login.forEach(id => document.getElementById(id)?.classList.toggle('hidden', !!user));
      ids.register.forEach(id => document.getElementById(id)?.classList.toggle('hidden', !!user));
      ids.member.forEach(id => document.getElementById(id)?.classList.toggle('hidden', !user));
      ids.logout.forEach(id => document.getElementById(id)?.classList.toggle('hidden', !user));
      const registerCta = document.getElementById('registerCta');
      if (registerCta) registerCta.classList.toggle('hidden', !!user);
    }
    function newsTitle(item) {
      if (CURRENT_LANG === 'ja') return item.titleJa || item.titleZh || item.titleEn || '';
      if (CURRENT_LANG === 'en') return item.titleEn || item.titleZh || item.titleJa || '';
      return item.titleZh || item.titleEn || item.titleJa || '';
    }
    function newsBody(item) {
      if (CURRENT_LANG === 'ja') return item.bodyJa || item.bodyZh || item.bodyEn || '';
      if (CURRENT_LANG === 'en') return item.bodyEn || item.bodyZh || item.bodyJa || '';
      return item.bodyZh || item.bodyEn || item.bodyJa || '';
    }
    function escapeHtml(value) {
      return String(value || '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
    }
    function formatDate(value) {
      const raw = String(value || '').trim();
      const parts = /^(\d{4})-(\d\d)-(\d\d)(?:$|[T ])/.exec(raw);
      if (!parts) return '';
      const [, year, month, day] = parts.map(Number);
      if (!day || !month || month > 12 || day > new Date(Date.UTC(year, month, 0)).getUTCDate()) return '';
      const date = new Date(raw.length <= 10 ? raw + 'T00:00:00' : raw);
      if (Number.isNaN(date.getTime())) return '';
      const y = date.getFullYear();
      const m = date.getMonth() + 1;
      const d = date.getDate();
      if (CURRENT_LANG === 'en') {
        const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
        return `${d} ${months[m-1]} ${y}`;
      }
      if (CURRENT_LANG === 'ja') return `${y}年${m}月${d}日`;
      return `${y}年${m}月${d}日`;
    }
    const MEDAL_NEWS_COPY = {
  "zh": {
    "title": "大龙凤章六个等级的章体均已完成制作",
    "description": "大龙凤章大项链级及一等至五等的章体均已完成实物制作，现公布六个等级的设计总览。",
    "date": "2026年11月1日",
    "public": "公开发布",
    "read": "阅读全文与等级总览",
    "overviewAlt": "大龙凤章六个等级展示图：大项链级及一等至五等"
  },
  "ja": {
    "title": "大龍鳳章、全六等級の章体が完成",
    "description": "大龍鳳章の大頸飾級および一等から五等まで、全六等級の章体の製作が完了しました。全等級のデザインを一覧でご紹介します。",
    "date": "2026年11月1日",
    "public": "一般公開",
    "read": "記事と全等級の一覧を見る",
    "overviewAlt": "大龍鳳章の大頸飾級および一等から五等までの全体展示図"
  },
  "en": {
    "title": "Badges Completed for All Six Grades of the Order of the Great Dragon and Phoenix",
    "description": "Badges have been produced for all six grades of the Order, from the Grand Collar to the Fifth Class. View the complete design overview.",
    "date": "1 November 2026",
    "public": "Public announcement",
    "read": "Read the article and view all six grades",
    "overviewAlt": "The Grand Collar and First to Fifth Classes of the Order of the Great Dragon and Phoenix, shown together"
  }
};
    function renderMedalNews() {
      const card=document.getElementById('medalNewsFeature'); if(!card)return;
      const c=MEDAL_NEWS_COPY[CURRENT_LANG]||MEDAL_NEWS_COPY.zh;
      for(const [selector,value] of [['[data-medal-title]',c.title],['[data-medal-summary]',c.description],['[data-medal-date]',c.date],['[data-medal-public]',c.public],['[data-medal-read]',c.read]])card.querySelector(selector).textContent=value;
      card.querySelector('[data-medal-alt]').alt=c.overviewAlt;
      card.querySelectorAll('[data-medal-link]').forEach(a=>a.href='/news-six-grades-20261101?lang='+CURRENT_LANG);
    }
    function renderNews() {
      renderMedalNews();
      const list = document.getElementById('newsList');
      if (!list) return;
      const items = NEWS_CACHE === null ? FALLBACK_NEWS : NEWS_CACHE;
      const notice = { zh: ['暂时无法获取最新公告，以下为网站存档内容。', '暂时没有公开公告。', '重新加载'], ja: ['最新のお知らせを取得できません。以下は保存済みの内容です。', '公開のお知らせはまだありません。', '再読み込み'], en: ['Latest notices are unavailable. Archived content is shown below.', 'There are no public notices yet.', 'Reload'] }[CURRENT_LANG];
      const visibleItems = AUTHENTICATED ? items : items.filter(item => item.visibility !== 'members');
      const cards = visibleItems.map(item => {
        const isMember = item.visibility === 'members';
        const label = isMember ? t('memberNews') : t('publicNews');
        return `<article class="news-card"><div class="news-meta"><span>${formatDate(item.publishedAt || item.date)}</span><span class="badge">${escapeHtml(label)}</span></div><h3>${escapeHtml(newsTitle(item))}</h3><p>${escapeHtml(newsBody(item))}</p></article>`;
      });
      if (!AUTHENTICATED) {
        cards.push(`<article class="news-card"><div class="news-meta"><span class="badge">${escapeHtml(t('memberNews'))}</span></div><h3>${escapeHtml(t('lockedMembersTitle'))}</h3><p>${escapeHtml(t('lockedMembersText'))}</p></article>`);
      }
      if (!visibleItems.length) cards.unshift(`<p class="news-card">${escapeHtml(notice[1])}</p>`);
      if (NEWS_FAILED) cards.unshift(`<article class="news-card" role="status"><p>${escapeHtml(notice[0])}</p><button type="button" class="text-action" data-news-reload>${escapeHtml(notice[2])}</button></article>`);
      list.innerHTML = cards.join('');
    }
    async function loadNews() {
      const revision = ++newsRevision;
      try {
        const data = await apiRequest('/api/news', { method: 'GET' });
        if (revision !== newsRevision) return;
        if (!Array.isArray(data?.news)) throw new Error('服务器返回了无效响应。');
        if (data.authenticated !== true) updateAccount(false);
        NEWS_CACHE = data.news.filter(item => item?.visibility === 'public' ||
          (AUTHENTICATED && item?.visibility === 'members'));
        NEWS_FAILED = false;
      } catch (e) {
        if (revision !== newsRevision) return;
        NEWS_FAILED = true;
        NEWS_CACHE = NEWS_CACHE?.filter(item => item.visibility === 'public') ?? FALLBACK_NEWS;
      }
      renderNews();
    }

    function toggleMobileNav(force) {
      const panel = document.getElementById('mobileNav');
      const button = document.getElementById('menuToggle');
      if (!panel || !button) return;
      const shouldOpen = typeof force === 'boolean' ? force : !panel.classList.contains('open');
      panel.classList.toggle('open', shouldOpen);
      button.setAttribute('aria-expanded', String(shouldOpen));
      button.setAttribute('aria-label', shouldOpen ? t('closeMenu') : t('mobileMenu'));
      button.textContent = shouldOpen ? '×' : t('mobileMenu');
    }
    document.querySelectorAll('#mobileNav a, #mobileNav button').forEach(control => control.addEventListener('click', () => toggleMobileNav(false)));
    document.getElementById('authModal')?.addEventListener('click', event => {
      if (event.target.id === 'authModal') closeAuth();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeAuth();
        toggleMobileNav(false);
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1080) toggleMobileNav(false);
      if (document.getElementById('authModal')?.classList.contains('active') && window.turnstile && TURNSTILE_ENABLED) {
        ensureTurnstileWidget().catch(() => {});
      }
    });
    document.getElementById('newsList')?.addEventListener('click', event => {
      if (event.target.closest('[data-news-reload]')) refreshSession();
    });
    window.addEventListener('pagehide', () => {
      forgetSession();
      closeAuth();
      document.querySelector('#authModal form')?.reset();
    });
    window.addEventListener('pageshow', e => { refreshCodeCountdown(); if (e.persisted) refreshSession(); });
    window.addEventListener('storage', e => {
      if (e.key !== 'jia_auth_event') return;
      forgetSession();
      closeAuth();
      document.querySelector('#authModal form')?.reset();
      refreshSession();
    });
    let hiddenSince = 0;
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') { hiddenSince = Date.now(); return; }
      refreshCodeCountdown();
      if (hiddenSince && !signingOut && !authRequestPending && !authCodePending && Date.now() - hiddenSince > 30000) {
        forgetSession();
        refreshSession();
      }
      hiddenSince = 0;
    });
    setLanguage(CURRENT_LANG);
    refreshSession();

// Static bindings keep inline handlers out of the page.
document.querySelectorAll('[data-change="setLanguage-this-value"]').forEach(el => el.addEventListener('change', function(event) { setLanguage(this.value); }));
document.querySelectorAll('[data-click="openAuth-login"]').forEach(el => el.addEventListener('click', function(event) { openAuth('login'); }));
document.querySelectorAll('[data-click="openAuth-register"]').forEach(el => el.addEventListener('click', function(event) { openAuth('register'); }));
document.querySelectorAll('[data-click="logout"]').forEach(el => el.addEventListener('click', function(event) { logout(); }));
document.querySelectorAll('[data-click="toggleMobileNav"]').forEach(el => el.addEventListener('click', function(event) { toggleMobileNav(); }));
document.querySelectorAll('[data-click="closeAuth"]').forEach(el => el.addEventListener('click', function(event) { closeAuth(); }));
document.querySelectorAll('[data-click="setMode-login"]').forEach(el => el.addEventListener('click', function(event) { setMode('login'); }));
document.querySelectorAll('[data-click="setMode-register"]').forEach(el => el.addEventListener('click', function(event) { setMode('register'); }));
document.querySelectorAll('[data-click="setMode-reset"]').forEach(el => el.addEventListener('click', function(event) { setMode('reset'); }));
document.querySelectorAll('[data-submit="submitAuth-event"]').forEach(el => el.addEventListener('submit', function(event) { submitAuth(event); }));
document.querySelectorAll('[data-click="sendVerificationCode"]').forEach(el => el.addEventListener('click', function(event) { sendVerificationCode(); }));
