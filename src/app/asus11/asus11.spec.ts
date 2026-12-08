import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asus11 } from './asus11';

describe('Asus11', () => {
  let component: Asus11;
  let fixture: ComponentFixture<Asus11>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asus11]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asus11);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
