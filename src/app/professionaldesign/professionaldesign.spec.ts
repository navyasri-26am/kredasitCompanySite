import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Professionaldesign } from './professionaldesign';

describe('Professionaldesign', () => {
  let component: Professionaldesign;
  let fixture: ComponentFixture<Professionaldesign>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Professionaldesign]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Professionaldesign);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
