import {
  Component,
  ChangeDetectionStrategy,
  OnInit,
  inject,
  ChangeDetectorRef,
} from '@angular/core';
import { ExerciciFormulari } from './exercici-formulari/exercici-formulari.component';
import { DatePipe } from '@angular/common';

import { Exercici } from '../../models/exercici.model';
import { ExercicisService } from '../../services/exercicis.service';
import { ExerciciList } from '../../components/exercici-list/exercici-list.component';
import { ExerciciFilters } from '../../components/exercici-filters/exercici-filters.component';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-exercicis',
  imports: [ExerciciList, ExerciciFilters, ExerciciFormulari, DatePipe],
  templateUrl: './exercicis.component.html',
  styleUrl: './exercicis.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class Exercicis implements OnInit {
  private exercicisService = inject(ExercicisService);
  private cdr = inject(ChangeDetectorRef);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  public exercicis: Exercici[] = [];
  public exercicisFiltrats: Exercici[] = [];
  public exerciciSeleccionat: Exercici | null = null;
  public carregant = false;
  public error: string | null = null;

    public missatgeCreacio = '';

  ngOnInit(): void {
    this.exercicisService.carregant$.subscribe((carregant) => {
      this.carregant = carregant;
      this.cdr.markForCheck();
    });

    this.exercicisService.error$.subscribe((error) => {
      this.error = error;
      this.cdr.markForCheck();
    });

    this.exercicisService.exercicis$.subscribe((exercicisAdaptats) => {
      this.exercicis = exercicisAdaptats;

      const cerca = this.route.snapshot.queryParamMap.get('cerca') ?? '';
      const categoria = this.route.snapshot.queryParamMap.get('categoria') ?? 'Totes';

      this.actualitzarExercicisFiltrats(cerca, categoria);
      this.cdr.markForCheck();
    });

    this.route.queryParamMap.subscribe((params) => {
      const cerca = params.get('cerca') ?? '';
      const categoria = params.get('categoria') ?? 'Totes';

      this.actualitzarExercicisFiltrats(cerca, categoria);
      this.cdr.markForCheck();
    });
  }

  private actualitzarExercicisFiltrats(text: string, categoria: string): void {
    this.exercicisFiltrats = this.exercicis.filter((exercici) => {
      const coincideixText = exercici.nom.toLowerCase().includes(text.trim().toLowerCase());

      const coincideixCategoria = categoria === 'Totes' || exercici.categoria === categoria;

      return coincideixText && coincideixCategoria;
    });
  }

  public aplicarFiltres(filtres: { text: string; categoria: string }): void {
    this.exercicisFiltrats = this.exercicis.filter((exercici) => {
      const coincideixText = exercici.nom.toLowerCase().includes(filtres.text.trim().toLowerCase());

      const coincideixCategoria =
        filtres.categoria === 'Totes' || exercici.categoria === filtres.categoria;

      return coincideixText && coincideixCategoria;
    });

    this.router.navigate([], {
      queryParams: {
        cerca: filtres.text || null,
        categoria: filtres.categoria === 'Totes' ? null : filtres.categoria,
      },
      queryParamsHandling: 'merge',
    });
  }

  public seleccionarExercici(exercici: Exercici): void {
    this.exerciciSeleccionat = exercici;
    this.router.navigate(['/exercicis', exercici.id]);
  }

  public reintentar(): void {
    this.exercicisService.reintentarUltimaConsulta();
  }
}
