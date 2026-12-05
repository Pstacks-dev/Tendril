function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function inline(value) {
  return esc(value)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
}

function languageFor(code, requested) {
  if (requested) return requested.toLowerCase();
  if (/<\/?[a-z][\s\S]*>/i.test(code)) return 'html';
  if (/^\s*(@tailwind|@import|\.[\w-]+\s*\{|#[\w-]+\s*\{)/m.test(code)) return 'css';
  if (/\b(const|let|var|function|return|console\.log|=>)\b/.test(code)) return 'javascript';
  return 'code';
}

function codePanel(code, requested) {
  const language = languageFor(code, requested);
  const safe = esc(code);
  return '<section class="lesson-code-panel" aria-label="' + esc(language) + ' code example">' +
    '<header class="lesson-code-toolbar"><span>' + esc(language.toUpperCase()) +
    ' EXAMPLE</span><button type="button" class="lesson-copy-code" ' +
    'onclick="navigator.clipboard.writeText(this.closest(\'.lesson-code-panel\').querySelector(\'pre\').innerText).then(()=>{this.textContent=\'Copied\';setTimeout(()=>this.textContent=\'Copy code\',1400)})">Copy code</button></header>' +
    '<pre><code class="language-' + esc(language) + '">' + safe + '</code></pre></section>';
}

export function renderMarkdown(source) {
  const lines = String(source || '').replace(/\r\n?/g, '\n').split('\n');
  let out = '', paragraph = [], list = null, code = false, codeLines = [], language = '';
  const flush = () => {
    if (paragraph.length) {
      out += '<p>' + inline(paragraph.join(' ')) + '</p>';
      paragraph = [];
    }
  };
  const closeList = () => {
    if (list) { out += '</' + list + '>'; list = null; }
  };
  const startList = type => {
    if (list !== type) { closeList(); out += '<' + type + '>'; list = type; }
  };
  const looksLikeCode = line => {
    const trimmed = line.trim();
    return /^(<!doctype|<\/?[a-z][^>]*>|(?:const|let|var|function|return|if|for|while|class)\b|[.#]?[\w-]+\s*\{|@[\w-]+|console\.)/i.test(trimmed) ||
      /^(\{\s*$|\}\s*;?$|\);?$|=>)/.test(trimmed);
  };

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const fence = line.match(/^\s*```\s*([\w+#.-]*)\s*$/);
    if (fence) {
      flush(); closeList();
      if (!code) { code = true; language = fence[1] || ''; codeLines = []; }
      else { out += codePanel(codeLines.join('\n'), language); code = false; }
      continue;
    }
    if (code) { codeLines.push(line); continue; }
    if (!line.trim()) { flush(); closeList(); continue; }

    const wikiHeading = line.match(/^\s*(={2,6})\s*(.*?)\s*\1\s*$/);
    if (wikiHeading) {
      flush(); closeList();
      const level = Math.min(4, Math.max(2, wikiHeading[1].length));
      out += '<h' + level + '>' + inline(wikiHeading[2]) + '</h' + level + '>';
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      flush(); startList('ul');
      out += '<li>' + inline(line.replace(/^\s*[-*]\s+/, '')) + '</li>';
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      flush(); startList('ol');
      out += '<li>' + inline(line.replace(/^\s*\d+[.)]\s+/, '')) + '</li>';
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flush(); closeList();
      const level = Math.min(4, heading[1].length + 1);
      out += '<h' + level + '>' + inline(heading[2]) + '</h' + level + '>';
      continue;
    }
    if (/^\*\*(Try it|Example|Key idea|Remember|Note):\*\*/i.test(line)) {
      flush(); closeList();
      out += '<aside class="lesson-callout"><strong>' +
        inline(line.replace(/^\*\*|\*\*$/g, '').split(':')[0]) +
        '</strong><p>' + inline(line.replace(/^\*\*[^*]+:\*\*\s*/, '')) + '</p></aside>';
      continue;
    }

    // Convert source-style indented examples into standalone code panels.
    if (/^( {4,}|\t)/.test(line) && looksLikeCode(line)) {
      flush(); closeList();
      const block = [line.replace(/^( {4}|\t)/, '')];
      while (index + 1 < lines.length && (/^( {4,}|\t)/.test(lines[index + 1]) || !lines[index + 1].trim())) {
        index++;
        if (lines[index].trim()) block.push(lines[index].replace(/^( {4}|\t)/, ''));
      }
      out += codePanel(block.join('\n'), '');
      continue;
    }
    paragraph.push(line.trim());
  }
  flush(); closeList();
  if (code) out += codePanel(codeLines.join('\n'), language);
  return out;
}
