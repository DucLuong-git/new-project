import React, { useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import type { INode } from '../interface/INode'

function Edit() {
  const nav=useNavigate()
  const {id}=useParams<{id:string}>()
  const {register,handleSubmit,formState:{errors}, reset}=useForm<INode>()
  useEffect (()=>{
    if(!id)
      return
    const getNodeById=async()=>{
      try {
        const {data}=await axios.get(`http://localhost:3000/notes/${id}`)
        reset({
          title:data.title,
          content:data.content,
          pinned:data.pinned,
          tag:data.tag
        })

      } catch (error) {
        console.log(error)
      }
    }
    getNodeById()
  },[id,reset])
  const onSubmit=async (value:INode)=>{
    try {
      const res=await axios.put(`http://localhost:3000/notes/${id}`,value)
      if(res.status==200){
        alert("sửa thành công")
        nav('/notes')
      }
    } catch (error) {
      alert('sửa thất bại')
    }
  }
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Thêm sản phẩm</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
      <div className="bg-white shadow rounded p-6 space-y-4">

        {/* Title */}
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
            placeholder="Nhập tiêu đề..."
            {...register("title",{
              required:"không được để trống"
            })}
          />
        </div>
        {errors.title && <span className='text-red-500'>{errors.title.message}</span>}

        <div>
          <label className="block mb-1 font-medium">content</label>
          <input
            type="text"
            className="w-full border p-2 rounded"
             {...register("content",{
              required:"không được để trống",
              minLength:{
                value:10,
                message:"phải trên 10 kí tự"
              }
            })}
          />
        </div>
        {errors.content && <span className='text-red-500'>{errors.content.message}</span>}

        {/* Priority */}
        <div>
          <label className="block mb-1 font-medium">pinned</label>
          <select className="w-full border p-2 rounded"
          {...register("pinned",{
              required:"không được để trống"
            })}
          >
            <option value="">chọn</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
        </div>
        {errors.pinned && <span className='text-red-500'>{errors.pinned.message}</span>}

        {/* Status */}
        <div>
          <label className="block mb-1 font-medium">tag</label>
          <select className="w-full border p-2 rounded"
          {...register("tag",{
              required:"không được để trống"
            })}
          >
            <option value="">chọn</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
          </select>
        </div>
        {errors.tag && <span className='text-red-500'>{errors.tag.message}</span>}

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

export default Edit