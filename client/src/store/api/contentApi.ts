import type { ContentItem } from '../../component/types/content';

interface ApiContentItem {
  id: string;
  creator: string;
  title: string;
  pricingOption: number;
  imagePath: string;
  price: number;
}

const pricingOptionMap: Record<number, 'Paid' | 'Free' | 'View Only'> = {
  0: 'Paid',
  1: 'Free', 
  2: 'View Only'
};

export const fetchContentData = async (
  page: number = 0, 
  pageSize: number = 20
): Promise<{items: ContentItem[], hasMore: boolean, total: number}> => {
  
  console.log(`Making API call - page: ${page}, pageSize: ${pageSize}`);
  
  try {
    const url = `https://closet-recruiting-api.azurewebsites.net/api/data`;
    console.log('Fetching from:', url);
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    console.log('API Response status:', response.status);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data: ApiContentItem[] = await response.json();
    console.log(`API returned ${data.length} total items`);
    
    // Transform the data
    const allItems = data.map((item: ApiContentItem) => ({
      id: item.id,
      title: item.title,
      userName: item.creator,
      photo: item.imagePath,
      pricingOption: pricingOptionMap[item.pricingOption] || 'View Only',
      price: item.pricingOption === 0 ? item.price : undefined
    }));

    // Apply pagination to the fetched data
    const startIndex = page * pageSize;
    const endIndex = startIndex + pageSize;
    const paginatedItems = allItems.slice(startIndex, endIndex);
    const hasMore = endIndex < allItems.length;
    
    console.log(`Returning ${paginatedItems.length} items for page ${page}, hasMore: ${hasMore}`);
    
    return {
      items: paginatedItems,
      hasMore,
      total: allItems.length
    };
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};