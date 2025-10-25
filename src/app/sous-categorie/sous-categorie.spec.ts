import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SousCategorie } from './sous-categorie';

describe('SousCategorie', () => {
  let component: SousCategorie;
  let fixture: ComponentFixture<SousCategorie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SousCategorie]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SousCategorie);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
