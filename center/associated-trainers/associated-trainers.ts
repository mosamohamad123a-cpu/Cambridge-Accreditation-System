
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrainerService } from '../../app/services/traniers.service';
import { Trainer } from '../../app/trainers/trainers';
@Component({
  selector: 'app-associated-trainers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './associated-trainers.html',
  styleUrl: './associated-trainers.css'
})
export class AssociatedTrainers implements OnInit {

  private readonly trainerService = inject(TrainerService);

  trainers: Trainer[] = [];

  // Temporary center ID until we connect the logged-in center
  trainingCenterId = 1;

  ngOnInit(): void {
    this.loadTrainers();
  }

  loadTrainers(): void {
    this.trainers = this.trainerService.getByCenter(
      this.trainingCenterId
    );
  }
}

