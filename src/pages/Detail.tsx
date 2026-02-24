import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import type { INode } from '../interface/INode'

function Detail() {
  const {id}=useParams<{id:string}>()
  const [detail,setDetail]=useState<INode | null>(null)
  useEffect(()=>{
    const getTaskById=async()=>{
      try {
        if(!id)
          return
        const {data}=await axios.get(`http://localhost:3000/notes/${id}`)
        if(data)
          setDetail(data)
      } catch (error) {
        console.log(error)
      }
    }
    getTaskById()
  },[id])
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Chi tiết sản phẩm</h2>

      <div className="bg-white shadow rounded p-6 space-y-3">
      
        <div>
          <span className="font-semibold">ID</span> {detail?.id}
        </div>

        <div>
          <span className="font-semibold">Title:</span> {detail?.title}
        </div>

        <div>
          <span className="font-semibold">contente:</span> {detail?.content}
        </div>

        <div>
          <span className="font-semibold">pinned:</span>
          <span className="ml-2 bg-red-100 text-red-600 px-2 py-1 rounded">
            {detail?.pinned}
          </span>
        </div>

        <div>
          <span className="font-semibold">tag:</span>
          <span className="ml-2 bg-gray-200 text-gray-700 px-2 py-1 rounded">
            {detail?.tag}
          </span>
        </div>


      </div>
    </div>
  )
}

export default Detail