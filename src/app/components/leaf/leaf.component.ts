import { Component } from '@angular/core';
import { ComponentComposite } from '../component.interface';

@Component({
  selector: 'app-leaf',
  imports: [],
  templateUrl: './leaf.component.html',
  styleUrl: './leaf.component.scss'
})
export class LeafComponent implements ComponentComposite {

  execute(): void {
    // Implementation for executing the leaf component
  }
}
