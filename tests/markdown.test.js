import {describe,expect,it} from 'vitest';
import {renderMarkdown} from '../client/js/components/markdown.js';

describe('textbook markdown renderer',()=>{
  it('converts wiki headings into textbook headings',()=>{
    const html=renderMarkdown('== Document structure ==\n\nA page has a head and body.');
    expect(html).toContain('<h2>Document structure</h2>');
  });

  it('renders fenced examples in syntax-coloured panels with copy controls',()=>{
    const html=renderMarkdown('```js\nconst answer = 42;\nconsole.log(answer);\n```');
    expect(html).toContain('lesson-code-panel');
    expect(html).toContain('lesson-copy-code');
    expect(html).toContain('tok-keyword');
    expect(html).toContain('tok-number');
  });

  it('groups standalone HTML examples into one code panel',()=>{
    const html=renderMarkdown('<html>\n<head>\n<title>Demo</title>\n</head>\n<body>\n</body>\n</html>');
    expect((html.match(/lesson-code-panel/g)||[]).length).toBe(1);
    expect(html).toContain('tok-tag');
  });

  it('escapes markup in prose instead of rendering it as HTML',()=>{
    const html=renderMarkdown('Use <script>alert(1)</script> as a literal example.');
    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toContain('<script>alert');
  });
});
