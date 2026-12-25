import { Link } from 'react-router-dom'
import '../../style/page/order/OrderSuccess.scss'

const OrderSuccess = () => {
  return <div className='inner-page order-success'>
    <div className="success-icon">
      <i className="ri-check-line" />
    </div>
    <span className='eyebrow'>Thank you</span>
    <h1>Your order is confirmed</h1>
    <p>We have received your order. Your new favorites are one step closer.
      <Link className='button button--dark' to='/shop'>Continue shopping</Link>
    </p>
  </div>

}

export default OrderSuccess
