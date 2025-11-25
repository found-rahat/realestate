"use client";

import {
  FaHome,
  FaSearch,
  FaFileContract,
  FaHandHoldingUsd,
} from "react-icons/fa";
import { motion } from "framer-motion";
import Footer from "../Component/footer";
import Header from "../Component/header";

export default function ServicesPage() {
  const services = [
    {
      icon: <FaHome className="text-3xl text-blue-600" />,
      title: "Buy a Home",
      description:
        "Find your dream home with our expert guidance. We'll help you navigate the entire buying process from searching to closing.",
      features: [
        "Property search",
        "Market analysis",
        "Negotiation",
        "Closing assistance",
      ],
    },
    {
      icon: <FaSearch className="text-3xl text-blue-600" />,
      title: "Sell a Home",
      description:
        "Maximize your property value with our comprehensive selling services. From pricing to marketing, we've got you covered.",
      features: [
        "Home valuation",
        "Marketing strategy",
        "Showings coordination",
        "Negotiation",
      ],
    },
    {
      icon: <FaFileContract className="text-3xl text-blue-600" />,
      title: "Rentals",
      description:
        "Find quality rental properties or list your property for rent. We provide thorough tenant screening and property management.",
      features: [
        "Property search",
        "Application process",
        "Tenant screening",
        "Property management",
      ],
    },
    {
      icon: <FaHandHoldingUsd className="text-3xl text-blue-600" />,
      title: "Investment Properties",
      description:
        "Explore profitable investment opportunities with our market insights and investment advisory services.",
      features: [
        "Market research",
        "ROI analysis",
        "Property evaluation",
        "Investment strategy",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-linear-to-b from-white to-gray-50 font-sans dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <Header />

      <main className="container mx-auto px-4 py-20">
        <div className="text-center mb-20">
          <motion.h1
            className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Our Real Estate Services
          </motion.h1>
          <motion.p
            className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We offer a comprehensive range of real estate services tailored to
            meet your specific needs, whether you're buying, selling, or
            investing.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index + 0.3 }}
            >
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center text-gray-600 dark:text-gray-300"
                  >
                    <svg
                      className="w-4 h-4 text-green-500 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M5 13l4 4L19 7"
                      ></path>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="bg-linear-to-r from-blue-500 to-purple-600 rounded-2xl shadow-xl p-12 text-center mb-20">
          <motion.h2
            className="text-3xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Why Work With Us?
          </motion.h2>
          <motion.p
            className="text-blue-100 text-lg max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Our team of experienced professionals combines market expertise with
            personalized service to deliver exceptional results for every
            client.
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "15+ Years Experience",
                description: "Proven track record of success in real estate",
              },
              {
                title: "Local Market Experts",
                description: "Deep knowledge of neighborhood trends and values",
              },
              {
                title: "Personalized Service",
                description: "Custom approach tailored to your unique needs",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6"
              >
                <h3 className="text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-blue-100">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Our Process
              </h2>
              <div className="space-y-6">
                {[
                  {
                    step: 1,
                    title: "Consultation",
                    description:
                      "We'll discuss your goals and needs to understand your requirements.",
                  },
                  {
                    step: 2,
                    title: "Market Analysis",
                    description:
                      "Our experts analyze the market to provide valuable insights.",
                  },
                  {
                    step: 3,
                    title: "Strategy Development",
                    description:
                      "We create a customized plan tailored to your objectives.",
                  },
                  {
                    step: 4,
                    title: "Execution",
                    description:
                      "We implement the plan with professionalism and attention to detail.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex">
                    <div className="shrink-0 w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mr-4">
                      <span className="font-bold text-blue-600 dark:text-blue-400">
                        {item.step}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-200 dark:bg-gray-700 rounded-xl h-80 flex items-center justify-center">
              <p className="text-gray-500 dark:text-gray-400">
                Process Visualization
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
