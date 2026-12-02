// Actions 构建：把站点文件复制到 dist/，Pages 只部署 dist/
const fs = require('fs');
const path = require('path');

const root = __dirname;
const out = path.join(root, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

// 根目录所有 html + 固定文件，新增页面不用改这里
for (const f of fs.readdirSync(root)) {
  if (f.endsWith('.html') || ['sw.js', 'videos.json', '.nojekyll', 'CNAME', '404.html'].includes(f)) {
    fs.copyFileSync(path.join(root, f), path.join(out, f));
  }
}
fs.cpSync(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });
fs.cpSync(path.join(root, 'video'), path.join(out, 'video'), { recursive: true });

let n = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p); else n++;
  }
})(out);
console.log('built dist/ with ' + n + ' files');
