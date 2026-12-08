import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asus10 } from './asus10';

describe('Asus10', () => {
  let component: Asus10;
  let fixture: ComponentFixture<Asus10>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asus10]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asus10);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
