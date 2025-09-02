import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { RouterModule, Routes } from '@angular/router';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

import { MatSelectModule } from '@angular/material/select';
import { HomeFooterComponent } from './homefooter/homefooter.component';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { HomeComponent } from './home/home.component';
import { HeaderComponent } from './header/header.component';
import { HomeheaderComponent } from './homeheader/homeheader.component';
import { MainComponent } from './main/main.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'home', component: HomeComponent },
  { path: 'main', component: MainComponent },
  { path: '', component: MainComponent } 
];

@NgModule({
  declarations: [
    AppComponent,
    
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    LoginComponent, 
    RegisterComponent,
    FormsModule,
    HomeComponent,
    HeaderComponent,
    MainComponent,
    MatIcon,
    CommonModule,
    HomeFooterComponent,
    MatIconModule,
    HomeheaderComponent,
    MatSelectModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
