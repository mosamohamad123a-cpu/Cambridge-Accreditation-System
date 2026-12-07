import { Component, computed, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CenterContextService } from '../../../app/center/center-context';
import { Student, StudentService } from '../../../app/services/student.service';

@Component({
  selector: 'app-manage-students',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './manage-students.html',
  styleUrl: './manage-students.css'
})
export class ManageStudents {
  private readonly studentService = inject(StudentService);
  readonly centerContext = inject(CenterContextService);

  readonly searchText = signal('');
  readonly editingId = signal<number | null>(null);
  readonly showForm = signal(false);

  readonly students = computed(() => {
    const centerId = this.centerContext.selectedCenterId();
    const query = this.searchText().trim().toLowerCase();

    if (centerId === null) return [];

    return this.studentService.getByCenter(centerId).filter(student =>
      student.fullName.toLowerCase().includes(query)
    );
  });

  readonly form = new FormGroup({
    fullName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email]
    }),
    phone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  setSearch(value: string): void {
    this.searchText.set(value);
  }

  openAddForm(): void {
    this.editingId.set(null);
    this.form.reset({ fullName: '', email: '', phone: '' });
    this.showForm.set(true);
  }

  editStudent(student: Student): void {
    const centerId = this.centerContext.selectedCenterId();
    if (centerId === null || student.trainingCenterId !== centerId) return;

    this.editingId.set(student.id);
    this.form.setValue({
      fullName: student.fullName,
      email: student.email,
      phone: student.phone
    });
    this.showForm.set(true);
  }

  saveStudent(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const centerId = this.centerContext.selectedCenterId();
    if (centerId === null) return;

    const studentData = {
      ...this.form.getRawValue(),
      trainingCenterId: centerId
    };

    const id = this.editingId();

    if (id === null) {
      this.studentService.add(studentData);
    } else {
      const existing = this.studentService.getById(id);

      // يمنع تعديل طالب يتبع مركزًا آخر
      if (!existing || existing.trainingCenterId !== centerId) return;

      this.studentService.update(id, studentData);
    }

    this.cancelForm();
  }

  removeStudent(student: Student): void {
    const centerId = this.centerContext.selectedCenterId();
    if (centerId === null || student.trainingCenterId !== centerId) return;

    if (confirm(`هل تريد حذف الطالب ${student.fullName}؟`)) {
      this.studentService.remove(student.id);
    }
  }

  cancelForm(): void {
    this.showForm.set(false);
    this.editingId.set(null);
    this.form.reset({ fullName: '', email: '', phone: '' });
  }
}
