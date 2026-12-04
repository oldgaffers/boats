import React from 'react';
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('leaflet', async () => {
  const icon = vi.fn(() => ({ mockedIcon: true }));
  return { default: { icon }, icon };
});

vi.mock('@mui/material/Typography', async () => {
  const ReactModule = await import('react');
  return {
    default: ({ children, component = 'span', ...props }) =>
      ReactModule.createElement(component, props, children),
  };
});

vi.mock('@mui/material/Button', async () => {
  const ReactModule = await import('react');
  return {
    default: ({ children, ...props }) =>
      ReactModule.createElement('button', props, children),
  };
});

vi.mock('@mui/material/DialogActions', async () => {
  const ReactModule = await import('react');
  return {
    default: ({ children, ...props }) =>
      ReactModule.createElement('div', props, children),
  };
});

vi.mock('@mui/material/DialogContent', async () => {
  const ReactModule = await import('react');
  return {
    default: ({ children, ...props }) =>
      ReactModule.createElement('div', props, children),
  };
});

import { DBConfig } from '../../src/util/DBConfig';
import { boatUrl } from '../../src/util/rr';
import { toTitleCase } from '../../src/util/text_utils';
import { boatRegisterHome, stage } from '../../src/util/constants';
import useDebounce from '../../src/util/debounce';
import ConditionalText from '../../src/components/conditionaltext';
import { customIcons } from '../../src/util/mapicons';
import { JumpStep, Step, Submit } from '../../src/util/formsteps';

afterEach(cleanup);

describe('small utility modules', () => {
  it('exposes database configuration', () => {
    expect(DBConfig.name).toBe('BoatsDB');
    expect(DBConfig.objectStoresMeta[0].keyPath).toBeUndefined();
  });

  it('creates boat URLs and title-cases text', () => {
    expect(boatUrl(1234)).toBe('/boat_register/boat/1234');
    expect(toTitleCase('HELLO world')).toBe('Hello World');
  });

  it('exposes constants and Leaflet icon definitions', () => {
    expect(boatRegisterHome).toBe('https://oldgaffers.github.io');
    expect(stage).toBe('default');
    expect(customIcons.gaffer_blue).toBeDefined();
    expect(customIcons.whiteDiamond).toBeDefined();
  });
});

describe('useDebounce', () => {
  it('updates only after the delay and clears pending timers', () => {
    vi.useFakeTimers();

    function TestDebounce({ value }) {
      const debouncedValue = useDebounce(value, 100);
      return <span>{debouncedValue}</span>;
    }

    const { rerender } = render(<TestDebounce value="first" />);
    expect(screen.getByText('first')).toBeTruthy();

    rerender(<TestDebounce value="second" />);
    expect(screen.getByText('first')).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(screen.getByText('second')).toBeTruthy();

    vi.useRealTimers();
  });
});

describe('ConditionalText', () => {
  it('formats arrays, objects, numbers, and missing values', () => {
    const { rerender } = render(<ConditionalText label="Rig" value={['Gaff', 'Sloop']} />);
    expect(screen.getByText('Rig:')).toBeTruthy();
    expect(screen.getByText('Gaff, Sloop')).toBeTruthy();

    rerender(<ConditionalText label="Type" value={{ name: 'Cutter' }} />);
    expect(screen.getByText('Cutter')).toBeTruthy();

    rerender(<ConditionalText label="Count" value={42} />);
    expect(screen.getByText('42')).toBeTruthy();

    rerender(<ConditionalText label="Empty" value={null} />);
    expect(screen.queryByText('Empty:')).toBeNull();

    rerender(<ConditionalText label="Fallback" value={null}>Custom text</ConditionalText>);
    expect(screen.getByText('Custom text')).toBeTruthy();
  });
});

describe('form step components', () => {
  it('returns no content when the step is inactive', () => {
    const { container } = render(
      <Step step={2} currentStep={1} onNext={vi.fn()} onCancel={vi.fn()}>
        Hidden
      </Step>,
    );
    expect(container.innerHTML).toBe('');
  });

  it('renders navigation and submits actions', () => {
    const onNext = vi.fn();
    const onSubmit = vi.fn();

    render(
      <Step step={1} currentStep={1} onNext={onNext} onCancel={vi.fn()} onPrev={vi.fn()}>
        Next step
      </Step>,
    );
    screen.getByRole('button', { name: 'Next' }).click();
    expect(onNext).toHaveBeenCalledOnce();

    cleanup();

    render(
      <Submit step={1} currentStep={1} onSubmit={onSubmit} onCancel={vi.fn()}>
        Submit step
      </Submit>,
    );
    screen.getByRole('button', { name: 'Submit' }).click();
    expect(onSubmit).toHaveBeenCalledOnce();

    cleanup();

    render(
      <JumpStep
        step={1}
        currentStep={1}
        onNext={vi.fn()}
        onPrev={vi.fn()}
        onJump={vi.fn()}
        onCancel={vi.fn()}
        nextLabel="Continue"
        jumpLabel="Skip"
      >
        Jump step
      </JumpStep>,
    );
    expect(screen.getByRole('button', { name: 'Continue' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Skip' })).toBeTruthy();
  });
});
