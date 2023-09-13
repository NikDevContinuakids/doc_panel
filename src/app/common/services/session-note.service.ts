import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { SessionNote } from '../constants/sessionNote.constants';

@Injectable({
  providedIn: 'root'
})
export class SessionNoteService {

  constructor(private apiServie:ApiService) { }

  public getSessionNoteFormbox():any{
    return this.apiServie.get(SessionNote.API.getSessionNoteFormbox);
  }
  public getAddSessionNotesForm(data):any{
    return this.apiServie.post(SessionNote.API.getAddSessionNotesForm,data);
  }

  public submitSessionNotesForm(data:any):any{
    return this.apiServie.post(SessionNote.API.submitSessionNotesForm,data)
  }
}
