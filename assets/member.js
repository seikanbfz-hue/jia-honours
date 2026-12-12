// Keep language switching available when browser storage is unavailable.
    let siteLanguage = 'zh';
    try { siteLanguage = localStorage.getItem('jia_site_lang') || 'zh'; } catch (_) {}
    const linkedLanguage = new URLSearchParams(window.location.search).get('lang');
    if (['zh', 'ja', 'en'].includes(linkedLanguage)) siteLanguage = linkedLanguage;
    if (!['zh', 'ja', 'en'].includes(siteLanguage)) siteLanguage = 'zh';
    function readSiteLanguage() { return siteLanguage; }
    function writeSiteLanguage(lang) {
      siteLanguage = ['zh', 'ja', 'en'].includes(lang) ? lang : 'zh';
      try { localStorage.setItem('jia_site_lang', siteLanguage); } catch (_) {}
      try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', siteLanguage);
        window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
      }
      } catch (_) {}
    }

    function formatMemberDate(value, includeTime = false) {
      const raw = typeof value === 'string' ? value.trim() : '';
      if (!/^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?)?$/.test(raw)) return '—';
      const calendarDay = raw.slice(0, 10);
      const calendarDate = new Date(calendarDay + 'T00:00:00Z');
      if (Number.isNaN(calendarDate.getTime()) || calendarDate.toISOString().slice(0, 10) !== calendarDay) return '—';
      const dateOnly = raw.length === 10;
      // SQLite's unzoned timestamps are UTC; calendar-only dates retain their day.
      const normalized = dateOnly ? calendarDay + 'T00:00:00Z' : raw.replace(' ', 'T') + (/(?:Z|[+-]\d{2}:?\d{2})$/.test(raw) ? '' : 'Z');
      const date = new Date(normalized);
      if (Number.isNaN(date.getTime())) return '—';
      const locale = { zh: 'zh-CN', ja: 'ja-JP', en: 'en-GB' }[readSiteLanguage()];
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      if (dateOnly) options.timeZone = 'UTC';
      else if (includeTime) { options.hour = '2-digit'; options.minute = '2-digit'; }
      return new Intl.DateTimeFormat(locale, options).format(date);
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
      document.getElementById('password').setCustomValidity('');
    }
    function refreshAuthBusy() {
      const busy = authRequestPending || authCodePending;
      ['loginTab', 'registerTab', 'forgotPasswordBtn', 'backToLoginBtn', 'submitBtn'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.disabled = busy;
      });
      document.querySelectorAll('#memberAuthForm input').forEach(el => { el.readOnly = busy; });
      document.getElementById('phoneCountryCode').disabled = busy || mode !== 'register';
      const codeButton = document.getElementById('sendCodeBtn');
      if (codeButton) codeButton.disabled = busy || (typeof verificationCountdown !== 'undefined' && verificationCountdown > 0);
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
    "pageTitle": "会员中心｜贾氏勋章官方网站",
    "navHome": "首页",
    "navOrigin": "历史渊源",
    "navHonours": "勋章制度",
    "navTitles": "名誉称号",
    "navMember": "会员中心",
    "login": "登录",
    "register": "注册",
    "logout": "退出",
    "memberTitle": "会员中心",
    "memberLead": "在这里管理账户和会员资料。登录后，您可以在首页的“新闻公告”中查看会员通知。",
    "registerAccountShort": "注册账户",
    "memberLogin": "会员登录",
    "logoAlt": "贾氏勋章标志",
    "navNews": "新闻公告",
    "profileFormEyebrow": "Member Profile",
    "profileFormTitle": "正式会员登记",
    "profileFormLead": "填写并保存以下资料后，账户状态将更新为“正式会员”。资料仅用于会员管理、活动联络与组织发展，不在官网公开展示。",
    "profileFormNotice": "登记会员资料不等于申请授勋。本体系不接受个人为自己申报勋章或奖章。",
    "profileDisplayName": "姓名",
    "profileNameEn": "姓名（拉丁字母）",
    "profileNationality": "国籍",
    "profileResidenceCountry": "现居国家",
    "profileOccupation": "职业",
    "profileNobleTitleStatus": "是否持有贵族头衔",
    "profileHonoursRecordStatus": "是否有受勋经历",
    "profileBiography": "个人简介（350个字符以内）",
    "profileSelectPlaceholder": "请选择",
    "profileYes": "有",
    "profileNo": "无",
    "profileUndisclosed": "不便提供",
    "profileSaveButton": "保存并完成正式会员登记",
    "profileEditButton": "修改资料",
    "navContact": "联系方式",
    "authSecurityNote": "注册资料仅用于账户验证、会员联络与网站安全，并按隐私保护原则处理。",
    "loggedOutTitle": "登录后管理会员资料",
    "loggedOutText": "注册并登录后，您可以填写或修改会员资料，查看账户状态。",
    "accessPoint1Title": "账户安全",
    "accessPoint1Text": "登录状态通过安全 Cookie 维持，密码仅以安全哈希形式保存。",
    "accessPoint2Title": "资料登记",
    "accessPoint2Text": "资料仅用于会员管理与活动联络，不在官网公开展示。",
    "accountSummary": "账户概况",
    "memberNameLabel": "会员姓名",
    "memberRoleLabel": "会员类别",
    "memberStatusLabel": "账户状态",
    "memberDateLabel": "注册日期",
    "roleMember": "注册会员",
    "roleAdmin": "管理员",
    "logoutAccount": "退出登录",
    "saving": "保存中…",
    "footerOffice": "大龙凤勋章评议会",
    "footerCopyright": "© 2026 贾氏勋章官方网站。版权所有。",
    "loginTitle": "会员登录",
    "registerTitle": "会员注册",
    "resetTitle": "重置密码",
    "forgotPassword": "忘记密码？",
    "backToLogin": "返回登录",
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
    "lastUpdatedLabel": "最后更新：",
    "metaDescription": "贾氏勋章官方网站会员中心，用于安全登录、会员账户管理及会员资料登记。",
    "profileReload": "重新读取资料",
    "profileCancel": "取消修改",
    "profileSaveChanges": "保存修改",
    "profileUnsaved": "有尚未保存的修改",
    "profileDiscard": "放弃尚未保存的修改？",
    "profileReloadDiscard": "重新读取会覆盖尚未保存的修改。是否继续？",
    "sessionExpired": "登录已失效，请重新登录。",
    "sessionDraftExpired": "登录已失效，请重新登录。尚未保存的资料只在本页暂存，登录同一账户后可继续编辑。",
    "sessionSignedOut": "已退出登录。",
    "sessionChecking": "正在确认登录状态…",
    "sessionUnavailable": "暂时无法确认登录状态，请检查网络后重试。",
    "logoutFailed": "退出未完成，请重试。",
    "retry": "重试",
    "draftRestored": "已恢复本页尚未保存的修改，请确认后保存。",
    "draftConflict": "已恢复本页草稿，但资料已在其他页面更新。请复制保留草稿，再重新读取资料。",
    "profileSavingLeave": "资料正在保存，请稍候再退出。",
    "savedTitle": "会员资料",
    "savedLead": "您已完成资料登记。资料用于会员管理、活动联络和后续组织工作，不在官网公开。"
  },
  "ja": {
    "pageTitle": "会員ページ｜賈氏勲章公式サイト",
    "navHome": "トップ",
    "navOrigin": "由来",
    "navHonours": "勲章制度",
    "navTitles": "名誉称号",
    "navMember": "会員ページ",
    "login": "ログイン",
    "register": "新規登録",
    "logout": "ログアウト",
    "memberTitle": "会員ページ",
    "memberLead": "アカウントと会員情報を管理できます。ログイン後は、トップページの「お知らせ」で会員向けのご案内をご覧いただけます。",
    "registerAccountShort": "新規登録",
    "memberLogin": "会員ログイン",
    "logoAlt": "賈氏勲章の紋章",
    "navNews": "お知らせ",
    "profileFormEyebrow": "Member Profile",
    "profileFormTitle": "正会員登録情報",
    "profileFormLead": "以下の情報を保存すると、登録状態が「正会員」に更新されます。登録内容は会員管理、活動連絡、今後の運営に必要な範囲で使用し、公式サイトには公開しません。",
    "profileFormNotice": "会員情報の登録は受章の申請には当たりません。勲章・賞章の自薦は受け付けておりません。",
    "profileDisplayName": "氏名",
    "profileNameEn": "氏名（ラテン文字）",
    "profileNationality": "国籍",
    "profileResidenceCountry": "現在の居住国",
    "profileOccupation": "職業",
    "profileNobleTitleStatus": "貴族称号の有無",
    "profileHonoursRecordStatus": "受章歴の有無",
    "profileBiography": "自己紹介（350文字以内）",
    "profileSelectPlaceholder": "選択してください",
    "profileYes": "あり",
    "profileNo": "なし",
    "profileUndisclosed": "回答しない",
    "profileSaveButton": "保存して正会員登録を完了する",
    "profileEditButton": "登録情報を変更",
    "navContact": "お問い合わせ",
    "authSecurityNote": "登録情報は、アカウントの確認、会員への連絡、サイトの安全管理のために、個人情報保護の原則に従って取り扱います。",
    "loggedOutTitle": "ログインして会員情報を管理",
    "loggedOutText": "会員登録後にログインすると、会員情報の登録や変更、登録状況の確認ができます。",
    "accessPoint1Title": "アカウントの安全管理",
    "accessPoint1Text": "ログイン状態は安全な Cookie で維持し、パスワードは安全なハッシュ形式で保存します。",
    "accessPoint2Title": "会員情報の登録",
    "accessPoint2Text": "登録情報は会員管理と活動連絡のために使用し、公式サイトには公開しません。",
    "accountSummary": "アカウント概要",
    "memberNameLabel": "会員名",
    "memberRoleLabel": "会員区分",
    "memberStatusLabel": "登録状態",
    "memberDateLabel": "登録日",
    "roleMember": "登録会員",
    "roleAdmin": "管理者",
    "logoutAccount": "ログアウト",
    "saving": "保存中…",
    "footerOffice": "大龍鳳章評議会",
    "footerCopyright": "© 2026 賈氏勲章公式サイト. All rights reserved.",
    "loginTitle": "会員ログイン",
    "registerTitle": "新規会員登録",
    "resetTitle": "パスワードを再設定",
    "forgotPassword": "パスワードをお忘れですか？",
    "backToLogin": "ログインに戻る",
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
    "lastUpdatedLabel": "最終更新：",
    "metaDescription": "賈氏勲章公式サイトの会員ページです。安全なログイン、アカウント管理、会員情報の登録に利用します。",
    "profileReload": "会員情報を再読み込み",
    "profileCancel": "変更を取り消す",
    "profileSaveChanges": "変更を保存",
    "profileUnsaved": "未保存の変更があります",
    "profileDiscard": "保存していない変更を破棄しますか？",
    "profileReloadDiscard": "再読み込みすると未保存の変更が失われます。続けますか？",
    "sessionExpired": "ログインの有効期限が切れました。再度ログインしてください。",
    "sessionDraftExpired": "ログインの有効期限が切れました。再度ログインしてください。未保存の会員情報はこのページ内に一時保持され、同じアカウントでログインすると編集を続けられます。",
    "sessionSignedOut": "ログアウトしました。",
    "sessionChecking": "ログイン状態を確認しています…",
    "sessionUnavailable": "ログイン状態を確認できません。通信環境を確認して再試行してください。",
    "logoutFailed": "ログアウトを完了できませんでした。もう一度お試しください。",
    "retry": "再試行",
    "draftRestored": "このページの未保存の変更を復元しました。内容を確認して保存してください。",
    "draftConflict": "下書きを復元しましたが、会員情報は別のページで更新されています。下書きをコピーして保管してから、会員情報を再読み込みしてください。",
    "profileSavingLeave": "会員情報を保存しています。完了してからログアウトしてください。",
    "savedTitle": "会員情報",
    "savedLead": "会員情報は登録済みです。登録内容は会員管理、活動のご連絡、今後の運営に使用し、公開しません。"
  },
  "en": {
    "pageTitle": "Member Area | Jia Honours Official Website",
    "navHome": "Home",
    "navOrigin": "Origins",
    "navHonours": "Honours",
    "navTitles": "Honorary Titles",
    "navMember": "Member Area",
    "login": "Log in",
    "register": "Register",
    "logout": "Log out",
    "memberTitle": "Member Area",
    "memberLead": "Manage your account and profile here. Once you sign in, you can read member notices in the News section of the home page.",
    "registerAccountShort": "Create an account",
    "memberLogin": "Member login",
    "logoAlt": "Emblem of Jia Honours",
    "navNews": "News",
    "profileFormEyebrow": "Member Profile",
    "profileFormTitle": "Full Membership Registration",
    "profileFormLead": "Saving the information below will change your membership status to “Full Member”. The information is used only for membership administration, communications about activities and organisational development; it is not published on the public website.",
    "profileFormNotice": "Completing this profile does not constitute an application for an honour. Self-nominations for the Order or Medal are not accepted.",
    "profileDisplayName": "Full name",
    "profileNameEn": "Name in Latin characters",
    "profileNationality": "Nationality",
    "profileResidenceCountry": "Current country of residence",
    "profileOccupation": "Occupation",
    "profileNobleTitleStatus": "Do you hold a title of nobility?",
    "profileHonoursRecordStatus": "Have you received any honours or decorations?",
    "profileBiography": "Short biography (maximum 350 characters)",
    "profileSelectPlaceholder": "Please select",
    "profileYes": "Yes",
    "profileNo": "No",
    "profileUndisclosed": "Prefer not to say",
    "profileSaveButton": "Save and complete Full Member registration",
    "profileEditButton": "Edit profile",
    "navContact": "Contact",
    "authSecurityNote": "Registration details are used only for account verification, member communications and website security, and are handled in accordance with the privacy notice.",
    "loggedOutTitle": "Log in to manage your member profile",
    "loggedOutText": "Create an account and log in to add or update your details and check your membership status.",
    "accessPoint1Title": "Account security",
    "accessPoint1Text": "Sessions are maintained through secure cookies, and passwords are stored only in secure hashed form.",
    "accessPoint2Title": "Member profile",
    "accessPoint2Text": "Profile information is used for membership administration and communications about activities and is not displayed publicly on the website.",
    "accountSummary": "Account Summary",
    "memberNameLabel": "Member name",
    "memberRoleLabel": "Membership category",
    "memberStatusLabel": "Account status",
    "memberDateLabel": "Registration date",
    "roleMember": "Registered Member",
    "roleAdmin": "Administrator",
    "logoutAccount": "Log out",
    "saving": "Saving…",
    "footerOffice": "Council of the Order of the Great Dragon and Phoenix",
    "footerCopyright": "© 2026 Jia Honours Official Website. All rights reserved.",
    "loginTitle": "Member Login",
    "registerTitle": "Member Registration",
    "resetTitle": "Reset Password",
    "forgotPassword": "Forgot your password?",
    "backToLogin": "Back to login",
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
    "lastUpdatedLabel": "Last updated: ",
    "metaDescription": "The Jia Honours member area for secure sign-in, account management and member profile registration.",
    "profileReload": "Reload profile",
    "profileCancel": "Cancel changes",
    "profileSaveChanges": "Save changes",
    "profileUnsaved": "You have unsaved changes",
    "profileDiscard": "Discard your unsaved changes?",
    "profileReloadDiscard": "Reloading will replace your unsaved changes. Continue?",
    "sessionExpired": "Your session has expired. Please log in again.",
    "sessionDraftExpired": "Your session has expired. Please log in again. Unsaved profile edits remain in this page only and can be resumed after logging in to the same account.",
    "sessionSignedOut": "You have logged out.",
    "sessionChecking": "Checking your session…",
    "sessionUnavailable": "Your session could not be checked. Check your connection and try again.",
    "logoutFailed": "Logout was not completed. Please try again.",
    "retry": "Retry",
    "draftRestored": "Your unsaved edits from this page have been restored. Review them before saving.",
    "draftConflict": "Your draft has been restored, but the profile was updated on another page. Copy your draft before reloading the profile.",
    "profileSavingLeave": "Your profile is being saved. Please wait before logging out.",
    "savedTitle": "Member Profile",
    "savedLead": "Your profile is complete. Your details are kept private and used for membership administration, activity updates and organisational planning."
  }
};
    const TEXT_I18N = {
  "ja": {
    "请先输入邮箱。": "先にメールアドレスを入力してください。",
    "请输入有效邮箱地址。": "有効なメールアドレスを入力してください。",
    "两次输入的邮箱不一致。": "入力されたメールアドレスが一致しません。",
    "请查收注册验证码。如果该邮箱已注册，请直接登录或重置密码。": "会員登録用の認証コードをご確認ください。登録済みの方はログインするか、パスワードを再設定してください。",
    "验证码发送失败。": "認証コードの送信に失敗しました。",
    "请填写姓名、邮箱、确认邮箱、电话、验证码和密码。": "氏名、メールアドレス、確認用メールアドレス、電話番号、認証コード、パスワードを入力してください。",
    "请输入邮箱和密码。": "メールアドレスとパスワードを入力してください。",
    "注册成功，正在进入会员中心。": "新規登録が完了しました。会員ページへ移動します。",
    "登录成功。": "ログインしました。",
    "操作失败。": "処理に失敗しました。",
    "请求失败。": "リクエストに失敗しました。",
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
    "网络连接失败，请检查网络后重试。": "ネットワークに接続できません。接続状況を確認して、もう一度お試しください。",
    "首页": "トップ",
    "会员中心": "会員ページ",
    "登录": "ログイン",
    "注册": "新規登録",
    "退出": "ログアウト",
    "贾氏勋章": "賈氏勲章",
    "官方网站": "公式サイト",
    "进入会员中心": "会員ページへ",
    "源": "源",
    "章": "章",
    "勋": "勲",
    "会": "会",
    "普通会员": "登録会員",
    "账户状态": "アカウント状態",
    "待完善资料": "会員情報未登録",
    "待完善": "未完了",
    "姓名": "氏名",
    "邮箱": "メールアドレス",
    "密码": "パスワード",
    "没有管理员权限。": "管理者権限がありません。",
    "读取失败。": "読み込みに失敗しました。",
    "member": "一般会員",
    "admin": "管理者",
    "资料已保存，账户状态为“正式会员”。": "会員情報を保存しました。登録状態は「正会員」です。",
    "现在可以修改资料。": "会員情報を変更できます。",
    "请先登录。": "先にログインしてください。",
    "保存失败。": "保存に失敗しました。",
    "正在保存资料…": "会員情報を保存しています…",
    "正在读取资料…": "会員情報を読み込んでいます…",
    "尚未填写正式会员资料。": "正会員登録情報はまだ入力されていません。",
    "请完整填写正式会员资料。": "正会員登録に必要な項目をすべて入力してください。",
    "个人简介不能超过350个字符。": "自己紹介は350文字以内で入力してください。",
    "正式会员": "正会員",
    "电话号码": "電話番号",
    "请完整填写正式会员资料，并检查字段长度。": "正会員情報をすべて入力し、各項目の長さをご確認ください。",
    "会员资料读取失败，请稍后再试。": "会員情報を読み込めませんでした。しばらくしてからお試しください。",
    "会员资料保存失败，请稍后再试。": "会員情報を保存できませんでした。しばらくしてからお試しください。",
    "资料已在其他页面更新，请重新读取后再保存。": "別のページで会員情報が更新されました。再読み込みしてから保存してください。",
    "资料版本无效，请刷新页面后重试。": "会員情報のバージョンが無効です。ページを再読み込みしてからお試しください。",
    "资料已在其他页面更新。请先复制保留本页填写的内容，再重新读取资料后修改。": "別のページで会員情報が更新されました。このページの入力内容をコピーして保管し、再読み込みしてから修正してください。",
    "新闻读取失败，请稍后再试。": "お知らせを読み込めませんでした。しばらくしてからもう一度お試しください。",
    "账户状态读取失败，请稍后再试。": "アカウントの状態を確認できませんでした。しばらくしてからもう一度お試しください。",
    "退出失败，请稍后再试。": "ログアウトできませんでした。しばらくしてからもう一度お試しください。"
  },
  "en": {
    "请先输入邮箱。": "Please enter your email address first.",
    "请输入有效邮箱地址。": "Please enter a valid email address.",
    "两次输入的邮箱不一致。": "The two email addresses do not match.",
    "请查收注册验证码。如果该邮箱已注册，请直接登录或重置密码。": "Check your inbox for a registration code. If you already have an account, log in or reset your password.",
    "验证码发送失败。": "The verification code could not be sent.",
    "请填写姓名、邮箱、确认邮箱、电话、验证码和密码。": "Please enter your name, email address, phone number, verification code and password, and confirm your email address.",
    "请输入邮箱和密码。": "Please enter your email and password.",
    "注册成功，正在进入会员中心。": "Registration complete. Redirecting to the member area.",
    "登录成功。": "Logged in successfully.",
    "操作失败。": "Operation failed.",
    "请求失败。": "Request failed.",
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
    "请求格式不正确。": "Invalid request format.",
    "请求内容过大。": "The request is too large.",
    "请求必须使用 JSON 格式。": "The request format is invalid.",
    "登录失败，请稍后再试。": "Login failed. Please try again later.",
    "注册失败，请稍后再试。": "Registration failed. Please try again later.",
    "验证码发送失败，请稍后再试。": "The verification code could not be sent. Please try again later.",
    "密码重置验证码发送失败，请稍后再试。": "The password-reset code could not be sent. Please try again later.",
    "密码重置失败，请稍后再试。": "The password could not be reset. Please try again later.",
    "账户状态读取失败，请稍后再试。": "Your account status could not be loaded. Please try again later.",
    "退出失败，请稍后再试。": "You could not be logged out. Please try again later.",
    "新闻读取失败，请稍后再试。": "News could not be loaded. Please try again later.",
    "网络连接失败，请检查网络后重试。": "Unable to connect. Check your internet connection and try again.",
    "首页": "Home",
    "会员中心": "Member Center",
    "登录": "Log in",
    "注册": "Register",
    "退出": "Log out",
    "贾氏勋章": "Jia Honours",
    "官方网站": "Official Website",
    "进入会员中心": "Enter Member Center",
    "源": "Origin",
    "章": "Notice",
    "勋": "Order",
    "会": "M",
    "普通会员": "Registered Member",
    "账户状态": "Account Status",
    "待完善资料": "Profile incomplete",
    "待完善": "Pending",
    "姓名": "Name",
    "邮箱": "Email",
    "密码": "Password",
    "没有管理员权限。": "Administrator permission is required.",
    "读取失败。": "Failed to read data.",
    "member": "Registered Member",
    "admin": "Administrator",
    "资料已保存，账户状态为“正式会员”。": "Your profile has been saved. Your account status is Full Member.",
    "现在可以修改资料。": "You can now edit your profile.",
    "请先登录。": "Please log in first.",
    "保存失败。": "Failed to save.",
    "正在保存资料…": "Saving profile…",
    "正在读取资料…": "Loading profile…",
    "尚未填写正式会员资料。": "No Full Member profile has been submitted yet.",
    "请完整填写正式会员资料。": "Please complete all required Full Member profile fields.",
    "个人简介不能超过350个字符。": "Biography cannot exceed 350 characters.",
    "正式会员": "Full Member",
    "电话号码": "Phone Number",
    "请完整填写正式会员资料，并检查字段长度。": "Please complete all required Full Member profile fields and check the length of each entry.",
    "会员资料读取失败，请稍后再试。": "The member profile could not be loaded. Please try again later.",
    "会员资料保存失败，请稍后再试。": "The member profile could not be saved. Please try again later.",
    "资料版本无效，请刷新页面后重试。": "The profile version is invalid. Refresh the page and try again.",
    "资料已在其他页面更新，请重新读取后再保存。": "Your profile was updated on another page. Reload it before saving.",
    "资料已在其他页面更新。请先复制保留本页填写的内容，再重新读取资料后修改。": "Your profile was updated on another page. Copy your current edits before reloading the profile, then apply them again."
  }
};

    const COUNTRY_CODES = [{"iso": "JP", "code": "+81", "zh": "日本", "ja": "日本", "en": "Japan"}, {"iso": "CN", "code": "+86", "zh": "中国", "ja": "中国", "en": "China"}, {"iso": "US", "code": "+1", "zh": "美国", "ja": "アメリカ合衆国", "en": "United States"}, {"iso": "HK", "code": "+852", "zh": "中国香港特别行政区", "ja": "中華人民共和国香港特別行政区", "en": "Hong Kong SAR China"}, {"iso": "MO", "code": "+853", "zh": "中国澳门特别行政区", "ja": "中華人民共和国マカオ特別行政区", "en": "Macao SAR China"}, {"iso": "TW", "code": "+886", "zh": "台湾", "ja": "台湾", "en": "Taiwan"}, {"iso": "KR", "code": "+82", "zh": "韩国", "ja": "韓国", "en": "South Korea"}, {"iso": "SG", "code": "+65", "zh": "新加坡", "ja": "シンガポール", "en": "Singapore"}, {"iso": "GB", "code": "+44", "zh": "英国", "ja": "イギリス", "en": "United Kingdom"}, {"iso": "FR", "code": "+33", "zh": "法国", "ja": "フランス", "en": "France"}, {"iso": "DE", "code": "+49", "zh": "德国", "ja": "ドイツ", "en": "Germany"}, {"iso": "IT", "code": "+39", "zh": "意大利", "ja": "イタリア", "en": "Italy"}, {"iso": "AU", "code": "+61", "zh": "澳大利亚", "ja": "オーストラリア", "en": "Australia"}, {"iso": "CA", "code": "+1", "zh": "加拿大", "ja": "カナダ", "en": "Canada"}, {"iso": "AF", "code": "+93", "zh": "阿富汗", "ja": "アフガニスタン", "en": "Afghanistan"}, {"iso": "AL", "code": "+355", "zh": "阿尔巴尼亚", "ja": "アルバニア", "en": "Albania"}, {"iso": "DZ", "code": "+213", "zh": "阿尔及利亚", "ja": "アルジェリア", "en": "Algeria"}, {"iso": "AS", "code": "+1", "zh": "美属萨摩亚", "ja": "米領サモア", "en": "American Samoa"}, {"iso": "AD", "code": "+376", "zh": "安道尔", "ja": "アンドラ", "en": "Andorra"}, {"iso": "AO", "code": "+244", "zh": "安哥拉", "ja": "アンゴラ", "en": "Angola"}, {"iso": "AI", "code": "+1", "zh": "安圭拉", "ja": "アンギラ", "en": "Anguilla"}, {"iso": "AG", "code": "+1", "zh": "安提瓜和巴布达", "ja": "アンティグア・バーブーダ", "en": "Antigua & Barbuda"}, {"iso": "AR", "code": "+54", "zh": "阿根廷", "ja": "アルゼンチン", "en": "Argentina"}, {"iso": "AM", "code": "+374", "zh": "亚美尼亚", "ja": "アルメニア", "en": "Armenia"}, {"iso": "AW", "code": "+297", "zh": "阿鲁巴", "ja": "アルバ", "en": "Aruba"}, {"iso": "AT", "code": "+43", "zh": "奥地利", "ja": "オーストリア", "en": "Austria"}, {"iso": "AZ", "code": "+994", "zh": "阿塞拜疆", "ja": "アゼルバイジャン", "en": "Azerbaijan"}, {"iso": "BS", "code": "+1", "zh": "巴哈马", "ja": "バハマ", "en": "Bahamas"}, {"iso": "BH", "code": "+973", "zh": "巴林", "ja": "バーレーン", "en": "Bahrain"}, {"iso": "BD", "code": "+880", "zh": "孟加拉国", "ja": "バングラデシュ", "en": "Bangladesh"}, {"iso": "BB", "code": "+1", "zh": "巴巴多斯", "ja": "バルバドス", "en": "Barbados"}, {"iso": "BY", "code": "+375", "zh": "白俄罗斯", "ja": "ベラルーシ", "en": "Belarus"}, {"iso": "BE", "code": "+32", "zh": "比利时", "ja": "ベルギー", "en": "Belgium"}, {"iso": "BZ", "code": "+501", "zh": "伯利兹", "ja": "ベリーズ", "en": "Belize"}, {"iso": "BJ", "code": "+229", "zh": "贝宁", "ja": "ベナン", "en": "Benin"}, {"iso": "BM", "code": "+1", "zh": "百慕大", "ja": "バミューダ", "en": "Bermuda"}, {"iso": "BT", "code": "+975", "zh": "不丹", "ja": "ブータン", "en": "Bhutan"}, {"iso": "BO", "code": "+591", "zh": "玻利维亚", "ja": "ボリビア", "en": "Bolivia"}, {"iso": "BA", "code": "+387", "zh": "波斯尼亚和黑塞哥维那", "ja": "ボスニア・ヘルツェゴビナ", "en": "Bosnia & Herzegovina"}, {"iso": "BW", "code": "+267", "zh": "博茨瓦纳", "ja": "ボツワナ", "en": "Botswana"}, {"iso": "BR", "code": "+55", "zh": "巴西", "ja": "ブラジル", "en": "Brazil"}, {"iso": "IO", "code": "+246", "zh": "英属印度洋领地", "ja": "英領インド洋地域", "en": "British Indian Ocean Territory"}, {"iso": "VG", "code": "+1", "zh": "英属维尔京群岛", "ja": "英領ヴァージン諸島", "en": "British Virgin Islands"}, {"iso": "BN", "code": "+673", "zh": "文莱", "ja": "ブルネイ", "en": "Brunei"}, {"iso": "BG", "code": "+359", "zh": "保加利亚", "ja": "ブルガリア", "en": "Bulgaria"}, {"iso": "BF", "code": "+226", "zh": "布基纳法索", "ja": "ブルキナファソ", "en": "Burkina Faso"}, {"iso": "BI", "code": "+257", "zh": "布隆迪", "ja": "ブルンジ", "en": "Burundi"}, {"iso": "KH", "code": "+855", "zh": "柬埔寨", "ja": "カンボジア", "en": "Cambodia"}, {"iso": "CM", "code": "+237", "zh": "喀麦隆", "ja": "カメルーン", "en": "Cameroon"}, {"iso": "CV", "code": "+238", "zh": "佛得角", "ja": "カーボベルデ", "en": "Cape Verde"}, {"iso": "BQ", "code": "+599", "zh": "荷属加勒比区", "ja": "オランダ領カリブ", "en": "Caribbean Netherlands"}, {"iso": "KY", "code": "+1", "zh": "开曼群岛", "ja": "ケイマン諸島", "en": "Cayman Islands"}, {"iso": "CF", "code": "+236", "zh": "中非共和国", "ja": "中央アフリカ共和国", "en": "Central African Republic"}, {"iso": "TD", "code": "+235", "zh": "乍得", "ja": "チャド", "en": "Chad"}, {"iso": "CL", "code": "+56", "zh": "智利", "ja": "チリ", "en": "Chile"}, {"iso": "CX", "code": "+61", "zh": "圣诞岛", "ja": "クリスマス島", "en": "Christmas Island"}, {"iso": "CC", "code": "+61", "zh": "科科斯（基林）群岛", "ja": "ココス(キーリング)諸島", "en": "Cocos (Keeling) Islands"}, {"iso": "CO", "code": "+57", "zh": "哥伦比亚", "ja": "コロンビア", "en": "Colombia"}, {"iso": "KM", "code": "+269", "zh": "科摩罗", "ja": "コモロ", "en": "Comoros"}, {"iso": "CG", "code": "+242", "zh": "刚果（布）", "ja": "コンゴ共和国(ブラザビル)", "en": "Congo - Brazzaville"}, {"iso": "CD", "code": "+243", "zh": "刚果（金）", "ja": "コンゴ民主共和国(キンシャサ)", "en": "Congo - Kinshasa"}, {"iso": "CK", "code": "+682", "zh": "库克群岛", "ja": "クック諸島", "en": "Cook Islands"}, {"iso": "CR", "code": "+506", "zh": "哥斯达黎加", "ja": "コスタリカ", "en": "Costa Rica"}, {"iso": "HR", "code": "+385", "zh": "克罗地亚", "ja": "クロアチア", "en": "Croatia"}, {"iso": "CU", "code": "+53", "zh": "古巴", "ja": "キューバ", "en": "Cuba"}, {"iso": "CW", "code": "+599", "zh": "库拉索", "ja": "キュラソー", "en": "Curaçao"}, {"iso": "CY", "code": "+357", "zh": "塞浦路斯", "ja": "キプロス", "en": "Cyprus"}, {"iso": "CZ", "code": "+420", "zh": "捷克", "ja": "チェコ", "en": "Czechia"}, {"iso": "CI", "code": "+225", "zh": "科特迪瓦", "ja": "コートジボワール", "en": "Côte d’Ivoire"}, {"iso": "DK", "code": "+45", "zh": "丹麦", "ja": "デンマーク", "en": "Denmark"}, {"iso": "DJ", "code": "+253", "zh": "吉布提", "ja": "ジブチ", "en": "Djibouti"}, {"iso": "DM", "code": "+1", "zh": "多米尼克", "ja": "ドミニカ国", "en": "Dominica"}, {"iso": "DO", "code": "+1", "zh": "多米尼加共和国", "ja": "ドミニカ共和国", "en": "Dominican Republic"}, {"iso": "EC", "code": "+593", "zh": "厄瓜多尔", "ja": "エクアドル", "en": "Ecuador"}, {"iso": "EG", "code": "+20", "zh": "埃及", "ja": "エジプト", "en": "Egypt"}, {"iso": "SV", "code": "+503", "zh": "萨尔瓦多", "ja": "エルサルバドル", "en": "El Salvador"}, {"iso": "GQ", "code": "+240", "zh": "赤道几内亚", "ja": "赤道ギニア", "en": "Equatorial Guinea"}, {"iso": "ER", "code": "+291", "zh": "厄立特里亚", "ja": "エリトリア", "en": "Eritrea"}, {"iso": "EE", "code": "+372", "zh": "爱沙尼亚", "ja": "エストニア", "en": "Estonia"}, {"iso": "SZ", "code": "+268", "zh": "斯威士兰", "ja": "エスワティニ", "en": "Eswatini"}, {"iso": "ET", "code": "+251", "zh": "埃塞俄比亚", "ja": "エチオピア", "en": "Ethiopia"}, {"iso": "FK", "code": "+500", "zh": "福克兰群岛", "ja": "フォークランド諸島", "en": "Falkland Islands"}, {"iso": "FO", "code": "+298", "zh": "法罗群岛", "ja": "フェロー諸島", "en": "Faroe Islands"}, {"iso": "FJ", "code": "+679", "zh": "斐济", "ja": "フィジー", "en": "Fiji"}, {"iso": "FI", "code": "+358", "zh": "芬兰", "ja": "フィンランド", "en": "Finland"}, {"iso": "GF", "code": "+594", "zh": "法属圭亚那", "ja": "仏領ギアナ", "en": "French Guiana"}, {"iso": "PF", "code": "+689", "zh": "法属波利尼西亚", "ja": "仏領ポリネシア", "en": "French Polynesia"}, {"iso": "GA", "code": "+241", "zh": "加蓬", "ja": "ガボン", "en": "Gabon"}, {"iso": "GM", "code": "+220", "zh": "冈比亚", "ja": "ガンビア", "en": "Gambia"}, {"iso": "GE", "code": "+995", "zh": "格鲁吉亚", "ja": "ジョージア", "en": "Georgia"}, {"iso": "GH", "code": "+233", "zh": "加纳", "ja": "ガーナ", "en": "Ghana"}, {"iso": "GI", "code": "+350", "zh": "直布罗陀", "ja": "ジブラルタル", "en": "Gibraltar"}, {"iso": "GR", "code": "+30", "zh": "希腊", "ja": "ギリシャ", "en": "Greece"}, {"iso": "GL", "code": "+299", "zh": "格陵兰", "ja": "グリーンランド", "en": "Greenland"}, {"iso": "GD", "code": "+1", "zh": "格林纳达", "ja": "グレナダ", "en": "Grenada"}, {"iso": "GP", "code": "+590", "zh": "瓜德罗普", "ja": "グアドループ", "en": "Guadeloupe"}, {"iso": "GU", "code": "+1", "zh": "关岛", "ja": "グアム", "en": "Guam"}, {"iso": "GT", "code": "+502", "zh": "危地马拉", "ja": "グアテマラ", "en": "Guatemala"}, {"iso": "GG", "code": "+44", "zh": "根西岛", "ja": "ガーンジー", "en": "Guernsey"}, {"iso": "GN", "code": "+224", "zh": "几内亚", "ja": "ギニア", "en": "Guinea"}, {"iso": "GW", "code": "+245", "zh": "几内亚比绍", "ja": "ギニアビサウ", "en": "Guinea-Bissau"}, {"iso": "GY", "code": "+592", "zh": "圭亚那", "ja": "ガイアナ", "en": "Guyana"}, {"iso": "HT", "code": "+509", "zh": "海地", "ja": "ハイチ", "en": "Haiti"}, {"iso": "HN", "code": "+504", "zh": "洪都拉斯", "ja": "ホンジュラス", "en": "Honduras"}, {"iso": "HU", "code": "+36", "zh": "匈牙利", "ja": "ハンガリー", "en": "Hungary"}, {"iso": "IS", "code": "+354", "zh": "冰岛", "ja": "アイスランド", "en": "Iceland"}, {"iso": "IN", "code": "+91", "zh": "印度", "ja": "インド", "en": "India"}, {"iso": "ID", "code": "+62", "zh": "印度尼西亚", "ja": "インドネシア", "en": "Indonesia"}, {"iso": "IR", "code": "+98", "zh": "伊朗", "ja": "イラン", "en": "Iran"}, {"iso": "IQ", "code": "+964", "zh": "伊拉克", "ja": "イラク", "en": "Iraq"}, {"iso": "IE", "code": "+353", "zh": "爱尔兰", "ja": "アイルランド", "en": "Ireland"}, {"iso": "IM", "code": "+44", "zh": "马恩岛", "ja": "マン島", "en": "Isle of Man"}, {"iso": "IL", "code": "+972", "zh": "以色列", "ja": "イスラエル", "en": "Israel"}, {"iso": "JM", "code": "+1", "zh": "牙买加", "ja": "ジャマイカ", "en": "Jamaica"}, {"iso": "JE", "code": "+44", "zh": "泽西岛", "ja": "ジャージー", "en": "Jersey"}, {"iso": "JO", "code": "+962", "zh": "约旦", "ja": "ヨルダン", "en": "Jordan"}, {"iso": "KZ", "code": "+7", "zh": "哈萨克斯坦", "ja": "カザフスタン", "en": "Kazakhstan"}, {"iso": "KE", "code": "+254", "zh": "肯尼亚", "ja": "ケニア", "en": "Kenya"}, {"iso": "KI", "code": "+686", "zh": "基里巴斯", "ja": "キリバス", "en": "Kiribati"}, {"iso": "XK", "code": "+383", "zh": "科索沃", "ja": "コソボ", "en": "Kosovo"}, {"iso": "KW", "code": "+965", "zh": "科威特", "ja": "クウェート", "en": "Kuwait"}, {"iso": "KG", "code": "+996", "zh": "吉尔吉斯斯坦", "ja": "キルギス", "en": "Kyrgyzstan"}, {"iso": "LA", "code": "+856", "zh": "老挝", "ja": "ラオス", "en": "Laos"}, {"iso": "LV", "code": "+371", "zh": "拉脱维亚", "ja": "ラトビア", "en": "Latvia"}, {"iso": "LB", "code": "+961", "zh": "黎巴嫩", "ja": "レバノン", "en": "Lebanon"}, {"iso": "LS", "code": "+266", "zh": "莱索托", "ja": "レソト", "en": "Lesotho"}, {"iso": "LR", "code": "+231", "zh": "利比里亚", "ja": "リベリア", "en": "Liberia"}, {"iso": "LY", "code": "+218", "zh": "利比亚", "ja": "リビア", "en": "Libya"}, {"iso": "LI", "code": "+423", "zh": "列支敦士登", "ja": "リヒテンシュタイン", "en": "Liechtenstein"}, {"iso": "LT", "code": "+370", "zh": "立陶宛", "ja": "リトアニア", "en": "Lithuania"}, {"iso": "LU", "code": "+352", "zh": "卢森堡", "ja": "ルクセンブルク", "en": "Luxembourg"}, {"iso": "MG", "code": "+261", "zh": "马达加斯加", "ja": "マダガスカル", "en": "Madagascar"}, {"iso": "MW", "code": "+265", "zh": "马拉维", "ja": "マラウイ", "en": "Malawi"}, {"iso": "MY", "code": "+60", "zh": "马来西亚", "ja": "マレーシア", "en": "Malaysia"}, {"iso": "MV", "code": "+960", "zh": "马尔代夫", "ja": "モルディブ", "en": "Maldives"}, {"iso": "ML", "code": "+223", "zh": "马里", "ja": "マリ", "en": "Mali"}, {"iso": "MT", "code": "+356", "zh": "马耳他", "ja": "マルタ", "en": "Malta"}, {"iso": "MH", "code": "+692", "zh": "马绍尔群岛", "ja": "マーシャル諸島", "en": "Marshall Islands"}, {"iso": "MQ", "code": "+596", "zh": "马提尼克", "ja": "マルティニーク", "en": "Martinique"}, {"iso": "MR", "code": "+222", "zh": "毛里塔尼亚", "ja": "モーリタニア", "en": "Mauritania"}, {"iso": "MU", "code": "+230", "zh": "毛里求斯", "ja": "モーリシャス", "en": "Mauritius"}, {"iso": "YT", "code": "+262", "zh": "马约特", "ja": "マヨット", "en": "Mayotte"}, {"iso": "MX", "code": "+52", "zh": "墨西哥", "ja": "メキシコ", "en": "Mexico"}, {"iso": "FM", "code": "+691", "zh": "密克罗尼西亚", "ja": "ミクロネシア連邦", "en": "Micronesia"}, {"iso": "MD", "code": "+373", "zh": "摩尔多瓦", "ja": "モルドバ", "en": "Moldova"}, {"iso": "MC", "code": "+377", "zh": "摩纳哥", "ja": "モナコ", "en": "Monaco"}, {"iso": "MN", "code": "+976", "zh": "蒙古", "ja": "モンゴル", "en": "Mongolia"}, {"iso": "ME", "code": "+382", "zh": "黑山", "ja": "モンテネグロ", "en": "Montenegro"}, {"iso": "MS", "code": "+1", "zh": "蒙特塞拉特", "ja": "モントセラト", "en": "Montserrat"}, {"iso": "MA", "code": "+212", "zh": "摩洛哥", "ja": "モロッコ", "en": "Morocco"}, {"iso": "MZ", "code": "+258", "zh": "莫桑比克", "ja": "モザンビーク", "en": "Mozambique"}, {"iso": "MM", "code": "+95", "zh": "缅甸", "ja": "ミャンマー (ビルマ)", "en": "Myanmar (Burma)"}, {"iso": "NA", "code": "+264", "zh": "纳米比亚", "ja": "ナミビア", "en": "Namibia"}, {"iso": "NR", "code": "+674", "zh": "瑙鲁", "ja": "ナウル", "en": "Nauru"}, {"iso": "NP", "code": "+977", "zh": "尼泊尔", "ja": "ネパール", "en": "Nepal"}, {"iso": "NL", "code": "+31", "zh": "荷兰", "ja": "オランダ", "en": "Netherlands"}, {"iso": "NC", "code": "+687", "zh": "新喀里多尼亚", "ja": "ニューカレドニア", "en": "New Caledonia"}, {"iso": "NZ", "code": "+64", "zh": "新西兰", "ja": "ニュージーランド", "en": "New Zealand"}, {"iso": "NI", "code": "+505", "zh": "尼加拉瓜", "ja": "ニカラグア", "en": "Nicaragua"}, {"iso": "NE", "code": "+227", "zh": "尼日尔", "ja": "ニジェール", "en": "Niger"}, {"iso": "NG", "code": "+234", "zh": "尼日利亚", "ja": "ナイジェリア", "en": "Nigeria"}, {"iso": "NU", "code": "+683", "zh": "纽埃", "ja": "ニウエ", "en": "Niue"}, {"iso": "NF", "code": "+672", "zh": "诺福克岛", "ja": "ノーフォーク島", "en": "Norfolk Island"}, {"iso": "KP", "code": "+850", "zh": "朝鲜", "ja": "北朝鮮", "en": "North Korea"}, {"iso": "MK", "code": "+389", "zh": "北马其顿", "ja": "北マケドニア", "en": "North Macedonia"}, {"iso": "MP", "code": "+1", "zh": "北马里亚纳群岛", "ja": "北マリアナ諸島", "en": "Northern Mariana Islands"}, {"iso": "NO", "code": "+47", "zh": "挪威", "ja": "ノルウェー", "en": "Norway"}, {"iso": "OM", "code": "+968", "zh": "阿曼", "ja": "オマーン", "en": "Oman"}, {"iso": "PK", "code": "+92", "zh": "巴基斯坦", "ja": "パキスタン", "en": "Pakistan"}, {"iso": "PW", "code": "+680", "zh": "帕劳", "ja": "パラオ", "en": "Palau"}, {"iso": "PS", "code": "+970", "zh": "巴勒斯坦领土", "ja": "パレスチナ自治区", "en": "Palestinian Territories"}, {"iso": "PA", "code": "+507", "zh": "巴拿马", "ja": "パナマ", "en": "Panama"}, {"iso": "PG", "code": "+675", "zh": "巴布亚新几内亚", "ja": "パプアニューギニア", "en": "Papua New Guinea"}, {"iso": "PY", "code": "+595", "zh": "巴拉圭", "ja": "パラグアイ", "en": "Paraguay"}, {"iso": "PE", "code": "+51", "zh": "秘鲁", "ja": "ペルー", "en": "Peru"}, {"iso": "PH", "code": "+63", "zh": "菲律宾", "ja": "フィリピン", "en": "Philippines"}, {"iso": "PL", "code": "+48", "zh": "波兰", "ja": "ポーランド", "en": "Poland"}, {"iso": "PT", "code": "+351", "zh": "葡萄牙", "ja": "ポルトガル", "en": "Portugal"}, {"iso": "PR", "code": "+1", "zh": "波多黎各", "ja": "プエルトリコ", "en": "Puerto Rico"}, {"iso": "QA", "code": "+974", "zh": "卡塔尔", "ja": "カタール", "en": "Qatar"}, {"iso": "RO", "code": "+40", "zh": "罗马尼亚", "ja": "ルーマニア", "en": "Romania"}, {"iso": "RU", "code": "+7", "zh": "俄罗斯", "ja": "ロシア", "en": "Russia"}, {"iso": "RW", "code": "+250", "zh": "卢旺达", "ja": "ルワンダ", "en": "Rwanda"}, {"iso": "RE", "code": "+262", "zh": "留尼汪", "ja": "レユニオン", "en": "Réunion"}, {"iso": "WS", "code": "+685", "zh": "萨摩亚", "ja": "サモア", "en": "Samoa"}, {"iso": "SM", "code": "+378", "zh": "圣马力诺", "ja": "サンマリノ", "en": "San Marino"}, {"iso": "SA", "code": "+966", "zh": "沙特阿拉伯", "ja": "サウジアラビア", "en": "Saudi Arabia"}, {"iso": "SN", "code": "+221", "zh": "塞内加尔", "ja": "セネガル", "en": "Senegal"}, {"iso": "RS", "code": "+381", "zh": "塞尔维亚", "ja": "セルビア", "en": "Serbia"}, {"iso": "SC", "code": "+248", "zh": "塞舌尔", "ja": "セーシェル", "en": "Seychelles"}, {"iso": "SL", "code": "+232", "zh": "塞拉利昂", "ja": "シエラレオネ", "en": "Sierra Leone"}, {"iso": "SX", "code": "+1", "zh": "荷属圣马丁", "ja": "シント・マールテン", "en": "Sint Maarten"}, {"iso": "SK", "code": "+421", "zh": "斯洛伐克", "ja": "スロバキア", "en": "Slovakia"}, {"iso": "SI", "code": "+386", "zh": "斯洛文尼亚", "ja": "スロベニア", "en": "Slovenia"}, {"iso": "SB", "code": "+677", "zh": "所罗门群岛", "ja": "ソロモン諸島", "en": "Solomon Islands"}, {"iso": "SO", "code": "+252", "zh": "索马里", "ja": "ソマリア", "en": "Somalia"}, {"iso": "ZA", "code": "+27", "zh": "南非", "ja": "南アフリカ", "en": "South Africa"}, {"iso": "SS", "code": "+211", "zh": "南苏丹", "ja": "南スーダン", "en": "South Sudan"}, {"iso": "ES", "code": "+34", "zh": "西班牙", "ja": "スペイン", "en": "Spain"}, {"iso": "LK", "code": "+94", "zh": "斯里兰卡", "ja": "スリランカ", "en": "Sri Lanka"}, {"iso": "BL", "code": "+590", "zh": "圣巴泰勒米", "ja": "サン・バルテルミー", "en": "St. Barthélemy"}, {"iso": "SH", "code": "+290", "zh": "圣赫勒拿", "ja": "セントヘレナ", "en": "St. Helena"}, {"iso": "KN", "code": "+1", "zh": "圣基茨和尼维斯", "ja": "セントクリストファー・ネーヴィス", "en": "St. Kitts & Nevis"}, {"iso": "LC", "code": "+1", "zh": "圣卢西亚", "ja": "セントルシア", "en": "St. Lucia"}, {"iso": "MF", "code": "+590", "zh": "法属圣马丁", "ja": "サン・マルタン", "en": "St. Martin"}, {"iso": "PM", "code": "+508", "zh": "圣皮埃尔和密克隆群岛", "ja": "サンピエール島・ミクロン島", "en": "St. Pierre & Miquelon"}, {"iso": "VC", "code": "+1", "zh": "圣文森特和格林纳丁斯", "ja": "セントビンセント及びグレナディーン諸島", "en": "St. Vincent & Grenadines"}, {"iso": "SD", "code": "+249", "zh": "苏丹", "ja": "スーダン", "en": "Sudan"}, {"iso": "SR", "code": "+597", "zh": "苏里南", "ja": "スリナム", "en": "Suriname"}, {"iso": "SJ", "code": "+47", "zh": "斯瓦尔巴和扬马延", "ja": "スバールバル諸島・ヤンマイエン島", "en": "Svalbard & Jan Mayen"}, {"iso": "SE", "code": "+46", "zh": "瑞典", "ja": "スウェーデン", "en": "Sweden"}, {"iso": "CH", "code": "+41", "zh": "瑞士", "ja": "スイス", "en": "Switzerland"}, {"iso": "SY", "code": "+963", "zh": "叙利亚", "ja": "シリア", "en": "Syria"}, {"iso": "ST", "code": "+239", "zh": "圣多美和普林西比", "ja": "サントメ・プリンシペ", "en": "São Tomé & Príncipe"}, {"iso": "TJ", "code": "+992", "zh": "塔吉克斯坦", "ja": "タジキスタン", "en": "Tajikistan"}, {"iso": "TZ", "code": "+255", "zh": "坦桑尼亚", "ja": "タンザニア", "en": "Tanzania"}, {"iso": "TH", "code": "+66", "zh": "泰国", "ja": "タイ", "en": "Thailand"}, {"iso": "TL", "code": "+670", "zh": "东帝汶", "ja": "東ティモール", "en": "Timor-Leste"}, {"iso": "TG", "code": "+228", "zh": "多哥", "ja": "トーゴ", "en": "Togo"}, {"iso": "TK", "code": "+690", "zh": "托克劳", "ja": "トケラウ", "en": "Tokelau"}, {"iso": "TO", "code": "+676", "zh": "汤加", "ja": "トンガ", "en": "Tonga"}, {"iso": "TT", "code": "+1", "zh": "特立尼达和多巴哥", "ja": "トリニダード・トバゴ", "en": "Trinidad & Tobago"}, {"iso": "TN", "code": "+216", "zh": "突尼斯", "ja": "チュニジア", "en": "Tunisia"}, {"iso": "TM", "code": "+993", "zh": "土库曼斯坦", "ja": "トルクメニスタン", "en": "Turkmenistan"}, {"iso": "TC", "code": "+1", "zh": "特克斯和凯科斯群岛", "ja": "タークス・カイコス諸島", "en": "Turks & Caicos Islands"}, {"iso": "TV", "code": "+688", "zh": "图瓦卢", "ja": "ツバル", "en": "Tuvalu"}, {"iso": "TR", "code": "+90", "zh": "土耳其", "ja": "トルコ", "en": "Türkiye"}, {"iso": "VI", "code": "+1", "zh": "美属维尔京群岛", "ja": "米領ヴァージン諸島", "en": "U.S. Virgin Islands"}, {"iso": "UG", "code": "+256", "zh": "乌干达", "ja": "ウガンダ", "en": "Uganda"}, {"iso": "UA", "code": "+380", "zh": "乌克兰", "ja": "ウクライナ", "en": "Ukraine"}, {"iso": "AE", "code": "+971", "zh": "阿拉伯联合酋长国", "ja": "アラブ首長国連邦", "en": "United Arab Emirates"}, {"iso": "UY", "code": "+598", "zh": "乌拉圭", "ja": "ウルグアイ", "en": "Uruguay"}, {"iso": "UZ", "code": "+998", "zh": "乌兹别克斯坦", "ja": "ウズベキスタン", "en": "Uzbekistan"}, {"iso": "VU", "code": "+678", "zh": "瓦努阿图", "ja": "バヌアツ", "en": "Vanuatu"}, {"iso": "VA", "code": "+39", "zh": "梵蒂冈", "ja": "バチカン市国", "en": "Vatican City"}, {"iso": "VE", "code": "+58", "zh": "委内瑞拉", "ja": "ベネズエラ", "en": "Venezuela"}, {"iso": "VN", "code": "+84", "zh": "越南", "ja": "ベトナム", "en": "Vietnam"}, {"iso": "WF", "code": "+681", "zh": "瓦利斯和富图纳", "ja": "ウォリス・フツナ", "en": "Wallis & Futuna"}, {"iso": "EH", "code": "+212", "zh": "西撒哈拉", "ja": "西サハラ", "en": "Western Sahara"}, {"iso": "YE", "code": "+967", "zh": "也门", "ja": "イエメン", "en": "Yemen"}, {"iso": "ZM", "code": "+260", "zh": "赞比亚", "ja": "ザンビア", "en": "Zambia"}, {"iso": "ZW", "code": "+263", "zh": "津巴布韦", "ja": "ジンバブエ", "en": "Zimbabwe"}, {"iso": "AX", "code": "+358", "zh": "奥兰群岛", "ja": "オーランド諸島", "en": "Åland Islands"}];

    function renderCountryCodes(lang = readSiteLanguage()) {
      const select = document.getElementById("phoneCountryCode");
      if (!select) return;
      const current = select.value || "JP|+81";
      select.innerHTML = COUNTRY_CODES.map((item) => {
        const name = item[lang] || item.en;
        const value = `${item.iso}|${item.code}`;
        return `<option value="${value}">${item.code}　${name}</option>`;
      }).join("");
      select.value = COUNTRY_CODES.some((item) => `${item.iso}|${item.code}` === current) ? current : "JP|+81";
    }

    const FORM_PLACEHOLDERS = {
      zh: {
        placeholderFullName:"用于会员中心显示",
        placeholderConfirmEmail:"再次输入邮箱",
        placeholderPhoneNumber:"例如：8012345678",
        placeholderVerificationCode:"6位验证码",
        placeholderPassword:"至少8个字符"
      },
      ja: {
        placeholderFullName:"会員ページに表示されます",
        placeholderConfirmEmail:"メールアドレスを再入力",
        placeholderPhoneNumber:"例：8012345678",
        placeholderVerificationCode:"6桁のコード",
        placeholderPassword:"8文字以上"
      },
      en: {
        placeholderFullName:"Displayed in your member account",
        placeholderConfirmEmail:"Enter your email address again",
        placeholderPhoneNumber:"Example: 8012345678",
        placeholderVerificationCode:"6-digit code",
        placeholderPassword:"At least 8 characters"
      }
    };

    function translateLiteral(text, lang = readSiteLanguage()) {
      const key = String(text || "").trim();
      if (!key) return text;
      if (lang === "zh") return key;
      return (TEXT_I18N[lang] && TEXT_I18N[lang][key]) || key;
    }

    function setLanguage(lang, refreshSession = false) {
      lang = ['zh', 'ja', 'en'].includes(lang) ? lang : 'zh';
      writeSiteLanguage(lang);
      const pack = I18N[lang] || I18N.zh;
      document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
      if (pack.pageTitle) document.title = pack.pageTitle;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription && pack.metaDescription) metaDescription.setAttribute('content', pack.metaDescription);

      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (pack[key]) el.textContent = pack[key];
      });
      document.querySelectorAll("[data-i18n-alt]").forEach(el => {
        const key = el.getAttribute("data-i18n-alt");
        if (pack[key]) el.setAttribute("alt", pack[key]);
      });
      document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.getAttribute("data-i18n-placeholder");
        const placeholderPack = FORM_PLACEHOLDERS[lang] || FORM_PLACEHOLDERS.zh;
        if (placeholderPack[key]) el.setAttribute("placeholder", placeholderPack[key]);
      });
      renderCountryCodes(lang);

      document.querySelectorAll('.lang-select').forEach(select => { select.value = lang; });
      writeSiteLanguage(lang);
      if (typeof setMode === "function") setMode(mode, true);
      const profileForm = document.getElementById("memberProfileForm");
      const profileUpdated = document.getElementById("profileUpdatedAt");
      if (profileForm && profileUpdated && profileForm.dataset.updatedAt) {
        profileUpdated.textContent = `${pack.lastUpdatedLabel || ""}${formatMemberDate(profileForm.dataset.updatedAt, true)}`;
      }
      if (!authRequestPending && !authCodePending && window.turnstile && typeof turnstileWidgetId !== "undefined" && turnstileWidgetId !== null) {
        try { window.turnstile.remove(turnstileWidgetId); } catch (e) {}
        turnstileWidgetId = null;
        turnstileWidgetSize = "";
        turnstileToken = '';
        if (document.getElementById('authModal')?.classList.contains('active') && typeof ensureTurnstileWidget === 'function') ensureTurnstileWidget().catch(() => {});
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
      // Translate the cached account only: fetching here would discard unsaved edits.
      if (typeof renderAccountSummary === 'function') renderAccountSummary();
      const profileMessage = document.getElementById('profileFormMsg');
      if (profileMessage?.dataset.message) profileMessage.textContent = translateLiteral(profileMessage.dataset.message);
      if (profileMessage?.dataset.messageKey) profileMessage.textContent = memberText(profileMessage.dataset.messageKey);
      if (typeof refreshProfileActions === 'function') refreshProfileActions();
      if (typeof refreshSessionMessage === 'function') refreshSessionMessage();
      if (typeof refreshCodeCountdown === 'function') refreshCodeCountdown();

    }

    let mode = "login";
    let TURNSTILE_CONFIG_LOADED = false;
    let turnstileConfigPromise = null;
    let TURNSTILE_ENABLED = false;
    let TURNSTILE_SITE_KEY = "";
    let turnstileWidgetId = null;
    let turnstileWidgetSize = "";
    let turnstileToken = "";
    let turnstileScriptPromise = null;
    let authRequestPending = false;

    function memberText(key) {
      const lang = readSiteLanguage();
      return (I18N[lang] && I18N[lang][key]) || (I18N.zh && I18N.zh[key]) || key;
    }

    function openAuth(nextMode) {
      setMode(nextMode || "login");
      renderCountryCodes(readSiteLanguage());
      activateAuthDialog();
      setTimeout(() => renderCountryCodes(readSiteLanguage()), 0);
      if (typeof ensureTurnstileWidget === "function") ensureTurnstileWidget().catch(() => showMsg("安全验证未完成，请重试。"));
    }
    function closeAuth() {
      deactivateAuthDialog();
      showMsg("");
      if (typeof resetTurnstile === "function") resetTurnstile();
    }
    function setMode(nextMode, quiet = false) {
      if (!quiet && (authRequestPending || authCodePending)) return;
      mode = ["login", "register", "reset"].includes(nextMode) ? nextMode : "login";
      const isRegister = mode === "register";
      const isReset = mode === "reset";
      document.getElementById('loginTab').setAttribute('aria-pressed', String(mode === 'login'));
      document.getElementById('registerTab').setAttribute('aria-pressed', String(isRegister));
      document.getElementById("loginTab").classList.toggle("active", mode === "login");
      document.getElementById("registerTab").classList.toggle("active", isRegister);
      document.getElementById("nameLabel").classList.toggle("hidden", !isRegister);
      document.getElementById("emailConfirmLabel").classList.toggle("hidden", !isRegister);
      document.getElementById("phoneGroup").classList.toggle("hidden", !isRegister);
      document.getElementById("verificationLabel").classList.toggle("hidden", !(isRegister || isReset));
      document.getElementById("forgotPasswordBtn").classList.toggle("hidden", mode !== "login");
      document.getElementById("backToLoginBtn").classList.toggle("hidden", !isReset);
      document.getElementById("phoneCountryCode").disabled = !isRegister || authRequestPending || authCodePending;
      const required = { fullName: isRegister, emailConfirm: isRegister, phoneNumber: isRegister, verificationCode: isRegister || isReset };
      Object.entries(required).forEach(([id, value]) => { const field = document.getElementById(id); if (field) { field.required = value; field.disabled = !value; } });
      document.getElementById("authTitle").textContent = memberText(isRegister ? "registerTitle" : (isReset ? "resetTitle" : "loginTitle"));
      document.getElementById("submitBtn").textContent = memberText(isRegister ? "submitRegister" : (isReset ? "submitReset" : "submitLogin"));
      document.getElementById("passwordLabelText").textContent = memberText(isReset ? "newPasswordLabel" : "passwordLabel");
      document.getElementById("verificationLabelText").textContent = memberText(isReset ? "resetVerificationLabel" : "verificationLabel");
      document.getElementById("password").autocomplete = isRegister || isReset ? "new-password" : "current-password";
      const sendCodeBtn = document.getElementById("sendCodeBtn");
      if (sendCodeBtn && (typeof verificationCountdown === "undefined" || verificationCountdown <= 0)) sendCodeBtn.textContent = memberText(isReset ? "sendResetCode" : "sendCode");
      renderCountryCodes(readSiteLanguage());
      if (!authRequestPending && !authCodePending && typeof resetTurnstile === "function") resetTurnstile();
      if (!quiet) { showMsg(''); if (document.getElementById('authModal').classList.contains('active')) document.getElementById(isRegister ? 'fullName' : 'email').focus(); }
    }
    function showMsg(text, ok=false) {
      const el = document.getElementById("authMsg");
      el.dataset.message = text || '';
      el.textContent = translateLiteral(text);
      el.className = "msg" + (text ? (ok ? " ok" : " error") : "");
    }

    let verificationCountdownTimer = null;
    let verificationCountdown = 0;
    let verificationResendAt = 0;

    async function apiRequest(path, options = {}, timeoutMs = 15000) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const response = await fetch(path, {
          ...options,
          credentials: "include",
          cache: "no-store",
          headers: { "Content-Type": "application/json", "X-Requested-With": "fetch", ...(options.headers || {}) },
          signal: options.signal || controller.signal
        }).catch(error => {
          if (error?.name === 'AbortError') throw error;
          throw new Error('网络连接失败，请检查网络后重试。');
        });
        const contentType = response.headers.get("Content-Type") || "";
        if (!contentType.toLowerCase().includes("application/json")) throw new Error("服务器返回了无效响应。");
        let data;
        try { data = await response.json(); } catch (e) { throw new Error("服务器返回了无效响应。"); }
        if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("服务器返回了无效响应。");
        if (!response.ok) { const error = new Error(data.error || "请求失败。"); error.status = response.status; error.code = data.code || ""; throw error; }
        return data;
      } catch (error) {
        if (error && error.name === "AbortError") throw new Error("请求超时，请稍后重试。");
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
      const container = document.getElementById("turnstileContainer");
      if (!container || !TURNSTILE_ENABLED) {
        if (container) container.classList.add("hidden");
        return;
      }
      container.classList.remove("hidden");
      await loadTurnstileScript();
      if (!window.turnstile) throw new Error("安全验证未完成，请重试。");
      const widgetSize = container.clientWidth >= 300 ? "flexible" : "compact";
      if (turnstileWidgetId !== null && turnstileWidgetSize !== widgetSize) {
        try { window.turnstile.remove(turnstileWidgetId); } catch (e) {}
        turnstileWidgetId = null;
        turnstileWidgetSize = "";
        turnstileToken = "";
      }
      if (turnstileWidgetId === null) {
        const lang = readSiteLanguage();
        turnstileWidgetId = window.turnstile.render(container, {
          sitekey: TURNSTILE_SITE_KEY,
          size: widgetSize,
          action: "auth",
          theme: "light",
          language: lang === "zh" ? "zh-cn" : lang,
          callback: token => { turnstileToken = token || ""; },
          "expired-callback": () => { turnstileToken = ""; },
          "error-callback": () => { turnstileToken = ""; }
        });
        turnstileWidgetSize = widgetSize;
      }
    }

    function resetTurnstile() {
      turnstileToken = "";
      if (window.turnstile && turnstileWidgetId !== null) {
        try { window.turnstile.reset(turnstileWidgetId); } catch (e) {}
      }
    }

    async function securityToken() {
      await ensureTurnstileWidget();
      if (TURNSTILE_ENABLED && !turnstileToken) {
        showMsg("安全验证未完成，请重试。");
        return null;
      }
      return turnstileToken;
    }

    function getSelectedPhoneCountry() {
      const raw = document.getElementById("phoneCountryCode")?.value || "JP|+81";
      const [iso, code] = raw.split("|");
      return { iso, code };
    }

    function refreshCodeCountdown() {
      const btn = document.getElementById('sendCodeBtn');
      verificationCountdown = Math.max(0, Math.ceil((verificationResendAt - Date.now()) / 1000));
      if (verificationCountdown > 0) btn.textContent = `${memberText('resendCode')} (${verificationCountdown}s)`;
      else {
        clearInterval(verificationCountdownTimer);
        btn.textContent = memberText(verificationResendAt ? 'resendCode' : mode === 'reset' ? 'sendResetCode' : 'sendCode');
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
      const requestEpoch = memberSessionEpoch;
      const email = document.getElementById("email").value.trim().toLowerCase();
      const emailConfirm = document.getElementById("emailConfirm").value.trim().toLowerCase();

      if (!email) return showMsg("请先输入邮箱。");
      if (!document.getElementById("email").checkValidity()) return showMsg("请输入有效邮箱地址。");
      if (mode === "register" && emailConfirm && email !== emailConfirm) return showMsg("两次输入的邮箱不一致。");
      const btn = document.getElementById("sendCodeBtn");
      if (!btn || btn.disabled) return;
      btn.disabled = true;
      authCodePending = true;
      refreshAuthBusy();

      try {
        const token = await securityToken();
        if (token === null) return;
        const resetMode = requestMode === "reset";
        await apiRequest(resetMode ? "/api/auth/send-reset-code" : "/api/auth/send-code", {
          method: "POST",
          body: JSON.stringify({ email, lang: readSiteLanguage(), turnstileToken: token })
        });
        if (requestEpoch === memberSessionEpoch) showMsg(resetMode ? "如果该邮箱已注册，您将收到重置验证码。" : "请查收注册验证码。如果该邮箱已注册，请直接登录或重置密码。", true);
        setCodeButtonCountdown(60);
      } catch (err) {
        if (requestEpoch === memberSessionEpoch) showMsg(err.message || "验证码发送失败。");
      } finally {
        authCodePending = false;
        refreshAuthBusy();
        resetTurnstile();
        if (verificationCountdown <= 0) {
          btn.disabled = false;
          btn.textContent = memberText(mode === "reset" ? "sendResetCode" : "sendCode");
        }
      }
    }

    async function submitAuth(e) {
      e.preventDefault();
      if (authRequestPending || authCodePending) return;
      const requestMode = mode;
      const requestEpoch = memberSessionEpoch;
      if (!document.getElementById('memberAuthForm').reportValidity()) return;
      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim().toLowerCase();
      const emailConfirm = document.getElementById("emailConfirm").value.trim().toLowerCase();
      const password = document.getElementById("password").value;
      const verificationCode = document.getElementById("verificationCode").value.trim();
      const phone = getSelectedPhoneCountry();
      const phoneNumber = document.getElementById("phoneNumber").value.trim();
      const submitBtn = document.getElementById("submitBtn");
      authRequestPending = true;
      refreshAuthBusy();
      if (submitBtn) submitBtn.disabled = true;

      try {
        const token = await securityToken();
        if (token === null) return;
        if (requestMode === "register") {
          if (!fullName || !email || !emailConfirm || !phoneNumber || !verificationCode || !password) {
            return showMsg("请填写姓名、邮箱、确认邮箱、电话、验证码和密码。");
          }
          if (email !== emailConfirm) return showMsg("两次输入的邮箱不一致。");

          const result = await apiRequest("/api/auth/register", {
            method: "POST",
            body: JSON.stringify({
              fullName,
              email,
              emailConfirm,
              password,
              verificationCode,
              phoneCountryIso: phone.iso,
              phoneCountryCode: phone.code,
              phoneNumber,
              turnstileToken: token
            })
          });
          if (requestEpoch !== memberSessionEpoch) return;
          showMsg("注册成功，正在进入会员中心。", true);
          closeAuth();
          publishAuthEvent('login');
          await renderSession();
        } else if (requestMode === "reset") {
          if (!email || !verificationCode || !password) return showMsg("请输入邮箱、验证码和新密码。");
          await apiRequest("/api/auth/reset-password", {
            method: "POST",
            body: JSON.stringify({ email, verificationCode, password, turnstileToken: token })
          });
          if (requestEpoch !== memberSessionEpoch) return;
          showMsg("密码已更新，请重新登录。", true);
          document.getElementById("verificationCode").value = "";
          document.getElementById("password").value = "";
          clearMemberSession({ preserveDraft: true });
          publishAuthEvent('reset');
          setMode('login', true);
          showMsg('密码已更新，请重新登录。', true);
        } else {
          if (!email || !password) return showMsg("请输入邮箱和密码。");
          const result = await apiRequest("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({ email, password, turnstileToken: token })
          });
          if (requestEpoch !== memberSessionEpoch) return;
          showMsg("登录成功。", true);
          closeAuth();
          publishAuthEvent('login');
          await renderSession();
        }
      } catch (err) {
        if (requestEpoch === memberSessionEpoch) showMsg(err.message || "操作失败。");
      } finally {
        authRequestPending = false;
        refreshAuthBusy();
        if (submitBtn) submitBtn.disabled = false;
        resetTurnstile();
      }
    }

    const MEMBER_PROFILE_FIELD_IDS = {
      displayName: "mpDisplayName",
      nameEn: "mpNameEn",
      nationality: "mpNationality",
      residenceCountry: "mpResidenceCountry",
      occupation: "mpOccupation",
      nobleTitleStatus: "mpNobleTitleStatus",
      honoursRecordStatus: "mpHonoursRecordStatus",
      biography: "mpBiography"
    };
    const MEMBER_PROFILE_MAX_LENGTHS = {
      mpDisplayName: 160,
      mpNameEn: 160,
      mpNationality: 120,
      mpResidenceCountry: 120,
      mpOccupation: 160,
      mpBiography: 350
    };
    Object.entries(MEMBER_PROFILE_MAX_LENGTHS).forEach(([id, maxLength]) => {
      const field = document.getElementById(id);
      if (field) field.maxLength = maxLength;
    });

    let profileLoaded = false;
    let profileSavePending = false;
    let profileRequestId = 0;
    let profileBaseline = null;
    let suspendedDraft = null;
    let unloadWarningAttached = false;

    function setProfileMsg(text, ok = false, messageKey = '') {
      const el = document.getElementById('profileFormMsg');
      if (!el) return;
      el.dataset.message = messageKey ? '' : (text || '');
      el.dataset.messageKey = messageKey;
      el.textContent = messageKey ? memberText(messageKey) : (text ? translateLiteral(text) : '');
      el.className = 'msg' + (el.textContent ? (ok ? ' ok' : ' error') : '');
      if (el.textContent) el.scrollIntoView({ block: 'nearest' });
    }

    function updateBioCount() {
      const bio = document.getElementById('mpBiography');
      const counter = document.getElementById('profileBioCount');
      if (bio && counter) counter.textContent = `${bio.value.length} / 350`;
    }

    function memberProfileExists(profile = {}) {
      return Boolean(profile && (profile.updatedAt || Object.keys(MEMBER_PROFILE_FIELD_IDS).some(key => profile[key])));
    }

    function collectMemberProfileForm() {
      const data = {};
      Object.entries(MEMBER_PROFILE_FIELD_IDS).forEach(([key, id]) => {
        data[key] = document.getElementById(id)?.value.trim() || '';
      });
      data.expectedUpdatedAt = document.getElementById('memberProfileForm').dataset.updatedAt || '';
      return data;
    }

    function hasUnsavedProfile() {
      if (!profileBaseline || !window.__JIA_SESSION_USER) return false;
      const draft = collectMemberProfileForm();
      return Object.keys(MEMBER_PROFILE_FIELD_IDS).some(key => draft[key] !== (profileBaseline[key] || ''));
    }

    function warnBeforeLeaving(event) {
      if (!hasUnsavedProfile() && !profileSavePending && !suspendedDraft) return;
      event.preventDefault();
      event.returnValue = '';
    }

    function refreshProfileActions() {
      const form = document.getElementById('memberProfileForm');
      if (!form) return;
      const editing = form.dataset.editing === '1';
      const dirty = hasUnsavedProfile();
      const existing = memberProfileExists(window.__JIA_MEMBER_PROFILE?.profile || {});
      const lead = document.querySelector('[data-i18n="profileFormLead"]');
      const heading = document.querySelector('[data-i18n="profileFormTitle"]');
      if (lead) lead.textContent = memberText(existing ? 'savedLead' : 'profileFormLead');
      if (heading) heading.textContent = memberText(existing ? 'savedTitle' : 'profileFormTitle');
      const save = document.getElementById('profileSaveBtn');
      save.textContent = profileSavePending ? memberText('saving') : memberText(existing ? 'profileSaveChanges' : 'profileSaveButton');
      save.disabled = profileSavePending || !profileLoaded;
      document.getElementById('profileCancelBtn').classList.toggle('hidden', !editing || (!dirty && !existing));
      document.getElementById('profileCancelBtn').disabled = profileSavePending;
      document.getElementById('profileEditBtn').disabled = !profileLoaded || profileSavePending;
      const status = document.getElementById('profileDraftStatus');
      const text = dirty ? memberText('profileUnsaved') : '';
      if (status.textContent !== text) status.textContent = text;
      const warn = dirty || profileSavePending || Boolean(suspendedDraft);
      if (warn && !unloadWarningAttached) window.addEventListener('beforeunload', warnBeforeLeaving);
      if (!warn && unloadWarningAttached) window.removeEventListener('beforeunload', warnBeforeLeaving);
      unloadWarningAttached = warn;
    }

    function setMemberProfileEditing(editing) {
      Object.values(MEMBER_PROFILE_FIELD_IDS).forEach(id => { document.getElementById(id).disabled = !editing || profileSavePending; });
      document.querySelector('.member-profile-form')?.classList.toggle('profile-locked', !editing);
      document.getElementById('profileSaveBtn').classList.toggle('hidden', !editing);
      document.getElementById('profileEditBtn').classList.toggle('hidden', editing);
      document.getElementById('memberProfileForm').dataset.editing = editing ? '1' : '0';
      refreshProfileActions();
    }

    function enableMemberProfileEdit() {
      if (!profileLoaded || profileSavePending) return;
      setMemberProfileEditing(true);
      setProfileMsg('现在可以修改资料。', true);
      document.getElementById('mpDisplayName').focus();
    }

    function cancelMemberProfileEdit() {
      if (!profileLoaded || profileSavePending) return;
      if (hasUnsavedProfile() && !window.confirm(memberText('profileDiscard'))) return;
      fillMemberProfileForm(window.__JIA_MEMBER_PROFILE?.profile || {});
      setProfileMsg('');
      document.getElementById(memberProfileExists(window.__JIA_MEMBER_PROFILE?.profile) ? 'profileEditBtn' : 'mpDisplayName').focus();
    }

    function fillMemberProfileForm(profile = {}) {
      const safeProfile = { ...profile };
      window.__JIA_MEMBER_PROFILE = window.__JIA_SESSION_USER ? { userId: window.__JIA_SESSION_USER.id, profile: safeProfile } : null;
      Object.entries(MEMBER_PROFILE_FIELD_IDS).forEach(([key, id]) => {
        const value = typeof safeProfile[key] === 'string' ? safeProfile[key] : '';
        document.getElementById(id).value = value || (key === 'displayName' && !memberProfileExists(safeProfile) ? window.__JIA_SESSION_USER?.fullName || '' : '');
      });
      const form = document.getElementById('memberProfileForm');
      form.dataset.updatedAt = typeof safeProfile.updatedAt === 'string' ? safeProfile.updatedAt : '';
      profileBaseline = collectMemberProfileForm();
      updateBioCount();
      document.getElementById('profileUpdatedAt').textContent = safeProfile.updatedAt
        ? `${memberText('lastUpdatedLabel')}${formatMemberDate(safeProfile.updatedAt, true)}`
        : translateLiteral('尚未填写正式会员资料。');
      renderAccountSummary();
      setMemberProfileEditing(!memberProfileExists(safeProfile));
    }

    function rememberDraft() {
      if (!hasUnsavedProfile()) return;
      suspendedDraft = { userId: window.__JIA_SESSION_USER.id, values: collectMemberProfileForm() };
    }

    function restoreDraft(userId) {
      if (!suspendedDraft) return;
      const draft = suspendedDraft;
      suspendedDraft = null;
      if (draft.userId !== userId) { refreshProfileActions(); return; }
      const currentVersion = document.getElementById('memberProfileForm').dataset.updatedAt || '';
      Object.entries(MEMBER_PROFILE_FIELD_IDS).forEach(([key, id]) => { document.getElementById(id).value = draft.values[key] || ''; });
      document.getElementById('memberProfileForm').dataset.updatedAt = draft.values.expectedUpdatedAt || '';
      setMemberProfileEditing(true);
      updateBioCount();
      const conflict = currentVersion !== (draft.values.expectedUpdatedAt || '');
      document.getElementById('profileReloadBtn').classList.toggle('hidden', !conflict);
      setProfileMsg('', !conflict, conflict ? 'draftConflict' : 'draftRestored');
    }

    function validateProfileResponse(profile, requireSaved = false) {
      if (!profile || typeof profile !== 'object' || Array.isArray(profile)) throw new Error('服务器返回了无效响应。');
      for (const key of [...Object.keys(MEMBER_PROFILE_FIELD_IDS), 'updatedAt']) {
        if (profile[key] !== undefined && typeof profile[key] !== 'string') throw new Error('服务器返回了无效响应。');
      }
      if (requireSaved && (!profile.updatedAt || Object.keys(MEMBER_PROFILE_FIELD_IDS).some(key => !profile[key]))) {
        throw new Error('服务器返回了无效响应。');
      }
      return profile;
    }

    async function loadMemberProfile(options = {}) {
      const form = document.getElementById('memberProfileForm');
      const userId = window.__JIA_SESSION_USER?.id;
      if (!form || !userId || profileSavePending) return;
      if (hasUnsavedProfile() && !window.confirm(memberText('profileReloadDiscard'))) return;
      const requestId = ++profileRequestId;
      const epoch = memberSessionEpoch;
      profileLoaded = false;
      setMemberProfileEditing(false);
      document.getElementById('profileReloadBtn').classList.add('hidden');
      form.setAttribute('aria-busy', 'true');
      setProfileMsg('正在读取资料…', true);
      try {
        const data = await apiRequest('/api/member/profile', { method: 'GET' });
        if (requestId !== profileRequestId || epoch !== memberSessionEpoch || userId !== window.__JIA_SESSION_USER?.id) return;
        const profile = validateProfileResponse(data.profile);
        profileLoaded = true;
        fillMemberProfileForm(profile);
        setProfileMsg('');
        restoreDraft(userId);
      } catch (err) {
        if (requestId !== profileRequestId || epoch !== memberSessionEpoch) return;
        if (err.status === 401) { expireMemberSession(); return; }
        document.getElementById('profileReloadBtn').classList.remove('hidden');
        setProfileMsg(err.message || '读取失败。');
      } finally {
        if (requestId === profileRequestId && epoch === memberSessionEpoch) {
          form.setAttribute('aria-busy', 'false');
          refreshProfileActions();
        }
      }
    }

    async function saveMemberProfile(e) {
      e.preventDefault();
      const form = document.getElementById('memberProfileForm');
      if (!profileLoaded || profileSavePending || !window.__JIA_SESSION_USER || form.dataset.editing !== '1') return;
      if (!form.reportValidity()) return;
      const data = collectMemberProfileForm();
      if (Object.keys(MEMBER_PROFILE_FIELD_IDS).some(key => !data[key])) return setProfileMsg('请完整填写正式会员资料。');
      if (data.biography.length > 350) return setProfileMsg('个人简介不能超过350个字符。');
      const userId = window.__JIA_SESSION_USER.id;
      const epoch = memberSessionEpoch;
      profileSavePending = true;
      form.setAttribute('aria-busy', 'true');
      setMemberProfileEditing(true);
      setProfileMsg('正在保存资料…', true);
      try {
        const result = await apiRequest('/api/member/profile', { method: 'POST', body: JSON.stringify(data) });
        if (epoch !== memberSessionEpoch || userId !== window.__JIA_SESSION_USER?.id) return;
        const profile = validateProfileResponse(result.profile, true);
        suspendedDraft = null;
        window.__JIA_SESSION_USER.memberStatus = result.memberStatus || '正式会员';
        fillMemberProfileForm(profile);
        setMemberProfileEditing(false);
        setProfileMsg('资料已保存，账户状态为“正式会员”。', true);
        document.getElementById('profileEditBtn').focus();
      } catch (err) {
        if (epoch !== memberSessionEpoch || userId !== window.__JIA_SESSION_USER?.id) return;
        if (err.status === 401) { expireMemberSession(); return; }
        if (err.status === 409) {
          document.getElementById('profileReloadBtn').classList.remove('hidden');
          setProfileMsg('资料已在其他页面更新。请先复制保留本页填写的内容，再重新读取资料后修改。');
        } else setProfileMsg(err.message || '保存失败。');
      } finally {
        if (epoch === memberSessionEpoch) {
          profileSavePending = false;
          form.setAttribute('aria-busy', 'false');
          setMemberProfileEditing(form.dataset.editing === '1');
          if (form.dataset.editing === '0' && profileLoaded) document.getElementById('profileEditBtn').focus();
        }
      }
    }

    function renderAccountSummary() {
      const user = window.__JIA_SESSION_USER;
      if (!user) return;
        const nameEl = document.getElementById("profileName");
        const emailEl = document.getElementById("profileEmail");
        const roleEl = document.getElementById("profileRole");
        const statusEl = document.getElementById("profileStatus");
        const dateEl = document.getElementById("profileDate");
        const memberProfile = window.__JIA_MEMBER_PROFILE;
        const displayName = memberProfile?.userId === user.id ? memberProfile.profile.displayName : '';
        if (nameEl) nameEl.textContent = displayName || user.fullName || memberText('memberNameLabel');
        if (emailEl) emailEl.textContent = user.email || "";
        if (roleEl) {
          const roleCode = String(user.role || "").trim().toLowerCase();
          roleEl.textContent = roleCode === "admin"
            ? memberText("roleAdmin")
            : roleCode === "member"
              ? memberText("roleMember")
              : translateLiteral(user.role || "普通会员");
        }
        if (statusEl) statusEl.textContent = translateLiteral(user.memberStatus || "待完善资料");
        if (dateEl) dateEl.textContent = formatMemberDate(user.createdAt);
    }

    let sessionRequestId = 0;
    let memberSessionEpoch = 0;
    let logoutPending = false;
    let sessionLastChecked = 0;
    let sessionMessageKey = '';
    let sessionMessageError = false;
    let sessionRetryAction = null;

    function refreshSessionMessage() {
      const box = document.getElementById('sessionMsg');
      box.replaceChildren();
      box.className = 'wrap msg' + (sessionMessageKey ? (sessionMessageError ? ' error' : ' ok') : '');
      if (!sessionMessageKey) return;
      box.append(document.createTextNode(memberText(sessionMessageKey)));
      if (sessionRetryAction) {
        const retry = document.createElement('button');
        retry.type = 'button'; retry.className = 'text-action'; retry.textContent = memberText('retry');
        retry.addEventListener('click', sessionRetryAction);
        box.append(retry);
      }
    }

    function showSessionNotice(key = '', error = false, retry = null) {
      sessionMessageKey = key; sessionMessageError = error; sessionRetryAction = retry;
      refreshSessionMessage();
    }

    function showSessionError(error) {
      showSessionNotice(error ? 'sessionUnavailable' : '', Boolean(error), error ? () => renderSession() : null);
    }

    function updateSessionControls(user) {
      ['loginTop', 'registerTop', 'mobileLoginTop', 'mobileRegisterTop'].forEach(id => document.getElementById(id)?.classList.toggle('hidden', Boolean(user)));
      ['memberTop', 'logoutTop', 'mobileMemberTop', 'mobileLogoutTop'].forEach(id => document.getElementById(id)?.classList.toggle('hidden', !user));
      document.getElementById('memberLoggedOut').classList.toggle('hidden', Boolean(user));
      document.getElementById('memberLoggedIn').classList.toggle('hidden', !user);
    }

    function clearMemberSession({ preserveDraft = false, clearAuth = false } = {}) {
      if (preserveDraft) rememberDraft(); else suspendedDraft = null;
      memberSessionEpoch += 1;
      sessionRequestId += 1;
      profileRequestId += 1;
      profileLoaded = false;
      profileSavePending = false;
      profileBaseline = null;
      window.__JIA_SESSION_USER = null;
      window.__JIA_MEMBER_PROFILE = null;
      Object.values(MEMBER_PROFILE_FIELD_IDS).forEach(id => { document.getElementById(id).value = ''; });
      ['profileName', 'profileEmail', 'profileRole', 'profileStatus', 'profileDate', 'profileUpdatedAt'].forEach(id => { document.getElementById(id).textContent = ''; });
      const form = document.getElementById('memberProfileForm');
      form.dataset.updatedAt = '';
      form.setAttribute('aria-busy', 'false');
      setProfileMsg('');
      updateBioCount();
      setMemberProfileEditing(false);
      document.getElementById('profileReloadBtn').classList.add('hidden');
      updateSessionControls(null);
      if (clearAuth) {
        closeAuth();
        ['fullName', 'email', 'emailConfirm', 'phoneNumber', 'password', 'verificationCode'].forEach(id => { document.getElementById(id).value = ''; });
      }
    }

    function expireMemberSession() {
      clearMemberSession({ preserveDraft: true });
      showSessionNotice(suspendedDraft ? 'sessionDraftExpired' : 'sessionExpired', true);
      openAuth('login');
    }

    function publishAuthEvent(type) {
      try { localStorage.setItem('jia_auth_event', JSON.stringify({ type, nonce: `${Date.now()}-${Math.random()}` })); } catch (_) {}
    }

    async function logout() {
      if (logoutPending) return;
      if (profileSavePending) { showSessionNotice('profileSavingLeave', true); return; }
      if (hasUnsavedProfile() && !window.confirm(memberText('profileDiscard'))) return;
      logoutPending = true;
      document.querySelectorAll('[data-auth-logout]').forEach(el => { el.disabled = true; });
      try {
        await apiRequest('/api/auth/logout', { method: 'POST', body: JSON.stringify({}) });
        clearMemberSession({ clearAuth: true });
        publishAuthEvent('logout');
        showSessionNotice('sessionSignedOut');
        document.getElementById('memberLoggedOut').querySelector('button')?.focus();
      } catch (error) {
        showSessionNotice('logoutFailed', true, () => logout());
      } finally {
        logoutPending = false;
        document.querySelectorAll('[data-auth-logout]').forEach(el => { el.disabled = false; });
      }
    }

    async function renderSession() {
      const requestId = ++sessionRequestId;
      const priorUserId = window.__JIA_SESSION_USER?.id;
      if (!priorUserId) showSessionNotice('sessionChecking');
      let user;
      try {
        const data = await apiRequest('/api/auth/me', { method: 'GET' });
        user = data.user || null;
        if (user && (typeof user !== 'object' || Array.isArray(user) || !user.id)) throw new Error('服务器返回了无效响应。');
      } catch (error) {
        if (requestId === sessionRequestId) showSessionError(error);
        return;
      }
      if (requestId !== sessionRequestId) return;
      sessionLastChecked = Date.now();
      if (!user) {
        const hadDraft = hasUnsavedProfile() || Boolean(suspendedDraft);
        clearMemberSession({ preserveDraft: hadDraft });
        showSessionNotice(hadDraft ? 'sessionDraftExpired' : '');
        return;
      }
      if (priorUserId && priorUserId !== user.id) clearMemberSession();
      window.__JIA_SESSION_USER = user;
      if (suspendedDraft && suspendedDraft.userId !== user.id) suspendedDraft = null;
      updateSessionControls(user);
      showSessionNotice('');
      renderAccountSummary();
      // A routine session recheck must not replace active edits or the current profile.
      if (!profileLoaded) await loadMemberProfile();
      else refreshProfileActions();
    }

    document.getElementById('memberProfileForm').addEventListener('input', () => { updateBioCount(); refreshProfileActions(); });
    document.getElementById('memberProfileForm').addEventListener('change', refreshProfileActions);
    window.addEventListener('pagehide', () => {
      clearMemberSession({ preserveDraft: true, clearAuth: true });
      showSessionNotice('sessionChecking');
    });
    window.addEventListener('pageshow', event => {
      if (event.persisted) { refreshCodeCountdown(); renderSession(); }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && Date.now() - sessionLastChecked > 30000 && !authRequestPending && !logoutPending) renderSession();
    });
    window.addEventListener('storage', event => {
      if (event.key !== 'jia_auth_event' || !event.newValue) return;
      let change;
      try { change = JSON.parse(event.newValue); } catch (_) { return; }
      if (!['login', 'logout', 'reset'].includes(change?.type)) return;
      clearMemberSession({ preserveDraft: change.type === 'login', clearAuth: true });
      if (change.type === 'login') renderSession();
      else showSessionNotice(change.type === 'logout' ? 'sessionSignedOut' : 'sessionExpired', change.type !== 'logout');
    });

    function toggleMemberMobileNav(force) {
      const panel = document.getElementById("memberMobileNav");
      const button = document.getElementById("memberMenuToggle");
      if (!panel || !button) return;
      const open = typeof force === "boolean" ? force : !panel.classList.contains("open");
      panel.classList.toggle("open", open);
      panel.inert = !open;
      panel.setAttribute("aria-hidden", String(!open));
      button.setAttribute("aria-expanded", String(open));
      const labels = { zh: ['打开菜单', '关闭菜单'], ja: ['メニューを開く', 'メニューを閉じる'], en: ['Open menu', 'Close menu'] }[readSiteLanguage()];
      button.setAttribute('aria-label', labels[open ? 1 : 0]);
      button.textContent = open ? "×" : "☰";
    }
    document.querySelectorAll("#memberMobileNav a, #memberMobileNav button").forEach(control => control.addEventListener("click", () => toggleMemberMobileNav(false)));
    document.getElementById("authModal")?.addEventListener("click", event => { if (event.target.id === "authModal") closeAuth(); });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        toggleMemberMobileNav(false);
        closeAuth();
      }
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1080) toggleMemberMobileNav(false);
      if (document.getElementById("authModal")?.classList.contains("active") && window.turnstile && TURNSTILE_ENABLED) {
        ensureTurnstileWidget().catch(() => {});
      }
    });

    setLanguage(readSiteLanguage());
    renderSession();

// Static bindings keep inline handlers out of the page.
document.querySelectorAll('[data-change="setLanguage-this-value-true"]').forEach(el => el.addEventListener('change', function(event) { setLanguage(this.value, true); }));
document.querySelectorAll('[data-click="openAuth-login"]').forEach(el => el.addEventListener('click', function(event) { openAuth('login'); }));
document.querySelectorAll('[data-click="openAuth-register"]').forEach(el => el.addEventListener('click', function(event) { openAuth('register'); }));
document.querySelectorAll('[data-click="logout"]').forEach(el => el.addEventListener('click', function(event) { logout(); }));
document.querySelectorAll('[data-click="toggleMemberMobileNav"]').forEach(el => el.addEventListener('click', function(event) { toggleMemberMobileNav(); }));
document.querySelectorAll('[data-submit="saveMemberProfile-event"]').forEach(el => el.addEventListener('submit', function(event) { saveMemberProfile(event); }));
document.querySelectorAll('[data-input="updateBioCount"]').forEach(el => el.addEventListener('input', function(event) { updateBioCount(); }));
document.querySelectorAll('[data-click="enableMemberProfileEdit"]').forEach(el => el.addEventListener('click', function(event) { enableMemberProfileEdit(); }));
document.querySelectorAll('[data-click="loadMemberProfile"]').forEach(el => el.addEventListener('click', function(event) { loadMemberProfile(); }));
document.querySelectorAll('[data-click="cancelMemberProfileEdit"]').forEach(el => el.addEventListener('click', function(event) { cancelMemberProfileEdit(); }));
document.querySelectorAll('[data-click="closeAuth"]').forEach(el => el.addEventListener('click', function(event) { closeAuth(); }));
document.querySelectorAll('[data-click="setMode-login"]').forEach(el => el.addEventListener('click', function(event) { setMode('login'); }));
document.querySelectorAll('[data-click="setMode-register"]').forEach(el => el.addEventListener('click', function(event) { setMode('register'); }));
document.querySelectorAll('[data-click="setMode-reset"]').forEach(el => el.addEventListener('click', function(event) { setMode('reset'); }));
document.querySelectorAll('[data-submit="submitAuth-event"]').forEach(el => el.addEventListener('submit', function(event) { submitAuth(event); }));
document.querySelectorAll('[data-click="sendVerificationCode"]').forEach(el => el.addEventListener('click', function(event) { sendVerificationCode(); }));
