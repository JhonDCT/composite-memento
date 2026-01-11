import { DocumentElement } from '../models/document-element.interface';
import { DocumentTable } from './document-table';

// Componente Usuario que contiene la tabla de documentos
export class Usuario {
  id: string;
  nombre: string;
  email: string;
  documentoTable: DocumentTable;

  constructor(id: string, nombre: string, email: string, documentoTable: DocumentTable) {
    this.id = id;
    this.nombre = nombre;
    this.email = email;
    this.documentoTable = documentoTable;
  }

  getInfo(): string {
    return `👤 ${this.nombre} (${this.email}) - ${this.documentoTable.getInfo()}`;
  }
}
