import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientsCards } from './clients-cards';

describe('ClientsCards', () => {
  let component: ClientsCards;
  let fixture: ComponentFixture<ClientsCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientsCards],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientsCards);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
