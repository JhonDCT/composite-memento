import { DocumentItemMemento } from './document-item.memento';

// Patrón Caretaker: Gestiona los mementos
export class MementoCaretaker {
  private mementos: Map<string, DocumentItemMemento> = new Map();

  // Guardar el estado actual de un documento
  saveMemento(docId: string, memento: DocumentItemMemento): void {
    this.mementos.set(docId, memento);
  }

  // Obtener el memento guardado
  getMemento(docId: string): DocumentItemMemento | undefined {
    return this.mementos.get(docId);
  }

  // Limpiar todos los mementos
  clearAll(): void {
    this.mementos.clear();
  }

  // Obtener todos los IDs guardados
  getAllMementoIds(): string[] {
    return Array.from(this.mementos.keys());
  }

  // Verificar si existe un memento para un documento
  hasMemento(docId: string): boolean {
    return this.mementos.has(docId);
  }
}
