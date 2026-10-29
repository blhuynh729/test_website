// Turns every fenced code block into a card with a language/filename label,
// a one-click Copy button, an optional Download button, and line numbers.
//
// Markdown options (put on the line right after the closing ```):
//   {: data-filename="blink.ino"}      show a filename and a Download button
//   {: data-line-numbers="false"}      hide line numbers
import { el, icon } from './utils.js';

const LANGUAGE_LABELS = {
  arduino: 'Arduino', ino: 'Arduino', cpp: 'C++', c: 'C',
  python: 'Python', py: 'Python', bash: 'Terminal', sh: 'Terminal', shell: 'Terminal',
  console: 'Terminal', json: 'JSON', yaml: 'YAML', html: 'HTML', css: 'CSS',
  js: 'JavaScript', javascript: 'JavaScript', plaintext: 'Text', text: 'Text',
};

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Fallback for http:// or file:// pages
  const area = el('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
  document.body.append(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  if (!ok) throw new Error('Copy command was rejected');
}

function selectContents(node) {
  const range = document.createRange();
  range.selectNodeContents(node);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

function buttonLabel(iconName, text, className) {
  const wrap = el('span', className);
  wrap.append(icon(iconName), el('span', 'code-btn__label', text));
  return wrap;
}

function createCopyButton(getText, codeNode) {
  const button = el('button', 'code-btn code-btn--copy');
  button.type = 'button';
  button.setAttribute('aria-label', 'Copy code to clipboard');
  const status = el('span', 'code-btn__done');
  status.setAttribute('aria-live', 'polite');
  status.append(icon('check'), el('span', 'code-btn__label', 'Copied!'));
  button.append(buttonLabel('copy', 'Copy', 'code-btn__idle'), status);

  let timer;
  button.addEventListener('click', async () => {
    try {
      await copyToClipboard(getText());
      button.classList.add('is-copied');
      status.lastChild.textContent = 'Copied!';
    } catch {
      // Clipboard blocked: select the code so Ctrl+C works
      selectContents(codeNode);
      button.classList.add('is-copied');
      status.lastChild.textContent = 'Press Ctrl+C';
    }
    clearTimeout(timer);
    timer = setTimeout(() => button.classList.remove('is-copied'), 2000);
  });

  return button;
}

function createDownloadButton(getText, filename) {
  const button = el('button', 'code-btn');
  button.type = 'button';
  button.setAttribute('aria-label', `Download ${filename}`);
  button.append(buttonLabel('download', 'Download', 'code-btn__idle'));

  button.addEventListener('click', () => {
    const blob = new Blob([getText() + '\n'], { type: 'text/plain' });
    const link = el('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });

  return button;
}

function createGutter(lineCount) {
  const gutter = el('div', 'code-block__gutter');
  gutter.setAttribute('aria-hidden', 'true');
  for (let i = 1; i <= lineCount; i += 1) gutter.append(el('span', null, i));
  return gutter;
}

function enhance(block) {
  if (block.dataset.enhanced) return;
  const highlight = block.querySelector('.highlight');
  const code = block.querySelector('pre code') || block.querySelector('pre');
  if (!highlight || !code) return;
  block.dataset.enhanced = 'true';

  const languageClass = [...block.classList].find((name) => name.startsWith('language-'));
  const language = languageClass ? languageClass.slice('language-'.length) : 'text';
  const filename = block.dataset.filename;
  const getText = () => code.textContent.replace(/\n$/, '');

  // Header
  const header = el('div', 'code-block__header');
  const label = el('span', 'code-block__lang');
  label.append(icon('code'), el('span', null, filename || LANGUAGE_LABELS[language] || language));
  header.append(label);
  if (filename) header.append(createDownloadButton(getText, filename));
  header.append(createCopyButton(getText, code));

  // Body (gutter + code share one scroll container)
  const body = el('div', 'code-block__body');
  const lineCount = getText().split('\n').length;
  if (lineCount > 1 && block.dataset.lineNumbers !== 'false') body.append(createGutter(lineCount));
  highlight.replaceWith(body);
  body.append(highlight);
  block.prepend(header);
}

export function initCodeBlocks() {
  document.querySelectorAll('.prose div.highlighter-rouge').forEach(enhance);
}
