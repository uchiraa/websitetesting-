import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asus2 } from './asus2';

describe('Asus2', () => {
  let component: Asus2;
  let fixture: ComponentFixture<Asus2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asus2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asus2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
