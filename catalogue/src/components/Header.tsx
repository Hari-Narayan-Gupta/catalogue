import { Search } from 'lucide-react';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

export default function Header({ searchTerm, onSearchChange }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-blue-700 to-blue-900 text-white">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-blue-700 font-bold text-sm">iW</span>
            </div>
            <span className="text-xl font-semibold">Intelligent World</span>
          </div>

          <nav className="flex items-center space-x-6">
            <button className="bg-orange-500 hover:bg-orange-600 px-6 py-2 rounded-full font-medium transition-colors">
              Catalog
            </button>
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search by topics, title, description, speakers & brands"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-4 pr-12 py-2 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-orange-500 hover:bg-orange-600 p-2 rounded-full transition-colors">
                <Search className="w-4 h-4 text-white" />
              </button>
            </div>
            <button className="hover:text-orange-300 transition-colors">MY LEARNING</button>
          </nav>
        </div>
      </div>
    </header>
  );
}
