import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Coureurs } from './coureurs';

describe('Coureurs', () => {
  let component: Coureurs;
  let fixture: ComponentFixture<Coureurs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Coureurs],
    }).compileComponents();

    fixture = TestBed.createComponent(Coureurs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
