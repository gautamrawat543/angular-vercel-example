import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ProductService } from './services/product.service';
import { UsersService } from './services/users.service';
import { User } from './interfaces/User';
import { Product } from './interfaces/Product';
import { ProductResponse } from './interfaces/ProductResponse';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'api-prac';

  constructor(
    private productService: ProductService,
    private userService: UsersService
  ) {}

  productList: Product[] = [];

  users: User[] = [];

  selectedUser: User | undefined;

  ngOnInit() {
    this.productService.getAllProducts().subscribe((data: ProductResponse) => {
      console.log('productservice', data);
      this.productList = data.products;
    });

    this.getUser();
  }

  getUser() {
    this.userService.getUsers().subscribe((data: User[]) => {
      this.users = data;
      console.log(this.users);
    });
  }

  addUser(user: User) {
    if (this.selectedUser) {
      // const userData = { ...user, id: this.selectedUser.id };
      // this.userService
      //   .updateUser(userData)
      //   .subscribe((data: User) => {
      //     if (data) {
      //       this.getUser();
      //     }
      //   });
      this.userService
        .updateUser(user, this.selectedUser.id)
        .subscribe((data: User) => {
          if (data) {
            this.getUser();
          }
        });
    } else {
      this.userService.addUser(user).subscribe((data: User) => {
        if (data) {
          this.getUser();
        }
      });
    }
  }

  deleteUser(id: string) {
    this.userService.deleteUser(id).subscribe((data: User) => {
      if (data) {
        this.getUser();
      }
    });
  }

  selectUser(id: string) {
    this.userService.selectUser(id).subscribe((data: User) => {
      this.selectedUser = data;
    });
  }
}
