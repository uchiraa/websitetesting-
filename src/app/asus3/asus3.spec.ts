import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Asus3 } from './asus3';

describe('Asus3', () => {
  let component: Asus3;
  let fixture: ComponentFixture<Asus3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Asus3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Asus3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
