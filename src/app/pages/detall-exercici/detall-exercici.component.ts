import { Component, ChangeDetectionStrategy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ExercicisService } from '../../services/exercicis.service';
import { Exercici } from '../../models/exercici.model';

@Component({
  selector: 'app-detall-exercici',
  imports: [RouterLink],
  templateUrl: './detall-exercici.component.html',
  styleUrl: './detall-exercici.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class DetallExercici implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private exercicisService = inject(ExercicisService);

  public exercici: Exercici | undefined;
  public pestanya = 'detall';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.route.queryParamMap.subscribe((params) => {
      const tab = params.get('tab');
      this.pestanya = ['detall', 'places', 'data'].includes(tab ?? '') ? tab! : 'detall';
    });

    this.exercicisService.exercicis$.subscribe((exercicis) => {
      this.exercici = exercicis.find((exercici) => exercici.id === id);
    });
  }

  public canviarPestanya(tab: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }
}
