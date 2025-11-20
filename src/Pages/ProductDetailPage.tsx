import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import type { Product } from '../types/Product'


const ProductDetailPage: React.FC = () => {
const { id } = useParams()
const [product, setProduct] = useState<Product | null>(null)
const [loading, setLoading] = useState(true)
const [error, setError] = useState<string | null>(null)


useEffect(() => {
axios.get<Product>(`https://fakestoreapi.com/products/${id}`)
.then(res => setProduct(res.data))
.catch(() => setError('Product not found.'))
.finally(() => setLoading(false))
}, [id])


if (loading) return <div>Loading...</div>
if (error || !product) return <div>{error}</div>


return (
<div className="bg-white rounded-xl shadow p-6">
<div className="md:flex gap-6">
<div className="md:w-1/2 flex justify-center p-4">
<img src={product.image} alt={product.title} className="max-h-96 object-contain" />
</div>
<div className="md:w-1/2">
<h1 className="text-2xl font-bold">{product.title}</h1>
<p className="mt-2 text-gray-600">Category: {product.category}</p>
<div className="mt-4 text-3xl font-semibold">${product.price.toFixed(2)}</div>
<p className="mt-6 text-gray-700">{product.description}</p>
<Link to="/" className="mt-6 inline-block text-indigo-600">Back</Link>
</div>
</div>
</div>
)
}


export default ProductDetailPage