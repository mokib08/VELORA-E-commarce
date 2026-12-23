import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { useUI } from '../../context/UIContext'
import '../../style/component/product/ProductCard.scss'
import { togglewishlist } from '../../store/wishlistSlice'
import { addToCart } from '../../store/cartSlice'

const ProductCard = ({ product }) => {

   const dispatch = useDispatch()
   const {notify} = useUI()
   const wished = useSelector((state) => 
    state.wishlist.items.some((item) => item.id === product.id)
);

    const handleAddToCart = () => {
        dispatch(addToCart ({product, size: 'M'}));
        notify('Added to your shopping bag')
    };

    const handleToggleWishlist = () => {
        dispatch(togglewishlist(product));
        notify(wished ? 'Removed from wishlist' : 'Saved to wishlist')
    }


    return (
        <article className='product-card'>
            <div className="product-card__media">
                <Link to={`/product/${product.id}`}>
                    <img src={product.firstImage} loading='lazy' />
                </Link>


                {product.descount && (
                    <span className='product-badge'>{product.descount}</span>
                )}

                <div className='product-card__actions'>
                    <button
                        type='button'
                        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
                        onClick={handleToggleWishlist}
                    >
                        <i className={wished ? 'ri-heart-fill is-wished' : 'ri-heart-line'} />
                    </button>

                    <button
                        type="button"
                        aria-label="Add to bag"
                        onClick={handleAddToCart}
                    >
                        <i className="ri-shopping-bag-line" />
                    </button>


                    <Link aria-label='View product' to={`/product/${product.id}`}>
                        <i className="ri-eye-line" />
                    </Link>
                </div>
            </div>

            <div className="product-card__info">
                <div>
                    <span className="eyebrow">{product.collection}</span>
                    <Link to={`/product/${product.id}`} className='product-name'>
                        {product.title}
                    </Link>
                    <div className="product-price">
                        {product.price}{' '}
                        {product.oldPrice && <del>{product.oldPrice}</del>}
                    </div>
                </div>

                <span className="product-rating">
                    <i className="ri-star-fill" /> {product.rating}
                </span>
            </div>

        </article>
    )
}

export default ProductCard
