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

function detectLanguage(code, requested) {
  const value = String(requested || '').toLowerCase();
  if (value) {
    if (/^(js|jsx|mjs|cjs)$/.test(value)) return 'javascript';
    if (/^(ts|tsx)$/.test(value)) return 'typescript';
    if (/^(htm)$/.test(value)) return 'html';
    if (/^(sh|shell|powershell|ps1)$/.test(value)) return 'bash';
    return value.replace(/[^a-z0-9-]/g, '') || 'text';
  }
  if (/<!doctype|<\/?(?:html|head|body|div|p|a|img|button|form|input|script|style|section|main|h[1-6])\b/i.test(code)) return /from ['"]react['"]|useState|className=/.test(code) ? 'jsx' : 'html';
  if (/(?:^|\n)\s*(?:@tailwind|@import|[.#][\w-]+\s*\{|(?:display|color|margin|padding|font-family|background)\s*:)/i.test(code)) return 'css';
  if (/\b(const|let|var|function|return|console\.log|document\.|=>)\b/.test(code)) return 'javascript';
  if (/^\s*\{[\s\S]*:\s*/.test(code)) return 'json';
  return 'text';
}

function tokenClass(token, language) {
  if (/^(?:\/\/|\/\*|<!--|# )/.test(token)) return 'tok-comment';
  if (/^(?:["'`])/.test(token)) return 'tok-string';
  if (/^\d/.test(token)) return 'tok-number';
  if (/^<\/?[A-Za-z]/.test(token)) return 'tok-tag';
  if (/^@/.test(token)) return 'tok-keyword';
  if (/^(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|import|from|export|default|async|await|try|catch|throw|typeof|instanceof|true|false|null|undefined|this|in|of|void|public|private|interface|type)$/.test(token)) return 'tok-keyword';
  if (/^(?:console|document|window|navigator|Array|Object|Promise|Math|JSON|React)$/.test(token)) return 'tok-global';
  if (/^[{}()[\].,;:+*/%!=<>|&?-]+$/.test(token)) return 'tok-punctuation';
  if (language === 'css' && /^[a-z-]+$/.test(token)) return 'tok-property';
  return '';
}

function highlight(code, language) {
  const pattern = /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[A-Za-z][^>]*>|#[0-9a-fA-F]{3,8}\b|\b(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|import|from|export|default|async|await|try|catch|throw|typeof|instanceof|true|false|null|undefined|this|in|of|void|public|private|interface|type|console|document|window|navigator|Array|Object|Promise|Math|JSON|React)\b|\b\d+(?:\.\d+)?\b|@[\w-]+|\b[a-z-]+(?=\s*:))/g;
  let result = '', last = 0, match;
  while ((match = pattern.exec(code))) {
    result += esc(code.slice(last, match.index));
    const token = match[0], cls = tokenClass(token, language);
    result += cls ? '<span class="' + cls + '">' + esc(token) + '</span>' : esc(token);
    last = pattern.lastIndex;
  }
  return result + esc(code.slice(last));
}

function codePanel(code, requested) {
  const language = detectLanguage(code, requested);
  return '<section class="lesson-code-panel" aria-label="' + esc(language) + ' code example">' +
    '<header class="lesson-code-toolbar"><span>' + esc(language.toUpperCase()) +
    ' EXAMPLE</span><button type="button" class="lesson-copy-code">Copy code</button></header>' +
    '<pre><code class="language-' + esc(language) + '">' + highlight(code, language) +
    '</code></pre></section>';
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
  const isCodeLine = line => {
    const value = line.trim();
    return /^(?:<!doctype|<\/?[a-z][^>]*>|(?:const|let|var|function|return|if|for|while|class|import|export|npm|npx|node|git|mkdir|cd)\b|[.#]?[\w-]+\s*\{|@[\w-]+|console\.|document\.|\{\s*$|\}\s*;?$)/i.test(value) ||
      /^[\w-]+\s*:\s*[^;]+;?$/.test(value);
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

    const wikiHeading = line.match(/^\s*(={1,6})\s*(.*?)\s*\1\s*$/);
    if (wikiHeading) {
      flush(); closeList();
      const level = Math.min(4, Math.max(2, wikiHeading[1].length));
      out += '<h' + level + '>' + inline(wikiHeading[2]) + '</h' + level + '>';
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flush(); closeList();
      const level = Math.min(4, heading[1].length + 1);
      out += '<h' + level + '>' + inline(heading[2]) + '</h' + level + '>';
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
    if (/^\*\*(Try it|Example|Key idea|Remember|Note):\*\*/i.test(line)) {
      flush(); closeList();
      out += '<aside class="lesson-callout"><strong>' +
        inline(line.replace(/^\*\*|\*\*$/g, '').split(':')[0]) +
        '</strong><p>' + inline(line.replace(/^\*\*[^*]+:\*\*\s*/, '')) + '</p></aside>';
      continue;
    }

    const indentedCode=/^(?: {2,}|\t)/.test(line) && isCodeLine(line);
    const standaloneCode=isCodeLine(line) && (/^</.test(line.trim()) || /^(?:const|let|var|function|return|if|for|while|class|import|export|console\.|document\.|npm |npx |node |git )/i.test(line.trim()) || /^(?:[.#]?[\w-]+\s*\{|[\w-]+\s*:\s*[^;]+;?$)/i.test(line.trim()));
    if (indentedCode || standaloneCode) {
      flush(); closeList();
      const block = [line.replace(/^(?: {2,}|\t)/, '')];
      while (index + 1 < lines.length) {
        const nextLine = lines[index + 1];
        const nextIsIndented = /^(?: {2,}|\t)/.test(nextLine);
        const nextIsCode = !!nextLine.trim() && isCodeLine(nextLine) && !/^#{1,4}\s/.test(nextLine);
        if (!nextLine.trim() || nextIsIndented || nextIsCode) {
          index++;
          if (lines[index].trim()) block.push(lines[index].replace(/^(?: {2,}|\t)/, ''));
        } else break;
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
