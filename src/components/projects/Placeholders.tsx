// Drawn screens that stand in until real screenshots are added.
export type PlaceholderKind = 'inbox' | 'invoice' | 'schedule' | 'board' | 'chart' | 'chat';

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
  const heading = { inbox: 'Inbox', invoice: 'Invoice 0387', schedule: 'This week', board: 'New leads', chart: 'Weekly report', chat: 'Ask the handbook' }[kind];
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
      {kind === 'board' && <Board />}
      {kind === 'chart' && <Chart />}
      {kind === 'chat' && <Chat />}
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

function Board() {
  const columns: [string, string[]][] = [
    ['New', ['Booking', 'Pricing', 'Referral']],
    ['Replied', ['Check-up', 'Question']],
    ['Booked', ['Tuesday 10:00']],
  ];
  return (
    <>
      {columns.map(([name, cards], x) => (
        <g key={name} transform={`translate(${216 + x * 242} 96)`}>
          <rect width="228" height="474" rx="16" fill="#f8f2f5" />
          <text x="18" y="38" fontSize="21" fontWeight="650" fill={INK}>{name}</text>
          {cards.map((card, y) => (
            <g key={card} transform={`translate(14 ${60 + y * 130})`}>
              <rect width="200" height="114" rx="12" fill={x === 2 ? ROSE : '#fff'} />
              <text x="16" y="36" fontSize="20" fontWeight="600" fill={INK}>{card}</text>
              <rect x="16" y="56" width="150" height="9" rx="4.5" fill={x === 2 ? '#c9596e' : '#dccfd7'} />
              <rect x="16" y="76" width="98" height="9" rx="4.5" fill={x === 2 ? '#c9596e' : '#dccfd7'} />
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

function Chart() {
  return (
    <>
      {['Orders', 'Replies', 'Visits'].map((label, i) => (
        <g key={label} transform={`translate(${216 + i * 242} 96)`}>
          <rect width="228" height="104" rx="14" fill={i === 0 ? '#ffd9df' : '#f8f2f5'} />
          <text x="18" y="36" fontSize="19" fill={SOFT}>{label}</text>
          <text x="18" y="80" fontSize="34" fontWeight="700" fill={INK}>{['312', '148', '4,060'][i]}</text>
        </g>
      ))}
      <path d="M216 560h714" stroke="#dccfd7" strokeWidth="3" />
      {[120, 168, 142, 214, 196, 262, 310].map((height, i) => (
        <rect key={height} x={232 + i * 101} y={560 - height} width="74" height={height} rx="10" fill={i === 6 ? ROSE : '#dccfd7'} />
      ))}
    </>
  );
}

function Chat() {
  return (
    <>
      <rect x="520" y="100" width="410" height="72" rx="22" fill={INK} />
      <text x="546" y="144" fontSize="21" fill="#fff">How many days off do I get?</text>
      <rect x="216" y="196" width="520" height="226" rx="22" fill="#f8f2f5" />
      <text x="244" y="242" fontSize="23" fontWeight="650" fill={INK}>25 days a year.</text>
      {[0, 1, 2].map((i) => <rect key={i} x="244" y={268 + i * 26} width={[440, 410, 260][i]} height="10" rx="5" fill="#d8c9d1" />)}
      <rect x="244" y="356" width="230" height="44" rx="22" fill={ROSE} />
      <text x="359" y="385" textAnchor="middle" fontSize="18" fontWeight="600" fill={INK}>Handbook, page 12</text>
      <rect x="216" y="500" width="714" height="66" rx="33" fill="#fff" stroke="#dccfd7" strokeWidth="3" />
      <text x="248" y="541" fontSize="20" fill={SOFT}>Ask a question</text>
      <circle cx="896" cy="533" r="22" fill={INK} />
    </>
  );
}

export function PhonePlaceholder({ kind }: { kind: PlaceholderKind }) {
  const [heading, button] = {
    inbox: ['Draft reply', 'Approve'],
    invoice: ['To approve', 'Approve all'],
    schedule: ['Next job', 'Start job'],
    board: ['New lead', 'Send reply'],
    chart: ['This week', 'Share'],
    chat: ['Ask', 'Send'],
  }[kind];
  return (
    <svg viewBox="0 0 270 570" aria-hidden="true" fontFamily="inherit">
      <rect width="270" height="570" fill="#fff" />
      <rect x="98" y="14" width="74" height="18" rx="9" fill={INK} />
      <text x="22" y="86" fontSize="29" fontWeight="700" fill={INK}>{heading}</text>
      {(kind === 'inbox' || kind === 'board' || kind === 'chat') && (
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
      {kind === 'chart' &&
        [90, 150, 120, 210, 260].map((height, i) => (
          <rect key={height} x={22 + i * 46} y={420 - height} width="38" height={height} rx="9" fill={i === 4 ? ROSE : '#dccfd7'} />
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
