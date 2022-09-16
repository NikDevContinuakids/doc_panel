import { Injectable } from "@angular/core";
import { ClinicConstants } from "../constants/clinic.constants";
import { ApiService } from "./api.service";

export interface Tag {
  color: string; // Background Color
  value: string;
}

export interface ChildrenItem {
  state: string;
  name: string;
  type: 'link' | 'sub' | 'extLink' | 'extTabLink';
  children?: ChildrenItem[];
}

export interface Menu {
  state: string;
  name: string;
  type: 'link' | 'sub' | 'extLink' | 'extTabLink';
  icon: string;
  label?: Tag;
  badge?: Tag;
  children?: ChildrenItem[];
}

@Injectable({
  providedIn: 'root'
})

export class MenuService {
  private menu: Menu[] = [];

  constructor(private apiService: ApiService){}

  getAll(): Menu[] {
    return this.menu;
  }

  set(menu: Menu[]): Menu[]{
    this.menu = this.menu.concat(menu);
    return this.menu;
  }

  public getBroadcastNotify(): any {
    return this.apiService.get(ClinicConstants.API.getBroadcastNotify);
  }
}
