import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatedElementComponent } from './created-element.component';

describe('CreatedElementComponent', () => {
  let component: CreatedElementComponent;
  let fixture: ComponentFixture<CreatedElementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreatedElementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatedElementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
