import React, {useState, useEffect} from 'react'
import UserTable from './UserTable'
import UserForm from './UserForm'
import Pagination from './Pagination'

function UserDashboard() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedUser, setSelectedUser] = useState(null)
  const [searchName, setSearchName] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [usersPerPage, setUsersPerPage] = useState(10)

  const API_URL = 'https://jsonplaceholder.typicode.com/users'

  // Fetch Users
  const fetchUsers = async () => {
    try {
      setLoading(true)
      const response = await fetch(API_URL)
      if (!response.ok) throw new Error('Failed to fetch users')
      const data = await response.json()

      // Split name into first and last
      const formattedData = data.map(u => {
        const nameParts = u.name.split(' ')
        return {
          ...u,
          firstName: nameParts[0],
          lastName: nameParts[1] || '',
          department: u.company?.name || '',
        }
      })
      setUsers(formattedData)
      setLoading(false)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  // Add User
  const addUser = user => {
    if (!user.firstName || !user.lastName || !user.email || !user.department) {
      alert('All fields are required!')
      return
    }
    const newUser = {
      id: Date.now(),
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      department: user.department,
    }
    setUsers([newUser, ...users])
  }

  // Edit User
  const editUser = updatedUser => {
    setUsers(users.map(u => (u.id === updatedUser.id ? updatedUser : u)))
    setSelectedUser(null)
  }

  // Delete User
  const deleteUser = id => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== id))
    }
  }

  // Filter by Name
  const filteredUsers = users.filter(
    u =>
      `${u.firstName} ${u.lastName}.toLowerCase()).includes(searchName.toLowerCase()`,
  )

  // Pagination
  const indexOfLastUser = currentPage * usersPerPage
  const indexOfFirstUser = indexOfLastUser - usersPerPage
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser)

  return (
    <div className="dashboard">
      {error && <div className="error">{error}</div>}

      <div className="filters">
        <input
          placeholder="Search by name..."
          value={searchName}
          onChange={e => setSearchName(e.target.value)}
        />
      </div>

      <UserForm
        addUser={addUser}
        editUser={editUser}
        selectedUser={selectedUser}
      />

      {loading ? (
        <p>Loading...</p>
      ) : (
        <UserTable
          users={currentUsers}
          setSelectedUser={setSelectedUser}
          deleteUser={deleteUser}
        />
      )}

      <Pagination
        usersPerPage={usersPerPage}
        setUsersPerPage={setUsersPerPage}
        totalUsers={filteredUsers.length}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  )
}

export default UserDashboard
