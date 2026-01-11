import { Category } from '../models/category.interface';

// Leaf: Categoría simple sin subcategorías
export class ProductCategory implements Category {
  name: string;
  icon?: string;

  constructor(name: string, icon?: string) {
    this.name = name;
    this.icon = icon;
  }

  getDescription(): string {
    return `Categoría: ${this.name}`;
  }
}
