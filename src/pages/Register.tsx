import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import type { IUser } from '../interface/IUser'

function Register() {
  const nav=useNavigate()
  const {register,handleSubmit,formState:{errors}}=useForm<IUser>()
  const onSubmit=async (value:IUser)=>{
    try {
      const res=await axios.post(`http://localhost:3000/register`,value)
      if(res.status==201){
        alert("đk thành công")
        nav('/login')
      }
    } catch (error) {
      alert('đk thất bại')
    }
  }
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">đăng kí</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
      <div className="bg-white shadow rounded p-6 space-y-4">

        {/* Title */}
        <div>
          <label className="block mb-1 font-medium">name</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
            placeholder="Nhập tiêu đề..."
            {...register("name",{
              required:"không được để trống"
            })}
          />
        </div>
        {errors.name && <span className='text-red-500'>{errors.name.message}</span>}

        <div>
          <label className="block mb-1 font-medium">email</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
             {...register("email",{
              required:"không được để trống",
              pattern:{
                value:/^\S+@\S+\.\S+$/,
                message:"phải đúng định dạng email"
              }
            })}
          />
        </div>
        {errors.email && <span className='text-red-500'>{errors.email.message}</span>}

        {/* Priority */}
        <div>
          <label className="block mb-1 font-medium">password</label>
          <input
            type="password"
            className="w-full border p-2 rounded"
            placeholder="Nhập tiêu đề..."
            {...register("password",{
              required:"không được để trống"
            })}
          />
        </div>
        {errors.password && <span className='text-red-500'>{errors.password.message}</span>}


        {/* Buttons */}
        <div className="space-x-2">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Lưu
          </button>
        </div>

      </div>
      </form>
    </div>
  )
}

export default Register