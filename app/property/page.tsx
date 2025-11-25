"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FaBed,
  FaBath,
  FaRulerCombined,
  FaMapMarkerAlt,
  FaHeart,
  FaShare,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import { motion } from "framer-motion";
import Link from "next/link";

// Sample property data
const property = {
  id: 1,
  title: "Modern Downtown Apartment",
  address: "123 Main St, New York, NY",
  price: 450000,
  bedrooms: 2,
  bathrooms: 2,
  sqft: 1200,
  image: "/placeholder-property-1.jpg",
  description:
    "This stunning modern apartment features floor-to-ceiling windows with breathtaking city views, an open-concept living space with a gourmet kitchen, and premium finishes throughout. The spacious bedrooms offer ample natural light and walk-in closets, while the spa-like bathrooms feature high-end fixtures. Located in the heart of downtown, you'll be steps away from shopping, dining, entertainment, and public transportation.",
  features: [
    "Floor-to-ceiling windows with city views",
    "Gourmet kitchen with stainless steel appliances",
    "In-unit washer and dryer",
    "Central air conditioning",
    "Hardwood floors throughout",
    "Balcony with outdoor space",
    "Concierge service",
    "Fitness center access",
  ],
  details: {
    yearBuilt: 2018,
    parking: "1 assigned space",
    heating: "Central heating",
    cooling: "Central A/C",
    lotSize: "N/A",
  },
};

export default function PropertyDetailPage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const images = [
    "/placeholder-property-1.jpg",
    "/placeholder-property-2.jpg",
    "/placeholder-property-3.jpg",
    "/placeholder-property-4.jpg",
    "/placeholder-property-5.jpg",
  ];

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50 font-sans dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold">RE</span>
            </div>
            <span className="text-xl font-bold text-gray-800 dark:text-white">
              RealEstate
            </span>
          </Link>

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

      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <Link
            href="/properties"
            className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Properties
          </Link>
          <div className="flex space-x-4">
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-2 rounded-full ${
                isFavorite
                  ? "text-red-500 bg-red-50 dark:bg-red-900/20"
                  : "text-gray-500 bg-gray-100 dark:bg-gray-800"
              }`}
            >
              <FaHeart />
            </button>
            <button className="p-2 rounded-full text-gray-500 bg-gray-100 dark:bg-gray-800">
              <FaShare />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Property Images */}
          <div className="lg:col-span-2">
            <div className="relative h-96 rounded-2xl overflow-hidden mb-4">
              <Image
                src={property.image}
                alt={property.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 66vw"
              />
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 dark:text-gray-900 rounded-full p-2 shadow-md"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 dark:text-gray-900 rounded-full p-2 shadow-md"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {images.map((img, index) => (
                <div
                  key={index}
                  className={`relative h-24 rounded-lg overflow-hidden cursor-pointer ${
                    index === currentImageIndex ? "ring-2 ring-blue-500" : ""
                  }`}
                  onClick={() => setCurrentImageIndex(index)}
                >
                  <Image
                    src={img}
                    alt={`Property image ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Property Info and Contact */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sticky top-24">
              <div className="flex justify-between items-start mb-4">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {property.title}
                </h1>
                <span className="text-2xl font-bold text-blue-600">
                  ${property.price.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center text-gray-600 dark:text-gray-300 mb-6">
                <FaMapMarkerAlt className="mr-2" />
                <span>{property.address}</span>
              </div>

              <div className="flex justify-between border-t border-b border-gray-200 dark:border-gray-700 py-4 mb-6">
                <div className="flex flex-col items-center">
                  <FaBed className="text-gray-500 mb-1" />
                  <span className="font-medium">{property.bedrooms}</span>
                  <span className="text-sm text-gray-500">Beds</span>
                </div>
                <div className="flex flex-col items-center">
                  <FaBath className="text-gray-500 mb-1" />
                  <span className="font-medium">{property.bathrooms}</span>
                  <span className="text-sm text-gray-500">Baths</span>
                </div>
                <div className="flex flex-col items-center">
                  <FaRulerCombined className="text-gray-500 mb-1" />
                  <span className="font-medium">{property.sqft}</span>
                  <span className="text-sm text-gray-500">Sq Ft</span>
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors mb-4">
                Schedule a Tour
              </button>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <button className="flex items-center justify-center space-x-2 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <FaPhone />
                  <span>Call</span>
                </button>
                <button className="flex items-center justify-center space-x-2 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <FaEnvelope />
                  <span>Email</span>
                </button>
              </div>

              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-gray-300 mr-3"></div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    John Smith
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Licensed Real Estate Agent
                  </p>
                  <p className="text-blue-600 text-sm mt-1">(123) 456-7890</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Property Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Description
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {property.description}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Features & Amenities
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {property.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center text-gray-600 dark:text-gray-300"
                  >
                    <svg
                      className="w-5 h-5 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Property Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-medium text-gray-700 dark:text-gray-300">
                    Year Built
                  </h3>
                  <p className="text-gray-900 dark:text-white">
                    {property.details.yearBuilt}
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 dark:text-gray-300">
                    Parking
                  </h3>
                  <p className="text-gray-900 dark:text-white">
                    {property.details.parking}
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 dark:text-gray-300">
                    Heating
                  </h3>
                  <p className="text-gray-900 dark:text-white">
                    {property.details.heating}
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 dark:text-gray-300">
                    Cooling
                  </h3>
                  <p className="text-gray-900 dark:text-white">
                    {property.details.cooling}
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700 dark:text-gray-300">
                    Lot Size
                  </h3>
                  <p className="text-gray-900 dark:text-white">
                    {property.details.lotSize}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map and Similar Properties */}
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Location
              </h2>
              <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <p className="text-gray-500 dark:text-gray-400">
                  Map placeholder
                </p>
              </div>
              <p className="mt-4 text-gray-600 dark:text-gray-300">
                This property is located in a prime area with easy access to
                public transportation, shopping centers, schools, and parks.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Similar Properties
              </h2>
              <div className="space-y-4">
                {[1, 2, 3].map((id) => (
                  <div
                    key={`similar-${id}`}
                    className="flex border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0 last:pb-0"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden mr-4">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-full" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        Property {id}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        $450,000
                      </p>
                      <div className="flex text-gray-500 text-sm mt-1">
                        <span className="mr-3">2 Beds</span>
                        <span>2 Baths</span>
                      </div>
                    </div>
                  </div>
                ))}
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
                  <Link href="/" className="text-gray-400 hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/properties"
                    className="text-gray-400 hover:text-white"
                  >
                    Properties
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-6">Property Types</h3>
              <ul className="space-y-4">
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Apartments for Rent
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Houses for Sale
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Commercial Properties
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    Luxury Homes
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-gray-400 hover:text-white">
                    New Developments
                  </Link>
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
