import React from 'react'

export default function Result({users}) {
  return (
    
    <>
        {users.map(user => (
            <div key={user.id} className="user-card">
                <div className="profile">
                    <div className="profile-icon">{user.name.charAt(0)}</div>
                    <div className="content">
                        <h1>{user.name}</h1>
                        <p className='username'><i className="fa-solid fa-at"></i> {user.username}</p>
                    </div>
                </div>
                <div className="info">
                    <p><i className="fa-solid fa-envelope"></i> {user.email}</p>
                    <p><i className="fa-solid fa-phone"></i> {user.phone}</p>
                    <p><i className="fa-solid fa-globe"></i> {user.website}</p>
                    <p><i className="fa-solid fa-building"></i> {user.company.name}</p>
                </div>
            </div>
      ))}
    </>
  )
}
