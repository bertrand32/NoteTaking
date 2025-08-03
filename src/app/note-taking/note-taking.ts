import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { Note } from '../models/note';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-note-taking',
  imports: [FormsModule,CommonModule],
  templateUrl: './note-taking.html',
  styleUrl: './note-taking.scss'
})
export class NoteTaking {

  notes: Note[] = [
    {
      id: 1,
      title: 'React Performance Optimization',
      tags: ['Dev', 'React'],
      date: '29 Oct 2024',
      content: `
        <p>Key performance optimization techniques:</p>
        <h5>1. Code Splitting</h5>
        <ul>
          <li>Use React.lazy() for route-based splitting</li>
          <li>Implement dynamic imports for heavy components</li>
        </ul>
        <h5>2. Memoization</h5>
        <ul>
          <li>useMemo for expensive calculations</li>
          <li>useCallback for function props</li>
          <li>React.memo for component optimization</li>
        </ul>
        <h5>3. Virtual List Implementation</h5>
        <ul>
          <li>Use react-window for long lists</li>
          <li>Implement infinite scrolling</li>
        </ul>
        <p class="mt-4"><strong>TODO:</strong> Benchmark current application and identify bottlenecks</p>
      `,
      isArchived: false
    },
    {
      id: 2,
      title: 'Japan Travel Planning',
      tags: ['Travel', 'Personal'],
      date: '28 Oct 2024',
      content: `
        <p>Planning for the Japan trip next year.</p>
        <h5>Itinerary</h5>
        <ul>
          <li>Tokyo: 5 days (Shibuya, Shinjuku, Akihabara)</li>
          <li>Kyoto: 4 days (Temples, gardens, geisha district)</li>
          <li>Osaka: 3 days (Food tour, Universal Studios)</li>
        </ul>
        <h5>Budget</h5>
        <ul>
          <li>Flights: ~$1500</li>
          <li>Accommodation: ~$80/night</li>
          <li>Activities: ~$500</li>
        </ul>
      `,
      isArchived: false
    },
    {
      id: 3,
      title: 'Favorite Pasta Recipes',
      tags: ['Cooking', 'Recipes'],
      date: '27 Oct 2024',
      content: `<p>A collection of my go-to pasta recipes:</p><ul><li>Spaghetti Carbonara</li><li>Cacio e Pepe</li><li>Puttanesca</li></ul>`,
      isArchived: false
    },
    {
      id: 4,
      title: 'Weekly Workout Plan',
      tags: ['Dev', 'React'],
      date: '25 Oct 2024',
      content: `<p>A collection of my go-to pasta recipes:</p><ul><li>Spaghetti Carbonara</li><li>Cacio e Pepe</li><li>Puttanesca</li></ul>`,
      isArchived: false
    },
    {
      id: 5,
      title: 'Meal Prep Ideas',
      tags: ['Cooking', 'Health' , 'Recipes'],
      date: '12 Oct 2024',
      content: `<p>A collection of my go-to pasta recipes:</p><ul><li>Spaghetti Carbonara</li><li>Cacio e Pepe</li><li>Puttanesca</li></ul>`,
      isArchived: false
    },
    {
      id: 6,
      title: 'Reading List',
      tags: ['Personal', 'Dev'],
      date: '05 Oct 2024',
      content: `<p>A collection of my go-to pasta recipes:</p><ul><li>Spaghetti Carbonara</li><li>Cacio e Pepe</li><li>Puttanesca</li></ul>`,
      isArchived: false
    },

  ];

  selectedNote: Note | null = null;
  isEditing: boolean = false;
  isMobile: boolean = false;
  activeView: 'allNotes' | 'archivedNotes' = 'allNotes';

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.checkScreenSize();
      if (!this.isMobile) {
        this.selectedNote = this.notes[0];
      }
    }
  }

  @HostListener('window:resize')
  onResize(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.checkScreenSize();
    }
  }

  changeView(view: 'allNotes' | 'archivedNotes'): void {
    this.activeView = view;
    this.selectedNote = null;
  }
  checkScreenSize(): void {
    this.isMobile = window.innerWidth < 992;
  }

  selectNote(note: Note): void {
    this.selectedNote = note;
    this.isEditing = false;
  }

  goBackToList(): void {
    this.selectedNote = null;
  }

  deleteNote(): void {
    if (this.selectedNote && confirm('Are you sure you want to delete this note?')) {
      const index = this.notes.findIndex(note => note.id === this.selectedNote!.id);
      if (index > -1) {
        this.notes.splice(index, 1);
        this.selectedNote = null;
      }
    }
  }

  archiveNote(): void {
    if (this.selectedNote) {
      this.selectedNote.isArchived = true;
      alert(`The note "${this.selectedNote.title}" has been archived.`);
      this.selectedNote = null;
    }
  }
}
