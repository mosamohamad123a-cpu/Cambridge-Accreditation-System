
import { Component } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';

interface TrainingCenter {
  id: string;
  name: string;
}
interface Trainer {
  trainerId: string;
  name: string;
  specialization: string;
  accreditationStatus: string;
  
}
@Component({
  standalone: true,
  selector: 'app-manage-trainers',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './manage-trainers.html',
  styleUrl: './manage-trainers.css',
})

export class ManageTrainers {

  trainers: Trainer[] = [

     {
    trainerId: 'C001',
    name: "Ahmad Ali",
    specialization: "Web Development",
      accreditationStatus: "Active",
  
  },
  {
   trainerId: 'C002' ,
    name: "Sara Mohammad",
    specialization: "Graphic Design",
      accreditationStatus: "Active",

  },
  {
    trainerId: 'C003',
    name: "Omar Khaled",
    specialization: "Cybersecurity",
      accreditationStatus: "Inactive",
    
  },
  {
    trainerId: 'C004',
    name: "Lina Ahmad",
    specialization: "Digital Marketing",
    
      accreditationStatus: "Active",
    
  },
  {
    trainerId: 'C005',
    name: "Khaled Samir",
    specialization: "Database Management",
  
      accreditationStatus: "Active",
    
  },
  {
    trainerId: 'C006',
    name: "Noor Ibrahim",
    specialization: "Project Management",
      accreditationStatus: "Active",
  }
  
  ];
  
  trainingCenters: TrainingCenter[] = [
    {
      id: 'TC001',
      name: 'Jordan Skills Academy'
    },
    {
      id: 'TC002',
      name: 'Future Leaders Center'
    },
    {
      id: 'TC003',
      name: 'Smart Training Institute'
    },
    {
      id: 'TC004',
      name: 'Creative Minds Academy'
    },
    {
      id: 'TC005',
      name: 'Tech Innovators Hub'
    }
  ];

  trainerForm = new FormGroup({

    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    specialization: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    trainingCenterId: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),

    accreditationDate: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })

  });

  showForm = false;
  
saveTrainer() {

  // Check required fields
  if (this.trainerForm.invalid) {
    this.trainerForm.markAllAsTouched();
    return;
  }

  // Get form data
  const formData = this.trainerForm.getRawValue();

  // Check if training center exists
  const centerExists = this.trainingCenters.some(
    center => center.id === formData.trainingCenterId
  );

  if (!centerExists) {
    alert('Invalid Training Center');
    return;
  }

  // Generate unique Trainer ID
  let newId = 'TR-' + Date.now();

  while (this.trainers.some(t => t.trainerId === newId)) {
    newId = 'TR-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  }

  // Create new trainer
  const newTrainer: Trainer = {
    trainerId: newId,
    name: formData.name,
    specialization: formData.specialization,
   
    accreditationStatus: 'Active',

  };

  // Add trainer to list
  this.trainers = [...this.trainers, newTrainer];

  // Reset form
  this.trainerForm.reset();
  this.showForm = false;

  alert('Trainer added successfully!');
}


// Track edit mode
isEditMode = false;
selectedTrainerId: string | null = null;

// Edit trainer
editTrainer(trainer: Trainer) {
  this.isEditMode = true;
  this.selectedTrainerId = trainer.trainerId;
  this.showForm = true;

  this.trainerForm.patchValue({
    name: trainer.name,
    specialization: trainer.specialization,
    trainingCenterId: '',
    accreditationDate: ''
  });
}

// Update trainer
updateTrainer() {
  if (this.trainerForm.invalid) {
    this.trainerForm.markAllAsTouched();
    return;
  }

  if (!this.selectedTrainerId) return;

  const formData = this.trainerForm.getRawValue();

  this.trainers = this.trainers.map(trainer =>
    trainer.trainerId === this.selectedTrainerId
      ? {
          ...trainer,
          name: formData.name,
          specialization: formData.specialization
        }
      : trainer
  );

  this.cancelEdit();

  alert('Trainer updated successfully!');
}

// Withdraw accreditation
withdrawAccreditation(trainer: Trainer) {
  if (trainer.accreditationStatus === 'Withdrawn') {
    alert('Accreditation already withdrawn');
    return;
  }

  const confirmed = confirm(
    `Are you sure you want to withdraw accreditation from ${trainer.name}?`
  );

  if (!confirmed) return;

  this.trainers = this.trainers.map(t =>
    t.trainerId === trainer.trainerId
      ? { ...t, accreditationStatus: 'Withdrawn' }
      : t
  );

  alert('Accreditation withdrawn successfully!');
}

// Reactivate accreditation
reactivateAccreditation(trainer: Trainer) {
  this.trainers = this.trainers.map(t =>
    t.trainerId === trainer.trainerId
      ? { ...t, accreditationStatus: 'Active' }
      : t
  );
}

// Cancel edit
cancelEdit() {
  this.isEditMode = false;
  this.selectedTrainerId = null;
  this.showForm = false;
  this.trainerForm.reset();
}

 

}


