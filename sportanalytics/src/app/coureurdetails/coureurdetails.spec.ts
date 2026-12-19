import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Coureurdetails } from './coureurdetails';

describe('Coureurdetails', () => {
  let component: Coureurdetails;
  let fixture: ComponentFixture<Coureurdetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Coureurdetails],
    }).compileComponents();

    fixture = TestBed.createComponent(Coureurdetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
