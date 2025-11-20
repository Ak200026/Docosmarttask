import React, { useEffect, useState, useMemo } from 'react'
import axios from 'axios'
import type { Product } from '../types/Product'
import SearchBar from '../Components/SearchBar'
import ProductCard from '../Components/ProductCard'


const ProductListPage: React.FC = () => {
const [products, setProducts] = useState<Product[]>([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState<string | null>(null)
const [query, setQuery] = useState('')
const [sortOrder, setSortOrder] = useState('')


useEffect(() => {
axios.get<Product[]>('https://fakestoreapi.com/products')
.then(res => setProducts(res.data))
.catch(() => setError('Failed to load products.'))
.finally(() => setLoading(false))
}, [])


const filtered = useMemo(() => {
const q = query.toLowerCase()
let out = products.filter(p => p.title.toLowerCase().includes(q))


if (sortOrder === 'asc') out = [...out].sort((a,b) => a.price - b.price)
if (sortOrder === 'desc') out = [...out].sort((a,b) => b.price - a.price)


return out
}, [products, query, sortOrder])


if (loading) return <div>Loading...</div>
if (error) return <div className="text-red-600">{error}</div>


return (
<section>
<SearchBar
value={query}
onChange={(e) => setQuery(e.target.value)}
sortOrder={sortOrder}
onSortChange={(e) => setSortOrder(e.target.value)}
/>


<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
{filtered.map(p => <ProductCard key={p.id} product={p} />)}
</div>
</section>
)
}


export default ProductListPage