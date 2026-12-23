import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { allProducts } from '../../context/ProductContext';
import {addToCart} from '../../store/cartSlice'
import {togglewishlist} from '../../store/wishlistSlice'
import ProductGrid from '../../component/product/ProductGrid';
import { useDispatch } from 'react-redux';
import { useUI } from '../../context/UIContext';
import SectionHeading from '../../component/product/SectionHeading';
import '../../style/page/product/ProductDetails.scss'


const SIZE = ['XS', 'S', 'M', 'L', 'XL'];
function ProductGallery({ product }) {
  const images = [
    product.firstImage,
    product.secondImage,
    product.thirdImage,
    product.forthImage,
  ].filter(Boolean);

  const [active, setActive] = useState(0);

  return (
    <div className='product-gallery'>
      <div className="gallery-thumbs">
        {images.map((src, i) => (
          <button
            type='button'
            className={active === i ? 'active' : ''}
            key={`${src}-${i}`}
            onClick={() => setActive(i)}
          >
            <img src={src} alt={`${product.title} view ${i + 1}`}  />
          </button>
        ))}
      </div>

      <div className="gallery-main">
        <img src={images[active]} alt="" />
      </div>

    </div>
  );
}



function ProductInformation({ product }){
  const dispatch = useDispatch();
  const {notify} = useUI()
  const [size, setSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  const handleAddToBag = () => {
    dispatch(addToCart({product, size, quantity}));
    notify('Added to your shopping bag')
  }

  const handleToggleWishlist = () => {
    dispatch(togglewishlist(product));
    notify('Wishlist update')
  }


  return(
    <div className='product-information'>
        <div className="breadcrumbs">
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {product.title}
        </div>
        <span className='eyebrow'>{product.collection}</span>
        <h1>{product.title}</h1>

        <div className="detail-rating">
          <i className="ri-star-fill" /> {product.rating} <span>.</span>{' '}
          <a href="#reviews">Read reviews</a>
        </div>

      <div className="detail-price">
        {product.price} {product.oldPrice && <del>{product.oldPrice}</del>}
      </div>

      <p className="detail-description">
        {product.desc} Thoughtfull selected for comfort, versatility and everyday style.
      </p>

      <div className="detail-divider" />

      <div className="option-heading">
        <strong>Select size</strong>
        <button type='button' 
          onClick={() => notify('Size guide: choose your usual fit')}
        >Size guide</button>
      </div>


      <div className="size-options">
        {SIZE.map((s) => (
          <button
            key={s}
            type='button'
            className={size === s ? 'selected' : ''}
            onClick={() => setSize(s)}  
            >
              {s}
            </button>
        ))}
      </div>

      <div className="option-heading quantity-heading">
          <strong>Quantity</strong>
          <span>{product.stock || 'In stock'}</span>
      </div>


      <div className="purchase-row">
        <div className="quantity-control">
          <button 
            type='button'
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            aria-label='Decrease quantity'
          >-</button>
          <span>{quantity}</span>
          <button
            type='button'
            onClick={() => setQuantity(quantity + 1)}
            aria-level='Increase quantity'
          >+</button>
        </div>


        <button 
          type='button'
          className='button button--dark add-button'
          onClick={handleAddToBag}
        >Add to bag <i className="ri-shopping-bag-line" /></button>


        <button
          type='button'
          className='wishlist-round'
          aria-label='Add to wishlist'
          onClick={handleToggleWishlist}
        >
          <i className="ri-heart-line" />
        </button>
      </div>


      <div className="detail-perks">
        <p>
          <i className="ri-truck-line" /> Free shipping on orders over $100
        </p>
        <p>
          <i className="ri-refresh-line" /> Easy returns within 30 days
        </p>
        <p>
          <i className="ri-shield-check-line" /> Secure checkout
        </p>
      </div>

      <div className="detail-accordion">
        <details open> 
          <summary>Product details</summary>
          <p>
            {product.desc} Description to be a versatile additon to your wardrobe.
          </p>
        </details>

        <details>
          <summary>Material & care</summary>
          <p>
            {product.category1 || 'Premium fabric'}.{' '}
            {product.category2 || 'Follow care label instructions'}.
          </p>
        </details>

        <details>
          <summary>Shipping & returns</summary>
          <p>
            Orders are prepared with care. Returns are accepted within 30 days of delivery.
          </p>
        </details>
      </div>

    </div>
  );
}



const ProductDetails = () => {

  const { id } = useParams();
  const product = allProducts.find((item) => String(item.id) === id);
  
  const related = useMemo(
    () => allProducts
      .filter((item) => String(item.id) !== id)
      .slice(0, 4),
    [id]
  );

  if (!product) {
    return (
      <div className='inner-page empty-state'>
        <h2>Product not found</h2>
        <Link className='button button--dark' to="/shop">
          Back to shop
        </Link>
      </div>
    )
  }

  return (
    <div className='inner-page product-detail-page'>
      <div className="product-detail-layout">
        <ProductGallery product={product} />
        <ProductInformation product={product} />
      </div>

      <section className='related-products'>
        <SectionHeading
          eyebrow="You may also like"
          title="Complete the look"
        />
          <ProductGrid products={related} />
      </section>
    </div>
  )


}

export default ProductDetails
