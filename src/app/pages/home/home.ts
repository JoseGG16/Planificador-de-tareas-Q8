import { Component } from '@angular/core';
import { TareasDiarias } from '../../componentes/tareas-diarias/tareas-diarias';
import { FraseMotivacional } from '../../componentes/frase-motivacional/frase-motivacional';
import { ScrumBoard } from '../../componentes/scrum-board/scrum-board';


@Component({
  selector: 'app-home',
  imports: [TareasDiarias,FraseMotivacional,ScrumBoard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
