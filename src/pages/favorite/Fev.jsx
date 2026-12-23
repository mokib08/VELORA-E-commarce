import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ProductGrid from '../../component/product/ProductGrid';
import { Link } from 'react-router-dom';
import { clearWishlist } from '../../store/wishlistSlice';
import '../../style/page/favorite/Fev.scss'

const Wishlist = () => {

  const items = useSelector((state) => state.wishlist.items);
  const dispatch = useDispatch()


  return (
    <div className='inner-page wishlist-pagewishlist-page'>
      <div className="page-banner page-banner--compact">
        <span className="eyebrow">Saved for later</span>
        <h1>Your Wishlist</h1>
        <p>
          {items.length} {items.length === 1 ? 'piece' : 'pieces'} you love.
        </p>
      </div>

      {items.length ? (
        <>
          <div className="wishlist-toolbar">
            <span>Your saved pieces</span>
            <button
              type='button'
              className='text-link'
              onClick={() => dispatch(clearWishlist())}
            >
              Clear wishlist
            </button>
          </div>

          <ProductGrid products={items} />
        </>
      ) : (
        <div className="empty-state">
          <i className="ri-heart-line" />
          <h2>Your wishlist is waiting</h2>
          <p>Save the pieces you love and find them here later.</p>
          <Link className="button button--dark" to="/shop">
            Explore the collection
          </Link>
        </div>
      )}
    </div>
  )
}

export default Wishlist
