import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Estatisticas } from './estatisticas/estatisticas';
export const routes: Routes = [
 { path: '', component: Home },
 { path: 'estatisticas', component: Estatisticas },
];