import { useState } from 'react'
import { FaSpa, FaCalendarPlus, FaTasks, FaClock } from 'react-icons/fa'

function App() {
  const [activeTab, setActiveTab] = useState('schedule')

  const tabs = [
    { id: 'booking', label: 'Book Appointment', icon: FaCalendarPlus },
    { id: 'tasks', label: 'Task Management', icon: FaTasks },
    { id: 'schedule', label: 'My Schedule', icon: FaClock },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-pink-100 p-4">
      {/* Header */}
      <header className="bg-white rounded-2xl shadow-lg p-6 mb-8 max-w-6xl mx-auto">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-pink-100 rounded-xl">
            <FaSpa className="text-3xl text-pink-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Jalusi Beauty</h1>
            <p className="text-gray-600">Booking & Task Management System</p>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-3 mb-8 max-w-6xl mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-4 rounded-xl font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-pink-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 shadow-sm hover:shadow-md'
              }`}
            >
              <Icon className="text-lg" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-6xl mx-auto">
        {activeTab === 'schedule' && (
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">My Schedule</h2>
            <p className="text-gray-600">Schedule view will be implemented here</p>
          </div>
        )}
        {activeTab === 'booking' && (
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Book Appointment</h2>
            <p className="text-gray-600">Booking system will be implemented here</p>
          </div>
        )}
        {activeTab === 'tasks' && (
          <div className="text-center py-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Task Management</h2>
            <p className="text-gray-600">Task management will be implemented here</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App