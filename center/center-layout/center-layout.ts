
import { Component, OnInit, inject } from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import { CommonModule } from '@angular/common';

import { CenterContextService } from '../../app/center/center-context';

@Component({
  selector: 'app-center-layout',
  standalone: true,

  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    FormsModule
  ],

  templateUrl: './center-layout.html',
  styleUrl: './center-layout.css'
})

export class CenterLayout implements OnInit {

  centerContext = inject(CenterContextService);

  // قراءة المراكز من TrainingCenterService
  centers = this.centerContext.centers;

  // المركز المختار
  selectedCenterId: number | null = null;

  ngOnInit(): void {

    const savedId = this.centerContext.getSelectedCenterId();

    if (savedId !== null) {
      this.selectedCenterId = savedId;
    } else {
      const firstCenter = this.centers()[0];

      if (firstCenter) {
        this.centerContext.selectCenter(firstCenter.id);
        this.selectedCenterId = firstCenter.id;
      }
    }
  }

  onCenterChange(value: number | string): void {

  const id = Number(value);

  const center = this.centers().find(c => c.id === id);

  if (!center) {
    console.log('Center not found:', id);
    return;
  }

  const success = this.centerContext.selectCenter(id);

  if (success) {
    this.selectedCenterId = id;

    console.log('Selected Center:', center.name);
    console.log('Selected Center ID:', id);
  }
}
}
