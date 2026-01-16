import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TareasDiarias } from './tareas-diarias';

describe('TareasDiarias', () => {
  let component: TareasDiarias;
  let fixture: ComponentFixture<TareasDiarias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TareasDiarias]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TareasDiarias);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
