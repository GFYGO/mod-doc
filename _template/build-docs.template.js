/* ============================================================
 * 通用 Markdown 文档库构建模板（可复用）
 *
 * 用法：
 *   1. 复制本文件到你的文档库根目录，并重命名为 build-docs.js
 *   2. 修改下方「配置区」：SITE_NAME / SITE_BRAND / GROUPS / THEME
 *   3. 运行：node build-docs.js   → 在同目录生成 docs.html
 *
 * 产物说明：
 *   - 自动扫描各分组目录下的 .md，打包为「单文件 docs.html」
 *   - docs.html 运行时通过 CDN 在线库（marked + highlight.js）渲染 Markdown
 *   - 本文件把所有「项目特有信息」集中在配置区，其余逻辑无需改动
 * ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const OUT = path.join(ROOT, 'docs.html');

/* ------------------------------------------------------------
 * 【配置区】—— 复用时只需改动这里
 * ---------------------------------------------------------- */

// 站点名称（显示在浏览器标题 <title> 与侧边栏品牌处），填完整站点名
const SITE_NAME = '我的文档库';            // _（待替换）_

// 品牌图标（侧边栏标题前的 emoji / 文字，可留空）
const SITE_BRAND = '📚';                   // _（待替换）_

// 分组定义：dir 为相对 ROOT 的目录；files 传 null 表示自动扫描该目录全部 .md
// （按文件名排序）；传数组则按数组顺序收录指定文件。
// 新增分组：在下方追加一条；新增文档：放入对应目录后无需改这里。
const GROUPS = [
  { id: 'overview', name: '概览', dir: '.',    files: ['index.md'] },
  { id: 'guide',    name: '指南', dir: 'docs', files: null },   // _（待替换：目录名按需修改）_
  // { id: 'mods',  name: '模组文档',   dir: 'player/mods', files: null },
  // { id: 'admin', name: '管理员文档', dir: 'admin',       files: null },
];

// 主题色（CSS 变量，可整体替换为你自己的配色）
const THEME = {
  bg: '#0f1420',      // 页面背景
  panel: '#151c2c',   // 侧边栏背景
  panel2: '#1a2235',  // 次级面板 / hover 背景
  border: '#263048',  // 边框
  text: '#dbe3f0',    // 正文文字
  muted: '#8b98b0',   // 次要文字
  accent: '#4da3ff',  // 主强调色
  accent2: '#7c5cff', // 次强调色
  codeBg: '#0c1120',  // 代码块背景
  green: '#3fb27f',   // 辅助色（可自定用途）
};

/* ------------------------------------------------------------
 * 【构建引擎】—— 通用逻辑，通常无需修改
 * ---------------------------------------------------------- */

// 从 Markdown 首行提取一级标题（# 开头）
function mdTitle(md) {
  const m = md.match(/^\s*#\s+(.+?)\s*$/m);
  if (m) return m[1].replace(/[*_`]/g, '').trim();
  return null;
}

const data = { groups: [], contents: {} };
const seen = new Set();

for (const g of GROUPS) {
  const dir = path.join(ROOT, g.dir);
  if (!fs.existsSync(dir)) { console.warn('[跳过] 目录不存在: ' + g.dir); continue; }
  let files = g.files;
  if (!files) {
    files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
  }
  const items = [];
  for (const f of files) {
    const abs = path.join(dir, f);
    if (!fs.existsSync(abs)) continue; // 跳过缺失文件，避免构建中断
    const rel = path.relative(ROOT, abs).replace(/\\/g, '/');
    const md = fs.readFileSync(abs, 'utf8');
    const title = mdTitle(md) || path.basename(f, '.md');
    if (seen.has(rel)) continue;
    seen.add(rel);
    items.push({ key: rel, title });
    data.contents[rel] = md;
  }
  if (items.length) data.groups.push({ id: g.id, name: g.name, items });
}

const bootstrap = `window.DOCS_GROUPS=${JSON.stringify(data.groups)};
window.DOCS_CONTENTS=${JSON.stringify(data.contents)};
window.DOCS_SITE_NAME=${JSON.stringify(SITE_NAME)};`;

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${SITE_NAME}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.9.0/build/styles/github.min.css">
<script>${bootstrap}</script>
<style>
:root{
  --bg:${THEME.bg}; --panel:${THEME.panel}; --panel2:${THEME.panel2}; --border:${THEME.border};
  --text:${THEME.text}; --muted:${THEME.muted}; --accent:${THEME.accent}; --accent2:${THEME.accent2};
  --code-bg:${THEME.codeBg}; --green:${THEME.green};
}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{background:var(--bg);color:var(--text);font-family:-apple-system,"Segoe UI","Microsoft YaHei",Roboto,Helvetica,Arial,sans-serif;line-height:1.7}
#app{display:flex;min-height:100vh}
/* 侧边栏 */
aside{width:300px;flex:0 0 300px;background:var(--panel);border-right:1px solid var(--border);position:sticky;top:0;height:100vh;overflow-y:auto;padding:18px 14px 40px}
aside .brand{font-size:15px;font-weight:700;letter-spacing:.5px;margin-bottom:14px;display:flex;align-items:center;gap:8px}
aside .brand span{color:var(--accent)}
#search{width:100%;padding:9px 12px;border:1px solid var(--border);border-radius:8px;background:var(--panel2);color:var(--text);font-size:13px;margin-bottom:6px}
#search:focus{outline:none;border-color:var(--accent)}
.grp{margin-top:14px}
.grp-name{font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:var(--muted);margin:0 0 4px;padding:0 6px}
.nav-item{display:block;width:100%;text-align:left;background:none;border:none;color:var(--text);cursor:pointer;font-size:13.5px;padding:6px 8px;border-radius:6px;transition:background .15s}
.nav-item:hover{background:var(--panel2)}
.nav-item.active{background:linear-gradient(90deg,rgba(77,163,255,.16),rgba(124,92,255,.12));color:var(--accent);font-weight:600}
/* 主内容 */
main{flex:1;min-width:0;padding:34px 48px 80px;max-width:1000px}
#toc{position:sticky;top:0;max-height:100vh;overflow-y:auto;width:220px;flex:0 0 220px;border-left:1px solid var(--border);padding:26px 18px;display:none}
#toc.show{display:block}
#toc h4{margin:0 0 10px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted)}
#toc a{display:block;color:var(--muted);text-decoration:none;font-size:12.5px;padding:3px 0;border-left:2px solid transparent;padding-left:8px}
#toc a:hover{color:var(--accent)}
#toc a.h2{border-left-color:var(--border)}
#toc a.active{color:var(--accent);border-left-color:var(--accent)}
/* Markdown 渲染样式 */
article{font-size:15px;color:var(--text)}
article h1{font-size:26px;border-bottom:1px solid var(--border);padding-bottom:10px;margin-top:0;color:#fff}
article h2{font-size:20px;margin-top:34px;color:#fff;border-left:3px solid var(--accent);padding-left:10px}
article h3{font-size:16.5px;margin-top:24px;color:#e8eef8}
article h4{font-size:14.5px;color:#d3dcea}
article a{color:var(--accent);text-decoration:none}
article a:hover{text-decoration:underline}
article p{margin:10px 0}
article table{border-collapse:collapse;width:100%;margin:14px 0;font-size:13.5px;display:block;overflow-x:auto}
article th,article td{border:1px solid var(--border);padding:7px 10px;text-align:left;white-space:nowrap}
article th{background:var(--panel2);color:#fff;font-weight:600}
article tr:nth-child(even) td{background:rgba(255,255,255,.02)}
article pre{background:var(--code-bg);border:1px solid var(--border);border-radius:8px;padding:14px;overflow-x:auto;font-size:13px;line-height:1.6}
article code{font-family:"SF Mono",Consolas,"JetBrains Mono",monospace}
article :not(pre)>code{background:var(--panel2);border:1px solid var(--border);border-radius:4px;padding:1px 6px;font-size:0.9em;color:#ffd479}
article blockquote{border-left:3px solid var(--accent2);background:rgba(124,92,255,.08);margin:12px 0;padding:8px 16px;color:var(--muted);border-radius:0 8px 8px 0}
article blockquote p{margin:4px 0}
article ul,article ol{padding-left:24px}
article li{margin:4px 0}
article hr{border:none;border-top:1px solid var(--border);margin:26px 0}
article img{max-width:100%}
.placeholder{color:var(--muted);text-align:center;padding:80px 0}
@media (max-width:1100px){#toc{display:none!important}}
@media (max-width:800px){#app{flex-direction:column}aside{width:100%;flex:auto;height:auto;position:relative}main{padding:20px}}
</style>
</head>
<body>
<div id="app">
  <aside>
    <div class="brand"><span>${SITE_BRAND}</span>${SITE_NAME}</div>
    <input id="search" type="search" placeholder="搜索标题或内容…">
    <div id="nav"></div>
  </aside>
  <main>
    <article id="content"><div class="placeholder">从左侧选择一个文档开始阅读</div></article>
  </main>
  <nav id="toc"></nav>
</div>

<script src="https://cdn.jsdelivr.net/npm/marked@11.2.0/marked.min.js"></script>
<script src="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.9.0/build/highlight.min.js"></script>
<script>
(function(){
  const groups = window.DOCS_GROUPS;
  const contents = window.DOCS_CONTENTS;
  const SITE_NAME = window.DOCS_SITE_NAME || '文档库';
  const navEl = document.getElementById('nav');
  const contentEl = document.getElementById('content');
  const tocEl = document.getElementById('toc');
  const searchEl = document.getElementById('search');

  const marked = window.marked;
  marked.setOptions({ gfm:true, breaks:false });

  // 构建侧边栏
  const itemMap = [];
  groups.forEach(g=>{
    const grpDiv = document.createElement('div');
    grpDiv.className='grp';
    const name=document.createElement('p');
    name.className='grp-name';name.textContent=g.name;
    grpDiv.appendChild(name);
    g.items.forEach(it=>{
      const btn=document.createElement('button');
      btn.className='nav-item';
      btn.textContent=it.title;
      btn.dataset.key=it.key;
      btn.addEventListener('click',()=>render(it.key));
      grpDiv.appendChild(btn);
      itemMap.push({key:it.key,title:it.title});
    });
    navEl.appendChild(grpDiv);
  });

  function highlightBlocks(){
    const blocks=contentEl.querySelectorAll('pre code');
    blocks.forEach(b=>{
      try{
        const langClass=b.className||'';
        const lang=(langClass.match(/language-([\\w-]+)/)||[])[1];
        if(lang && hljs.getLanguage(lang)){ b.innerHTML=hljs.highlight(b.textContent,{language:lang}).value; b.className=b.className+' hljs'; }
        else if(!lang){ b.innerHTML=hljs.highlightAuto(b.textContent).value; b.className=b.className+' hljs'; }
      }catch(e){}
    });
  }

  // 生成目录
  function buildToc(){
    tocEl.innerHTML='<h4>本页目录</h4>';
    const heads=contentEl.querySelectorAll('article h1,article h2,article h3');
    let count=0;
    heads.forEach(h=>{
      if(!h.id){ h.id='h-'+count; }
      count++;
      if(h.tagName==='H1') return;
      const a=document.createElement('a');
      a.href='#'+h.id;
      a.textContent=h.textContent;
      a.className=h.tagName.toLowerCase();
      a.addEventListener('click',()=>a.classList.add('active'));
      tocEl.appendChild(a);
    });
    tocEl.classList.toggle('show',(count-1)>0);
    // 高亮当前目录项
    const links=Array.from(tocEl.querySelectorAll('a'));
    const obs=new IntersectionObserver(es=>{
      es.forEach(e=>{
        if(e.isIntersecting){
          const id=e.target.id;
          links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+id));
        }
      });
    },{rootMargin:'-10% 0px -75% 0px'});
    heads.forEach(h=>obs.observe(h));
  }

  function render(key){
    const md=contents[key];
    if(!md){contentEl.innerHTML='<div class="placeholder">未找到文档</div>';return;}
    document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.key===key));
    contentEl.innerHTML=marked.parse(md);
    highlightBlocks();
    buildToc();
    const keyTitle=itemMap.find(i=>i.key===key);
    document.title=(keyTitle?keyTitle.title+' · ':'')+SITE_NAME;
    contentEl.scrollTo ? contentEl.scrollTo(0,0) : window.scrollTo(0,0);
  }

  // 搜索：过滤侧边栏
  searchEl.addEventListener('input',function(){
    const q=this.value.trim().toLowerCase();
    document.querySelectorAll('.nav-item').forEach(btn=>{
      const key=btn.dataset.key;
      const title=btn.textContent.toLowerCase();
      const body=(contents[key]||'').toLowerCase();
      btn.style.display=(title.includes(q)||body.includes(q))?'':'none';
    });
    document.querySelectorAll('.grp').forEach(g=>{
      const any=g.querySelectorAll('.nav-item').forEach;
      const visible=Array.from(g.querySelectorAll('.nav-item')).some(n=>n.style.display!=='none');
      g.style.display=visible?'':'none';
    });
  });

  // 键盘导航：↑/↓ 切换文档作为辅助；按需
  window.addEventListener('keydown',e=>{
    if(e.target===searchEl && ['ArrowDown','ArrowUp'].includes(e.key)){
      const vis=Array.from(document.querySelectorAll('.nav-item')).filter(n=>n.style.display!=='none');
      if(!vis.length)return;
      const idx=Math.max(0,vis.findIndex(n=>n.classList.contains('active')));
      const next=e.key==='ArrowDown'?vis[(idx+1)%vis.length]:vis[(idx-1+vis.length)%vis.length];
      render(next.dataset.key);next.focus();e.preventDefault();
    }
  });

  // 默认打开概览
  const first=itemMap[0];
  if(first) render(first.key);
})();
</script>
</body>
</html>`;

fs.writeFileSync(OUT, html, 'utf8');
console.log('已生成: ' + OUT);
console.log('文档数: ' + Object.keys(data.contents).length);