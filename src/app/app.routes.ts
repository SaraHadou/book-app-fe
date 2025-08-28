import { Routes } from '@angular/router';
import { AddBooks } from './components/add-book/add-books';
import { JsonBooks } from './components/table-books/json-books';

export const routes: Routes = [
    { path: 'add-books', component: AddBooks },
    { path: 'json-books', component: JsonBooks },
    { path: 'edit-book', component: AddBooks },
    { path: '', redirectTo: '/json-books', pathMatch: 'full' }
];
