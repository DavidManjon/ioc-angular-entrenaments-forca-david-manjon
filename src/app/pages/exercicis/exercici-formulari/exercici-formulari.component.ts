import { Component, ChangeDetectionStrategy, EventEmitter, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExercicisService } from '../../../services/exercicis.service';

@Component({
  selector: 'app-exercici-formulari',
  imports: [FormsModule],
  templateUrl: './exercici-formulari.component.html',
  styleUrl: './exercici-formulari.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExerciciFormulari {
  private exercicisService = inject(ExercicisService);

  @Output() exerciciCreat = new EventEmitter<string>();

  public nouExercici = {
    nom: '',
    descripcio: '',
    categoria: 'Força',
    data: '2026-11-14',
    nivell: 'Principiant',
    series: 3,
    destacat: false,
  };

  public crearExercici(): void {
    this.exercicisService.crearExercici(this.nouExercici).subscribe({
      next: (exerciciCreat) => {
        this.exerciciCreat.emit(`Exercici "${exerciciCreat.nom}" creat correctament.`);

        this.nouExercici = {
          nom: '',
          descripcio: '',
          categoria: 'Força',
          data: '2026-11-14',
          nivell: 'Principiant',
          series: 3,
          destacat: false,
        };
      },
      error: () => {
        this.exerciciCreat.emit('No s’ha pogut crear l’exercici.');
      },
    });
  }
}
