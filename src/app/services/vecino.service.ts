import { Injectable } from '@angular/core';

export interface VecinoI{
  id: number;
  nombre: string;
  piso: string;
  deuda: number;
}

@Injectable({
  providedIn: 'root'
})
export class VecinoService {

  constructor() { }

  vecinos: VecinoI[] = [
    {id: 1, nombre: "Juan", piso: "2ºA", deuda: 20},
    {id: 2, nombre: "Alex", piso: "1ºB", deuda: 120},
    {id: 3, nombre: "Jose", piso: "2ºF", deuda: 650} 
  ];

  anadirVecino(vecino: VecinoI): void{
    this.vecinos.push(vecino);
  }

  obtenerVecinos(): VecinoI[]{
    return this.vecinos;
  }

  actualizarVecino(vecino: VecinoI): void{
    const indice = this.vecinos.findIndex(v => v.id == vecino.id);
    if (indice != -1) this.vecinos[indice] = vecino;
  }

  eliminarVecino(vecino: VecinoI): void{
    this.vecinos = this.vecinos.filter(v => v.id != vecino.id);
  }
}
