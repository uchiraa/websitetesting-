import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asus5 } from './asus5';

describe('Asus5', () => {
  let component: Asus5;
  let fixture: ComponentFixture<Asus5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asus5]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asus5);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
