import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asus8 } from './asus8';

describe('Asus8', () => {
  let component: Asus8;
  let fixture: ComponentFixture<Asus8>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asus8]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asus8);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
