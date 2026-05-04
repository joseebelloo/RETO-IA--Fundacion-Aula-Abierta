import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardComponent } from './dashboard/dashboard.component';
import { MenoresComponent } from './menores/menores.component';
import { SolicitudesComponent } from './solicitudes/solicitudes.component';
import { AsistenciaComponent } from './asistencia/asistencia.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'menores', component: MenoresComponent },
  { path: 'solicitudes', component: SolicitudesComponent },
  { path: 'asistencia', component: AsistenciaComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
