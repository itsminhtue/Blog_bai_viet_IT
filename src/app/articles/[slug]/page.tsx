import { notFound } from 'next/navigation';
import Link from 'next/link';
import { articles } from '@/data/articles';
import { Metadata } from 'next';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find(a => a.slug === slug);
  
  if (!article) {
    return {
      title: 'Bài viết không tìm thấy',
      description: 'Bài viết bạn đang tìm kiếm không tồn tại.'
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      publishedTime: article.date,
      tags: article.tags,
    },
  };
}

export function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articles.find(a => a.slug === slug);

  if (!article) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 
                     hover:text-blue-800 transition-colors
                     focus:ring-2 focus:ring-blue-500 focus:outline-none rounded-md px-2 py-1"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Trở về danh sách
          </Link>
        </div>

        <article className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <header className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {article.title}
            </h1>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <time className="text-gray-600 text-lg">
                {formatDate(article.date)}
              </time>
              
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block px-3 py-1 bg-blue-100 
                             text-blue-800 text-sm font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </header>

          <div className="mb-8 p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
            <p className="text-lg text-gray-700 italic">
              {article.excerpt}
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="text-gray-800 leading-relaxed whitespace-pre-line">
              {article.content}
            </div>
          </div>
        </article>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Bài viết liên quan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles
              .filter(a => a.slug !== article.slug && 
                       a.tags.some(tag => article.tags.includes(tag)))
              .slice(0, 2)
              .map((relatedArticle) => (
                <Link 
                  key={relatedArticle.id} 
                  href={`/articles/${relatedArticle.slug}`}
                  className="block"
                >
                  <div className="bg-white rounded-lg shadow-md hover:shadow-lg 
                                transition-shadow duration-300 p-6 border border-gray-200
                                focus:ring-2 focus:ring-blue-500 focus:outline-none">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {relatedArticle.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {relatedArticle.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {relatedArticle.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="inline-block px-2 py-1 bg-gray-100 
                                   text-gray-700 text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}