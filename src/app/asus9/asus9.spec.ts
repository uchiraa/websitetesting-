import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asus9 } from './asus9';

describe('Asus9', () => {
  let component: Asus9;
  let fixture: ComponentFixture<Asus9>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asus9]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asus9);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
