import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../../store/cartSlice'
import '../../style/page/checkout/Checkout.scss'

const parsePrice = (price) =>
  Number(String(price || '0').replace(/[^0-9.]/g, '')) || 0

const Checkout = () => {

  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = items.reduce(
    (sum, item) => sum + parsePrice(item.price) * item.quantity,
    0
  )

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(clearCart())
    navigate('/order-success')
  }


  return (
    <div className='inner-page checkout-page'>
      <div className="page-banner page-banner--compact">
        <span className="eyebrow">One last step</span>
        <h1>Checkout</h1>
        <p>Complete your details to place your order.</p>
      </div>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h2>Contact information</h2>
          <label>
            Email address
            <input type="email" required placeholder='you@gmail.com' />
          </label>

          <h2>Shipping address</h2>
          <div className="form-grid">
            <label >
              First name
              <input type='text' placeholder='Enter your first name' required />
            </label>
            <label >
              Last name
              <input type='text' placeholder='Enter your last name' required />
            </label>
          </div>

          <label >
            Street address
            <input type='text' placeholder='Enter your ' required />
          </label>

          <div className="form-grid">
            <label >
              City
              <input required />
            </label>
            <label >
              Postal code
              <input required />
            </label>
          </div>

          <label >
            Country
            <select defaultValue="UAE" >
              <option>UAE-Dubai</option>
              <option>United State</option>
              <option>Canada</option>
              <option>Germary</option>
            </select>
          </label>


          <h2>Payment</h2>
          <div className="payment-note">
            <i className="ri-bank-card-line" /> Cash on delivery / Demo payment
          </div>

          <button className='button button--dark button--full' type='submit'>
            Place order . ${total.toFixed(2)}
          </button>
          <p className="demo-note">
            Demo checkout only. No real payment will be processed
          </p>
        </form>


        <aside className='order-summary'>
          <h2>Your order</h2>

          {items.map((item) => {
            const lineTotal = parsePrice(item.price) * item.quantity;

            return (
              <div
                className="checkout-line"
                key={`${item.id}-${item.size}`}
              >
                <img src={item.firstImage} />
                <span>
                  {item.title} × {item.quantity}
                  <small>Size {item.size}</small>
                </span>
                <strong>${lineTotal.toFixed(2)}</strong>
              </div>
            );
          })}
          <div className="summary-total">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
        </aside>

      </div>
    </div>
  )
}

export default Checkout
