import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PutMoney } from './put-money';

describe('PutMoney', () => {
  let component: PutMoney;
  let fixture: ComponentFixture<PutMoney>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PutMoney]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PutMoney);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
