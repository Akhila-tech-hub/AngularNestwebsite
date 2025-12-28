import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IPEg } from './ipeg';

describe('IPEg', () => {
  let component: IPEg;
  let fixture: ComponentFixture<IPEg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IPEg]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IPEg);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
