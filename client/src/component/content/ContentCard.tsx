import React from 'react';
import type { ContentItem } from '../../component/types/content';

interface ContentCardProps {
  item: ContentItem;
}

const ContentCard: React.FC<ContentCardProps> = ({ item }) => {
  const [imageError, setImageError] = React.useState(false);

  const getBadgeInfo = () => {
    switch (item.pricingOption) {
      case 'Free':
        return { text: 'FREE', textColor: 'text-white' };
      case 'View Only':
        return { text: 'View Only', textColor: 'text-white' };
      case 'Paid':
        return {
          text: `$${item.price?.toFixed(2) || '0.00'}`,
          textColor: 'text-white',
        };
      default:
        return { text: '', textColor: '' };
    }
  };

  const badgeInfo = getBadgeInfo();

  return (
    <div className=" rounded-xl overflow-hidden w-full max-w-sm mx-auto">
      {/* Image */}
      <div className="relative aspect-[3/4] w-full">
        {!imageError ? (
          <img
            src={item.photo}
            alt={item.title}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-800 flex items-center justify-center">
            <svg
              className="w-12 h-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Text Section (below the image) */}
      <div className="flex justify-between items-center px-3 py-3">
        {/* Title & User */}
        <div>
          <h3 className="text-white text-sm font-medium leading-none">{item.title}</h3>
          <p className="text-white text-xs opacity-80 leading-none mt-1">{item.userName}</p>
        </div>

        {/* Price Badge */}
        {badgeInfo.text && (
          <span
            className={`${badgeInfo.textColor} text-xs font-medium bg-black bg-opacity-70 px-2 py-1 rounded`}
          >
            {badgeInfo.text}
          </span>
        )}
      </div>
    </div>
  );
};

export default ContentCard;
