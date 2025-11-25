"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaBed,
  FaBath,
  FaRulerCombined,
  FaMapMarkerAlt,
  FaFilter,
} from "react-icons/fa";
import { motion } from "framer-motion";
import Footer from "../Component/footer";
import Header from "../Component/header";

type Property = {
  id: number;
  title: string;
  address: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  image: string;
  featured?: boolean;
};

const properties: Property[] = [
  {
    id: 1,
    title: "Modern Downtown Apartment",
    address: "123 Main St, New York, NY",
    price: 450000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    image: "/images/placeholder-property-2.jpg",
    featured: true,
  },
  {
    id: 2,
    title: "Suburban Family Home",
    address: "456 Oak Ave, Boston, MA",
    price: 750000,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2500,
    image: "/images/placeholder-property-2.jpg",
    featured: true,
  },
  {
    id: 3,
    title: "Luxury Waterfront Villa",
    address: "789 Beach Blvd, Miami, FL",
    price: 1250000,
    bedrooms: 5,
    bathrooms: 4.5,
    sqft: 4200,
    image: "/images/placeholder-property-3.jpg",
    featured: true,
  },
  {
    id: 4,
    title: "Cozy Studio Apartment",
    address: "321 Pine St, Seattle, WA",
    price: 320000,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 650,
    image: "/images/placeholder-property-4.jpg",
  },
  {
    id: 5,
    title: "Historic Townhouse",
    address: "555 Heritage Ln, Philadelphia, PA",
    price: 680000,
    bedrooms: 3,
    bathrooms: 2.5,
    sqft: 1800,
    image: "/images/placeholder-property-5.jpg",
  },
  {
    id: 6,
    title: "Mountain View Cabin",
    address: "777 Summit Dr, Denver, CO",
    price: 520000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1600,
    image: "/images/placeholder-property-6.jpg",
  },
  {
    id: 7,
    title: "Beachfront Condo",
    address: "101 Ocean Dr, San Diego, CA",
    price: 895000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2200,
    image: "/images/placeholder-property-7.jpg",
    featured: true,
  },
  {
    id: 8,
    title: "Urban Loft",
    address: "444 City Center, Chicago, IL",
    price: 575000,
    bedrooms: 2,
    bathrooms: 1,
    sqft: 1500,
    image: "/images/placeholder-property-8.jpg",
  },
];

export default function PropertiesPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50 font-sans dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <Header />

      <main className="container mx-auto px-4 py-20">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Available Properties
          </h1>

          <div className="md:hidden">
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center space-x-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 px-4 py-2 rounded-lg"
            >
              <FaFilter />
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters sidebar - hidden on mobile unless toggled */}
          <div
            className={`md:w-1/4 ${filtersOpen ? "block" : "hidden"} md:block`}
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                Filters
              </h2>

              <div className="mb-6">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3">
                  Price Range
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-blue-600 mr-2"
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                      Under $500,000
                    </span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-blue-600 mr-2"
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                      $500,000 - $1,000,000
                    </span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-blue-600 mr-2"
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                      $1,000,000+
                    </span>
                  </label>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3">
                  Bedrooms
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-blue-600 mr-2"
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                      1+ Bedroom
                    </span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-blue-600 mr-2"
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                      2+ Bedrooms
                    </span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-blue-600 mr-2"
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                      3+ Bedrooms
                    </span>
                  </label>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-gray-900 dark:text-white mb-3">
                  Property Type
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-blue-600 mr-2"
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                      House
                    </span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-blue-600 mr-2"
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                      Apartment
                    </span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded text-blue-600 mr-2"
                    />
                    <span className="text-gray-700 dark:text-gray-300">
                      Condo
                    </span>
                  </label>
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors mt-4">
                Apply Filters
              </button>
            </div>
          </div>

          {/* Property grid */}
          <div className="md:w-3/4">
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600 dark:text-gray-400">
                Showing{" "}
                <span className="font-semibold">{properties.length}</span>{" "}
                properties
              </p>
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 dark:text-gray-300">
                  Sort by:
                </span>
                <select className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2">
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                  <option>Size: Large to Small</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {properties.map((property) => (
                <Link key={property.id} href="/property" className="block">
                  <motion.div
                    className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: property.id * 0.1 }}
                    whileHover={{ y: -10 }}
                  >
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      {property.featured && (
                        <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                          Featured
                        </div>
                      )}
                      <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        ${property.price.toLocaleString()}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {property.title}
                      </h3>
                      <div className="flex items-center text-gray-600 dark:text-gray-300 mb-4">
                        <FaMapMarkerAlt className="mr-2" />
                        <span>{property.address}</span>
                      </div>
                      <div className="flex justify-between border-t border-gray-200 dark:border-gray-700 pt-4">
                        <div className="flex items-center text-gray-600 dark:text-gray-300">
                          <FaBed className="mr-2" />
                          <span>{property.bedrooms} Beds</span>
                        </div>
                        <div className="flex items-center text-gray-600 dark:text-gray-300">
                          <FaBath className="mr-2" />
                          <span>{property.bathrooms} Baths</span>
                        </div>
                        <div className="flex items-center text-gray-600 dark:text-gray-300">
                          <FaRulerCombined className="mr-2" />
                          <span>{property.sqft} sqft</span>
                        </div>
                      </div>
                      <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition-colors">
                        View Details
                      </button>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-12">
              <div className="flex space-x-2">
                <button className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center">
                  1
                </button>
                <button className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700">
                  2
                </button>
                <button className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700">
                  3
                </button>
                <span className="w-10 h-10 flex items-center justify-center text-gray-500 dark:text-gray-400">
                  ...
                </span>
                <button className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-700">
                  10
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
