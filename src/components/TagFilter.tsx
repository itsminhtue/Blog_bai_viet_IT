'use client';

import { TagFilterProps } from '@/types/article';

export default function TagFilter({ tags, selectedTag, onTagSelect }: TagFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onTagSelect(null)}
        className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200
                   focus:ring-2 focus:ring-blue-500 focus:outline-none
                   ${!selectedTag
                     ? 'bg-blue-500 text-white shadow-md'
                     : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                   }`}
      >
        Tất cả
      </button>
      {tags.map((tag) => (
        <button
          key={tag}
          onClick={() => onTagSelect(tag)}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200
                     focus:ring-2 focus:ring-blue-500 focus:outline-none
                     ${selectedTag === tag
                       ? 'bg-blue-500 text-white shadow-md'
                       : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                     }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}