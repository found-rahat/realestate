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
    image: "/placeholder-property-1.jpg",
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
    image: "/placeholder-property-2.jpg",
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
    image: "/placeholder-property-3.jpg",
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
    image: "/placeholder-property-4.jpg",
  },
  {
    id: 5,
    title: "Historic Townhouse",
    address: "555 Heritage Ln, Philadelphia, PA",
    price: 680000,
    bedrooms: 3,
    bathrooms: 2.5,
    sqft: 1800,
    image: "/placeholder-property-5.jpg",
  },
  {
    id: 6,
    title: "Mountain View Cabin",
    address: "777 Summit Dr, Denver, CO",
    price: 520000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1600,
    image: "/placeholder-property-6.jpg",
  },
  {
    id: 7,
    title: "Beachfront Condo",
    address: "101 Ocean Dr, San Diego, CA",
    price: 895000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2200,
    image: "/placeholder-property-7.jpg",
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
    image: "/placeholder-property-8.jpg",
  },
];

export default function PropertiesPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50 font-sans dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold">RE</span>
            </div>
            <span className="text-xl font-bold text-gray-800 dark:text-white">
              RealEstate
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-gray-800 dark:text-gray-200 font-medium hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
            <Link
              href="/properties"
              className="text-gray-800 dark:text-gray-200 font-medium hover:text-blue-600 transition-colors"
            >
              Properties
            </Link>
            <Link
              href="#"
              className="text-gray-800 dark:text-gray-200 font-medium hover:text-blue-600 transition-colors"
            >
              Services
            </Link>
            <Link
              href="#"
              className="text-gray-800 dark:text-gray-200 font-medium hover:text-blue-600 transition-colors"
            >
              About
            </Link>
            <Link
              href="#"
              className="text-gray-800 dark:text-gray-200 font-medium hover:text-blue-600 transition-colors"
            >
              Contact
            </Link>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              Sign In
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="flex items-center space-x-4">
            <button
              className="md:hidden text-gray-800 dark:text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-800 shadow-lg">
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              <Link
                href="/"
                className="text-gray-800 dark:text-gray-200 font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/properties"
                className="text-gray-800 dark:text-gray-200 font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Properties
              </Link>
              <Link
                href="/services"
                className="text-gray-800 dark:text-gray-200 font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/about"
                className="text-gray-800 dark:text-gray-200 font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-gray-800 dark:text-gray-200 font-medium py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="flex items-center justify-between">
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition-colors mt-2">
                  Sign In
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="container mx-auto px-4 py-12">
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
      <footer className="bg-gray-900 text-white py-16 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold">RE</span>
                </div>
                <span className="text-xl font-bold">RealEstate</span>
              </div>
              <p className="text-gray-400 mb-6">
                Your trusted partner in finding the perfect property. We make
                buying, selling, and renting easy.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
              <ul className="space-y-4">
                <li>
                  <a href="/" className="text-gray-400 hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/properties"
                    className="text-gray-400 hover:text-white"
                  >
                    Properties
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6">Property Types</h3>
              <ul className="space-y-4">
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Apartments for Rent
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Houses for Sale
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Commercial Properties
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    Luxury Homes
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-white">
                    New Developments
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-start">
                  <svg
                    className="h-6 w-6 mr-2 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span>123 Real Estate Ave, New York, NY 10001</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="h-6 w-6 mr-2 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>(123) 456-7890</span>
                </li>
                <li className="flex items-center">
                  <svg
                    className="h-6 w-6 mr-2 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>info@realestate.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>
              &copy; {new Date().getFullYear()} RealEstate. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
