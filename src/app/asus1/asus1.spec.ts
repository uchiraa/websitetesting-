import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asus1 } from './asus1';

describe('Asus1', () => {
  let component: Asus1;
  let fixture: ComponentFixture<Asus1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asus1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asus1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
