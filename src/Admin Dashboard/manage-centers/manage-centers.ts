
import { Component } from '@angular/core';
import {
  FormGroup,
  FormControl,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

interface TrainingCenter {
   id: string;
  name: string;
  location: string;
  description: string;
  accreditationDate: string;
  accreditationStatus: string;
  
}

@Component({
  selector: 'app-manage-centers',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './manage-centers.html',
  styleUrl: './manage-centers.css'
})
export class ManageCenters {

  centers: TrainingCenter[] = [
   {
    id: 'Coo1',
    name: "Jordan Skills Academy",
    location: "Amman, Jordan",
    description: "Provides professional and technical training courses.",
    accreditationStatus: "Active",
    accreditationDate: "2026-03-15",
    
  },
  {
    id: 'C002',
    name: "Future Leaders Center",
    location: "Irbid, Jordan",
    description: "Offers leadership and management training.",
    accreditationStatus: "Active",
    accreditationDate: "2026-04-10",
    
  },
  {
    id: 'C003',
    name: "Smart Training Institute",
    location: "Zarqa, Jordan",
    description: "Specializes in computer and programming courses.",
    accreditationStatus: "Inactive",
    accreditationDate: "2024-06-20",

  },
  {
    id: 'C004',
    name: "Creative Minds Academy",
    location: "Aqaba, Jordan",
    description: "Focuses on creative arts and design training.",
    accreditationStatus: "Active",
    accreditationDate: "2025-09-05",

  },
  {
    id: 'COO5',
    name: "Tech Innovators Hub",
    location: "Madaba, Jordan",
    description: "Provides innovative technology and entrepreneurship training.",
    accreditationStatus: "Active",
    accreditationDate: "2025-11-12",
    
  },
  {
    id: 'C006',
    name: "Global Business Institute",
    location: "Aqaba, Jordan",
    description: "Offers comprehensive business and management training.",
    accreditationStatus: "Active",
    accreditationDate: "2025-08-15",
    
  }
  ];

  centerForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    location: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    accreditationStatus: new FormControl('Active', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    accreditationDate: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  editingId: string | null = null;
  showForm = false;

  // Open add form
  addCenter() {
    this.editingId = null;
    this.centerForm.reset({
      name: '',
      location: '',
      description: '',
      accreditationStatus: 'Active',
      accreditationDate: ''
    });

    this.showForm = true;
  }

  // Save new center or update existing center
  saveCenter() {

    if (this.centerForm.invalid) {
      this.centerForm.markAllAsTouched();
      return;
    }

    const formData = this.centerForm.getRawValue();

    if (this.editingId) {

      this.centers = this.centers.map(center =>
        center.id === this.editingId
          ? { ...center, ...formData }
          : center
      );

    } else {

      const newCenter: TrainingCenter = {
        id: 'C' + Date.now(),
        ...formData
      };

      this.centers = [...this.centers, newCenter];
    }

    this.cancelForm();
  }

  // Edit center
  editCenter(center: TrainingCenter) {

    this.editingId = center.id;

    this.centerForm.patchValue({
      name: center.name,
      location: center.location,
      description: center.description,
      accreditationStatus: center.accreditationStatus,
      accreditationDate: center.accreditationDate
    });

    this.showForm = true;
  }

  // Withdraw accreditation
  withdrawAccreditation(center: TrainingCenter) {

    const confirmed = window.confirm(
      `Are you sure you want to withdraw accreditation from ${center.name}?`
    );

    if (confirmed) {
      this.centers = this.centers.map(c =>
        c.id === center.id
          ? { ...c, accreditationStatus: 'Inactive' }
          : c
      );
    }
  }

  // Close form
  cancelForm() {
    this.showForm = false;
    this.editingId = null;
    this.centerForm.reset({
      name: '',
      location: '',
      description: '',
      accreditationStatus: 'Active',
      accreditationDate: ''
    });
  }
}

