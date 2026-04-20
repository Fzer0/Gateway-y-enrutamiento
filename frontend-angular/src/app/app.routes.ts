import { Routes } from '@angular/router';
import { UsuariosComponent } from './components/usuarios/usuarios.component';
import { ProductosComponent } from './components/productos/productos.component';
import { OrdenesComponent } from './components/ordenes/ordenes.component';

export const routes: Routes = [
  { path: '',          redirectTo: 'usuarios', pathMatch: 'full' },
  { path: 'usuarios',  component: UsuariosComponent  },
  { path: 'productos', component: ProductosComponent },
  { path: 'ordenes',   component: OrdenesComponent   },
];
