import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Exercici } from '../../models/exercici.model';
import { ExerciciCard } from '../exercici-card/exercici-card.component';

@Component({
  selector: 'app-exercici-list',
  imports: [ExerciciCard, ScrollingModule],
  templateUrl: './exercici-list.component.html',
  styleUrl: './exercici-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExerciciList {
  @Input() exercicis: Exercici[] = [];

  @Output() exerciciSeleccionat = new EventEmitter<Exercici>();

  public seleccionarExercici(exercici: Exercici): void {
    this.exerciciSeleccionat.emit(exercici);
  }

  public trackById(index: number, exercici: Exercici): number {
    return exercici.id;
  }
}
