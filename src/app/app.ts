import { Component, inject, signal } from '@angular/core';
import { Produtos } from './services/produtos';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
  //constructor(private produtoService: Produtos){}
  private produtoService = inject(Produtos);
}
