export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  tags: string[];
  date: string;
  content: string;
}

export interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export interface TagFilterProps {
  tags: string[];
  selectedTag: string | null;
  onTagSelect: (tag: string | null) => void;
}

export interface ArticleCardProps {
  article: Article;
  searchTerm?: string;
}