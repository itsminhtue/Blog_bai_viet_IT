interface ResultsInfoProps {
  totalResults: number;
  searchTerm: string;
  selectedTag: string | null;
  totalArticles: number;
}

export default function ResultsInfo({ 
  totalResults, 
  searchTerm, 
  selectedTag, 
  totalArticles 
}: ResultsInfoProps) {
  const getResultText = () => {
    if (totalResults === 0) {
      if (searchTerm && selectedTag) {
        return `Không tìm thấy bài viết nào cho "${searchTerm}" trong tag "${selectedTag}"`;
      } else if (searchTerm) {
        return `Không tìm thấy bài viết nào cho "${searchTerm}"`;
      } else if (selectedTag) {
        return `Không tìm thấy bài viết nào cho tag "${selectedTag}"`;
      } else {
        return 'Không có bài viết nào';
      }
    }

    if (searchTerm && selectedTag) {
      return `Tìm thấy ${totalResults} kết quả cho "${searchTerm}" trong tag "${selectedTag}"`;
    } else if (searchTerm) {
      return `Tìm thấy ${totalResults} kết quả cho "${searchTerm}"`;
    } else if (selectedTag) {
      return `Tìm thấy ${totalResults} bài viết trong tag "${selectedTag}"`;
    } else {
      return `Hiển thị tất cả ${totalResults} bài viết`;
    }
  };

  return (
    <div className="flex items-center justify-between mb-6 p-4 bg-white 
                    rounded-lg border border-gray-200 shadow-sm">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-8 h-8 bg-blue-100 
                         text-blue-600 rounded-full">
            <i className="fas fa-chart-bar text-sm"></i>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">
              {getResultText()}
            </p>
            {(searchTerm || selectedTag) && totalResults > 0 && (
              <p className="text-xs text-gray-500">
                Từ tổng số {totalArticles} bài viết
              </p>
            )}
          </div>
        </div>
      </div>

      {(searchTerm || selectedTag) && (
        <div className="flex items-center space-x-2 text-sm">
          {searchTerm && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                           bg-green-100 text-green-800">
              <i className="fas fa-search mr-1 text-xs"></i>
              {searchTerm}
            </span>
          )}
          {selectedTag && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                           bg-blue-100 text-blue-800">
              <i className="fas fa-tag mr-1 text-xs"></i>
              {selectedTag}
            </span>
          )}
        </div>
      )}
    </div>
  );
}