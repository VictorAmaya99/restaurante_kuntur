import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent } from '@ionic/angular';

/**
 * Pantalla de presentacion animada (splash) de Kuntur.
 * Muestra el condor, el nombre del restaurante, el grupo y el integrante.
 * A los pocos segundos pasa sola a la pantalla siguiente.
 */
@Component({
  selector: 'app-splash',
  templateUrl: 'splash.page.html',
  styleUrls: ['splash.page.scss'],
  imports: [IonContent],
})
export class SplashPage implements OnInit, OnDestroy {
  // Nombre del grupo y apellidos y nombres del integrante (el enunciado los pide en el splash)
  readonly grupo = 'Kuntur';
  readonly integrantes = ['Amaya Gomez, Victor'];

  // Duracion de la presentacion en milisegundos
  private readonly duracion = 4000;
  // Referencia al temporizador, para cancelarlo si se sale antes de tiempo
  private temporizador?: ReturnType<typeof setTimeout>;

  constructor(private router: Router) {}

  // Al mostrarse la pantalla se programa el paso a la pantalla siguiente
  ngOnInit(): void {
    this.temporizador = setTimeout(() => {
      // Por ahora va a "home"; mas adelante va a la pantalla de ingreso.
      // replaceUrl evita que el boton "atras" vuelva al splash.
      this.router.navigateByUrl('/home', { replaceUrl: true });
    }, this.duracion);
  }

  // Al salir de la pantalla se cancela el temporizador pendiente
  ngOnDestroy(): void {
    if (this.temporizador) {
      clearTimeout(this.temporizador);
    }
  }
}
