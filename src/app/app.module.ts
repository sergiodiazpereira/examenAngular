import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { VecinoListComponent } from './components/vecino-list/vecino-list.component';
import { DGritarDirective } from './directives/d-gritar.directive';
import { PMayusculasPipe } from './pipes/p-mayusculas.pipe';
import { JuntaComponent } from './components/junta/junta.component';

@NgModule({
  declarations: [
    AppComponent,
    VecinoListComponent,
    DGritarDirective,
    PMayusculasPipe,
    JuntaComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
