import { Category } from '../models/category.interface';

// Composite: Categoría que puede contener otras categorías
export class CategoryGroup implements Category {
  name: string;
  icon?: string;
  private children: Category[] = [];

  constructor(name: string, icon?: string) {
    this.name = name;
    this.icon = icon;
  }

  add(category: Category): void {
    if (!this.children.includes(category)) {
      this.children.push(category);
    }
  }

  remove(category: Category): void {
    const index = this.children.indexOf(category);
    if (index !== -1) {
      this.children.splice(index, 1);
    }
  }

  getChildren(): Category[] {
    return this.children;
  }

  getDescription(): string {
    return `Grupo: ${this.name} (${this.children.length} subcategorías)`;
  }

  // Obtiene todas las categorías de forma recursiva (plegadas)
  getAllCategories(): Category[] {
    let all: Category[] = [];
    this.children.forEach(child => {
      all.push(child);
      if ('getChildren' in child && child.getChildren) {
        const group = child as CategoryGroup;
        all = all.concat(group.getAllCategories());
      }
    });
    return all;
  }

  // Cuenta todas las categorías hoja
  countLeaves(): number {
    let count = 0;
    this.children.forEach(child => {
      if ('getChildren' in child && child.getChildren) {
        const group = child as CategoryGroup;
        count += group.countLeaves();
      } else {
        count++;
      }
    });
    return count;
  }
}
