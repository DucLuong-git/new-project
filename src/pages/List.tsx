import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import type { INode } from '../interface/INode'
function List() {
  const nav=useNavigate()
  const [node,setNode]=useState<INode[]>([])
  useEffect (()=>{
    const getAll=async()=>{
      try {
        const {data}=await axios.get(`http://localhost:3000/notes`)
        if(data)
          setNode(data)
      } catch (error) {
        console.log(error)
      }
    }
    getAll()
  },[])
  const handleDelete=async(id:string)=>{
    const confirmDelete=window.confirm("bạn có chắc muốn xoá")
    if(!confirmDelete)
      return
    try {
      await axios.delete(`http://localhost:3000/notes/${id}`)
      const newNote=node.filter(item=>String(item.id) !== String(id))
      setNode(newNote)
    } catch (error) {
      alert("xoá thất bại")
    }
  }
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Danh sách sản phẩm</h2>

      {/* Nút thêm */}
      <div className="mb-4">
        <Link to={"/notes/add"} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded">
          + Thêm sản phẩm
        </Link>
      </div>

      {/* Bảng */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 rounded">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Title</th>
              <th className="border p-2">Due Date</th>
              <th className="border p-2">Priority</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Hành động</th>
            </tr>
          </thead>

          <tbody>
            {node && node.map((item:INode, index:Number)=>{
              return (
                <tr key={item.id} className="text-center">
              <td className="border p-2">{index+1}</td>
              <td className="border p-2">{item.title}</td>
              <td className="border p-2">{item.content}</td>

              <td className="border p-2">
                <span className="bg-red-100 text-red-600 px-2 py-1 rounded">
                  {item.pinned}
                </span>
              </td>

              <td className="border p-2">
                <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded">
                  {item.tag}
                </span>
              </td>

              <td className="border p-2 space-x-1">
                <Link to={`/notes/detail/${item.id}`} className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">
                  Chi tiết
                </Link>

                <Link to={`/notes/edit/${item.id}`} className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600">
                  Sửa
                </Link>

                <button onClick={()=>handleDelete(String(item.id))} className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">
                  Xoá
                </button>
              </td>
            </tr>
              )
            })}

            

          </tbody>
        </table>
      </div>
    </div>
    
  )
}

export default List