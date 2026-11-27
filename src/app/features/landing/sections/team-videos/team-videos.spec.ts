import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamVideos } from './team-videos';

describe('TeamVideos', () => {
  let component: TeamVideos;
  let fixture: ComponentFixture<TeamVideos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamVideos],
    }).compileComponents();

    fixture = TestBed.createComponent(TeamVideos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
