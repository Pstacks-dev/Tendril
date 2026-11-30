const starterFiles = {
  'package.json': JSON.stringify({name:'trendril-project',version:'1.0.0',type:'module',scripts:{start:'vite --host 0.0.0.0'},devDependencies:{vite:'^6.1.0'}},null,2),
  'index.html': '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>My Trendril project</title>\n</head>\n<body>\n  <div id="app"></div>\n  <script type="module" src="/src/main.js"></script>\n</body>\n</html>',
  'src/main.js': "import './style.css';\n\ndocument.querySelector('#app').innerHTML = `\n  <main class=\"card\">\n    <p class=\"eyebrow\">TRENDRIL CODESPACE</p>\n    <h1>Your idea starts here.</h1>\n    <p>Edit <code>src/main.js</code>, install packages in the terminal, and run your app.</p>\n    <button id=\"hello\">Try the interaction</button>\n    <p id=\"message\">Your preview is live.</p>\n  </main>\n`;\ndocument.querySelector('#hello').addEventListener('click', () => {\n  document.querySelector('#message').textContent = 'You just changed the page with JavaScript.';\n});\n",
  'src/style.css': "* { box-sizing: border-box; }\nbody { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f1eee6; color: #25251f; font-family: system-ui, sans-serif; }\n.card { width: min(620px, calc(100% - 32px)); padding: 40px; border-radius: 24px; background: white; box-shadow: 0 24px 80px #25251f12; }\n.eyebrow { color: #71814d; font-size: .75rem; font-weight: 800; letter-spacing: .14em; }\nh1 { font-size: clamp(2rem, 7vw, 3.5rem); line-height: 1; }\nbutton { border: 0; border-radius: 99px; padding: 13px 20px; color: white; background: #333b2b; cursor: pointer; }"
};

export async function mountCodeSpace(root) {
  root.innerHTML = `<div class="cs-shell">
    <header class="cs-top"><a href="/dashboard" class="cs-brand">← Trendril</a><span class="cs-project-name">untitled-project</span><span class="cs-runtime-status" id="cs-status">Starting browser runtime…</span><button id="cs-save" class="cs-btn">Save project</button><button id="cs-export" class="cs-btn">Export project</button></header>
    <div class="cs-toolbar"><button class="cs-btn active" data-panel="files">Explorer</button><button class="cs-btn" data-panel="terminal">Terminal</button><button class="cs-btn" data-panel="preview">Preview</button><span class="cs-spacer"></span><button class="cs-btn primary" id="cs-run">Run project</button></div>
    <div class="cs-workspace"><aside class="cs-explorer"><div class="cs-pane-title">EXPLORER <button id="cs-new-file" title="New file">＋</button></div><div id="cs-files" class="cs-files"></div><div class="cs-npm-note">REAL NODE.JS · NPM<br><small>Packages install in the browser runtime.</small></div></aside>
      <section class="cs-main"><div class="cs-tabs"><span id="cs-active-file">src/main.js</span><span class="cs-tabs-spacer"></span><span class="cs-language" id="cs-language">JavaScript</span></div><textarea id="cs-editor" spellcheck="false" aria-label="Project code editor"></textarea>
        <div class="cs-bottom"><div class="cs-bottom-head"><strong>TERMINAL</strong><span id="cs-terminal-state">Node.js environment</span></div><pre id="cs-terminal" aria-live="polite">Booting WebContainer…</pre><form id="cs-command" class="cs-command"><span>❯</span><input id="cs-command-input" autocomplete="off" placeholder="npm install · npm run start · node file.js" aria-label="Terminal command"><button class="cs-btn">Run</button></form></div>
      </section><aside class="cs-preview"><div class="cs-preview-head"><strong>LIVE PREVIEW</strong><span id="cs-preview-url">Waiting for dev server</span></div><iframe id="cs-frame" title="Live project preview" sandbox="allow-scripts allow-forms allow-same-origin"></iframe><div class="cs-preview-foot">Your project runs in an isolated browser-based Node.js environment.</div></aside>
    </div><footer class="cs-foot"><span>Trendril CodeSpace</span><span>Files stay in this browser session until exported.</span></footer>
  </div>`;

  const $ = s => root.querySelector(s);
  const saved = (()=>{try{return JSON.parse(localStorage.getItem('trendril-codespace-project')||'null')}catch{return null}})();
  const files = new Map(Object.entries(saved?.files||starterFiles));
  let active = 'src/main.js', webcontainer, serverProcess, serverUrl;
  const terminal = $('#cs-terminal');
  const log = (line='') => { terminal.textContent += `${line}\n`; terminal.scrollTop = terminal.scrollHeight; };
  const setStatus = (text, good=false) => { $('#cs-status').textContent = text; $('#cs-status').style.color = good ? '#c9e6a6' : '#e4cfa2'; };
  const renderFiles = () => { $('#cs-files').innerHTML = [...files.keys()].sort().map(path => `<button class="cs-file ${path===active?'selected':''}" data-file="${path}">${path.includes('/')?'　':'▸ '}${path}</button>`).join(''); root.querySelectorAll('[data-file]').forEach(b=>b.addEventListener('click',()=>openFile(b.dataset.file))); };
  const openFile = path => { if (!files.has(path)) return; active=path; $('#cs-active-file').textContent=path; $('#cs-editor').value=files.get(path); $('#cs-language').textContent=path.endsWith('.css')?'CSS':path.endsWith('.html')?'HTML':'JavaScript'; renderFiles(); };
  const writeAll = async () => { for (const [path,contents] of files) { const parent=path.split('/').slice(0,-1).join('/'); if(parent) await webcontainer.fs.mkdir(parent,{recursive:true}); await webcontainer.fs.writeFile(path,contents); } };
  const runCommand = async command => {
    if (!webcontainer) return log('Runtime is not ready yet.');
    const parts = command.trim().split(/\s+/); if (!parts[0]) return;
    log(`❯ ${command}`);
    try { const proc=await webcontainer.spawn(parts[0],parts.slice(1)); proc.output.pipeTo(new WritableStream({write(data){log(data.replace(/\n$/,''));}})); const code=await proc.exit; log(`[process exited with code ${code}]`); }
    catch(e){log(`Command failed: ${e.message}`)}
  };
  $('#cs-editor').addEventListener('input',()=>{files.set(active,$('#cs-editor').value); if(webcontainer) webcontainer.fs.writeFile(active,files.get(active)).catch(e=>log(e.message));});
  $('#cs-command').addEventListener('submit',e=>{e.preventDefault();const input=$('#cs-command-input');const cmd=input.value;input.value='';runCommand(cmd)});
  $('#cs-run').addEventListener('click',async()=>{if(!webcontainer)return;await writeAll();if(!files.get('package.json').includes('vite')){log('Add a dev-server script to package.json before running.');return;}if(!window.__trendrilCodeSpaceInstalled){log('Installing project dependencies…');await runCommand('npm install');window.__trendrilCodeSpaceInstalled=true;}await runCommand('npm run start');});
  $('#cs-new-file').addEventListener('click',async()=>{const path=prompt('New file path (for example src/utils.js):');if(!path||path.startsWith('/')||path.split('/').includes('..'))return;files.set(path,'');if(webcontainer)await webcontainer.fs.writeFile(path,'');openFile(path);});
  $('#cs-save').addEventListener('click',()=>{localStorage.setItem('trendril-codespace-project',JSON.stringify({savedAt:new Date().toISOString(),files:Object.fromEntries(files)}));setStatus('Project saved in this browser',true);log('Project saved locally in this browser.');});
  $('#cs-export').addEventListener('click',async()=>{try{const {default:JSZip}=await import('https://esm.sh/jszip@3.10.1');const zip=new JSZip();for(const [path,contents] of files)zip.file(path,contents);const blob=await zip.generateAsync({type:'blob'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='trendril-project.zip';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);log('Project exported as ZIP.');}catch(e){const blob=new Blob([JSON.stringify({name:'trendril-project',files:Object.fromEntries(files)},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='trendril-project.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);log(`ZIP export unavailable (${e.message}); downloaded project JSON instead.`);}});
  root.querySelectorAll('[data-panel]').forEach(b=>b.addEventListener('click',()=>{root.querySelectorAll('[data-panel]').forEach(x=>x.classList.toggle('active',x===b));if(b.dataset.panel==='terminal')$('#cs-command-input').focus();if(b.dataset.panel==='preview'&&serverUrl)$('#cs-frame').src=serverUrl;}));
  openFile(active);
  try {
    if (!crossOriginIsolated) throw new Error('This page is not cross-origin isolated. WebContainers need COOP and COEP response headers.');
    const {WebContainer}=await import('https://esm.sh/@webcontainer/api@1.5.1');
    webcontainer=await WebContainer.boot();
    setStatus('Node.js runtime ready',true);$('#cs-terminal-state').textContent='Node.js + npm ready';terminal.textContent='WebContainer booted successfully.\n';
    await writeAll();
    webcontainer.on('server-ready',(port,url)=>{serverUrl=url;$('#cs-preview-url').textContent=`localhost:${port}`;$('#cs-frame').src=url;log(`Dev server ready at ${url}`);setStatus('Preview running',true);});
    webcontainer.on('error',e=>log(`Runtime error: ${e.message}`));
    log('Project files mounted. Install dependencies with: npm install');
  } catch(e) { setStatus('Runtime unavailable');log(`Could not start CodeSpace: ${e.message}`);$('#cs-terminal-state').textContent='Runtime unavailable'; }
}
