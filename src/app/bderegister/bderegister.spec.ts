import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bderegister } from './bderegister';

describe('Bderegister', () => {
  let component: Bderegister;
  let fixture: ComponentFixture<Bderegister>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bderegister]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bderegister);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
