import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCornerDownLeft, FiTerminal } from 'react-icons/fi';
import { posts } from '../posts';

const suggestions = [
  { name: '/projects', label: 'Explore projects' },
  { name: '/about', label: 'About me' },
  { name: '/leetcode', label: 'Coding activity', to: '/about#leetcode' },
  { name: '/blog', label: 'Read my posts' },
  { name: '/contact', label: 'Get in touch', to: '/#contact' },
];

const commands = [
  ...suggestions,
  { name: '/home', label: 'Back to top', to: '/' },
  ...posts.map(post => ({
    name: '/' + post.slug.split('-')[0],
    label: post.title,
    to: '/blog/' + post.slug,
  })),
];

export default function CommandPrompt() {
  const navigate = useNavigate();
  const input = useRef(null);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const value = query.trim().toLowerCase();
  const prefix = value.startsWith('/') ? value : '/' + value;
  const matches = prefix === '/' ? suggestions : commands.filter(command =>
    command.name.startsWith(prefix) || command.to?.startsWith(prefix)
  );

  function change(text) {
    setQuery(text);
    setIndex(0);
  }

  useEffect(() => {
    function focusPrompt(event) {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey ||
          event.target.closest?.('input, textarea, [contenteditable]')) return;
      event.preventDefault();
      input.current.focus();
      change('/');
    }
    window.addEventListener('keydown', focusPrompt);
    return () => window.removeEventListener('keydown', focusPrompt);
  }, []);

  function run(command) {
    if (!command) {
      input.current.focus();
      return;
    }
    change('');
    input.current.blur();
    navigate(command.to || command.name);
  }

  function handleKey(event) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Escape') {
      change('');
      input.current.blur();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      run(matches[index]);
    } else if (matches.length && ['ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault();
      const step = event.key === 'ArrowUp' ? -1 : 1;
      setIndex((index + step + matches.length) % matches.length);
    }
  }

  return (
    <div className="terminal" role="region" aria-label="Portfolio terminal">
      <div className="terminal-bar">
        <span className="window-lights" aria-hidden="true"><i /><i /><i /></span>
        <span>xorhaan@portfolio:~</span>
        <FiTerminal aria-hidden="true" />
      </div>
      <div className="command-line">
        <span aria-hidden="true">❯</span>
        <input ref={input} type="text" autoComplete="off" autoCorrect="off" autoCapitalize="none"
          spellCheck="false" enterKeyHint="go" placeholder="Type a command…"
          role="combobox" aria-label="Portfolio command" aria-autocomplete="list"
          aria-expanded={matches.length > 0} aria-controls="commands"
          aria-activedescendant={matches.length ? 'command-' + index : undefined}
          value={query} onChange={event => change(event.target.value)} onKeyDown={handleKey} />
        <button aria-label="Run command" disabled={!matches.length} onClick={() => run(matches[index])}>
          <FiCornerDownLeft />
        </button>
      </div>
      <div id="commands" role="listbox" aria-label="Suggested commands">
        {matches.map((command, i) => (
          <button type="button" role="option" id={'command-' + i} key={command.name}
            aria-selected={index === i} tabIndex={-1} onMouseDown={event => event.preventDefault()}
            onClick={() => run(command)}>
            <span>{command.name}</span><span>{command.label}</span>
          </button>
        ))}
      </div>
      {!matches.length && <div className="no-match" role="status">Unknown command. Try /projects or /blog.</div>}
      <div className="terminal-help">
        <span><kbd>↑</kbd> <kbd>↓</kbd> Select</span>
        <span><kbd>↵</kbd> Run</span>
        <span><kbd>/</kbd> Focus</span>
      </div>
    </div>
  );
}
