import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScrumCard } from './scrum-card';

describe('ScrumCard', () => {
  let component: ScrumCard;
  let fixture: ComponentFixture<ScrumCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScrumCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScrumCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
