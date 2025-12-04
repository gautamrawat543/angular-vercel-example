import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../interfaces/Product';
import { ProductResponse } from '../interfaces/ProductResponse';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}

  getAllProducts(): Observable<ProductResponse> {
    const url = 'https://dummyjson.com/products';
    return this.http.get<ProductResponse>(url);
  }
}
