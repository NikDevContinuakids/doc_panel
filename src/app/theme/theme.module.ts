import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { MainMenuComponent } from './main-menu/main-menu.component';
import { RouterLink, RouterModule } from '@angular/router';
import { SharedModule } from '../common/shared.module';
import { HeaderLayoutComponent } from './header-layout/header-layout.component';
import { AuthLayoutComponent } from './auth-layout/auth-layout.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './auth-layout/login/login.component';

@NgModule({
  declarations: [
    AdminLayoutComponent,
    HeaderLayoutComponent,
    HeaderComponent,
    FooterComponent,
    SidebarComponent,
    MainMenuComponent,
    AuthLayoutComponent,
    LoginComponent
  ],
  imports: [SharedModule ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
  exports: []
})
export class ThemeModule {}
