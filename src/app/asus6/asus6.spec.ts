import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asus6 } from './asus6';

describe('Asus6', () => {
  let component: Asus6;
  let fixture: ComponentFixture<Asus6>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asus6]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asus6);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
