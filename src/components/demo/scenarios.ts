export interface Step {
  title: string;
  app: string;
  /** Shown while the step is selected. */
  output: [label: string, value: string][];
  /** The workflow stops here until the visitor approves. */
  needsApproval?: boolean;
}

export interface Scenario {
  id: string;
  label: string;
  steps: Step[];
  outcome: string;
}

export const scenarios: Scenario[] = [
  {
    id: 'support',
    label: 'Customer email',
    steps: [
      {
        title: 'Email arrives',
        app: 'Inbox',
        output: [
          ['From', 'Maya, a customer'],
          ['Message', '“My order 2041 arrived with a cracked lid. Can I get a refund or a new one?”'],
        ],
      },
      {
        title: 'AI reads the request',
        app: 'AI model',
        output: [
          ['Topic', 'Damaged item'],
          ['Urgency', 'High'],
          ['Wants', 'Refund or replacement'],
        ],
      },
      {
        title: 'Order is looked up',
        app: 'Shop database',
        output: [
          ['Order', '2041, glass storage set'],
          ['Delivered', 'Yesterday'],
          ['Policy', 'Damage reported within 30 days: replace for free'],
        ],
      },
      {
        title: 'You approve the reply',
        app: 'Your decision',
        needsApproval: true,
        output: [
          ['Draft', '“Hi Maya, sorry about the lid. A replacement set is ready to ship today, free of charge. No need to return the old one.”'],
        ],
      },
      {
        title: 'Reply and records updated',
        app: 'Email and CRM',
        output: [
          ['Email', 'Sent to Maya'],
          ['Order', 'Replacement created'],
          ['CRM', 'Case closed with notes'],
        ],
      },
    ],
    outcome: 'One click from you. The reading, lookup, writing and record keeping were handled.',
  },
  {
    id: 'invoice',
    label: 'Supplier invoice',
    steps: [
      {
        title: 'PDF arrives',
        app: 'Shared mailbox',
        output: [
          ['File', 'invoice-0387.pdf'],
          ['From', 'A packaging supplier'],
        ],
      },
      {
        title: 'AI extracts the details',
        app: 'AI model',
        output: [
          ['Subtotal', '$1,600.00'],
          ['Tax', '$240.00'],
          ['Total', '$1,840.00'],
        ],
      },
      {
        title: 'Totals are checked',
        app: 'Purchase orders',
        output: [
          ['Arithmetic', 'Correct'],
          ['Purchase order', 'Expected $1,600.00 before tax: match'],
          ['Duplicate', 'None found'],
        ],
      },
      {
        title: 'You approve the bill',
        app: 'Your decision',
        needsApproval: true,
        output: [
          ['Request', 'Add a $1,840.00 bill to accounting, due in 30 days?'],
        ],
      },
      {
        title: 'Bill is recorded',
        app: 'Accounting',
        output: [
          ['Bill', 'Created, with the PDF attached'],
          ['Reminder', 'Set for 3 days before it is due'],
        ],
      },
    ],
    outcome: 'No retyping, and the numbers were checked before you saw them.',
  },
  {
    id: 'lead',
    label: 'New lead',
    steps: [
      {
        title: 'Form is submitted',
        app: 'Website',
        output: [
          ['From', 'Daniel, clinic manager'],
          ['Message', '“We have 3 locations and book everything by phone. Can you help?”'],
        ],
      },
      {
        title: 'AI qualifies the lead',
        app: 'AI model',
        output: [
          ['Need', 'Online booking'],
          ['Size', '3 locations'],
          ['Fit', 'Strong'],
        ],
      },
      {
        title: 'Calendar is checked',
        app: 'Calendar',
        output: [
          ['Open times', 'Tuesday 10:00, Wednesday 14:00'],
          ['Call length', '30 minutes'],
        ],
      },
      {
        title: 'You approve the invite',
        app: 'Your decision',
        needsApproval: true,
        output: [
          ['Draft', '“Hi Daniel, yes, we can. Would Tuesday at 10:00 or Wednesday at 14:00 suit you for a short call?”'],
        ],
      },
      {
        title: 'Follow-up is scheduled',
        app: 'Email and CRM',
        output: [
          ['Email', 'Sent to Daniel'],
          ['CRM', 'Lead added with a summary'],
          ['Follow-up', 'In 2 days if there is no answer'],
        ],
      },
    ],
    outcome: 'The lead gets a personal answer while they are still interested.',
  },
];
