import { Link, NavLink, useNavigate } from 'react-router-dom'
import '../style/component/Nav.scss'
import { useUI } from '../context/UIContext'
import { useSelector } from 'react-redux'
import { useState } from 'react'

const Nav = () => {

    const {menuOpen, setMenuOpen, searchOpen, setSearchOpen } = useUI()
    const cartCount = useSelector((state) => 
        state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
    );

    const wishCount = useSelector((state) => state.wishlist.items.length);
    const [query, setQuery] = useState('')

    const navigate = useNavigate();

    const submitSearch = (event) => {
        event.preventDefault();
        navigate(`/shop?search=${encodeURIComponent(query.trim())}`);
        setSearchOpen(false)
    }



    return (
        <>
            <div className="announcement">
                Complimentary shipping on orders over $100 <span> • </span> New season, new essentials
            </div>

            <header className='site-header'>
                <button
                    type='button'
                    className='icon-button mobile-menu-button'
                    aria-label='Open menu'
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
                >
                    <i className="ri-menu-2-line" />
                </button>


                <Link to="/" className="brand-mark">
                    <span className="brand-symbol">C</span>
                    <span>
                        Clothing<span className="brand-dot">.</span>
                    </span>
                </Link>


                <div className='main-navigation'>
                    <NavLink to="/" >Home</NavLink>
                    <NavLink to="/product" >Product</NavLink>
                    <NavLink to="/about" >About</NavLink>
                    <NavLink to="/service" >Service</NavLink>
                </div>

                <div className="header-actions">
                    <button
                        type="button"
                        className="icon-button"
                        aria-label="Search"
                    aria-expanded={searchOpen}
                    onClick={() => setSearchOpen(!searchOpen)}
                    >
                        <i className="ri-search-line" />
                    </button>

                    <Link
                        className="icon-button header-wishlist"
                        to="/wishlist"
                        aria-label="Wishlist"
                    >
                        <i className="ri-heart-line" />
                        <span className="count-bubble">{wishCount}</span>
                    </Link>

                    <Link
                        className="icon-button"
                        to="/cart"
                        aria-label="Shopping bag"
                    >
                        <i className="ri-shopping-bag-line" />
                        <span className="count-bubble">{cartCount}</span>
                    </Link>

                    <Link
                        className="icon-button"
                        to="/account"
                        aria-label="Shopping bag"
                    >
                        <i className=" fa-regular fa-user"></i>

                    </Link>

                </div>
            </header>


            <form className='search-panel' onSubmit={submitSearch} >
                <input type="text" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder='Search for products..'
                />
                <button type='submit' aria-label='Submit search'> 
                    <i className="ri-search-line" />
                </button>
            </form>
        </>
    )
}

export default Nav
