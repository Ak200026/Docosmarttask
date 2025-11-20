import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import ProductListPage from './Pages/ProductListPage'
import ProductDetailsPage from './Pages/ProductDetailsPage'


const App: React.FC = () => {
return (
<div className="min-h-screen bg-gray-50">
<header className="bg-white shadow">
<div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
<Link to="/" className="text-xl font-bold text-gray-800">FakeStore</Link>
</div>
</header>


<main className="max-w-6xl mx-auto p-4">
<Routes>
<Route path="/" element={<ProductListPage />} />
<Route path="/product/:id" element={<ProductDetailsPage />} />
</Routes>
</main>
</div>
)
}
export default App