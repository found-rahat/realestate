"use client";

import { useState, useEffect, useCallback } from "react";
import Sidebar from "../dashboard/Sidebar";
import Header from "../dashboard/Header";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";
import AddPropertyModal from "./AddPropertyModal";

// Define Property type
type Property = {
  id: number;
  title: string;
  address: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  image: string;
  status: "active" | "pending" | "sold" | "rented";
  dateAdded: string;
};

type ApiResponse = {
  properties: Property[];
  total: number;
  page: number;
  totalPages: number;
};

const AdminPropertiesPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalProperties, setTotalProperties] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [propertiesPerPage, setPropertiesPerPage] = useState(5); // Default to 5 per page

  // Function to fetch properties from API
  const fetchProperties = useCallback(
    async (page: number = 1, limit?: number) => {
      const currentLimit = limit !== undefined ? limit : propertiesPerPage;
      setLoading(true);
      try {
        const response = await fetch(
          `/api/admin/properties?page=${page}&limit=${currentLimit}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch properties");
        }
        const data: ApiResponse = await response.json();

        // Transform the API response to match our Property type
        const transformedProperties: Property[] = data.properties.map(
          (prop: any) => ({
            id: prop.id,
            title: prop.property_title,
            address: prop.address,
            price: prop.prices,
            bedrooms: prop.count_beds,
            bathrooms: prop.count_bath,
            sqft: prop.size,
            image:
              Array.isArray(prop.multiple_image) &&
              prop.multiple_image.length > 0
                ? prop.multiple_image[0]
                : "/images/placeholder1.jpg",
            status: (prop.status === "Active"
              ? "active"
              : prop.status === "Pending"
              ? "pending"
              : prop.status === "sold"
              ? "sold"
              : "active") as "active" | "pending" | "sold" | "rented",
            dateAdded: prop.createdAt
              ? prop.createdAt.split("T")[0]
              : new Date().toISOString().split("T")[0],
          })
        );

        setProperties(transformedProperties);
        setTotalProperties(data.total);
        setTotalPages(data.totalPages);
        setCurrentPage(data.page);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching properties:", error);
        setLoading(false);
      }
    },
    [propertiesPerPage]
  );

  // Fetch properties on initial load
  useEffect(() => {
    fetchProperties(1); // Always start on page 1 for initial load
  }, []);

  // Function to add a new property via API call
  const addProperty = useCallback(async () => {
    // Refresh the property list by calling the existing fetch function
    fetchProperties(currentPage);
  }, [fetchProperties, currentPage]);

  // Function to handle pagination
  const handlePageChange = useCallback(
    (newPage: number) => {
      if (newPage >= 1 && newPage <= totalPages) {
        setCurrentPage(newPage);
        fetchProperties(newPage);
      }
    },
    [fetchProperties, totalPages]
  );

  // Function to handle items per page change
  const handleItemsPerPageChange = useCallback(
    (newLimit: number) => {
      setPropertiesPerPage(newLimit);
      setCurrentPage(1); // Reset to first page when changing items per page
      fetchProperties(1, newLimit); // Pass the new limit directly
    },
    [fetchProperties]
  );

  // Function to get visible range of properties
  const getVisibleRange = useCallback(() => {
    const start = (currentPage - 1) * propertiesPerPage + 1;
    const end = Math.min(currentPage * propertiesPerPage, totalProperties);
    return { start, end };
  }, [currentPage, propertiesPerPage, totalProperties]);

  // Function to format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Function to format date
  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Function to get status color
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "sold":
        return "bg-red-100 text-red-800";
      case "rented":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar for larger screens */}
      <div className="hidden md:flex md:w-64">
        <Sidebar />
      </div>

      {/* Mobile sidebar - Slide-in */}
      <div
        className={`fixed inset-0 z-40 md:hidden transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out`}
      >
        <div
          className="absolute inset-0 bg-black bg-opacity-50"
          onClick={() => setSidebarOpen(false)}
        ></div>
        <div className="relative w-64 bg-white h-full shadow-lg">
          <Sidebar />
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header setSidebarOpen={setSidebarOpen} />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Properties</h1>
                <p className="text-gray-600">Manage all properties</p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center"
              >
                <PlusIcon className="h-5 w-5 mr-2" />
                Add Property
              </button>
            </div>

            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Property
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Address
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Price
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Details
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Status
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Date Added
                        </th>
                        <th
                          scope="col"
                          className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {properties.map((property) => (
                        <tr key={property.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="shrink-0 h-10 w-10">
                                <img
                                  className="h-10 w-10 rounded-md object-cover"
                                  src={property.image}
                                  alt={property.title}
                                />
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {property.title}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {property.address}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900 font-semibold">
                              {formatCurrency(property.price)}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {property.bedrooms} bed, {property.bathrooms}{" "}
                              bath, {property.sqft} sqft
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                                property.status
                              )}`}
                            >
                              {property.status.charAt(0).toUpperCase() +
                                property.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatDate(property.dateAdded)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex justify-end space-x-2">
                              <button className="text-indigo-600 hover:text-indigo-900">
                                <EyeIcon className="h-5 w-5" />
                              </button>
                              <button className="text-green-600 hover:text-green-900">
                                <PencilIcon className="h-5 w-5" />
                              </button>
                              <button className="text-red-600 hover:text-red-900">
                                <TrashIcon className="h-5 w-5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="bg-white px-4 py-3 flex flex-col sm:flex-row items-center justify-between border-t border-gray-200 sm:px-6">
                  <div className="flex-1 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div>
                        <label
                          htmlFor="itemsPerPage"
                          className="text-sm text-gray-700 mr-2"
                        >
                          Show:
                        </label>
                        <select
                          id="itemsPerPage"
                          value={propertiesPerPage}
                          onChange={(e) =>
                            handleItemsPerPageChange(Number(e.target.value))
                          }
                          className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value={5}>5</option>
                          <option value={10}>10</option>
                          <option value={20}>20</option>
                          <option value={30}>30</option>
                          <option value={50}>50</option>
                        </select>
                      </div>
                      <div>
                        <p className="text-sm text-gray-700">
                          Showing{" "}
                          <span className="font-medium">
                            {getVisibleRange().start}
                          </span>{" "}
                          to{" "}
                          <span className="font-medium">
                            {getVisibleRange().end}
                          </span>{" "}
                          of{" "}
                          <span className="font-medium">{totalProperties}</span>{" "}
                          results
                        </p>
                      </div>
                    </div>
                    <div>
                      <nav
                        className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                        aria-label="Pagination"
                      >
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 text-sm font-medium ${
                            currentPage === 1
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : "bg-white text-gray-500 hover:bg-gray-50"
                          }`}
                        >
                          <span className="sr-only">Previous</span>
                          &larr;
                        </button>

                        {/* Page numbers */}
                        {Array.from(
                          { length: totalPages },
                          (_, i) => i + 1
                        ).map((pageNum) => (
                          <button
                            key={pageNum}
                            onClick={() => handlePageChange(pageNum)}
                            className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                              currentPage === pageNum
                                ? "z-10 bg-indigo-50 border-indigo-500 text-indigo-600"
                                : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
                            }`}
                          >
                            {pageNum}
                          </button>
                        ))}

                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 text-sm font-medium ${
                            currentPage === totalPages
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : "bg-white text-gray-500 hover:bg-gray-50"
                          }`}
                        >
                          <span className="sr-only">Next</span>
                          &rarr;
                        </button>
                      </nav>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Add Property Modal */}
      <AddPropertyModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddProperty={addProperty}
        loading={isSubmitting}
      />
    </div>
  );
};

export default AdminPropertiesPage;
