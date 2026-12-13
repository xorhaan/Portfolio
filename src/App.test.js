import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import About from './pages/About';
import StageNavigation from './pages/StageNavigation';
import Home from './pages/Home';
import ProjectsPage from './pages/ProjectsPage';
import { projects } from './projects';

jest.mock('./posts', () => ({
  posts: [{ slug: 'kegworks-winery', title: 'Winery on macOS' }],
}));

function CurrentPath() {
  const { pathname, hash } = useLocation();
  return <output>{pathname}{hash}</output>;
}

test('the homepage links to each case study and its repository', () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '#projects');
  expect(screen.queryByRole('heading', { name: /leetcode/i })).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/xorhaan');
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/r0h-a-a-n/');
  for (const project of projects) {
    expect(screen.getByRole('link', { name: project.name })).toHaveAttribute('href', `/blog/${project.slug}`);
    expect(screen.getByRole('link', { name: `${project.name} on GitHub` }))
      .toHaveAttribute('href', `https://github.com/xorhaan/${project.name}`);
  }
});

test('About contains LeetCode as its second section with the new username', () => {
  render(<MemoryRouter><About /></MemoryRouter>);
  expect(screen.getAllByRole('heading').map(heading => heading.textContent)).toEqual(['About me.', 'LeetCode.']);
  expect(screen.getByRole('link', { name: /xorhaan/ })).toHaveAttribute('href', 'https://leetcode.com/u/xorhaan/');
  expect(screen.getByRole('img', { name: /heatmap/i })).toHaveAttribute('src', expect.stringContaining('leetcard.jacoblin.cool/xorhaan'));
});

function renderStages(content) {
  const layout = (
    <>
      <header className="site-header" />
      {content}
      <footer data-stage="Contact" />
    </>
  );
  const { container, rerender } = render(<MemoryRouter>{layout}{null}</MemoryRouter>);
  const stages = [...container.querySelectorAll('[data-stage]')];
  let active = 0;
  stages.forEach((section, i) => {
    section.getBoundingClientRect = () => ({
      top: (i - active) * window.innerHeight,
      bottom: (i - active + 1) * window.innerHeight,
    });
    section.scrollIntoView = jest.fn(() => {
      active = i;
      fireEvent.scroll(window);
    });
  });
  rerender(<MemoryRouter>{layout}<StageNavigation /></MemoryRouter>);
  return () => active;
}

test('one keyboard step advances one stage and the last stage hides the helper', () => {
  const active = renderStages(<About />);
  expect(screen.getByRole('button', { name: /^leetcode$/i })).toBeInTheDocument();
  fireEvent.keyDown(window, { key: 'PageDown' });
  expect(active()).toBe(1);
  fireEvent.click(screen.getByRole('button', { name: /^contact$/i }));
  expect(active()).toBe(2);
  expect(screen.queryByRole('button', { name: /^contact$/i })).not.toBeInTheDocument();
});

test('project galleries wrap independently', () => {
  render(<MemoryRouter><ProjectsPage /></MemoryRouter>);
  const gallery = within(screen.getByRole('group', { name: 'Convidat screenshots' }));
  fireEvent.click(gallery.getByRole('button', { name: 'Previous image' }));
  expect(gallery.getByRole('img')).toHaveAttribute('src', '/projects/convidat7.png');
  expect(screen.getByAltText('OccluFix screenshot 1')).toBeInTheDocument();
  fireEvent.click(gallery.getByRole('button', { name: 'Next image' }));
  expect(gallery.getByRole('img')).toHaveAttribute('src', '/projects/convidat1.png');
});

test('new flicks over the same cover work before the previous momentum ends', () => {
  const active = renderStages(<Home />);
  const cover = screen.getByRole('link', { name: 'Causana' }).querySelector('img');
  const wheel = deltaY => fireEvent.wheel(cover, { deltaY, cancelable: true });
  for (const delta of [100, 50, 28, 14, 6, 3, 1]) wheel(delta);
  expect(active()).toBe(1);
  wheel(70);
  expect(active()).toBe(2);
  wheel(-30);
  expect(active()).toBe(1);
  expect(fireEvent.wheel(cover, { deltaY: 100, ctrlKey: true })).toBe(true);
  expect(fireEvent.wheel(cover, { deltaX: 100, deltaY: 2 })).toBe(true);
});

test.each([
  ['/projects', '/projects'],
  ['/about', '/about'],
  ['/leetcode', '/about#leetcode'],
  ['/blog', '/blog'],
  ['/contact', '/#contact'],
  ['/home', '/'],
  ['/blog/kegworks-winery', '/blog/kegworks-winery'],
  ['/kegworks', '/blog/kegworks-winery'],
])('runs the %s command', (command, destination) => {
  render(<MemoryRouter><Home /><CurrentPath /></MemoryRouter>);
  const input = screen.getByRole('combobox');
  fireEvent.change(input, { target: { value: command } });
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(screen.getByRole('status').textContent).toBe(destination);
});

test('command prompt handles keyboard selection, unknown commands and clickable suggestions', () => {
  render(<MemoryRouter><Home /><CurrentPath /></MemoryRouter>);
  const input = screen.getByRole('combobox');
  fireEvent.keyDown(document.body, { key: '/' });
  expect(input).toHaveFocus();
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(screen.getByRole('status')).toHaveTextContent('/about');
  fireEvent.change(input, { target: { value: '/invalid' } });
  expect(screen.getByText(/unknown command/i)).toBeInTheDocument();
  fireEvent.keyDown(input, { key: 'Escape' });
  fireEvent.click(screen.getByRole('option', { name: /leetcode/i }));
  expect(screen.getByRole('status')).toHaveTextContent('/about#leetcode');
});
