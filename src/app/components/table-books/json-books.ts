import { Book } from '../../models/Book';
import { Component, OnInit } from '@angular/core';
import { JsonBookService } from '../../services/book-service';
import { CurrencyPipe, NgFor } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'json-books',
  standalone: true,
  imports: [ NgFor, CurrencyPipe ],
  templateUrl: './json-books.html',
  styleUrl: './json-books.css'
})
export class JsonBooks implements OnInit {
  
  books: Book[] = [];

  constructor (
    private bookService: JsonBookService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.bookService.getBooks().subscribe(data => this.books = data);
  }

  deleteBook(id: number): void {
    this.bookService.deleteBook(id).subscribe(() => {
      this.books = this.books.filter(b => b.id !== id);
    });
  }

  editBook(book: Book): void {
    this.router.navigate(['/edit-book'], { state: { book } });
  }
  
}
