import { Component } from '@angular/core';
import { IProduct } from './product.model';
import { ProductService } from './product.service';
import { CartService } from '../cart/cart.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'bot-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css']
})
export class CatalogComponent  {
  products: any[] = [];
  filter: string = '';

  constructor(
    private cartService: CartService, 
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(products => {
      this.products = products;
    })

    this.route.queryParams.subscribe((params) => {
      this.filter = params['filter'] ?? '';
    })
  }

  getFilteredProducts() {
    return this.filter === '' ? this.products : this.products.filter(product => product.category == this.filter);
  }

  addToCard(product: IProduct) {
    this.cartService.add(product);
    this.router.navigate(['/cart']);
  }
}