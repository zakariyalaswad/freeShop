import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Inspecter } from './inspecter';

describe('Inspecter', () => {
  let component: Inspecter;
  let fixture: ComponentFixture<Inspecter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inspecter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Inspecter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
