import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UxuiDesignComponent } from './uxui-design.component';

describe('UxuiDesignComponent', () => {
  let component: UxuiDesignComponent;
  let fixture: ComponentFixture<UxuiDesignComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UxuiDesignComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UxuiDesignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
