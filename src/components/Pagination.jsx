function Pagination({ totalItems, itemsPerPage, currentPage, onPageChange }) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    return (
        <div className="pagination-container">
            {Array.from({ length: totalPages }, (_, index) => (
                <button key={index} onClick={() => onPageChange(index + 1)} disabled={currentPage === index + 1}>{index + 1}</button>
            ))}
        </div>
    );
}

export default Pagination;