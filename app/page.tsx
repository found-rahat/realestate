"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaSearch,
  FaBed,
  FaBath,
  FaRulerCombined,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { motion } from "framer-motion";
import Footer from "./Component/footer";
import Header from "./Component/header";

// Define property type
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

// Mock property data
const properties: Property[] = [
  {
    id: 1,
    title: "Modern Downtown Apartment",
    address: "123 Main St, New York, NY",
    price: 450000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    image: "/images/placeholder-property-1.jpg",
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
];

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50 font-sans dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-r from-blue-50 to-cyan-50 dark:from-gray-800 dark:to-gray-900 z-0"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Find Your <span className="text-blue-600">Dream Home</span> Today
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
              Discover the perfect property that matches your lifestyle and
              budget. Our expert agents are here to help you every step of the
              way.
            </p>

            {/* Search Form */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-2 max-w-3xl mx-auto flex flex-col sm:flex-row">
              <div className="flex-1 flex items-center px-4 border-b sm:border-b-0 sm:border-r border-gray-200 dark:border-gray-700">
                <FaMapMarkerAlt className="text-gray-400 mr-3" />
                <input
                  type="text"
                  placeholder="Location"
                  className="w-full bg-transparent focus:outline-none text-gray-800 dark:text-white"
                />
              </div>
              <div className="flex-1 flex items-center px-4 border-b sm:border-b-0 sm:border-r border-gray-200 dark:border-gray-700">
                <FaBed className="text-gray-400 mr-3" />
                <select className="w-full bg-transparent focus:outline-none text-gray-800 dark:text-white">
                  <option>Any beds</option>
                  <option>1 Bed</option>
                  <option>2 Beds</option>
                  <option>3+ Beds</option>
                </select>
              </div>
              <div className="flex-1 flex items-center px-4">
                <FaSearch className="text-gray-400 mr-3" />
                <select className="w-full bg-transparent focus:outline-none text-gray-800 dark:text-white">
                  <option>Buy</option>
                  <option>Rent</option>
                </select>
              </div>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-medium transition-colors mt-2 sm:mt-0 sm:ml-2">
                Search
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Featured Properties
            </h2>
            <Link
              href="/properties"
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
            >
              View All
              <svg
                className="w-4 h-4 ml-2"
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
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties
              .filter((p) => p.featured)
              .map((property) => (
                <Link key={property.id} href="/property" className="block">
                  <motion.div
                    className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: property.id * 0.1 }}
                    whileHover={{ y: -10 }}
                  >
                    <div className="relative h-60 overflow-hidden">
                      <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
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
                    </div>
                  </motion.div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Us
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We provide top-notch real estate services with years of expertise
              and dedication to our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Expert Agents",
                description:
                  "Our team consists of experienced professionals who know the market inside and out.",
              },
              {
                title: "Wide Selection",
                description:
                  "Access to thousands of properties matching your specific needs and preferences.",
              },
              {
                title: "Trusted Service",
                description:
                  "Years of successful transactions and satisfied clients speak for our reliability.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="bg-white dark:bg-gray-700 p-8 rounded-2xl shadow-md"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mb-6">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">{index + 1}</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Client Testimonials
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Hear what our clients have to say about their experience with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Property Buyer",
                content:
                  "The team helped me find my dream home in just two weeks. Their knowledge of the local market was impressive!",
              },
              {
                name: "Michael Rodriguez",
                role: "Property Seller",
                content:
                  "Sold my property above market value. Their marketing strategy was exceptional and the entire process was smooth.",
              },
              {
                name: "Emily Chen",
                role: "First-time Home Buyer",
                content:
                  "As a first-time buyer, I was nervous. The team made the process easy and explained everything clearly.",
              },
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-gray-300 mr-4"></div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-linear-to-r from-blue-600 to-cyan-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Contact us today and let our expert agents help you find the
              perfect property.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg shadow-lg transition-colors">
                Contact Us
              </button>
              <Link
                href={"/properties"}
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl font-bold text-lg transition-colors"
              >
                View Properties
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
