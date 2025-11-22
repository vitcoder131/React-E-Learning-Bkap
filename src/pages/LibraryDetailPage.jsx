import React from "react";
import { useParams } from "react-router-dom";

export default function LibraryDetailPage() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Chi Tiết Bài Giảng</h1>
        <p className="text-gray-600 text-lg">ID: {id}</p>
      </div>
    </div>
  );
}
