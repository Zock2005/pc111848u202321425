import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeveloperRegistation } from './developer-registation';

describe('DeveloperRegistation', () => {
  let component: DeveloperRegistation;
  let fixture: ComponentFixture<DeveloperRegistation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeveloperRegistation],
    }).compileComponents();

    fixture = TestBed.createComponent(DeveloperRegistation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
