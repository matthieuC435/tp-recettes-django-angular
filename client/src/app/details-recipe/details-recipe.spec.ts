import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailsRecipe } from './details-recipe';

describe('DetailsRecipe', () => {
  let component: DetailsRecipe;
  let fixture: ComponentFixture<DetailsRecipe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsRecipe],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailsRecipe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
