// Interfaz del patrón Composite
export interface Category {
  name: string;
  icon?: string;
  getDescription(): string;
  getChildren?(): Category[];
  add?(category: Category): void;
  remove?(category: Category): void;
}
