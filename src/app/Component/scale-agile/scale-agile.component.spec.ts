import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScaleAgileComponent } from './scale-agile.component';

describe('ScaleAgileComponent', () => {
  let component: ScaleAgileComponent;
  let fixture: ComponentFixture<ScaleAgileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScaleAgileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScaleAgileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
