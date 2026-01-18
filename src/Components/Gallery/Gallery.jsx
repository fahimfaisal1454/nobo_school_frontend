"use client";
import { useState, useEffect } from "react";
import AxiosInstance from "../AxiosInstance/axiosInstance";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(4);
  const [totalItems, setTotalItems] = useState(0);

  const categories = [
    { id: 'all', name: 'All Photos', icon: '🖼️' },
    { id: 'academic', name: 'Academic', icon: '📚' },
    { id: 'events', name: 'Events', icon: '🎉' },
    { id: 'daily', name: 'Daily Life', icon: '🌅' },
    { id: 'staff', name: 'Staff', icon: '👨‍🏫' }
  ];

  // Fetch gallery data from API
  useEffect(() => {
    const fetchGalleryData = async () => {
      try {
        const response = await AxiosInstance.get('/gallery/');
        const data = response.data;
        setGalleryItems(data);
        setTotalItems(data.length);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching gallery data:', error);
        setLoading(false);
      }
    };

    fetchGalleryData();
  }, []);

  const filteredPhotos = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  // Get photos to display (latest first)
  const displayPhotos = filteredPhotos
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + 4, filteredPhotos.length));
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-cyan-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-gray-600">গ্যালারি লোড হচ্ছে...</p>
        </div>
      </div>
    );
  }

  if (galleryItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-cyan-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">স্কুল গ্যালারি</h1>
          <p className="text-lg text-gray-600">বর্তমানে কোনো ছবি পাওয়া যায়নি</p>
          <p className="text-sm text-gray-500 mt-2">অ্যাডমিন দ্বারা শীঘ্রই ছবি আপলোড করা হবে</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-cyan-50 to-slate-100 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-slate-600 mb-3">
            স্কুল গ্যালারি
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-slate-400 mx-auto mb-4 rounded-full"></div>
          <p className="text-base text-slate-600 max-w-xl mx-auto">
            আমাদের স্কুলের স্মরণীয় মুহূর্তসমূহ
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {/* {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setFilter(category.id);
                setVisibleCount(4); // Reset visible count when filter changes
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === category.id
                  ? 'bg-gradient-to-r from-cyan-400 to-slate-200 text-slate-800 shadow-md'
                  : 'bg-slate-100/70 text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))} */}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {displayPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer transform transition-all duration-300 hover:scale-105 bg-white shadow-md hover:shadow-lg border border-slate-200"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setSelectedImage(photo)}
            >
              {/* Card Background with Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br from-cyan-400 to-slate-100 opacity-10 group-hover:opacity-20 transition-opacity duration-300`}></div>
              
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                {photo.image ? (
                  <img
                    src={photo.image}
                    alt={photo.caption || "Gallery image"}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                    <span className="text-gray-500">ছবি নেই</span>
                  </div>
                )}
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-white font-medium text-xs leading-tight transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      {photo.caption || "স্কুলের ছবি"}
                    </p>
                  </div>
                </div>

                {/* Floating Animation on Hover */}
                {hoveredCard === index && (
                  <div className="absolute top-2 right-2 bg-cyan-400/80 backdrop-blur-sm rounded-full p-1.5">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Load More Button - Only show if there are more items to load */}
        {filteredPhotos.length > visibleCount && (
          <div className="text-center mt-8">
            <button 
              onClick={handleLoadMore}
              className="group relative px-6 py-3 bg-gradient-to-r from-cyan-400 to-slate-300 text-slate-800 font-medium rounded-full shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center text-sm">
                আরো ছবি দেখুন
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>
          </div>
        )}

        {/* Show message when all items are loaded */}
        {filteredPhotos.length > 0 && visibleCount >= filteredPhotos.length && (
          <div className="text-center mt-4 text-sm text-gray-500">
      
          </div>
        )}
      </div>

      {/* Modal for Full Image View */}
      {selectedImage && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative max-w-3xl max-h-[85vh] bg-white rounded-2xl overflow-hidden shadow-xl border border-slate-200">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-3 right-3 z-10 bg-slate-800/70 hover:bg-slate-800/90 text-white rounded-full p-2 transition-colors duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            {selectedImage.image ? (
              <img
                src={selectedImage.image}
                alt={selectedImage.caption || "Gallery image"}
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-64 flex items-center justify-center bg-gray-100">
                <span className="text-gray-500">ছবি নেই</span>
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/80 to-transparent p-4">
              <p className="text-white font-medium text-base">
                {selectedImage.caption || "স্কুলের ছবি"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;