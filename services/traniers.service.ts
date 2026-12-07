
import { Injectable } from '@angular/core';
import { Trainer, trainers } from '../trainers/trainers';

@Injectable({
  providedIn: 'root'
})
export class TrainerService {

  private readonly trainerList: Trainer[] = trainers;

  getAll(): Trainer[] {
    return this.trainerList;
  }

  getById(id: number): Trainer | undefined {
    return this.trainerList.find(
      trainer => trainer.id === id
    );
  }

  getByCenter(centerId: number): Trainer[] {
    const filtered = this.trainerList.filter(
      trainer => trainer.trainingCenterId === centerId
    );

    // Prevent duplicate trainer records
    return Array.from(
      new Map(filtered.map(trainer => [trainer.id, trainer])).values()
    );
  }
}
