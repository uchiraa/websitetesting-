import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopComputer } from './shop-computer';

describe('ShopComputer', () => {
  let component: ShopComputer;
  let fixture: ComponentFixture<ShopComputer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShopComputer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShopComputer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
