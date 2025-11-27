"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar for larger screens */}
      <div className="hidden md:flex md:w-64">
        <Sidebar />
      </div>

      {/* Mobile sidebar - Slide-in */}

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header setSidebarOpen={setSidebarOpen} />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
              <p className="text-gray-600">Welcome to your dashboard</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-gray-500 text-sm font-medium">
                  Total Users
                </h3>
                <p className="text-2xl font-bold mt-1">245</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-gray-500 text-sm font-medium">
                  Properties
                </h3>
                <p className="text-2xl font-bold mt-1">1,254</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-gray-500 text-sm font-medium">Listings</h3>
                <p className="text-2xl font-bold mt-1">56</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-gray-500 text-sm font-medium">Revenue</h3>
                <p className="text-2xl font-bold mt-1">$42,567</p>
              </div>
            </div>

            {/* Charts or other content placeholder */}
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Performance Overview
              </h2>
              <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
                <p className="text-gray-500">Chart placeholder</p>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                Recent Activity
              </h2>
              <div className="space-y-4">
                <div className="flex items-center p-3 border-b">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <span className="text-blue-600">U</span>
                  </div>
                  <div>
                    <p className="font-medium">New user registered</p>
                    <p className="text-gray-500 text-sm">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center p-3 border-b">
                  <div className="bg-green-100 p-3 rounded-full mr-4">
                    <span className="text-green-600">P</span>
                  </div>
                  <div>
                    <p className="font-medium">New property added</p>
                    <p className="text-gray-500 text-sm">5 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center p-3 border-b">
                  <div className="bg-yellow-100 p-3 rounded-full mr-4">
                    <span className="text-yellow-600">S</span>
                  </div>
                  <div>
                    <p className="font-medium">System updated</p>
                    <p className="text-gray-500 text-sm">1 day ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
