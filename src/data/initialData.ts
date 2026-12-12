import { Book, StoreSettings } from '../types';
import rawBooks from '../../data/books.json';
import rawSettings from '../../data/settings.json';

export const DEFAULT_SELECTED_EDITIONS_IMAGE =
  '/uploads/selected_editions.webp';

export interface SelectedEditionsPreset {
  id: string;
  name: string;
  url: string;
  description: string;
}

export const SELECTED_EDITIONS_PRESETS: SelectedEditionsPreset[] = [
  {
    id: 'current-banner',
    name: 'Ediciones Selectas Books EM (Actual)',
    url: '/uploads/selected_editions.webp',
    description: 'Composición editorial actual con libros y tonos café cálidos.',
  },
  {
    id: 'vintage-coffee',
    name: 'Café & Libros Vintage',
    url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=900&q=80',
    description: 'Taza de cerámica, libro abierto y atmósfera cálida de lectura.',
  },
  {
    id: 'antique-library',
    name: 'Biblioteca Clásica de Roble',
    url: 'https://images.unsplash.com/photo-1507842229458-77905563540c?auto=format&fit=crop&w=900&q=80',
    description: 'Estanterías señoriales con iluminación dorada cálida.',
  },
  {
    id: 'cozy-stack',
    name: 'Pila de Novelas & Taza de Té',
    url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
    description: 'Libros encuadernados con tonos tierra y estética editorial.',
  },
  {
    id: 'botanical-reading',
    name: 'Rincón Botánico & Lectura',
    url: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80',
    description: 'Luz natural matutina entre páginas y plantas decorativas.',
  },
  {
    id: 'open-pages-sunlight',
    name: 'Páginas al Sol & Café',
    url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80',
    description: 'Detalle de encuadernación artística y lectura relajante.',
  },
  {
    id: 'warm-bookshelf',
    name: 'Estantes Iluminados Books EM',
    url: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=900&q=80',
    description: 'Colección de tomos selectos en madera envejecida.',
  },
];

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  storeName: (rawSettings as any).storeName || 'Books EM',
  tagline: (rawSettings as any).tagline || 'Un espacio pensado para quienes viven cada página con el corazón 🤎☕. Seleccionamos títulos que despiertan la imaginación, enriquecen el pensamiento crítico y acompañan tus momentos de lectura.',
  whatsappNumber: (rawSettings as any).whatsappNumber || '584143270613',
  whatsappTemplate: (rawSettings as any).whatsappTemplate || '¡Hola! ✨ Me interesa adquirir el libro [escribe aquí el título y autor]. ¿Tienen disponibilidad y cómo sería el método de pago y envío? ¡Gracias! 🤎📚',
  currencySymbol: (rawSettings as any).currencySymbol || '€',
  defaultCurrency: ((rawSettings as any).defaultCurrency as any) || 'USD',
  paymentMethods: (rawSettings as any).paymentMethods || 'Pago Móvil, Transferencia Bancaria (Banesco, Mercantil, BDV), Zelle, Efectivo en divisas ($ y €) y PayPal',
  contactEmail: (rawSettings as any).contactEmail || 'booksem22@gmail.com',
  storeLocation: (rawSettings as any).storeLocation || 'Valencia / Naguanagua (Envíos a todo el país)',
  adminUsername: (rawSettings as any).adminUsername || 'dylan123456',
  adminPassword: (rawSettings as any).adminPassword || '12345678',
  selectedEditionsImage: (rawSettings as any).selectedEditionsImage || '/uploads/selected_editions.webp',
  updatedAt: (rawSettings as any).updatedAt || Date.now(),
};

export const INITIAL_BOOKS: Book[] = (rawBooks as unknown) as Book[];

export const PRESET_COVER_SUGGESTIONS = [
  { label: 'Libro Antiguo Elegante', url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=700&q=80' },
  { label: 'Portada Moderna Abierta', url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80' },
  { label: 'Estante de Libros Cálido', url: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=700&q=80' },
  { label: 'Lectura con Café', url: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=700&q=80' },
  { label: 'Libro Clásico Marrón', url: 'https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&w=700&q=80' },
  { label: 'Páginas Iluminadas', url: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=700&q=80' },
  { label: 'Cuaderno y Pluma', url: 'https://images.unsplash.com/photo-1532012164546-f432f2e3777f?auto=format&fit=crop&w=700&q=80' },
];
