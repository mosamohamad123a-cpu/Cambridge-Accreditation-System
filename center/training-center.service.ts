
import { Injectable, signal } from '@angular/core';

export interface TrainingCenter {
  id: number;
  name: string;
  location: string;
  description: string;
  accreditationDate: string;
  accreditationStatus: string;
}

@Injectable({
  providedIn: 'root'
})
export class TrainingCenterService {

  private centersSignal = signal<TrainingCenter[]>([
    {
      id: 1,
      name: 'Jordan Skills Academy',
      location: 'Amman, Jordan',
      description: 'Provides professional and technical training courses.',
      accreditationStatus: 'Active',
      accreditationDate: '2026-03-15'
    },
    {
      id: 2,
      name: 'Future Leaders Center',
      location: 'Irbid, Jordan',
      description: 'Offers leadership and management training.',
      accreditationStatus: 'Active',
      accreditationDate: '2026-04-10'
    },
    {
      id: 3,
      name: 'Smart Training Institute',
      location: 'Zarqa, Jordan',
      description: 'Specializes in computer and programming courses.',
      accreditationStatus: 'Inactive',
      accreditationDate: '2024-06-20'
    },
    {
      id: 4,
      name: 'Creative Minds Academy',
      location: 'Aqaba, Jordan',
      description: 'Focuses on creative arts and design training.',
      accreditationStatus: 'Active',
      accreditationDate: '2025-09-05'
    },
    {
      id: 5,
      name: 'Tech Innovators Hub',
      location: 'Madaba, Jordan',
      description: 'Provides innovative technology and entrepreneurship training.',
      accreditationStatus: 'Active',
      accreditationDate: '2025-11-12'
    },
    {
      id: 6,
      name: 'Global Business Institute',
      location: 'Aqaba, Jordan',
      description: 'Offers comprehensive business and management training.',
      accreditationStatus: 'Active',
      accreditationDate: '2025-08-15'
    }
  ]);

  getCenters() {
    return this.centersSignal;
  }

  getCenterById(id: number): TrainingCenter | undefined {
    return this.centersSignal().find(c => c.id === id);
  }

  addCenter(center: Omit<TrainingCenter, 'id'>): void {
    const nextId = Math.max(
      0,
      ...this.centersSignal().map(c => c.id)
    ) + 1;

    this.centersSignal.update(centers => [
      ...centers,
      { id: nextId, ...center }
    ]);
  }

  updateCenter(id: number, data: Omit<TrainingCenter, 'id'>): void {
    this.centersSignal.update(centers =>
      centers.map(c => c.id === id ? { id, ...data } : c)
    );
  }

  withdrawAccreditation(id: number): void {
    this.centersSignal.update(centers =>
      centers.map(c =>
        c.id === id
          ? { ...c, accreditationStatus: 'Inactive' }
          : c
      )
    );
  }
}
