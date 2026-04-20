import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.component.html',
})
export class ProductosComponent implements OnInit {
  productos: any[] = [];
  loading = true;
  error = '';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.getProductos().subscribe({
      next: (res) => {
        this.productos = res.data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo conectar con el servicio de productos.';
        this.loading = false;
      },
    });
  }
}
