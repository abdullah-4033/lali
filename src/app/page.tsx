'use client';
import React from 'react';

const HomePage = () => {
  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-12">
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-amber-700 mb-4">
          Welcome to Timeless Watches ⌚
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Where precision meets elegance. Discover luxury, style, and craftsmanship in every watch.
        </p>
        <p className="text-base md:text-lg text-gray-700">
          At Timeless Watches, we offer a curated selection of premium wristwatches for men and women. Whether you're seeking a modern digital design or a classic mechanical masterpiece, our collection has something to suit every taste.
        </p>
      </section>

      {/* Featured Watches */}
      <section className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center text-amber-600 mb-8">
          Featured Watches
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Classic Leather</h3>
            <p className="text-gray-700 text-sm">
              Elegant analog watch with genuine leather strap and minimal design.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">SmartTime Pro</h3>
            <p className="text-gray-700 text-sm">
              Feature-rich smart watch with health tracking, Bluetooth, and customizable faces.
            </p>
          </div>

          <div className="bg-gray-100 rounded-xl p-6 shadow hover:shadow-lg transition duration-300">
            <h3 className="text-xl font-bold mb-2">Luxury Gold Edition</h3>
            <p className="text-gray-700 text-sm">
              Premium stainless steel build with gold finish and sapphire crystal glass.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="mt-20 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4 text-amber-700">
          About Timeless Watches
        </h2>
        <p className="text-gray-700 text-base md:text-lg">
          Founded in 2010, Timeless Watches has grown into a trusted name in luxury timepieces. We are passionate about precision and design. Each watch we offer is carefully selected for its quality, craftsmanship, and lasting beauty. With a dedication to customer satisfaction, we provide exceptional service and authentic products to watch lovers everywhere.
        </p>
      </section>
    </main>
  );
};

export default HomePage;
