"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Footer from "../Component/footer";
import Header from "../Component/header";

export default function AboutPage() {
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
            About Our Real Estate Company
          </motion.h1>
          <motion.p
            className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            With over 15 years of experience in the real estate industry, we're
            committed to helping you find your perfect home or investment
            property.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Our Story
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Founded in 2008, RealEstate began with a simple mission: to make
              the property buying and selling process transparent, efficient,
              and stress-free. What started as a small team with big dreams has
              grown into one of the most trusted real estate agencies in the
              region.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Our team of dedicated professionals brings extensive market
              knowledge and personalized service to every client. We understand
              that buying or selling a property is one of the most significant
              financial decisions in your life, and we're here to guide you
              through every step.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              From first-time homebuyers to seasoned investors, we've helped
              thousands of clients achieve their real estate goals. Our success
              is measured not just by transactions completed, but by the
              satisfaction of clients who recommend us to their friends and
              family.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative h-96 rounded-2xl overflow-hidden"
          >
            <Image
              src="/images/about-office.jpg"
              alt="Our Office"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        <div className="text-center mb-20">
          <motion.h2
            className="text-3xl font-bold text-gray-900 dark:text-white mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Why Choose Us
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Market Expertise",
                description:
                  "In-depth knowledge of local market trends and property values",
                icon: "📊",
              },
              {
                title: "Personalized Service",
                description:
                  "Customized approach tailored to your unique needs and goals",
                icon: "🤝",
              },
              {
                title: "Trusted Network",
                description:
                  "Access to a network of trusted professionals and resources",
                icon: "🏢",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index + 0.6 }}
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 md:p-12 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                Meet Our Team
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Our team of experienced agents brings diverse expertise and a
                passion for helping clients achieve their real estate goals.
                Each member of our team is carefully selected for their market
                knowledge, communication skills, and commitment to excellence.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300"
              >
                Contact Our Team
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((id) => (
                <div key={id} className="text-center">
                  <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden mb-4">
                    <Image
                      src={`/images/team-member-${id}.jpg`}
                      alt={`Team Member ${id}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    Agent {id}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Realtor
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
