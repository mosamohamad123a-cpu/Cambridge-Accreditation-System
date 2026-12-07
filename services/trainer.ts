import { Injectable, computed, signal } from '@angular/core';
import { Trainer, trainers } from '../trainers/trainers';

@Injectable({
  providedIn: 'root'
})
export class TrainerService {
  private readonly trainersSignal = signal<Trainer[]>(trainers);

  readonly allTrainers = this.trainersSignal.asReadonly();

  getAll(): Trainer[] {
    return this.trainersSignal();
  }

  getById(id: number): Trainer | undefined {
    return this.trainersSignal().find(trainer => trainer.id === id);
  }

  getByCenter(centerId: number): Trainer[] {
    return this.trainersSignal().filter(
      trainer => trainer.trainingCenterId === centerId
    );
  }

  getByCenterReactive(centerId: () => number | null) {
    return computed(() => {
      const id = centerId();
      return id === null ? [] : this.trainersSignal().filter(
        trainer => trainer.trainingCenterId === id
      );
    });
  }
}
