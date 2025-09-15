// import Link from 'next/link'
// import React from 'react'

// const page = () => {
//   return (
//     <div>
//       <h1>This is Home Page</h1>
//       <Link href="/about">Go to about page</Link><br />
//       <Link href="/myname">Go to my name page</Link><br />
//       <Link href="/blog/1234">Go to blog page</Link><br />
//       <button> <Link href="/user">user Page</Link></button>
     
//     </div>
//   )
// }

// export default page
'use client'
import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify';
import { FiSearch, FiTrash2, FiX } from 'react-icons/fi';
import { FaEdit } from 'react-icons/fa';
import Api from '@/services/Api';


interface User {
  _id: string;
  name: string;
  age: number;
  createdAt?: string;
  updatedAt?: string;
}


const page = () => {
  const [data, setData] = useState({ _id: "", name: "", age: 0 })
  const [userList, setUserList] = useState<User[]>([])
  const [isEditing, setIsEditing] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    getUser()
  }, [])

  async function getUser() {
    try {
      const res = await Api.get("/user")
      console.log(res.data)
      setUserList(res.data)
    }
    catch (error) {
      console.error(error)
      toast.error("Failed to fetch users")
    }
  }

  const createUser = async () => {
    try {
      // Axios automatically handles JSON conversion and headers
      const res = await Api.post("/user", data);
      console.log(res.data); // Axios stores response in res.data
      getUser()
      reset()
      toast.success("User created successfully")
    } catch (error) {
      console.error(error);
      toast.error("Failed to create user")
    }
  };

  const updateuser = async () => {
    try {
      const res = await Api.put(`/user/${data._id}`, { name: data.name, age: data.age });
      console.log(res.data);
      getUser()
      reset()
      setIsEditing(false)
      toast.success("User updated successfully")
    } catch (error) {
      console.error(error);
      toast.error("Failed to update user")
    }
  };

  const deleteUser = async (id: string) => {
    try {
      const res = await Api.delete(`/user/${id}`);
      console.log(res.data);
      getUser()
      toast.success("User deleted successfully")
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete user")
    }
  };

  const reset = () => {
    setData({ _id: "", name: "", age: 0 })
  }

  const filteredUsers = userList.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-8 px-4">
      <center>
        <h1 className="text-4xl font-bold text-purple-700 mb-6">User Management</h1>
      </center>
      <ToastContainer />
      <div className='flex md:flex-row flex-col justify-center items-center'>
        <div className='m-2 bg-amber-50 p-10 rounded-lg h-full w-fit '>
          <h1 className='text-center text-purple-600 font-semibold'>{isEditing ?  "Update user":  "Create user"}</h1> 
          <input
            type="text"
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
            placeholder='enter your name'
            className='p-1 border-2 border-purple-200 outline-none rounded-md m-2 focus:border-purple-400'
          /><br />
          <input
            type="number"
            value={data.age}
            onChange={(e) => setData({ ...data, age: Number(e.target.value) })}
            placeholder='enter your age'
            className='p-1 border-2 border-purple-200 outline-none rounded-md m-2 focus:border-purple-400'
          /><br />
          {!isEditing ? (
            <button
              onClick={createUser}
              className='bg-purple-50 cursor-pointer p-2 m-3 rounded-md text-sm'
            >Create</button>
          ) : (
            <>
              <button
                onClick={updateuser}
                className='bg-purple-50 cursor-pointer p-2 m-3 rounded-md text-sm'
              >Update</button>
              <button onClick={() => { reset(), setIsEditing(false) }}
                className='bg-purple-50 cursor-pointer p-2 m-3 rounded-md text-sm'
              >
                <FiX></FiX>
              </button>
            </>
          )}
        </div>
        <div className='md:w-[100%] m-2 md:max-h-[450px] overflow-y-auto '>
          {/* <h1> User List</h1> */}
          <div className='flex items-center'>
          <input
           type="text" 
           value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder='search user'
            className='p-1 border-2 border-purple-200 outline-none rounded-md m-2 focus:border-purple-400'
            />
            <FiSearch className='relative right-10 text-purple-400'/>
            </div>
          <div className='flex flex-wrap w-[100%]'>
            {filteredUsers.map((user) => (
              <div key={user._id} className='flex flex-wrap justify-between m-2 bg-amber-50 p-3 rounded-lg md:w-[45%] w-[80%]'>
                <div>
                  <h2 className='text-purple-500 text-md my-2'> {user.name}</h2>
                  <h2> Age: {user.age}</h2>
                  <h2>Created At: {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}</h2>
                </div>
                <div>
                  <button onClick={() => { setData(user), setIsEditing(true) }} className='bg-purple-50 cursor-pointer p-2 m-3 rounded-md text-sm'><FaEdit></FaEdit></button>
                  <button onClick={() => { deleteUser(user._id) }} className='bg-purple-50 cursor-pointer p-2 m-3 rounded-md text-sm'><FiTrash2 /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default page

