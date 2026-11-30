import { Routes } from '@angular/router';

import { Home } from './home/home';
import { TrainingCenters } from './training-centers/training-centers';
import { Trainers } from './trainers/trainers';

import { Admin } from '../Admin Dashboard/admin/admin';
import { ManageTrainers } from '../Admin Dashboard/admin/manage-trainers/manage-trainers';
import { ManageCenters } from '../Admin Dashboard/manage-centers/manage-centers';

export const routes: Routes = [
  { path: '', component: Home },

  { path: 'training-centers', component: TrainingCenters },
  { path: 'trainers', component: Trainers },

  {
    path: 'admin',
    component: Admin
  },
  {
    path: 'admin/manage-trainers',
    component: ManageTrainers
  },
  {
    path:'admin/manage-centers',
    component: ManageCenters
  }

];