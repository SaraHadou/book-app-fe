import { Book } from '../../models/Book';
import { Component, signal } from '@angular/core';
import { JsonBookService } from '../../services/book-service';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'add-books',
  standalone: true,
  imports: [ 
    CommonModule, 
    ReactiveFormsModule
  ],
  templateUrl: './add-books.html',
  styleUrl: './add-books.css'
})
export class AddBooks {

  title: string = 'Add New';
  action: string = 'Create';
  editMode: boolean = false;
  bookForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private bookService: JsonBookService,
    private router: Router 
  ) {

    this.bookForm = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0.0), Validators.max(100.0)]]
    });

    const navState = history.state;
    if (navState.book) {
      this.editMode = true;
      this.title = 'Edit';
      this.action = 'Update';
      this.bookForm.patchValue(navState.book);
    }

  }

  onSubmit() {

    if (this.bookForm.valid) {
      
      if (this.editMode) {

        const updatedBook: Book = this.bookForm.value as Book;
        updatedBook.id = history.state.book?.id;

        this.bookService.updateBook(updatedBook).subscribe({
          next: (book) => alert(`Book updated: ${JSON.stringify(book)}`),
          error: (err) => alert('Failed to update book: ' + err.message)  
        })

        this.router.navigate(['/json-books'], { state: { refresh: true } });

      } else {

        this.bookService.addBook(this.bookForm.value as Book).subscribe({
          next: (book) => {
            alert(`Book added: ${JSON.stringify(book)}`);
            this.bookForm.reset({ title: '', author: '', price: 0 });
          },
          error: (err) => alert('Failed to add book: ' + err.message)
        });

      }
      
    } else {
      alert('Form is invalid. Please check the fields and try again.');
    }

  }

}



