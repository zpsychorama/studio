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
  { id: 'txn1', type: 'revenue', date: '2024-07-15', amount: 1200, category: 'Diseño Web', description: 'Cliente A - Proyecto Alfa' },
  { id: 'txn2', type: 'expense', date: '2024-07-14', amount: 50, category: 'Software', description: 'Suscripción a Figma' },
  { id: 'txn3', type: 'revenue', date: '2024-07-12', amount: 800, category: 'Consultoría', description: 'Cliente B - Por hora' },
  { id: 'txn4', type: 'expense', date: '2024-07-11', amount: 250, category: 'Marketing', description: 'Anuncios en línea' },
  { id: 'txn5', type: 'revenue', date: '2024-07-10', amount: 2500, category: 'Desarrollo Web', description: 'Cliente C - Proyecto Gamma' },
  { id: 'txn6', type: 'expense', date: '2024-07-09', amount: 120, category: 'Suministros de Oficina', description: 'Teclado Nuevo' },
  { id: 'txn7', type: 'revenue', date: '2024-06-25', amount: 750, category: 'Diseño Web', description: 'Cliente D - Proyecto Pequeño' },
  { id: 'txn8', type: 'expense', date: '2024-06-20', amount: 300, category: 'Servicios', description: 'Factura de Internet' },
  { id: 'txn9', type: 'revenue', date: '2024-06-18', amount: 1500, category: 'Consultoría', description: 'Cliente A - Retainer' },
  { id: 'txn10', type: 'expense', date: '2024-06-15', amount: 75, category: 'Software', description: 'Suscripción a Genkit AI' },
];

const today = new Date();
export const appointments: Appointment[] = [
    {
        id: 'apt1',
        title: 'Inicio de proyecto con Cliente A',
        date: today,
        startTime: '10:00',
        endTime: '11:00',
        notes: 'Discutir requisitos del Proyecto Alfa.'
    },
    {
        id: 'apt2',
        title: 'Revisión de diseño con Cliente B',
        date: today,
        startTime: '14:00',
        endTime: '15:00',
        notes: 'Finalizar las maquetas de UI/UX.'
    },
    {
        id: 'apt3',
        title: 'Reunión de equipo',
        date: new Date(today.getTime() + 24 * 60 * 60 * 1000), // Tomorrow
        startTime: '09:00',
        endTime: '09:15',
        notes: 'Actualización diaria del progreso.'
    },
    {
        id: 'apt4',
        title: 'Seguimiento con Cliente C',
        date: new Date(today.getTime() + 2 * 24 * 60 * 60 * 1000), // In 2 days
        startTime: '11:30',
        endTime: '12:00',
        notes: 'Discutir el pago del hito.'
    }
];
