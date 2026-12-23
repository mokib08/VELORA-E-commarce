
import ProductCard from './ProductCard'
import '../../style/component/product/ProductCard.scss'

const ProductGrid = ({ products = [], columns = 'four' }) => {

    if (!products.length) {
        return (
            <div className="empty-state">
                <i className="ri-search-line" />

                <h3>No product found</h3>
                <p>Try changing your filter or search terms.</p>
            </div>
        )
    }
    return (
        <div className={`product-grid product-grid--${columns}`}>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    )
}

export default ProductGrid
