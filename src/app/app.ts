import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NoteTaking } from "./note-taking/note-taking";

interface Note {
  id: number;
  title: string;
  tags: string[];
  date: string;
  content: string;
  isArchived: boolean;
}
@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule, NoteTaking],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}
