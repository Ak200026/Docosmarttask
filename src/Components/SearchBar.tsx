import React from 'react'


interface Props {
value: string
onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
sortOrder: string
onSortChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
}


const SearchBar: React.FC<Props> = ({ value, onChange, sortOrder, onSortChange }) => {
return (
<div className="flex flex-col md:flex-row gap-4">
<input
type="text"
value={value}
onChange={onChange}
placeholder="Search products..."
className="flex-1 border rounded-md px-3 py-2"
/>


<select value={sortOrder} onChange={onSortChange} className="border rounded-md px-3 py-2">
<option value="">Sort by price</option>
<option value="asc">Low to High</option>
<option value="desc">High to Low</option>
</select>
</div>
)
}


export default SearchBar