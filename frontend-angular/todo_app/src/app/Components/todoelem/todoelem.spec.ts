import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Todoelem } from './todoelem';

describe('Todoelem', () => {
  let component: Todoelem;
  let fixture: ComponentFixture<Todoelem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Todoelem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Todoelem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
