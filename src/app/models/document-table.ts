import { DocumentElement } from '../models/document-element.interface';
import { DocumentItem } from './document-item';

// COMPOSITE: Tabla de documentos que contiene múltiples DocumentItems
export class DocumentTable implements DocumentElement {
  id: string;
  nombre: string;
  activo: boolean;
  modo: 'lectura' | 'edicion' = 'lectura';
  private documentos: DocumentItem[] = [];
  
  // Propiedades de paginación
  itemsPorPagina: number = 5;
  paginaActual: number = 1;

  constructor(id: string, nombre: string, activo = true) {
    this.id = id;
    this.nombre = nombre;
    this.activo = activo;
  }

  // Gestión de documentos
  agregarDocumento(documento: DocumentItem): void {
    if (!this.documentos.find(d => d.id === documento.id)) {
      this.documentos.push(documento);
    }
  }

  eliminar(id: string): void {
    this.documentos = this.documentos.filter(doc => doc.id !== id);
    // Ajustar paginación si es necesario
    if (this.documentos.length > 0 && this.paginaActual > this.obtenerTotalPaginas()) {
      this.paginaActual = this.obtenerTotalPaginas();
    }
  }

  obtenerTodos(): DocumentElement[] {
    return this.documentos;
  }

  // Métodos de paginación
  obtenerDocumentosPaginados(): DocumentItem[] {
    const inicio = (this.paginaActual - 1) * this.itemsPorPagina;
    const fin = inicio + this.itemsPorPagina;
    return this.documentos.slice(inicio, fin);
  }

  obtenerTotalPaginas(): number {
    return Math.ceil(this.documentos.length / this.itemsPorPagina);
  }

  irAPagina(pagina: number): void {
    const totalPaginas = this.obtenerTotalPaginas();
    if (pagina >= 1 && pagina <= totalPaginas) {
      this.paginaActual = pagina;
    }
  }

  paginaAnterior(): void {
    if (this.paginaActual > 1) {
      this.paginaActual--;
    }
  }

  paginaSiguiente(): void {
    if (this.paginaActual < this.obtenerTotalPaginas()) {
      this.paginaActual++;
    }
  }

  cambiarItemsPorPagina(cantidad: number): void {
    this.itemsPorPagina = cantidad;
    if (this.paginaActual > this.obtenerTotalPaginas()) {
      this.paginaActual = this.obtenerTotalPaginas();
    }
  }

  // Cambiar modo (lectura/edición) - afecta a todos los documentos
  cambiarModo(modo: 'lectura' | 'edicion'): void {
    this.modo = modo;
    console.log(`📋 Tabla en modo ${modo}`);
  }

  // Operaciones en lote
  toggleActivo(): void {
    this.activo = !this.activo;
    this.documentos.forEach(doc => {
      doc.activo = this.activo;
    });
  }

  // Activar/desactivar múltiples documentos
  toggleMultiples(ids: string[]): void {
    this.documentos.forEach(doc => {
      if (ids.includes(doc.id)) {
        doc.toggleActivo();
      }
    });
  }

  // Obtener cantidad de documentos activos
  contarActivos(): number {
    return this.documentos.filter(d => d.activo).length;
  }

  getInfo(): string {
    return `📋 ${this.nombre} - ${this.documentos.length} documentos (${this.contarActivos()} activos)`;
  }
}
