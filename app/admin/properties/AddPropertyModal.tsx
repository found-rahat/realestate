import { useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

type AddPropertyModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onAddProperty: () => void; // Changed to a function that refreshes the property list
  loading: boolean;
};

const AddPropertyModal = ({
  isOpen,
  onClose,
  onAddProperty,
  loading,
}: AddPropertyModalProps) => {
  const [formData, setFormData] = useState({
    title: "",
    address: "",
    price: "",
    bedrooms: "",
    bathrooms: "",
    sqft: "",
    description: "",
    features: "",
    propertyType: "house",
    yearBuilt: "",
    parking: "",
    heating: "Central heating", // Default value
    cooling: "Central A/C", // Default value
    map_placeholder: "",
    status: "active",
  });

  const [images, setImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const newPreviews = [...imagePreviews];

      files.forEach((file) => {
        // Add file to the list
        setImages((prev) => [...prev, file]);

        // Create preview for the file
        const reader = new FileReader();
        reader.onloadend = () => {
          newPreviews.push(reader.result as string);
          setImagePreviews([...newPreviews]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Create FormData for multipart request
    const submitFormData = new FormData();

    // Append form fields
    submitFormData.append("title", formData.title);
    submitFormData.append("address", formData.address);
    submitFormData.append("price", formData.price);
    submitFormData.append("bedrooms", formData.bedrooms);
    submitFormData.append("bathrooms", formData.bathrooms);
    submitFormData.append("sqft", formData.sqft);
    submitFormData.append("description", formData.description);
    submitFormData.append("features", formData.features);
    submitFormData.append("propertyType", formData.propertyType);
    if (formData.yearBuilt)
      submitFormData.append("yearBuilt", formData.yearBuilt);
    if (formData.parking) submitFormData.append("parking", formData.parking);
    if (formData.heating) submitFormData.append("heating", formData.heating);
    if (formData.cooling) submitFormData.append("cooling", formData.cooling);
    if (formData.map_placeholder)
      submitFormData.append("map_placeholder", formData.map_placeholder);
    submitFormData.append("status", formData.status);
    // Note: user_id would normally come from authentication, but for now we'll use a placeholder
    submitFormData.append("user_id", "1"); // Placeholder - this should come from authentication in a real app

    // Append image files if any
    images.forEach((image) => {
      submitFormData.append("images", image);
    });

    try {
      // Send the multipart form data to the API
      const response = await fetch("/api/admin/properties", {
        method: "POST",
        body: submitFormData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to add property");
      }

      const result = await response.json();

      // Reset form after successful submission
      setFormData({
        title: "",
        address: "",
        price: "",
        bedrooms: "",
        bathrooms: "",
        sqft: "",
        description: "",
        features: "",
        propertyType: "house",
        yearBuilt: "",
        parking: "",
        heating: "",
        cooling: "",
        map_placeholder: "",
        status: "active",
      });
      setImages([]);
      setImagePreviews([]);
      onClose();
      onAddProperty(); // Call the callback to refresh the property list
    } catch (error) {
      console.error("Error adding property:", error);
      // Handle error (show user feedback)
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center border-b p-4 sticky top-0 bg-white z-10">
          <h3 className="text-lg font-semibold text-gray-900">
            Add New Property
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-500"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 grow overflow-y-auto max-h-[70vh]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div className="md:col-span-2">
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Property Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="E.g., Modern Downtown Apartment"
              />
            </div>

            {/* Address */}
            <div className="md:col-span-2">
              <label
                htmlFor="address"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Address
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Full property address"
              />
            </div>

            {/* Price */}
            <div>
              <label
                htmlFor="price"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Price ($)
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="0.00"
              />
            </div>

            {/* Property Type */}
            <div>
              <label
                htmlFor="propertyType"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Property Type
              </label>
              <select
                id="propertyType"
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="condo">Condo</option>
                <option value="townhouse">Townhouse</option>
                <option value="villa">Villa</option>
                <option value="cabin">Cabin</option>
                <option value="other">Other</option>
              </select>
            </div>

            {/* Bedrooms */}
            <div>
              <label
                htmlFor="bedrooms"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Bedrooms
              </label>
              <input
                type="number"
                id="bedrooms"
                name="bedrooms"
                value={formData.bedrooms}
                onChange={handleChange}
                required
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="0"
              />
            </div>

            {/* Bathrooms */}
            <div>
              <label
                htmlFor="bathrooms"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Bathrooms
              </label>
              <input
                type="number"
                id="bathrooms"
                name="bathrooms"
                value={formData.bathrooms}
                onChange={handleChange}
                required
                min="0"
                step="0.5"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="0"
              />
            </div>

            {/* Square Feet */}
            <div>
              <label
                htmlFor="sqft"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Square Feet
              </label>
              <input
                type="number"
                id="sqft"
                name="sqft"
                value={formData.sqft}
                onChange={handleChange}
                required
                min="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="0"
              />
            </div>

            {/* Year Built */}
            <div>
              <label
                htmlFor="yearBuilt"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Year Built
              </label>
              <input
                type="number"
                id="yearBuilt"
                name="yearBuilt"
                value={formData.yearBuilt}
                onChange={handleChange}
                min="1800"
                max={new Date().getFullYear()}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="YYYY"
              />
            </div>

            {/* Parking */}
            <div>
              <label
                htmlFor="parking"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Parking
              </label>
              <input
                type="text"
                id="parking"
                name="parking"
                value={formData.parking}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="E.g., 2 spaces"
              />
            </div>

            {/* Heating */}
            <div>
              <label
                htmlFor="heating"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Heating
              </label>
              <input
                type="text"
                id="heating"
                name="heating"
                value={formData.heating}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="E.g., Central"
              />
            </div>

            {/* Cooling */}
            <div>
              <label
                htmlFor="cooling"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Cooling
              </label>
              <input
                type="text"
                id="cooling"
                name="cooling"
                value={formData.cooling}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="E.g., Central A/C"
              />
            </div>

            {/* Map Placeholder */}
            <div>
              <label
                htmlFor="map_placeholder"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Map Placeholder
              </label>
              <input
                type="text"
                id="map_placeholder"
                name="map_placeholder"
                value={formData.map_placeholder}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Map location or URL"
              />
            </div>

            {/* Status */}
            <div>
              <label
                htmlFor="status"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="sold">Sold</option>
                <option value="rented">Rented</option>
              </select>
            </div>

            {/* Multiple Image Upload */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Property Images
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-gray-300 rounded-md">
                <div className="space-y-2 text-center">
                  <div className="flex text-sm text-gray-600">
                    <label
                      htmlFor="multiple_images"
                      className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500"
                    >
                      <span>Upload images</span>
                      <input
                        id="multiple_images"
                        name="multiple_images"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageChange}
                        className="sr-only"
                      />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">
                    PNG, JPG, GIF up to 10MB
                  </p>
                </div>
              </div>

              {/* Image previews */}
              {imagePreviews.length > 0 && (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={preview}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-32 object-cover rounded-md"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          // Remove image and preview
                          const newPreviews = [...imagePreviews];
                          newPreviews.splice(index, 1);
                          setImagePreviews(newPreviews);

                          const newImages = [...images];
                          newImages.splice(index, 1);
                          setImages(newImages);
                        }}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Property description..."
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              {loading ? "Adding Property..." : "Add Property"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPropertyModal;
