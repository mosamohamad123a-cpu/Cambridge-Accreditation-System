import { Injectable, computed, inject, signal } from '@angular/core';
import { TrainingCenterService } from '../../center/training-center.service';

export interface Student {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  trainingCenterId: number;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private readonly centerService = inject(TrainingCenterService);

  private readonly studentsSignal = signal<Student[]>([
    { id: 1, fullName: 'Maya Hassan', email: 'maya@example.com', phone: '0791000001', trainingCenterId: 1 },
    { id: 2, fullName: 'Omar Nasser', email: 'omar@example.com', phone: '0791000002', trainingCenterId: 1 },
    { id: 3, fullName: 'Lina Khalil', email: 'lina@example.com', phone: '0791000003', trainingCenterId: 2 },
    { id: 4, fullName: 'Sami Ahmad', email: 'sami@example.com', phone: '0791000004', trainingCenterId: 2 },
    { id: 5, fullName: 'Rana Ali', email: 'rana@example.com', phone: '0791000005', trainingCenterId: 3 },
    { id: 6, fullName: 'Zaid Saleh', email: 'zaid@example.com', phone: '0791000006', trainingCenterId: 4 },
    { id: 7, fullName: 'Noor Samir', email: 'noor@example.com', phone: '0791000007', trainingCenterId: 5 },
    { id: 8, fullName: 'Tareq Yasin', email: 'tareq@example.com', phone: '0791000008', trainingCenterId: 6 }
  ]);

  readonly students = this.studentsSignal.asReadonly();

  readonly nextId = computed(() =>
    Math.max(0, ...this.studentsSignal().map(student => student.id)) + 1
  );

  getAll(): Student[] {
    return this.studentsSignal();
  }

  getByCenter(centerId: number): Student[] {
    return this.studentsSignal().filter(
      student => student.trainingCenterId === centerId
    );
  }

  getById(id: number): Student | undefined {
    return this.studentsSignal().find(student => student.id === id);
  }

  add(student: Omit<Student, 'id'>): Student {
    this.ensureCenterExists(student.trainingCenterId);

    const newStudent: Student = {
      ...student,
      id: this.nextId()
    };

    this.studentsSignal.update(current => [...current, newStudent]);
    return newStudent;
  }

  update(id: number, changes: Omit<Student, 'id'>): boolean {
    this.ensureCenterExists(changes.trainingCenterId);

    const existing = this.getById(id);
    if (!existing) return false;

    this.studentsSignal.update(current =>
      current.map(student =>
        student.id === id ? { ...changes, id } : student
      )
    );

    return true;
  }

  remove(id: number): boolean {
    const exists = this.getById(id);
    if (!exists) return false;

    this.studentsSignal.update(current =>
      current.filter(student => student.id !== id)
    );

    return true;
  }

  private ensureCenterExists(centerId: number): void {
    if (!this.centerService.getCenterById(centerId)) {
      throw new Error(`Training center ${centerId} does not exist.`);
    }
  }
}