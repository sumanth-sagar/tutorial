import React from 'react'

function Pagination({
  usersPerPage,
  setUsersPerPage,
  totalUsers,
  currentPage,
  setCurrentPage,
}) {
  const totalPages = Math.ceil(totalUsers / usersPerPage)
  const pageNumbers = Array.from({length: totalPages}, (_, i) => i + 1)

  return (
    <div className="pagination">
      <span>Show: </span>
      <select
        value={usersPerPage}
        onChange={e => setUsersPerPage(Number(e.target.value))}
      >
        {[10, 25, 50, 100].map(num => (
          <option key={num} value={num}>
            {num}
          </option>
        ))}
      </select>
      {pageNumbers.map(number => (
        <button
          key={number}
          onClick={() => setCurrentPage(number)}
          className={currentPage === number ? 'active' : ''}
        >
          {number}
        </button>
      ))}
    </div>
  )
}

export default Pagination
