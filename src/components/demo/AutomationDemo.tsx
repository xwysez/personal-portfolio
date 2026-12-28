import { useState } from 'react';
import { scenarios, type Scenario } from './scenarios';
import { useWorkflow } from './useWorkflow';
import './demo.css';

export default function AutomationDemo() {
  const [scenario, setScenario] = useState(scenarios[0]);
  // Each pick gets a new key, so the workflow remounts with clean state.
  const [autoStart, setAutoStart] = useState(false);

  return (
    <section className="demo dark" aria-label="Automation demo">
      <div className="demo-tabs" role="group" aria-label="Choose a workflow">
        {scenarios.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === scenario.id}
            onClick={() => {
              setScenario(item);
              setAutoStart(true);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <Workflow key={scenario.id} scenario={scenario} hint={!autoStart} />
      <p className="demo-note">Simulated demo with made-up data.</p>
    </section>
  );
}

function Workflow({ scenario, hint }: { scenario: Scenario; hint: boolean }) {
  const { status, current, viewing, start, approve, view } = useWorkflow(scenario);
  const step = scenario.steps[viewing];

  const stateOf = (index: number) => {
    if (status === 'idle') return 'todo';
    if (status === 'done' || index < current) return 'done';
    if (index === current) return status === 'waiting' ? 'waiting' : 'active';
    return 'todo';
  };

  const message = {
    idle: hint ? 'Press run and watch the work happen.' : 'Ready to run.',
    running: `${scenario.steps[current].title}…`,
    waiting: 'Paused. Nothing goes out without your approval.',
    done: scenario.outcome,
  }[status];

  return (
    <>
      <div className="demo-body">
        <ol className="demo-steps">
          {scenario.steps.map((item, index) => {
            const state = stateOf(index);
            return (
              <li key={item.title} data-state={state}>
                <button
                  type="button"
                  disabled={state === 'todo' && index > 0}
                  aria-current={index === viewing ? 'step' : undefined}
                  onClick={() => view(index)}
                >
                  <span className="demo-dot" aria-hidden="true">
                    {state === 'done' && (
                      <svg viewBox="0 0 12 12">
                        <path d="M2.5 6.5l2.4 2.4 4.8-5.4" />
                      </svg>
                    )}
                  </span>
                  <span>
                    <strong>{item.title}</strong>
                    <small>{item.app}</small>
                  </span>
                  {state === 'done' && <span className="sr">, finished</span>}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="demo-output">
          <dl key={viewing}>
            {step.output.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="demo-bar">
        <p aria-live="polite">{message}</p>
        {status === 'waiting' ? (
          <button type="button" className="button accent" onClick={approve}>
            Approve
          </button>
        ) : (
          <button type="button" className="button accent" onClick={start} disabled={status === 'running'}>
            {status === 'done' ? 'Run again' : status === 'running' ? 'Running' : 'Run'}
          </button>
        )}
      </div>
    </>
  );
}
