import React from 'react'

function Detail() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Chi tiết sản phẩm</h2>

      <div className="bg-white shadow rounded p-6 space-y-3">

        <div>
          <span className="font-semibold">ID:</span> 1
        </div>

        <div>
          <span className="font-semibold">Title:</span> Học React
        </div>

        <div>
          <span className="font-semibold">Due Date:</span> 2025-03-01
        </div>

        <div>
          <span className="font-semibold">Priority:</span>
          <span className="ml-2 bg-red-100 text-red-600 px-2 py-1 rounded">
            High
          </span>
        </div>

        <div>
          <span className="font-semibold">Status:</span>
          <span className="ml-2 bg-gray-200 text-gray-700 px-2 py-1 rounded">
            Chưa hoàn thành
          </span>
        </div>

        <div className="pt-3">
          <button className="bg-gray-500 text-white px-4 py-2 rounded">
            Quay lại
          </button>
        </div>

      </div>
    </div>
  )
}

export default Detail