import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { NuevaTarea } from './pages/nueva-tarea/nueva-tarea';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'nueva-tarea', component: NuevaTarea },
    {path: "**", redirectTo: "" }
];
