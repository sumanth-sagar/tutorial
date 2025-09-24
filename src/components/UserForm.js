import React, {useState, useEffect} from 'react'

function UserForm({addUser, editUser, selectedUser}) {
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
  })

  useEffect(() => {
    if (selectedUser) setUser(selectedUser)
    else setUser({firstName: '', lastName: '', email: '', department: ''})
  }, [selectedUser])

  const handleChange = e => {
    const {name, value} = e.target
    setUser({...user, [name]: value})
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!user.firstName || !user.lastName || !user.email || !user.department) {
      alert('All fields are required!')
      return
    }
    selectedUser ? editUser(user) : addUser(user)
    setUser({firstName: '', lastName: '', email: '', department: ''})
  }

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="firstName"
        placeholder="First Name"
        value={user.firstName}
        onChange={handleChange}
      />
      <input
        type="text"
        name="lastName"
        placeholder="Last Name"
        value={user.lastName}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={user.email}
        onChange={handleChange}
      />
      <input
        type="text"
        name="department"
        placeholder="Department"
        value={user.department}
        onChange={handleChange}
      />
      <button type="submit" className={selectedUser ? 'update-btn' : 'add-btn'}>
        {selectedUser ? 'Update User' : 'Add User'}
      </button>
    </form>
  )
}

export default UserForm
