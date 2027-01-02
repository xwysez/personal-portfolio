// Drawn screens that stand in until real screenshots are added.
export type PlaceholderKind = 'inbox' | 'invoice' | 'schedule';

const INK = '#1c1020';
const SOFT = '#776a7b';
const FAINT = '#ece3e8';
const ROSE = '#ff8fa3';

const mail = [
  ['Refund request', 'Urgent'],
  ['Where is my parcel?', 'Delivery'],
  ['Bulk order question', 'Sales'],
  ['Change my address', 'Account'],
  ['Wrong size sent', 'Returns'],
];
const checks = ['Supplier', 'Due date', 'Tax', 'Total'];
const jobs: [day: number, slot: number, length: number, label: string, on?: boolean][] = [
  [0, 0, 2, 'Boiler'], [1, 1, 2, 'Repair'], [2, 0, 1, 'Survey'], [2, 2, 2, 'Install', true],
  [3, 1, 1, 'Repair'], [4, 0, 3, 'Install'], [0, 3, 1, 'Survey'], [3, 3, 1, 'Boiler'],
];

export function DesktopPlaceholder({ kind }: { kind: PlaceholderKind }) {
  const heading = { inbox: 'Inbox', invoice: 'Invoice 0387', schedule: 'This week' }[kind];
  return (
    <svg viewBox="0 0 960 600" aria-hidden="true" fontFamily="inherit">
      <rect width="960" height="600" fill="#fff" />
      <rect width="190" height="600" fill="#f8f2f5" />
      <circle cx="44" cy="46" r="16" fill={ROSE} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          {i === 0 && <rect x="18" y="88" width="154" height="44" rx="10" fill={INK} />}
          <rect x="36" y={105 + i * 50} width={[86, 104, 70, 94, 62][i]} height="10" rx="5" fill={i === 0 ? '#fff' : '#cfc0c9'} />
        </g>
      ))}
      <text x="226" y="62" fontSize="30" fontWeight="700" fill={INK}>{heading}</text>
      {kind === 'inbox' && <Inbox />}
      {kind === 'invoice' && <Invoice />}
      {kind === 'schedule' && <Schedule />}
    </svg>
  );
}

function Inbox() {
  return (
    <>
      {mail.map(([title, tag], i) => (
        <g key={title} transform={`translate(214 ${94 + i * 98})`}>
          <rect width="716" height="86" rx="14" fill={i === 0 ? '#ffe3e7' : '#fbf8fa'} />
          <circle cx="46" cy="43" r="21" fill={i === 0 ? ROSE : '#dccfd7'} />
          <text x="88" y="39" fontSize="22" fontWeight="650" fill={INK}>{title}</text>
          <rect x="88" y="54" width={330 - i * 34} height="9" rx="4.5" fill={i === 0 ? '#f0b6c0' : FAINT} />
          <text x="690" y="50" textAnchor="end" fontSize="20" fontWeight="550" fill={i === 0 ? INK : SOFT}>{tag}</text>
        </g>
      ))}
    </>
  );
}

function Invoice() {
  return (
    <>
      <rect x="226" y="96" width="330" height="470" rx="12" fill="#f8f2f5" />
      <rect x="250" y="122" width="120" height="14" rx="7" fill={INK} />
      {[0, 1, 2].map((i) => <rect key={i} x="250" y={152 + i * 20} width={170 - i * 34} height="9" rx="4.5" fill="#d8c9d1" />)}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="250" y={246 + i * 46} width={150 - (i % 2) * 34} height="10" rx="5" fill="#cfc0c9" />
          <rect x="478" y={246 + i * 46} width="54" height="10" rx="5" fill="#cfc0c9" />
          <path d={`M250 ${272 + i * 46}h282`} stroke="#e3d6dd" strokeWidth="2" />
        </g>
      ))}
      <rect x="240" y="478" width="302" height="62" rx="10" fill={ROSE} />
      <text x="260" y="517" fontSize="22" fontWeight="650" fill={INK}>Total</text>
      <text x="522" y="517" textAnchor="end" fontSize="22" fontWeight="700" fill={INK}>$1,840</text>
      {checks.map((label, i) => (
        <g key={label} transform={`translate(590 ${96 + i * 92})`}>
          <rect width="340" height="78" rx="14" fill="#fbf8fa" />
          <circle cx="42" cy="39" r="17" fill={INK} />
          <path d="M34 39l6 6 11-12" fill="none" stroke="#fff" strokeWidth="3.5" />
          <text x="76" y="47" fontSize="21" fontWeight="600" fill={INK}>{label}</text>
          <text x="318" y="47" textAnchor="end" fontSize="20" fill={SOFT}>Matched</text>
        </g>
      ))}
      <rect x="590" y="478" width="340" height="62" rx="31" fill={INK} />
      <text x="760" y="517" textAnchor="middle" fontSize="22" fontWeight="600" fill="#fff">Approve</text>
    </>
  );
}

function Schedule() {
  return (
    <>
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
        <g key={day}>
          <text x={296 + i * 144} y="118" textAnchor="middle" fontSize="20" fontWeight="600" fill={SOFT}>{day}</text>
          {i > 0 && <path d={`M${224 + i * 144} 138v462`} stroke={FAINT} strokeWidth="2" />}
        </g>
      ))}
      {jobs.map(([day, slot, length, label, on]) => (
        <g key={`${day}-${slot}`} transform={`translate(${232 + day * 144} ${142 + slot * 112})`}>
          <rect width="128" height={length * 112 - 12} rx="12" fill={on ? ROSE : '#f1e7ec'} />
          <text x="14" y="32" fontSize="19" fontWeight="650" fill={INK}>{label}</text>
          <rect x="14" y="46" width="64" height="8" rx="4" fill={on ? '#c9596e' : '#d3c3cc'} />
        </g>
      ))}
    </>
  );
}

export function PhonePlaceholder({ kind }: { kind: PlaceholderKind }) {
  const [heading, button] = {
    inbox: ['Draft reply', 'Approve'],
    invoice: ['To approve', 'Approve all'],
    schedule: ['Next job', 'Start job'],
  }[kind];
  return (
    <svg viewBox="0 0 270 570" aria-hidden="true" fontFamily="inherit">
      <rect width="270" height="570" fill="#fff" />
      <rect x="98" y="14" width="74" height="18" rx="9" fill={INK} />
      <text x="22" y="86" fontSize="29" fontWeight="700" fill={INK}>{heading}</text>
      {kind === 'inbox' && (
        <>
          <rect x="20" y="112" width="190" height="92" rx="18" fill="#f1e7ec" />
          {[0, 1, 2].map((i) => <rect key={i} x="38" y={134 + i * 20} width={[146, 154, 92][i]} height="9" rx="4.5" fill="#cbb9c3" />)}
          <rect x="44" y="222" width="206" height="150" rx="18" fill={ROSE} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="62" y={246 + i * 22} width={[130, 168, 156, 166, 84][i]} height="9" rx="4.5" fill="#b94e63" />)}
        </>
      )}
      {kind === 'invoice' &&
        ['$1,840', '$320', '$2,115'].map((sum, i) => (
          <g key={sum} transform={`translate(20 ${112 + i * 108})`}>
            <rect width="230" height="94" rx="18" fill={i === 0 ? '#ffd9df' : '#f6eff3'} />
            <text x="18" y="42" fontSize="24" fontWeight="700" fill={INK}>{sum}</text>
            <rect x="18" y="60" width={130 - i * 22} height="9" rx="4.5" fill={i === 0 ? '#d98a98' : '#d3c3cc'} />
          </g>
        ))}
      {kind === 'schedule' && (
        <>
          <rect x="20" y="112" width="230" height="176" rx="18" fill={ROSE} />
          <text x="38" y="152" fontSize="25" fontWeight="700" fill={INK}>Install</text>
          <text x="38" y="182" fontSize="18" fill={INK}>13:00 to 15:00</text>
          {[0, 1].map((i) => <rect key={i} x="38" y={214 + i * 22} width={[170, 110][i]} height="9" rx="4.5" fill="#b94e63" />)}
          <rect x="20" y="304" width="230" height="76" rx="18" fill="#f6eff3" />
          <text x="38" y="349" fontSize="20" fontWeight="600" fill={INK}>Survey, 16:00</text>
        </>
      )}
      <rect x="20" y="478" width="230" height="60" rx="30" fill={INK} />
      <text x="135" y="515" textAnchor="middle" fontSize="21" fontWeight="600" fill="#fff">{button}</text>
    </svg>
  );
}
