/* 顶栏和侧栏的图标，两个页面共用 */
const SVG = {
  menu: '<svg viewBox="0 0 24 24"><path d="M21 6H3V5h18v1zm0 5H3v1h18v-1zm0 6H3v1h18v-1z"/></svg>',
  search: '<svg viewBox="0 0 24 24"><path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9z"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M4 10v10h6v-6h4v6h6V10l-8-6-8 6z"/></svg>',
  shorts: '<svg viewBox="0 0 24 24"><path d="M17.8 4.5c-.4-.5-1-.6-1.6-.3l-8.7 5c-.9.5-1.4 1.4-1.4 2.4v.8c0 1 .5 1.9 1.4 2.4l8.7 5c.6.3 1.2.2 1.6-.3.3-.4.5-.9.5-1.4V5.9c0-.5-.2-1-.5-1.4zM10 15.5V8.5l5.5 3.5-5.5 3.5z"/></svg>',
  subs: '<svg viewBox="0 0 24 24"><path d="M10 18v-6l5 3-5 3zm9-15H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H5V5h14v14z"/></svg>',
  you: '<svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z"/></svg>',
  like: '<svg viewBox="0 0 24 24"><path d="M1 21h4V9H1v12zm22-11a2 2 0 0 0-2-2h-6.3l1-4.6v-.3c0-.4-.2-.7-.4-1L14.2 1 7.6 7.6A2 2 0 0 0 7 9v10a2 2 0 0 0 2 2h9a2 2 0 0 0 2-1.6l2.9-6.1c.1-.2.1-.4.1-.6v-3z"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M18 16.1c-.8 0-1.5.3-2 .8l-8.1-4.7c.1-.2.1-.4.1-.6s0-.4-.1-.6L16 6.3c.5.5 1.2.8 2 .8a2.8 2.8 0 1 0-2.8-2.8c0 .2 0 .4.1.6L7.2 9.6a2.8 2.8 0 1 0 0 4.8l8.1 4.7c-.1.2-.1.4-.1.6a2.8 2.8 0 1 0 2.8-2.8z"/></svg>'
};

function topbar() {
  return '<header class="topbar">' +
    '<button class="icon-btn" aria-label="菜单">' + SVG.menu + '</button>' +
    '<a class="logo" href="index.html"><span class="logo-mark"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>YouTube<sup>HK</sup></a>' +
    '<form class="search" onsubmit="return false"><input placeholder="搜索" aria-label="搜索"><button aria-label="搜索">' + SVG.search + '</button></form>' +
    '<button class="mic" aria-label="语音搜索"><svg viewBox="0 0 24 24"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12h-2z"/></svg></button>' +
    '<div class="top-right"><button class="icon-btn" aria-label="创建">＋</button><button class="icon-btn" aria-label="通知">🔔</button><div class="avatar">A</div></div>' +
    '</header>';
}

function sidebar(active) {
  function item(key, icon, label, href) {
    return '<a href="' + href + '" class="' + (active === key ? 'on' : '') + '">' + SVG[icon] + '<span>' + label + '</span></a>';
  }
  return '<aside class="sidebar"><nav class="side">' +
    item('home', 'home', '首页', 'index.html') +
    item('shorts', 'shorts', 'Shorts', 'index.html') +
    item('subs', 'subs', '订阅内容', 'index.html') +
    '<hr><div class="head">你</div>' +
    item('you', 'you', '你的频道', 'index.html') +
    '<hr><div class="head">探索</div>' +
    '<div class="head" style="font-size:14px;font-weight:400;color:var(--muted)">时尚 · 游戏 · 体育</div>' +
    '</nav></aside>';
}
