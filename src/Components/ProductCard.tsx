import React from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../types/Product'


interface Props {
product: Product
}


const ProductCard: React.FC<Props> = ({ product }) => {
return (
<article className="bg-white rounded-2xl shadow p-4 hover:shadow-lg transition">
<Link to={`/product/${product.id}`}>
<div className="flex items-center justify-center h-48 p-4">
<img src={product.image} alt={product.title} className="max-h-full object-contain" />
</div>
<h3 className="mt-3 font-medium text-sm text-gray-800 line-clamp-2">{product.title}</h3>
</Link>


<div className="mt-4 flex items-center justify-between">
<div className="text-lg font-semibold">${product.price.toFixed(2)}</div>
<Link to={`/product/${product.id}`} className="text-sm bg-indigo-600 text-white px-3 py-1 rounded-md">View Details</Link>
</div>
</article>
)
}


export default ProductCard