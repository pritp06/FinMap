import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { LEARNING_STAGES } from '../content/stages';
import { LEARNING_MODULES } from '../content/modules';
import { ALL_LESSONS } from '../content/lessons';
import { GLOSSARY_TERMS } from '../content/glossary';
import { TOPIC_QUIZZES } from '../content/quizzes';
import { TOTAL_GLOSSARY_COUNT, TOTAL_LESSON_COUNT } from '../content/stats';
import { AppProviders } from '../app/providers';
import { AppRouter } from '../app/router';
import { SignatureStockChart } from '../components/charts/SignatureStockChart';

function renderRoute(initialPath: string) {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <AppProviders>
        <AppRouter />
      </AppProviders>
    </MemoryRouter>,
  );
}

describe('Curriculum structure completeness', () => {
  it('contains all 6 learning stages and 15 modules with matching topic quizzes', () => {
    expect(LEARNING_STAGES).toHaveLength(6);
    expect(LEARNING_MODULES).toHaveLength(15);
    expect(TOPIC_QUIZZES).toHaveLength(15);
    expect(TOTAL_LESSON_COUNT).toBe(ALL_LESSONS.length);
    expect(TOTAL_GLOSSARY_COUNT).toBe(GLOSSARY_TERMS.length);
  });
});

describe('Core user journeys and accessibility', () => {
  it('renders Home with FinMap promise, beginner CTA, and illustrative chart label', () => {
    renderRoute('/');
    expect(
      screen.getByRole('heading', {
        name: /Understand the Indian stock market, one concept at a time/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Illustrative Chart — Not Live Data/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Start Beginner Learning Path/i })).toBeInTheDocument();
  });

  it('persists lesson completion in localStorage across navigation', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();
    renderRoute('/lesson/lesson-1-1');

    const completeBtn = await screen.findByRole('button', { name: /Mark lesson complete/i });
    await user.click(completeBtn);

    expect(
      screen.getByRole('button', { name: /Completed \(Click to undo\)/i }),
    ).toBeInTheDocument();
    const saved = window.localStorage.getItem('finmap_learning_progress_v1');
    expect(saved).toContain('lesson-1-1');
  });

  it('filters glossary terms via search input', async () => {
    const user = userEvent.setup();
    renderRoute('/glossary');

    const input = await screen.findByPlaceholderText(/Filter terms/i);
    await user.type(input, 'ASBA');
    expect(
      screen.getByText(/ASBA \(Application Supported by Blocked Amount\)/i),
    ).toBeInTheDocument();
    expect(screen.queryByText(/BSE Sensex/i)).not.toBeInTheDocument();
  });

  it('validates SIP calculator inputs and displays disclosed assumptions', async () => {
    const user = userEvent.setup();
    renderRoute('/tools/sip-calculator');

    const monthlyInput = await screen.findByLabelText(/Monthly Contribution/i);
    await user.clear(monthlyInput);
    await user.type(monthlyInput, '10');
    expect(screen.getByText(/Monthly SIP amount must be at least 100/i)).toBeInTheDocument();

    await user.clear(monthlyInput);
    await user.type(monthlyInput, '10000');
    expect(screen.getByText(/Disclosed Calculation Assumptions/i)).toBeInTheDocument();
  });

  it('respects prefers-reduced-motion on the homepage signature chart', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    render(<SignatureStockChart />);
    expect(screen.getByText(/Reduced-motion mode active \(static view\)/i)).toBeInTheDocument();
  });
});
