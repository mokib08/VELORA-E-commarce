
import { Link } from 'react-router-dom'
import '../../style/component/layout/SiteFooter.scss'

const SiteFooter = () => {

    const handleSubscribe = (event) => {
        event.preventDefault()
        event.currentTarget.reset()
    }

    return (
        <footer className='site-footer'>
            <div className="footer-main">
                <div className="footer-brand">
                    <Link to="/" className="brand-mark">
                        <span className="brand-symbol">V</span>
                        <span>
                            VELORA <span className='brand-dot'>.</span>
                        </span>
                    </Link>

                    <p>
                        Thoughtful pieces for everyday living. Discover a wardrobe that feels like you.
                    </p>
                    <div className="social-links">
                        <a href="#instagram" aria-label="Instagram">
                            <i className="ri-instagram-line" />
                        </a>
                        <a href="#facebook" aria-label="Facebook">
                            <i className="ri-facebook-fill" />
                        </a>
                        <a href="#pinterest" aria-label="Pinterest">
                            <i className="ri-pinterest-line" />
                        </a>
                    </div>
                </div>

                <div>
                    <h3>Explore</h3>
                    <Link to="/shop">Shop all</Link>
                    <Link to="/about">Our story</Link>
                    <Link to="/service">Customer care</Link>
                </div>

                <div>
                    <h3>Customer service</h3>
                    <Link to="/service">Shipping & delivery</Link>
                    <Link to="/service">Returns & exchanges</Link>
                    <Link to="/service">FAQs</Link>
                </div>

                <div className="newsletter">
                    <h3>Join our newsletter</h3>
                    <p>Get updates on new arrivals and special offers.</p>
                    <form onSubmit={handleSubscribe}>
                        <input
                            type="text"
                            required
                            placeholder='Your email address'
                            aria-label='Your email address'
                        />

                        <button type="submit" aria-label="Subscribe">
                            <i className="ri-arrow-right-line" />
                        </button>
                    </form>
                </div>
            </div>

            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} Clothing. All rights reserved.</span>
                <span>
                    Privacy policy&nbsp;&nbsp; • &nbsp;&nbsp;Terms of service
                </span>
            </div>
        </footer>
    )
}

export default SiteFooter
