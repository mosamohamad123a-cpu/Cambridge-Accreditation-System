import { Component, computed, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CenterContextService } from '../../app/center/center-context';
import { TrainerService } from '../../app/services/trainer';
import { Course, CourseService } from '../../app/services/course.service';

@Component({
  selector: 'app-manage-courses',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './manage-courses.html',
  styleUrl: './manage-courses.css'
})
export class ManageCourses {
  private readonly courseService = inject(CourseService);
  private readonly trainerService = inject(TrainerService);

  readonly centerContext = inject(CenterContextService);
  readonly searchText = signal('');
  readonly editingId = signal<number | null>(null);
  readonly showForm = signal(false);

  readonly availableTrainers = computed(() => {
    const centerId = this.centerContext.selectedCenterId();
    return centerId === null
      ? []
      : this.trainerService.getByCenter(centerId);
  });

  readonly courses = computed(() => {
    const centerId = this.centerContext.selectedCenterId();
    const query = this.searchText().trim().toLowerCase();

    if (centerId === null) return [];

    return this.courseService.getByCenter(centerId)
      .filter(course => course.title.toLowerCase().includes(query))
      .map(course => ({
        ...course,
        trainerName:
          this.trainerService.getById(course.trainerId)?.name ?? 'Unknown trainer'
      }));
  });

  readonly form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    trainerId: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)]
    }),
    trainingHours: new FormControl(1, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)]
    }),
    startDate: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    endDate: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  setSearch(value: string): void {
    this.searchText.set(value);
  }

  openAddForm(): void {
    this.editingId.set(null);
    this.form.reset({
      title: '',
      description: '',
      trainerId: 0,
      trainingHours: 1,
      startDate: '',
      endDate: ''
    });
    this.showForm.set(true);
  }

  editCourse(course: Course): void {
    const centerId = this.centerContext.selectedCenterId();
    if (centerId === null || course.trainingCenterId !== centerId) return;

    this.editingId.set(course.id);
    this.form.setValue({
      title: course.title,
      description: course.description,
      trainerId: course.trainerId,
      trainingHours: course.trainingHours,
      startDate: course.startDate,
      endDate: course.endDate
    });
    this.showForm.set(true);
  }

  dateOrderIsInvalid(): boolean {
    const { startDate, endDate } = this.form.getRawValue();
    return Boolean(startDate && endDate && endDate < startDate);
  }

  saveCourse(): void {
    if (this.form.invalid || this.dateOrderIsInvalid()) {
      this.form.markAllAsTouched();
      return;
    }

    const centerId = this.centerContext.selectedCenterId();
    if (centerId === null) return;

    const courseData = {
      ...this.form.getRawValue(),
      trainingCenterId: centerId
    };

    const id = this.editingId();

    try {
      if (id === null) {
        this.courseService.add(courseData);
      } else {
        const existing = this.courseService.getById(id);
        if (!existing || existing.trainingCenterId !== centerId) return;
        this.courseService.update(id, courseData);
      }

      this.cancelForm();
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Could not save the course.');
    }
  }

  removeCourse(course: Course): void {
    const centerId = this.centerContext.selectedCenterId();
    if (centerId === null || course.trainingCenterId !== centerId) return;

    if (confirm(`Remove the course "${course.title}"?`)) {
      this.courseService.remove(course.id);
    }
  }

  cancelForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.form.reset({
      title: '',
      description: '',
      trainerId: 0,
      trainingHours: 1,
      startDate: '',
      endDate: ''
    });
  }
}
