/* 共用：图标、顶栏、侧栏、卡片、存储、提示 */
(function () {
  var I = {
    menu: '<svg viewBox="0 0 24 24"><path d="M21 6H3V5h18v1zm0 5H3v1h18v-1zm0 6H3v1h18v-1z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20v-2z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"/></svg>',
    mic: '<svg viewBox="0 0 24 24"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12h-2z"/></svg>',
    home: '<svg viewBox="0 0 24 24"><path d="M4 10v10h6v-6h4v6h6V10l-8-6-8 6z"/></svg>',
    shorts: '<svg viewBox="0 0 24 24"><path d="M17.8 4.5c-.4-.5-1-.6-1.6-.3l-8.7 5c-.9.5-1.4 1.4-1.4 2.4v.8c0 1 .5 1.9 1.4 2.4l8.7 5c.6.3 1.2.2 1.6-.3.3-.4.5-.9.5-1.4V5.9c0-.5-.2-1-.5-1.4zM10 15.5v-7l5.5 3.5-5.5 3.5z"/></svg>',
    subs: '<svg viewBox="0 0 24 24"><path d="M10 18v-6l5 3-5 3zm9-15H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H5V5h14v14z"/></svg>',
    history: '<svg viewBox="0 0 24 24"><path d="M13 3a9 9 0 0 0-9 9H1l4 4 4-4H6a7 7 0 1 1 2.1 5l-1.4 1.4A9 9 0 1 0 13 3zm-1 5v5l4.3 2.5.7-1.2-3.5-2.1V8H12z"/></svg>',
    you: '<svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z"/></svg>',
    like: '<svg viewBox="0 0 24 24"><path d="M1 21h4V9H1v12zm22-11a2 2 0 0 0-2-2h-6.3l1-4.6v-.3c0-.4-.2-.7-.4-1L14.2 1 7.6 7.6A2 2 0 0 0 7 9v10a2 2 0 0 0 2 2h9a2 2 0 0 0 2-1.6l2.9-6.1c.1-.2.1-.4.1-.6v-3z"/></svg>',
    share: '<svg viewBox="0 0 24 24"><path d="M18 16.1c-.8 0-1.5.3-2 .8l-8.1-4.7c.1-.2.1-.4.1-.6s0-.4-.1-.6L16 6.3c.5.5 1.2.8 2 .8a2.8 2.8 0 1 0-2.8-2.8c0 .2 0 .4.1.6L7.2 9.6a2.8 2.8 0 1 0 0 4.8l8.1 4.7c-.1.2-.1.4-.1.6a2.8 2.8 0 1 0 2.8-2.8z"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="M9.4 16.6 4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0 4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>',
    bell: '<svg viewBox="0 0 24 24"><path d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2zm6-6v-5a6 6 0 0 0-5-5.9V4a1 1 0 1 0-2 0v1.1A6 6 0 0 0 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M19 11h-6V5h-2v6H5v2h6v6h2v-6h6v-2z"/></svg>',
    music: '<svg viewBox="0 0 24 24"><path d="M12 3v10.6A4 4 0 1 0 14 17V7h4V3h-6z"/></svg>',
    game: '<svg viewBox="0 0 24 24"><path d="M21 6H3a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h4l2-2h6l2 2h4a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zM8 13H6v2H5v-2H3v-1h2V9h1v3h2v1zm7 1.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm2-3a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>',
    sport: '<svg viewBox="0 0 24 24"><path d="M7 4h10v2h3v5a5 5 0 0 1-4 4.9V18h3v2H5v-2h3v-2.1A5 5 0 0 1 4 11V6h3V4zm0 4H6v3a3 3 0 0 0 1 2.2V8zm10 0v5.2A3 3 0 0 0 18 11V8h-1z"/></svg>',
    likeList: '<svg viewBox="0 0 24 24"><path d="M1 21h4V9H1v12zm22-11a2 2 0 0 0-2-2h-6.3l1-4.6v-.3c0-.4-.2-.7-.4-1L14.2 1 7.6 7.6A2 2 0 0 0 7 9v10a2 2 0 0 0 2 2h9a2 2 0 0 0 2-1.6l2.9-6.1c.1-.2.1-.4.1-.6v-3z"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4z"/></svg>'
  };

  var CFG = { channel: 'LC', handle: '@legspcpd' };

  function qs(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtBytes(n) {
    if (n >= 1073741824) return (n / 1073741824).toFixed(2) + ' GB';
    if (n >= 1048576) return (n / 1048576).toFixed(1) + ' MB';
    return Math.round(n / 1024) + ' KB';
  }
  function store(key, val) {
    if (val === undefined) {
      try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
    }
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function toast(msg) {
    var el = qs('#toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  var cache = null;
  function videos() {
    if (!cache) cache = fetch('videos.json').then(function (r) { return r.json(); });
    return cache;
  }
  function param(name) {
    return new URLSearchParams(location.search).get(name) || '';
  }

  function searchForm(id) {
    return '<form class="search-form" action="search.html" method="get">' +
      '<input name="q" type="search" placeholder="搜索" aria-label="搜索" autocomplete="off"' +
      (id ? ' id="' + id + '"' : '') + '>' +
      '<button aria-label="搜索" type="submit">' + I.search + '</button></form>';
  }

  function topbar(back) {
    return '<header class="topbar">' +
      '<div class="tb-left">' +
      (back
        ? '<a class="icon-btn" href="' + back + '" aria-label="返回">' + I.back + '</a>'
        : '<button class="icon-btn" id="menuBtn" aria-label="菜单">' + I.menu + '</button>') +
      '<a class="logo" href="index.html" aria-label="LC 首页"><img src="assets/logo.png" alt="LC"></a>' +
      '</div>' +
      '<div class="tb-search">' + searchForm() + '<button class="mic" id="micBtn" aria-label="语音搜索">' + I.mic + '</button></div>' +
      '<div class="tb-right">' +
      '<button class="icon-btn mobile-search-btn" id="mSearchBtn" aria-label="搜索">' + I.search + '</button>' +
      '<button class="icon-btn" id="createBtn" aria-label="创建">' + I.plus + '</button>' +
      '<button class="icon-btn" id="bellBtn" aria-label="通知">' + I.bell + '</button>' +
      '<button class="avatar" id="avatarBtn" aria-label="账户">L</button>' +
      '</div>' +
      '<div class="search-overlay" id="searchOverlay">' + searchForm('mobileQ') +
      '<button class="icon-btn" id="closeSearch" aria-label="关闭">' + I.close + '</button></div>' +
      '</header>';
  }

  var SIDE = [
    { key: 'home', icon: 'home', label: '首页', href: 'index.html' },
    { key: 'shorts', icon: 'shorts', label: 'Shorts', href: 'shorts.html' },
    { key: 'subs', icon: 'subs', label: '订阅内容', href: 'subscriptions.html' },
    { sep: true },
    { head: '你' },
    { key: 'history', icon: 'history', label: '历史记录', href: 'history.html' },
    { key: 'liked', icon: 'likeList', label: '喜欢的视频', href: 'liked.html' },
    { key: 'channel', icon: 'you', label: '你的频道', href: 'channel.html' },
    { sep: true },
    { head: '探索' },
    { key: 'music', icon: 'music', label: '音乐', href: 'index.html?cat=音乐' },
    { key: 'game', icon: 'game', label: '游戏', href: 'index.html?cat=游戏' },
    { key: 'sport', icon: 'sport', label: '体育', href: 'index.html?cat=体育' },
    { sep: true },
    { note: '分片存储 · 静态部署' }
  ];

  function sidebar(active) {
    var html = '<aside class="sidebar" id="sidebar"><nav class="side">';
    SIDE.forEach(function (it) {
      if (it.sep) { html += '<hr>'; return; }
      if (it.head) { html += '<div class="side-head">' + it.head + '</div>'; return; }
      if (it.note) { html += '<div class="side-note">' + it.note + '</div>'; return; }
      html += '<a class="side-item' + (it.key === active ? ' on' : '') + '" href="' + it.href + '">' +
        I[it.icon] + '<span class="txt">' + it.label + '</span></a>';
    });
    return html + '</nav></aside>';
  }

  function chrome(active, back) {
    var top = qs('#top');
    if (top) top.innerHTML = topbar(back);
    var side = qs('#side');
    if (side) side.innerHTML = sidebar(active);

    var backdrop = qs('#backdrop');
    var sidebarEl = qs('#sidebar');
    var menuBtn = qs('#menuBtn');
    if (menuBtn && sidebarEl) {
      menuBtn.addEventListener('click', function () {
        if (window.innerWidth > 1100) {
          // 宽屏：折叠/展开侧栏
          var collapsed = sidebarEl.classList.toggle('collapsed');
          try { localStorage.setItem('lc_side_collapsed', collapsed ? '1' : '0'); } catch (e) {}
          return;
        }
        sidebarEl.classList.toggle('drawer-open');
        if (backdrop) backdrop.classList.toggle('show');
      });
      if (window.innerWidth > 1100) {
        try {
          if (localStorage.getItem('lc_side_collapsed') === '1') sidebarEl.classList.add('collapsed');
        } catch (e) {}
      }
    }
    if (backdrop && sidebarEl) {
      backdrop.addEventListener('click', function () {
        sidebarEl.classList.remove('drawer-open');
        backdrop.classList.remove('show');
      });
    }

    var overlay = qs('#searchOverlay');
    var mBtn = qs('#mSearchBtn');
    var cBtn = qs('#closeSearch');
    if (mBtn && overlay) mBtn.addEventListener('click', function () {
      overlay.classList.add('show');
      var inp = qs('#mobileQ');
      if (inp) { inp.value = param('q'); inp.focus(); }
    });
    if (cBtn && overlay) cBtn.addEventListener('click', function () { overlay.classList.remove('show'); });

    var mic = qs('#micBtn');
    if (mic) mic.addEventListener('click', function () { toast('暂不支持语音搜索'); });
    var create = qs('#createBtn');
    if (create) create.addEventListener('click', function () { toast('上传功能暂未开放，把视频文件交给管理员添加'); });
    var bell = qs('#bellBtn');
    if (bell) bell.addEventListener('click', function () { toast('暂无新通知'); });
    var av = qs('#avatarBtn');
    if (av) av.addEventListener('click', function () { location.href = 'channel.html'; });
  }

  function card(v) {
    return '<a class="card" href="play.html?v=' + encodeURIComponent(v.slug) + '">' +
      '<div class="thumb"><img src="video/' + esc(v.slug) + '/thumb.jpg" alt="" loading="lazy">' +
      '<span class="dur">' + esc(v.duration || '--:--') + '</span></div>' +
      '<div class="card-info"><div class="avatar">' + esc(CFG.channel.charAt(0)) + '</div><div style="min-width:0">' +
      '<div class="card-title">' + esc(v.title) + '</div>' +
      '<div class="card-meta"><span>' + esc(CFG.channel) + '</span><span>' + fmtBytes(v.size) + '</span><span>' + v.count + ' 片</span></div>' +
      '</div></div></a>';
  }

  function empty(big, title, text, linkHref, linkText) {
    return '<div class="empty"><div class="big">' + big + '</div><h2>' + esc(title) + '</h2>' +
      '<p>' + esc(text) + '</p>' +
      (linkHref ? '<a class="btn" href="' + linkHref + '">' + esc(linkText) + '</a>' : '') + '</div>';
  }

  function addHistory(slug) {
    var h = store('lc_history') || [];
    h = h.filter(function (x) { return x.slug !== slug; });
    h.unshift({ slug: slug, t: Date.now() });
    store('lc_history', h.slice(0, 100));
  }

  function isSubbed() {
    var s = store('lc_subs') || [];
    return s.indexOf(CFG.channel) >= 0;
  }
  function toggleSub() {
    var s = store('lc_subs') || [];
    var i = s.indexOf(CFG.channel);
    if (i >= 0) s.splice(i, 1); else s.push(CFG.channel);
    store('lc_subs', s);
    return i < 0;
  }

  window.LC = {
    I: I, CFG: CFG, qs: qs, esc: esc, fmtBytes: fmtBytes, store: store, toast: toast,
    videos: videos, param: param, chrome: chrome, card: card, empty: empty,
    addHistory: addHistory, isSubbed: isSubbed, toggleSub: toggleSub
  };
})();
