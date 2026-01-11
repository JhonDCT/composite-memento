// Patrón Memento: Guarda el estado de un DocumentItem
export class DocumentItemMemento {
  private id: string;
  private nombre: string;
  private descripcion: string;
  private activo: boolean;
  private timestamp: Date;

  constructor(id: string, nombre: string, descripcion: string, activo: boolean) {
    this.id = id;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.activo = activo;
    this.timestamp = new Date();
  }

  getId(): string {
    return this.id;
  }

  getNombre(): string {
    return this.nombre;
  }

  getDescripcion(): string {
    return this.descripcion;
  }

  getActivo(): boolean {
    return this.activo;
  }

  getTimestamp(): Date {
    return this.timestamp;
  }
}
