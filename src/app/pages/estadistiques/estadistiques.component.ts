import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-estadistiques',
  imports: [],
  templateUrl: './estadistiques.component.html',
  styleUrl: './estadistiques.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager
})
export class Estadistiques {
  public estadistiques = [
    { titol: 'Força', descripcio: 'Exercicis orientats al desenvolupament de la força.' },
    { titol: 'Resistència', descripcio: 'Exercicis per millorar la resistència muscular.' },
    { titol: 'Flexibilitat', descripcio: 'Exercicis per treballar la mobilitat i flexibilitat.' }
  ];
}
