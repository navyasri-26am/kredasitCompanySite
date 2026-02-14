import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Serviceheaderlink } from './serviceheaderlink';

describe('Serviceheaderlink', () => {
  let component: Serviceheaderlink;
  let fixture: ComponentFixture<Serviceheaderlink>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Serviceheaderlink]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Serviceheaderlink);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
