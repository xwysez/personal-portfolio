import { useState } from 'react';
import './calculator.css';

const WORKING_WEEKS = 48;
const HOURS_PER_WEEK = 40;

export default function TimeCalculator() {
  const [times, setTimes] = useState(40);
  const [minutes, setMinutes] = useState(10);

  const hours = Math.round((times * minutes * WORKING_WEEKS) / 60);
  const weeks = Math.round((hours / HOURS_PER_WEEK) * 10) / 10;

  const describeTask = () => {
    window.dispatchEvent(
      new CustomEvent('describe-task', {
        detail: `We have a task that happens about ${times} times a week and takes about ${minutes} minutes each time. It is: `,
      }),
    );
  };

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Slider id="calc-times" label="Times a week" value={times} min={5} max={200} step={5} onChange={setTimes} />
        <Slider id="calc-minutes" label="Minutes each time" value={minutes} min={1} max={60} step={1} onChange={setMinutes} />
      </div>
      <div className="calc-result">
        <output htmlFor="calc-times calc-minutes">
          <strong>{hours.toLocaleString('en-US')} hours a year</strong>
          <span>
            About {weeks} full {weeks === 1 ? 'week' : 'weeks'} of one person’s time, over {WORKING_WEEKS} working weeks.
          </span>
        </output>
        <a className="button" href="#contact" onClick={describeTask}>
          Tell me about this task
        </a>
      </div>
    </div>
  );
}

interface SliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

function Slider({ id, label, value, onChange, ...range }: SliderProps) {
  return (
    <div className="calc-slider">
      <label htmlFor={id}>{label}</label>
      <b aria-hidden="true">{value}</b>
      <input id={id} type="range" value={value} onChange={(e) => onChange(e.target.valueAsNumber)} {...range} />
    </div>
  );
}
