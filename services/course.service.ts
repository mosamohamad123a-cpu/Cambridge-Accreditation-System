import { Injectable, computed, inject, signal } from '@angular/core';
import { TrainingCenterService } from '../../center/training-center.service';
import { TrainerService } from './trainer';

export interface Course {
  id: number;
  title: string;
  description: string;
  trainingCenterId: number;
  trainerId: number;
  trainingHours: number;
  startDate: string;
  endDate: string;
}

export type NewCourse = Omit<Course, 'id'>;

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private readonly centerService = inject(TrainingCenterService);
  private readonly trainerService = inject(TrainerService);

  private readonly coursesSignal = signal<Course[]>([
    {
      id: 1,
      title: 'Web Development Fundamentals',
      description: 'HTML, CSS and JavaScript basics.',
      trainingCenterId: 1,
      trainerId: 1,
      trainingHours: 30,
      startDate: '2026-09-01',
      endDate: '2026-09-30'
    },
    {
      id: 2,
      title: 'Graphic Design Essentials',
      description: 'Design principles and visual communication.',
      trainingCenterId: 2,
      trainerId: 2,
      trainingHours: 24,
      startDate: '2026-09-05',
      endDate: '2026-10-05'
    },
    {
      id: 3,
      title: 'Cybersecurity Basics',
      description: 'An introduction to network and data security.',
      trainingCenterId: 3,
      trainerId: 3,
      trainingHours: 36,
      startDate: '2026-09-10',
      endDate: '2026-10-15'
    },
    {
      id: 4,
      title: 'Digital Marketing',
      description: 'Social media and online marketing strategies.',
      trainingCenterId: 4,
      trainerId: 4,
      trainingHours: 20,
      startDate: '2026-10-01',
      endDate: '2026-10-25'
    },
    {
      id: 5,
      title: 'Database Management',
      description: 'Database design and SQL fundamentals.',
      trainingCenterId: 5,
      trainerId: 5,
      trainingHours: 32,
      startDate: '2026-10-05',
      endDate: '2026-11-05'
    },
    {
      id: 6,
      title: 'Project Management',
      description: 'Planning and managing projects effectively.',
      trainingCenterId: 6,
      trainerId: 6,
      trainingHours: 28,
      startDate: '2026-10-10',
      endDate: '2026-11-10'
    }
  ]);

  readonly courses = this.coursesSignal.asReadonly();

  readonly nextId = computed(() =>
    Math.max(0, ...this.coursesSignal().map(course => course.id)) + 1
  );

  getAll(): Course[] {
    return this.coursesSignal();
  }

  getByCenter(centerId: number): Course[] {
    return this.coursesSignal().filter(
      course => course.trainingCenterId === centerId
    );
  }

  getById(id: number): Course | undefined {
    return this.coursesSignal().find(course => course.id === id);
  }

  add(course: NewCourse): Course {
    this.validateCourse(course);

    const newCourse: Course = {
      ...course,
      id: this.nextId()
    };

    this.coursesSignal.update(current => [...current, newCourse]);
    return newCourse;
  }

  update(id: number, changes: NewCourse): boolean {
    if (!this.getById(id)) return false;

    this.validateCourse(changes);

    this.coursesSignal.update(current =>
      current.map(course =>
        course.id === id ? { ...changes, id } : course
      )
    );

    return true;
  }

  remove(id: number): boolean {
    if (!this.getById(id)) return false;

    this.coursesSignal.update(current =>
      current.filter(course => course.id !== id)
    );

    return true;
  }

  private validateCourse(course: NewCourse): void {
    if (!this.centerService.getCenterById(course.trainingCenterId)) {
      throw new Error('The selected training center does not exist.');
    }

    const trainer = this.trainerService.getById(course.trainerId);

    if (!trainer || trainer.trainingCenterId !== course.trainingCenterId) {
      throw new Error('The trainer must belong to the selected training center.');
    }

    if (course.trainingHours <= 0) {
      throw new Error('Training hours must be greater than zero.');
    }

    if (course.endDate < course.startDate) {
      throw new Error('The end date cannot be earlier than the start date.');
    }
  }
}