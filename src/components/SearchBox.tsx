'use client';

import { SearchBoxProps } from '@/types/article';

export default function SearchBox({ value, onChange, placeholder = "Tìm kiếm bài viết..." }: SearchBoxProps) {
  return (
    <div className="relative w-full max-w-md">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <i className="fas fa-search text-gray-400"></i>
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg
                   bg-white text-gray-900 placeholder-gray-500
                   focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                   transition-colors duration-200"
      />
    </div>
  );
}