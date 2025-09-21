export type Transaction = {
  id: string;
  type: 'revenue' | 'expense';
  date: string;
  amount: number;
  category: string;
  description: string;
};

export type Appointment = {
  id: string;
  title: string;
  date: Date;
  startTime: string;
  endTime:string;
  notes?: string;
};

export const transactions: Transaction[] = [
  { id: 'txn1', type: 'revenue', date: '2024-07-15', amount: 1200, category: 'Web Design', description: 'Client A - Project Alpha' },
  { id: 'txn2', type: 'expense', date: '2024-07-14', amount: 50, category: 'Software', description: 'Figma Subscription' },
  { id: 'txn3', type: 'revenue', date: '2024-07-12', amount: 800, category: 'Consulting', description: 'Client B - Hourly' },
  { id: 'txn4', type: 'expense', date: '2024-07-11', amount: 250, category: 'Marketing', description: 'Online Ads' },
  { id: 'txn5', type: 'revenue', date: '2024-07-10', amount: 2500, category: 'Web Development', description: 'Client C - Project Gamma' },
  { id: 'txn6', type: 'expense', date: '2024-07-09', amount: 120, category: 'Office Supplies', description: 'New Keyboard' },
  { id: 'txn7', type: 'revenue', date: '2024-06-25', amount: 750, category: 'Web Design', description: 'Client D - Small Project' },
  { id: 'txn8', type: 'expense', date: '2024-06-20', amount: 300, category: 'Utilities', description: 'Internet Bill' },
  { id: 'txn9', type: 'revenue', date: '2024-06-18', amount: 1500, category: 'Consulting', description: 'Client A - Retainer' },
  { id: 'txn10', type: 'expense', date: '2024-06-15', amount: 75, category: 'Software', description: 'Genkit AI Subscription' },
];

const today = new Date();
export const appointments: Appointment[] = [
    {
        id: 'apt1',
        title: 'Project Kickoff with Client A',
        date: today,
        startTime: '10:00',
        endTime: '11:00',
        notes: 'Discuss Project Alpha requirements.'
    },
    {
        id: 'apt2',
        title: 'Design Review with Client B',
        date: today,
        startTime: '14:00',
        endTime: '15:00',
        notes: 'Finalize the UI/UX mockups.'
    },
    {
        id: 'apt3',
        title: 'Team Standup',
        date: new Date(today.getTime() + 24 * 60 * 60 * 1000), // Tomorrow
        startTime: '09:00',
        endTime: '09:15',
        notes: 'Daily progress update.'
    },
    {
        id: 'apt4',
        title: 'Follow-up with Client C',
        date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000), // In 2 days
        startTime: '11:30',
        endTime: '12:00',
        notes: 'Discuss milestone payment.'
    }
];
