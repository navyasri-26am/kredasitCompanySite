import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceTypeheader } from './service-typeheader';

describe('ServiceTypeheader', () => {
  let component: ServiceTypeheader;
  let fixture: ComponentFixture<ServiceTypeheader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceTypeheader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServiceTypeheader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
