export interface ContentItem {
  id: string;
  title: string;
  userName: string;
  photo: string;
  pricingOption: 'Free' | 'Paid' | 'View Only';
  price?: number;
}

export interface ContentState {
  items: ContentItem[];
  filteredItems: ContentItem[];
  displayedItems: ContentItem[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  page: number;
}