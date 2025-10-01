import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {BasicInlineEdit} from './pages/basic-inline-edit/basic-inline-edit';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BasicInlineEdit],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('inline-edit-basic');
}
