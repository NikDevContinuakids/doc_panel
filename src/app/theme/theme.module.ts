import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminLayoutComponent } from './admin-layout/admin-layout.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { MainMenuComponent } from './main-menu/main-menu.component';
import { RouterLink, RouterModule } from '@angular/router';
import { SharedModule } from '../common/shared.module';

@NgModule({
  declarations: [AdminLayoutComponent, HeaderComponent, FooterComponent, SidebarComponent, MainMenuComponent],
  imports: [
    SharedModule
  ]
})

export class ThemeModule { }
