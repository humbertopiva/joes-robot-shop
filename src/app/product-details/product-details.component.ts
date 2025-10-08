import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IProduct } from '../catalog/product.model';

@Component({
  selector: 'bot-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent {
  @Input() product!: IProduct;
  @Output() buy = new EventEmitter();
  
  getDiscountClasses(product: IProduct): string[] {
    if(!product?.discount) return [];
    
    return ['line-through-text'];
  }

  getImageUrl(product: IProduct) : string | null {
    if(!product?.imageName) return null;

    return '/assets/images/robot-parts/' + product.imageName;
  }

  buyButtonClicked() {
    this.buy.emit();  
  }
}
