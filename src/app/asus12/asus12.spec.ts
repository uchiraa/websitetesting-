import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asus12 } from './asus12';

describe('Asus12', () => {
  let component: Asus12;
  let fixture: ComponentFixture<Asus12>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asus12]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asus12);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
