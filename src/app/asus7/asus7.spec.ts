import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asus7 } from './asus7';

describe('Asus7', () => {
  let component: Asus7;
  let fixture: ComponentFixture<Asus7>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asus7]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asus7);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
