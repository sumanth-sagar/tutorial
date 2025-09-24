import React from 'react'

function Filters({filter, setFilter}) {
  const handleChange = e => {
    const {name, value} = e.target
    setFilter({...filter, [name]: value})
  }

  return (
    <div className="filters">
      <input
        name="firstName"
        placeholder="First Name"
        value={filter.firstName}
        onChange={handleChange}
      />
      <input
        name="lastName"
        placeholder="Last Name"
        value={filter.lastName}
        onChange={handleChange}
      />
      <input
        name="email"
        placeholder="Email"
        value={filter.email}
        onChange={handleChange}
      />
      <input
        name="department"
        placeholder="Department"
        value={filter.department}
        onChange={handleChange}
      />
    </div>
  )
}

export default Filters
