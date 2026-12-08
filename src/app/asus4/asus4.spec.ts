import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asus4 } from './asus4';

describe('Asus4', () => {
  let component: Asus4;
  let fixture: ComponentFixture<Asus4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asus4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asus4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
