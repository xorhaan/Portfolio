import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import About from './pages/About';
import StageNavigation from './pages/StageNavigation';
import Home from './pages/Home';
import ProjectsPage from './pages/ProjectsPage';
import { projects } from './projects';

test('the homepage links to each case study and its repository', () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '#projects');
  expect(screen.queryByText(/leetcode/i)).not.toBeInTheDocument();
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

test('one keyboard step advances one stage and the last stage hides the helper', () => {
  const layout = (
    <>
      <header className="site-header" />
      <About />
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
  expect(screen.getByRole('button', { name: /next leetcode/i })).toBeInTheDocument();
  fireEvent.keyDown(window, { key: 'PageDown' });
  expect(active).toBe(1);
  fireEvent.click(screen.getByRole('button', { name: /next contact/i }));
  expect(active).toBe(2);
  expect(screen.queryByRole('button', { name: /next/i })).not.toBeInTheDocument();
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

test('wheel input remains native over a project cover, even during repeated flicks', () => {
  render(
    <MemoryRouter>
      <header className="site-header" />
      <Home />
      <StageNavigation />
    </MemoryRouter>
  );
  const project = screen.getByRole('link', { name: 'Causana' });
  for (const target of [project, project.querySelector('img')]) {
    for (const deltaY of [100, 28, 14, 3, 1, 70, -80]) {
      expect(fireEvent.wheel(target, { deltaY, cancelable: true })).toBe(true);
    }
  }
});
