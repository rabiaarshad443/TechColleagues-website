import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolutionDiscoveryComponent } from './solution-discovery.component';

describe('SolutionDiscoveryComponent', () => {
  let component: SolutionDiscoveryComponent;
  let fixture: ComponentFixture<SolutionDiscoveryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolutionDiscoveryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolutionDiscoveryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
