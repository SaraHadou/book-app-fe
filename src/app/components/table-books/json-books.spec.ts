import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JsonBooks } from './json-books';

describe('JsonBooks', () => {
  let component: JsonBooks;
  let fixture: ComponentFixture<JsonBooks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JsonBooks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JsonBooks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
