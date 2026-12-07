import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CenterContextService } from '../../app/center/center-context';
import { TrainingCenterService } from '../training-center.service';

@Component({
  selector: 'app-center-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './center-dashboard.html',
  styleUrl: './center-dashboard.css',
})
export class CenterDashboard {
  readonly centerContext = inject(CenterContextService);
  private readonly centerService = inject(TrainingCenterService);

  readonly center = this.centerContext.selectedCenter;

  // سنربط هذه الإحصاءات بخدمتي الطلاب والدورات في الخطوتين 4 و6.
  readonly studentCount = computed(() => 0);
  readonly courseCount = computed(() => 0);
  readonly trainerCount = computed(() => 0);
}
