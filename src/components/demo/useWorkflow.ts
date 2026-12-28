import { useEffect, useReducer } from 'react';
import type { Scenario } from './scenarios';

export type Status = 'idle' | 'running' | 'waiting' | 'done';

interface State {
  status: Status;
  /** The step being worked on. */
  current: number;
  /** The step whose output is on show. */
  viewing: number;
}

type Action =
  | { type: 'start' }
  | { type: 'advance'; steps: Scenario['steps'] }
  | { type: 'view'; index: number };

const initial: State = { status: 'idle', current: 0, viewing: 0 };
const STEP_MS = 1300;

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'start':
      return { status: 'running', current: 0, viewing: 0 };
    case 'advance': {
      const next = state.current + 1;
      if (next >= action.steps.length) return { ...state, status: 'done' };
      return {
        status: action.steps[next].needsApproval ? 'waiting' : 'running',
        current: next,
        viewing: next,
      };
    }
    case 'view':
      return { ...state, viewing: action.index };
  }
}

export function useWorkflow({ steps }: Scenario) {
  const [state, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    if (state.status !== 'running') return;
    const timer = setTimeout(() => dispatch({ type: 'advance', steps }), STEP_MS);
    return () => clearTimeout(timer);
  }, [state.status, state.current, steps]);

  return {
    ...state,
    start: () => dispatch({ type: 'start' }),
    approve: () => dispatch({ type: 'advance', steps }),
    view: (index: number) => dispatch({ type: 'view', index }),
  };
}
