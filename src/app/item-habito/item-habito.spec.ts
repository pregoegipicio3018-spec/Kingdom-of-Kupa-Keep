import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ItemHabito } from './item-habito';

describe('ItemHabito', () => {
  let component: ItemHabito;
  let fixture: ComponentFixture<ItemHabito>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemHabito],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemHabito);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
