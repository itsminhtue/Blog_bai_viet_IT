'use client';

import { useState, useMemo } from 'react';
import { articles } from '@/data/articles';
import ArticleCard from '@/components/ArticleCard';
import SearchBox from '@/components/SearchBox';
import TagFilter from '@/components/TagFilter';
import ResultsInfo from '@/components/ResultsInfo';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Lấy tất cả tags duy nhất
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    articles.forEach(article => {
      article.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, []);

  // Lọc và sắp xếp bài viết - cải thiện để search cả excerpt
  const filteredArticles = useMemo(() => {
    let filtered = articles;

    // Lọc theo search term (tìm trong cả title và excerpt)
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchLower) ||
        article.excerpt.toLowerCase().includes(searchLower)
      );
    }

    // Lọc theo tag
    if (selectedTag) {
      filtered = filtered.filter(article =>
        article.tags.includes(selectedTag)
      );
    }

    // Sắp xếp theo ngày (mới nhất trước)
    return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [searchTerm, selectedTag]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Blog Bài Viết
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Khám phá các bài viết về Next.js, React, TypeScript và nhiều công nghệ khác
          </p>
        </header>

        {/* Filters */}
        <div className="mb-8 space-y-6">
          <div className="flex justify-center">
            <SearchBox
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Tìm kiếm bài viết..."
            />
          </div>

          <div className="flex justify-center">
            <TagFilter
              tags={allTags}
              selectedTag={selectedTag}
              onTagSelect={setSelectedTag}
            />
          </div>
        </div>

        {/* Results Info */}
        <ResultsInfo
          totalResults={filteredArticles.length}
          searchTerm={searchTerm}
          selectedTag={selectedTag}
          totalArticles={articles.length}
        />

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <ArticleCard 
                key={article.id} 
                article={article} 
                searchTerm={searchTerm}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <i className="fas fa-file-alt text-6xl"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Không tìm thấy bài viết
            </h3>
            <p className="text-gray-500">
              Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc tag
            </p>
            {(searchTerm || selectedTag) && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedTag(null);
                }}
                className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 
                         text-white text-sm font-medium rounded-lg transition-colors duration-200
                         focus:ring-2 focus:ring-blue-500 focus:outline-none"
              >
                <i className="fas fa-times mr-2"></i>
                Xóa bộ lọc
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
