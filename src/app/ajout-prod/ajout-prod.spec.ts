import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjoutProd } from './ajout-prod';

describe('AjoutProd', () => {
  let component: AjoutProd;
  let fixture: ComponentFixture<AjoutProd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AjoutProd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AjoutProd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
