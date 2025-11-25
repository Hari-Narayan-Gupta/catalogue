// App.tsx
import React, { useEffect, useState, useMemo } from "react";
import Header from "./components/Header";
import FilterSidebar from "./components/FilterSidebar";
import CourseCard from "./components/CourseCard";
import Pagination from "./components/Pagination";
import { fetchCourses, fetchTopics } from "./services/api";
import './index.css';

interface Topic {
  _id: string;
  name: string;
}

const App: React.FC = () => {
  const [courses, setCourses] = useState<any[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);

  // filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<{ min: number; max: number }>({
    min: 0,
    max: 999999,
  });
  const [sortOrder, setSortOrder] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(4);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const topicRes = await fetchTopics();
    const topicList: Topic[] = topicRes?.topics || topicRes?.data || [];
    setTopics(topicList);

    const courseRes = await fetchCourses();
    const courseList = courseRes?.data || courseRes;
    setCourses(courseList);
  };

  // filtering logic client-side
  const filteredCourses = useMemo(() => {
    return courses
      .filter((course) =>
        course.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .filter((course) =>
        selectedTopics.length === 0
          ? true
          : selectedTopics.includes(course.topic?._id)
      )
      .filter(
        (course) =>
          course.price >= priceRange.min && course.price <= priceRange.max
      )
      .sort((a, b) => {
        if (sortOrder === "newest") {
          return (
            new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime()
          );
        } else if (sortOrder === "oldest") {
          return (
            new Date(a.createdOn).getTime() - new Date(b.createdOn).getTime()
          );
        } else if (sortOrder === "lowtohigh") {
          return a.price - b.price;
        } else if (sortOrder === "hightolow") {
          return b.price - a.price;
        }
        return 0;
      });
  }, [courses, searchQuery, selectedTopics, priceRange, sortOrder]);

  const paginatedCourses = useMemo(() => {
    const start = (currentPage - 1) * limit;
    const end = start + limit;
    return filteredCourses.slice(start, end);
  }, [filteredCourses, currentPage, limit]);

  const totalPages = Math.ceil(filteredCourses.length / limit);

  return (
    <div className="app">
      <Header searchTerm={searchQuery}
        onSearchChange={setSearchQuery} />

      <div className="main-layout">
        <FilterSidebar
          availableTopics={topics.map((t) => ({ id: t._id, name: t.name }))}
          selectedTopics={selectedTopics}
          onTopicChange={setSelectedTopics}
          priceRange={priceRange}
          onPriceChange={setPriceRange}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />

        <div className="courses">
          {paginatedCourses.map((course) => (
            <CourseCard key={course._id} course={course} />
          ))}
        </div>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default App;
