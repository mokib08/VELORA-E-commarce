import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { allProducts } from '../../context/ProductContext'
import ProductGrid from '../../component/product/ProductGrid';
import '../../style/page/product/Product.scss'

const Product = (price) => {
  Number(String(price || '0').replace(/[^0-9.]/g, '')) || 0;

  const [params] = useSearchParams()
  const [sort, setSort] = useState('featured')
  const [category, setCategory] = useState(params.get('category') || 'all');
  const query = params.get('search') || '';

  const products = useMemo(( ) => {
      const normalizedQuery = query.toLowerCase()

      let result = allProducts.filter((p) => 
        `${p.title} ${p.collection} ${p.desc}`
        .toLowerCase()
        .includes(normalizedQuery)
      )

      if(category !== 'all'){
        result = result.filter((p) => {
          const isMen = p.collection.toLowerCase().includes('men');
          if(category === 'women') return !isMen
          if(category === 'men') return isMen
          return true;
        })
      }

      if(sort === 'low'){
        result = [...result].sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
      }else if(sort === 'high'){
        result = [...result].sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
      }else if(sort === 'rating'){
        result = [...result].sort((a, b) => b.rating - a.rating);
      }

      return result
  }, [query, category, sort])


  return (
    <div className='inner-page shop-page'>
      <div className='page-banner'>
        <span className='eyebrow'>The Clothing edit</span>
        <h1>Shop all</h1>
        <p>Find the pieces that make getting dressed feel effortless.</p>
      </div>

      <div className='shop-toolbar'>
        <div className='filter-tabs'>
            {['all', 'women', 'men'].map((c) => (
              <button key={c}
                type='button'
                className={category === c ? 'selected' : ''}
                onClick={() => setCategory(c)}
              >
                {c === 'all' ? 'All pieces' : c[0].toLocaleLowerCase() + c.slice(1)}
              </button>
            ))}
        </div>

        <div className="shop-sort">
          <span>{products.length} products</span>
          <select 
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label='Sort products'
          >
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>


      <ProductGrid products={products} />
    </div>
  )
}

export default Product
