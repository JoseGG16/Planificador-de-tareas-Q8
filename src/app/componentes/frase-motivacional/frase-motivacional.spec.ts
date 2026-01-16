import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FraseMotivacional } from './frase-motivacional';

describe('FraseMotivacional', () => {
  let component: FraseMotivacional;
  let fixture: ComponentFixture<FraseMotivacional>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FraseMotivacional]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FraseMotivacional);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
