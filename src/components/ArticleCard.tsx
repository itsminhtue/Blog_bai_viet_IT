import Link from 'next/link';
import { ArticleCardProps } from '@/types/article';
import HighlightText from './HighlightText';

export default function ArticleCard({ article, searchTerm = '' }: ArticleCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Link href={`/articles/${article.slug}`}>
      <article className="bg-white rounded-lg shadow-md hover:shadow-lg 
                         transition-all duration-300 transform hover:-translate-y-1
                         border border-gray-200 p-6 h-full
                         focus:ring-2 focus:ring-blue-500 focus:outline-none">
        <div className="flex flex-col h-full">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900 mb-3 
                         line-clamp-2 hover:text-blue-600
                         transition-colors duration-200">
              <HighlightText 
                text={article.title} 
                searchTerm={searchTerm}
              />
            </h2>
            
            <p className="text-gray-600 mb-4 line-clamp-3">
              <HighlightText 
                text={article.excerpt} 
                searchTerm={searchTerm}
              />
            </p>
          </div>
          
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block px-2 py-1 bg-blue-100
                           text-blue-800 text-xs font-medium rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            <time className="text-sm text-gray-500 block">
              {formatDate(article.date)}
            </time>
          </div>
        </div>
      </article>
    </Link>
  );
}