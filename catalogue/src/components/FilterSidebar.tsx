import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export interface FilterSidebarProps {
  availableTopics: { id: string; name: string }[];
  selectedTopics: string[];
  onTopicChange: (topics: string[]) => void;
  priceRange: { min: number; max: number };
  onPriceChange: (range: { min: number; max: number }) => void;
  sortOrder: string;
  onSortChange: (order: string) => void;
}


export default function FilterSidebar({
  selectedTopics,
  onTopicChange,
  priceRange,
  onPriceChange,
  availableTopics,
}: FilterSidebarProps) {
  const [isTopicExpanded, setIsTopicExpanded] = useState(true);
  const [isPriceExpanded, setIsPriceExpanded] = useState(true);

  const handleTopicToggle = (topic: string) => {
    if (selectedTopics.includes(topic)) {
      onTopicChange(selectedTopics.filter((t) => t !== topic));
    } else {
      onTopicChange([...selectedTopics, topic]);
    }
  };

  const priceRanges = [
    { label: 'Free', min: 0, max: 0 },
    { label: '$1 - $50', min: 1, max: 50 },
    { label: '$51 - $150', min: 51, max: 150 },
    { label: '$151 - $300', min: 151, max: 300 },
    { label: '$300+', min: 300, max: Infinity },
  ];

  return (
    <div className="w-64 bg-white rounded-lg shadow-sm p-6 h-fit">
      <div className="mb-6">
        <button
          onClick={() => setIsTopicExpanded(!isTopicExpanded)}
          className="flex items-center justify-between w-full text-lg font-semibold mb-4"
        >
          <span>Topic</span>
          {isTopicExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        {isTopicExpanded && (
          <div className="space-y-3">
            {availableTopics.map((topic) => (
              <label key={topic.id} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedTopics.includes(topic.id)}
                  onChange={() => handleTopicToggle(topic.id)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{topic.name}</span>
              </label>
            ))}

          </div>
        )}
      </div>

      <div className="border-t pt-6">
        <button
          onClick={() => setIsPriceExpanded(!isPriceExpanded)}
          className="flex items-center justify-between w-full text-lg font-semibold mb-4"
        >
          <span>Price</span>
          {isPriceExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        {isPriceExpanded && (
          <div className="space-y-3">
            {priceRanges.map((range) => (
              <label key={range.label} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="price"
                  checked={priceRange.min === range.min && priceRange.max === range.max}
                  onChange={() => onPriceChange(range)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{range.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
