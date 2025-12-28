import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EComm } from './e-comm';

describe('EComm', () => {
  let component: EComm;
  let fixture: ComponentFixture<EComm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EComm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EComm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
