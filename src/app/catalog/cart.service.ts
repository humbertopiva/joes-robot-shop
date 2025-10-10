import { Injectable } from '@angular/core';
import { IProduct } from './product.model';
import { ILineItem } from './line-item.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cart: ILineItem[] = [];

  constructor(private http: HttpClient) {}

  findLineItem(product: IProduct) {
    return this.cart.find(({product: {id}}) => id === product.id);
  }

  getTotalPrice() {
    const totalPrice = this.cart.reduce<number>((prev, cur) => {
      const curProduct = cur.product;
      const curProductWithDiscount = ((1 - curProduct.discount) * curProduct.price);
      const currProductTotal = curProductWithDiscount * cur.quantity;

      return prev + currProductTotal;
    }, 0) * 100;

    return Math.round(totalPrice) / 100;
  }

  add(product: IProduct) {
    const findedLineItem = this.findLineItem(product);
    
    if(!findedLineItem) {
      const newLineItem = {product, quantity: 1};
      this.cart.push(newLineItem);
      this.http.post('/api/cart', this.cart).subscribe(() => 
        console.log('added' + product.name + 'to api cart')
      );
    } else {
      findedLineItem.quantity++;
    }

    console.log(`Product added to cart: ${product?.name}`);
    console.log(`Total price: $${this.getTotalPrice()}`);
  }
}
