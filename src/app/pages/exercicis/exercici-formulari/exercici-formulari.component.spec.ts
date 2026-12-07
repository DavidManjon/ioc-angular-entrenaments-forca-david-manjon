import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExerciciFormulari } from './exercici-formulari.component';

describe('ExerciciFormulari', () => {
  let component: ExerciciFormulari;
  let fixture: ComponentFixture<ExerciciFormulari>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExerciciFormulari],
    }).compileComponents();

    fixture = TestBed.createComponent(ExerciciFormulari);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
