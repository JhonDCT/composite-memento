import { DocumentElement } from '../models/document-element.interface';
import { DocumentItemMemento } from './memento/document-item.memento';

// LEAF: Un documento individual
export class DocumentItem implements DocumentElement {
  id: string;
  nombre: string;
  activo: boolean;
  descripcion: string;
  fechaCreacion: Date;

  constructor(id: string, nombre: string, descripcion: string, activo = true) {
    this.id = id;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.activo = activo;
    this.fechaCreacion = new Date();
  }

  toggleActivo(): void {
    this.activo = !this.activo;
  }

  getInfo(): string {
    return `📄 ${this.nombre} - ${this.descripcion} (${this.activo ? '✅' : '❌'})`;
  }

  // Patrón Memento: Crear un memento con el estado actual
  createMemento(): DocumentItemMemento {
    return new DocumentItemMemento(
      this.id,
      this.nombre,
      this.descripcion,
      this.activo
    );
  }

  // Patrón Memento: Restaurar desde un memento
  restoreFromMemento(memento: DocumentItemMemento): void {
    this.nombre = memento.getNombre();
    this.descripcion = memento.getDescripcion();
    this.activo = memento.getActivo();
  }
}

