import { Clock } from 'lucide-react';
import { Course } from '../types/course';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  const getDaysLeft = () => {
    const daysAgo = Math.ceil((new Date().getTime() - new Date(course.createdOn).getTime()) / (1000 * 60 * 60 * 24));
    const daysLeft = 14 - daysAgo;
    return daysLeft > 0 ? daysLeft : 0;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="flex">
        <div className="w-2/5 bg-gradient-to-br from-blue-100 to-blue-50 p-6 flex items-center justify-center">
          <div className="text-center">
            <div className="w-32 h-32 mx-auto bg-white rounded-lg shadow-sm flex items-center justify-center">
              <div className="text-blue-600 font-bold text-lg">{course.topic.name.substring(0, 2).toUpperCase()}</div>
            </div>
          </div>
        </div>

        <div className="w-3/5 p-6">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span>{getDaysLeft()} days {getDaysLeft() > 1 ? '12 hours' : '0 hours'} left for free!</span>
            </div>
            <div className="flex items-center space-x-2">
              {course.price > 0 && (
                <span className="text-gray-400 line-through text-sm">${course.price.toFixed(2)}</span>
              )}
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1 rounded text-sm font-medium transition-colors">
                {course.price === 0 ? 'Free' : 'Get it for Free'}
              </button>
            </div>
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{course.name}</h3>

          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            Learn about {course.topic.name.toLowerCase()} and discover innovative approaches to enhance your skills and expertise.
          </p>

          <div className="flex items-center justify-between text-sm text-gray-600">
            <div>
              <span className="font-medium">Author:</span>{' '}
              <span className="text-blue-600">{course.speakers.map((s) => s.name).join(', ')}</span>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
            <span>Posted: {formatDate(course.createdOn)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
