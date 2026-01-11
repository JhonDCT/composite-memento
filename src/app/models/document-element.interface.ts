// Interfaz base del patrón Composite
export interface DocumentElement {
  id: string;
  nombre: string;
  activo: boolean;

  // Operaciones comunes
  toggleActivo(): void;
  getInfo(): string;

  // Solo en el composite
  eliminar?(id: string): void;
  obtenerTodos?(): DocumentElement[];
  cambiarModo?(modo: 'lectura' | 'edicion'): void;
}
