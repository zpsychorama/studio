import { isToday, isWithinInterval, startOfDay, endOfDay } from 'date-fns';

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

export type Module = 'dashboard' | 'reports' | 'calendar' | 'settings' | 'clientes';

export type Company = {
  id: string;
  name: string;
  userCount: number;
  userLimit: number;
  modules: Record<Module, boolean>;
};

export type Order = {
  id: string;
  companyId: string;
  date: Date;
  product: string;
  quantity: number;
  status: 'pending' | 'shipped' | 'delivered';
};

export type Client = {
    id: string;
    nro: number;
    nombreCliente: string;
    industria: string;
    status: 'activo' | 'inactivo' | 'potencial';
    pais: string;
    ciudad: string;
    direccion: string;
    aplicacionesContratadas: string[];
    usuariosContratados: number;
    usuariosWeb: number;
    usuariosDisponibles: number;
    integracion: boolean;
    partner: string;
    contacto: {
        nombre: string;
        cargo: string;
        usuario: string;
        contrasena: string;
    };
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

export const companies: Company[] = [
  { id: 'comp1', name: 'Tech Solutions Inc.', userCount: 8, userLimit: 10, modules: { dashboard: true, reports: true, calendar: true, settings: true, clientes: true } },
  { id: 'comp2', name: 'Innovate Creations', userCount: 5, userLimit: 5, modules: { dashboard: true, reports: false, calendar: true, settings: false, clientes: true } },
  { id: 'comp3', name: 'Quantum Logistics', userCount: 12, userLimit: 15, modules: { dashboard: true, reports: true, calendar: false, settings: true, clientes: true } },
  { id: 'comp4', name: 'Digital Synergies', userCount: 3, userLimit: 5, modules: { dashboard: true, reports: false, calendar: false, settings: false, clientes: false } },
];

export const orders: Order[] = [
  // Pedidos de hoy
  { id: 'ord1', companyId: 'comp1', date: new Date(), product: 'Laptop Pro', quantity: 5, status: 'pending' },
  { id: 'ord2', companyId: 'comp1', date: new Date(), product: 'Monitor UltraWide', quantity: 10, status: 'shipped' },
  { id: 'ord3', companyId: 'comp2', date: new Date(), product: 'Kit de Diseño', quantity: 2, status: 'delivered' },
  
  // Pedidos históricos
  { id: 'ord4', companyId: 'comp3', date: new Date(new Date().setDate(new Date().getDate() - 1)), product: 'Servidor de Datos', quantity: 1, status: 'delivered' },
  { id: 'ord5', companyId: 'comp1', date: new Date(new Date().setDate(new Date().getDate() - 2)), product: 'Silla Ergonómica', quantity: 3, status: 'delivered' },
  { id: 'ord6', companyId: 'comp2', date: new Date(new Date().setDate(new Date().getDate() - 3)), product: 'Tableta Gráfica', quantity: 1, status: 'delivered' },
  { id: 'ord7', companyId: 'comp1', date: new Date(new Date().setDate(new Date().getDate() - 5)), product: 'Teclado Mecánico', quantity: 5, status: 'shipped' },
  { id: 'ord8', companyId: 'comp3', date: new Date(new Date().setDate(new Date().getDate() - 7)), product: 'Router de Red', quantity: 2, status: 'delivered' },
];

export const clients: Client[] = [
    { 
        id: 'cli-1',
        nro: 1, 
        nombreCliente: 'FMC', 
        industria: 'Tecnología', 
        status: 'activo', 
        pais: 'España', 
        ciudad: 'Madrid',
        direccion: 'Calle Falsa 123',
        aplicacionesContratadas: ['ERP', 'CRM'],
        usuariosContratados: 50,
        usuariosWeb: 45,
        usuariosDisponibles: 5,
        integracion: true,
        partner: 'Partner A',
        contacto: { nombre: 'Juan Pérez', cargo: 'Gerente de TI', usuario: 'jperez', contrasena: 'Password123' }
    },
    { 
        id: 'cli-2',
        nro: 2, 
        nombreCliente: 'G&J', 
        industria: 'Consultoría', 
        status: 'potencial', 
        pais: 'México', 
        ciudad: 'Ciudad de México',
        direccion: 'Avenida Siempre Viva 742',
        aplicacionesContratadas: ['CRM'],
        usuariosContratados: 20,
        usuariosWeb: 10,
        usuariosDisponibles: 10,
        integracion: false,
        partner: 'Partner B',
        contacto: { nombre: 'Ana García', cargo: 'Directora de Operaciones', usuario: 'agarcia', contrasena: 'Ana.G#2024' }
    },
    { 
        id: 'cli-3',
        nro: 3, 
        nombreCliente: 'LogiCorp', 
        industria: 'Logística', 
        status: 'inactivo', 
        pais: 'Argentina', 
        ciudad: 'Buenos Aires',
        direccion: 'Calle Luna, 45',
        aplicacionesContratadas: ['ERP'],
        usuariosContratados: 100,
        usuariosWeb: 98,
        usuariosDisponibles: 2,
        integracion: true,
        partner: 'Partner C',
        contacto: { nombre: 'Carlos Sanchez', cargo: 'Jefe de Logística', usuario: 'csanchez', contrasena: 'Logi_Corp_Pass' }
    },
    { 
        id: 'cli-4',
        nro: 4, 
        nombreCliente: 'SaludPlus', 
        industria: 'Salud', 
        status: 'activo', 
        pais: 'Colombia', 
        ciudad: 'Bogotá',
        direccion: 'Carrera 7, 11-10',
        aplicacionesContratadas: ['ERP', 'Gestión de Pacientes'],
        usuariosContratados: 150,
        usuariosWeb: 140,
        usuariosDisponibles: 10,
        integracion: true,
        partner: 'Partner A',
        contacto: { nombre: 'Lucia Fernández', cargo: 'Directora Médica', usuario: 'lfernandez', contrasena: 'Salud+2023' }
    },
    { 
        id: 'cli-5',
        nro: 5, 
        nombreCliente: 'RetailMax', 
        industria: 'Retail', 
        status: 'activo', 
        pais: 'Chile', 
        ciudad: 'Santiago',
        direccion: 'Apoquindo 5000',
        aplicacionesContratadas: ['ERP', 'CRM', 'POS'],
        usuariosContratados: 200,
        usuariosWeb: 200,
        usuariosDisponibles: 0,
        integracion: true,
        partner: 'Partner D',
        contacto: { nombre: 'Miguel Torres', cargo: 'Gerente Comercial', usuario: 'mtorres', contrasena: 'MaxRetail!*' }
    },
    { 
        id: 'cli-6',
        nro: 6, 
        nombreCliente: 'EducaTech', 
        industria: 'Educación', 
        status: 'potencial', 
        pais: 'Perú', 
        ciudad: 'Lima',
        direccion: 'Av. Javier Prado 123',
        aplicacionesContratadas: [],
        usuariosContratados: 30,
        usuariosWeb: 0,
        usuariosDisponibles: 30,
        integracion: false,
        partner: 'Partner B',
        contacto: { nombre: 'Sofía Rojas', cargo: 'Coordinadora Académica', usuario: 'srojas', contrasena: 'Educa_Tech_21' }
    },
    { 
        id: 'cli-7',
        nro: 7, 
        nombreCliente: 'ConstruWorld', 
        industria: 'Construcción', 
        status: 'inactivo', 
        pais: 'Ecuador', 
        ciudad: 'Quito',
        direccion: 'Av. de los Shyris 5-50',
        aplicacionesContratadas: ['ERP'],
        usuariosContratados: 80,
        usuariosWeb: 75,
        usuariosDisponibles: 5,
        integracion: false,
        partner: 'Partner C',
        contacto: { nombre: 'Ricardo Morales', cargo: 'Jefe de Obra', usuario: 'rmorales', contrasena: 'World@Const' }
    },
    {
        id: 'cli-8',
        nro: 8,
        nombreCliente: 'FinanzasGlobal',
        industria: 'Finanzas',
        status: 'activo',
        pais: 'Uruguay',
        ciudad: 'Montevideo',
        direccion: '18 de Julio 999',
        aplicacionesContratadas: ['CRM', 'Software Contable'],
        usuariosContratados: 60,
        usuariosWeb: 55,
        usuariosDisponibles: 5,
        integracion: true,
        partner: 'Partner A',
        contacto: { nombre: 'Gabriela Rossi', cargo: 'Analista Financiera', usuario: 'grossi', contrasena: 'Global-Fin' }
    }
];


export const availableModules: {id: Module, name: string}[] = [
    { id: 'dashboard', name: 'Panel de Control' },
    { id: 'reports', name: 'Informes' },
    { id: 'calendar', name: 'Calendario' },
    { id: 'settings', name: 'Configuración' },
    { id: 'clientes', name: 'Clientes' },
]

export const getOrdersForToday = (companyId: string) => {
    return orders.filter(order => order.companyId === companyId && isToday(order.date));
}

export const getOrdersByDateRange = (companyId: string, startDate: Date, endDate: Date) => {
  return orders.filter(order => 
    order.companyId === companyId && 
    isWithinInterval(order.date, { start: startOfDay(startDate), end: endOfDay(endDate) })
  );
};
