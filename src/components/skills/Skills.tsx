import { useState } from 'react';
import Logo, { type LogoData } from '../Logo';
import './skills.css';

export interface Skill extends LogoData {
  here: boolean;
  projects: { id: string; title: string }[];
}

export interface SkillGroup {
  name: string;
  skills: Skill[];
}

/** Pick a logo to see where that skill was actually used. */
export default function Skills({ groups }: { groups: SkillGroup[] }) {
  const all = groups.flatMap((group) => group.skills);
  const [active, setActive] = useState(all.find((skill) => skill.projects.length > 0) ?? all[0]);

  return (
    <div className="skills">
      <div className="skills-groups">
        {groups.map((group) => (
          <div className="skills-group reveal" key={group.name}>
            <h3>{group.name}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <button
                    type="button"
                    aria-pressed={skill.name === active.name}
                    onClick={() => setActive(skill)}
                    onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(skill)}
                  >
                    <Logo {...skill} />
                    {skill.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="skills-proof dark" aria-live="polite">
        <div key={active.name}>
          <span className="skills-badge">
            <Logo {...active} />
          </span>
          <div>
            <strong>{active.name}</strong>
            {active.projects.length + Number(active.here) > 0 ? (
              <>
                <p>Used in</p>
                <ul>
                  {active.projects.map((project) => (
                    <li key={project.id}>
                      <a href={`/work/${project.id}`}>{project.title}</a>
                    </li>
                  ))}
                  {active.here && <li>This website</li>}
                </ul>
              </>
            ) : (
              <p>Part of my everyday toolkit</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
