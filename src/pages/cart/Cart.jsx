import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { removeFromCart, updateQuantity } from '../../store/cartSlice'
import '../../style/page/Cart/Cart.scss'

const amount = (price) => Number(String(price || '0$').replace(/[^0-9.]/g, '')) || 0

const Cart = () => {

  const items = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()
  const subtotal = items.reduce(
    (sum, item) => sum + amount(item.price) * item.quantity, 0
  )



  return (
    <div className='inner-page cart-page'>
      <div className="page-banner page-banner--compact">
        <span className='eyebrow'>Almost yours</span>
        <h1>Shopping bag</h1>
        <p>Review your selection before checkout.</p>
      </div>

      {!items.length ? (
        <div className="empty-state">
          <i className="ri-shopping-bag-line" />
          <h2>Your bag is empty</h2>
          <p>There is somthing lovely waiting for you.</p>
          <Link to="/shop" className='button button--dark'>
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <section className="cart-items">
            <div className="cart-table-head">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
            </div>

            {items.map((item) => (
              <article
                className='cart-item'
                key={`${item.id}-${item.size}`}
              >
                <div className="cart-product">
                  <img src={item.firstImage} alt="" />
                  <div>
                    <Link to={`/product/${item.id}`}>{item.title}</Link>
                    <span>Size: {item.size}</span>
                    <button
                      type='button'
                      onClick={() => dispatch(removeFromCart({ id: item.id, size: item.size }))}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <span>{item.price}</span>

                <div className="quantity-control">
                  <button
                    type='button'
                    onClick={() => dispatch(
                      updateQuantity({
                        id: item.id,
                        size: item.size,
                        quantity: item.quantity - 1
                      })
                    )}
                  >−</button>

                  <span>{item.quantity}</span>
                  <button
                    type='button'
                    onClick={() => dispatch(
                      updateQuantity({
                        id: item.id,
                        size: item.size,
                        quantity: item.quantity + 1
                      })
                    )}
                  >+</button>

                </div>

                <strong>
                  ${(amount(item.price) * item.quantity).toFixed(2)}
                </strong>
              </article>
            ))}

            <Link className='text-link text--link' to="/shop">
              <i className="ri-arrow-left-line" /> Continue shopping
            </Link>
          </section>


           <aside className="order-summary">
            <h2>Order summary</h2>
            <div>
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <div>
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className="summary-total">
              <span>Estimated total</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <Link to="/checkout" className="button button--dark button--full">
              Continue to checkout
            </Link>
            <p>
              <i className="ri-lock-line" /> Secure checkout
            </p>
          </aside>
        </div>
      )}

    </div>
  )
}

export default Cart
