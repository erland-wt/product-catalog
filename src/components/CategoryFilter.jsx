function CategoryFilter({ value, onChange, categories }) {
    return (
        <select value={value} onChange={(e) => onChange(e.target.value)}>
            <option value="">All Categories</option>

            {categories.map((category) => (
                <option key={category} value={category}>
                    {category}
                </option>
            ))}
        </select>
    );
}

export default CategoryFilter;