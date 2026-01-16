import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-scrum-card',
  imports: [],
  templateUrl: './scrum-card.html',
  styleUrl: './scrum-card.css',
})
export class ScrumCard {
  // Aqui voy a definir los datos con los que funcionará la tarjeta para que de esta forma sea 100% reutilizable
  @Input() imagen: string = '';
  @Input() altText: string = '';
  @Input() titulo: string = '';
  @Input() descripcion: string = '';
}
