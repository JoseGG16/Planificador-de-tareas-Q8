import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-boton',
  imports: [],
  templateUrl: './boton.html',
  styleUrl: './boton.css',
})
export class Boton {
  @Input() texto: string = 'Aceptar';
  @Input() tipo: string = 'button';
}
