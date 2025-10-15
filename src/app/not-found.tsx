import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-gray-300">404</h1>
        </div>
        
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Không tìm thấy trang
          </h2>
          <p className="text-gray-600 mb-6">
            Trang bạn đang tìm kiếm có thể đã được di chuyển, xóa hoặc không tồn tại.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 
                     text-white font-medium rounded-lg transition-colors duration-200
                     focus:ring-2 focus:ring-blue-500 focus:outline-none"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            <i className="fas fa-home mr-2"></i>
            Về trang chủ
          </Link>
          
          <p className="text-sm text-gray-500">
            Hoặc{' '}
            <button 
              onClick={() => window.history.back()}
              className="text-blue-600 hover:underline focus:outline-none"
            >
              <i className="fas fa-arrow-left mr-1"></i>
              quay lại trang trước
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}