import React from 'react';

const Settings: React.FC = () => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Notification Preferences</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label htmlFor="sos-alerts" className="font-medium text-gray-700">Receive SOS Alerts</label>
            <input type="checkbox" id="sos-alerts" className="toggle-checkbox" defaultChecked />
          </div>
          <div className="flex justify-between items-center">
            <label htmlFor="deviation-alerts" className="font-medium text-gray-700">Itinerary Deviation Alerts</label>
            <input type="checkbox" id="deviation-alerts" className="toggle-checkbox" defaultChecked />
          </div>
          <div className="flex justify-between items-center">
            <label htmlFor="unsafe-zone-alerts" className="font-medium text-gray-700">Unsafe Zone Entry Alerts</label>
            <input type="checkbox" id="unsafe-zone-alerts" className="toggle-checkbox" />
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Emergency Contacts</h2>
        <p className="text-gray-500 mb-4">Contacts to be notified during a high-priority SOS event.</p>
        <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <p className="font-medium">Local Police Department</p>
                <p className="text-sm text-gray-600">+91-11-100</p>
            </div>
             <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <p className="font-medium">Ambulance Services</p>
                <p className="text-sm text-gray-600">+91-11-102</p>
            </div>
        </div>
        <button className="mt-4 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
          Add New Contact
        </button>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Appearance</h2>
        <div className="space-y-4">
          <div>
            <label htmlFor="theme" className="font-medium text-gray-700 mb-2 block">App Theme</label>
            <select id="theme" className="w-full p-2 border rounded-md">
              <option>Light</option>
              <option disabled>Dark (Coming Soon)</option>
            </select>
          </div>
          <div>
            <label htmlFor="map-view" className="font-medium text-gray-700 mb-2 block">Default Map View</label>
            <select id="map-view" className="w-full p-2 border rounded-md">
              <option>Standard</option>
              <option>Satellite</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Fix: Removed non-standard 'jsx' attribute from the <style> tag as it is a Next.js specific feature and causes errors in a standard React app. */}
      <style>{`
        .toggle-checkbox {
          appearance: none;
          width: 3.5rem;
          height: 1.75rem;
          background-color: #d1d5db;
          border-radius: 9999px;
          position: relative;
          cursor: pointer;
          transition: background-color 0.2s ease-in-out;
        }
        .toggle-checkbox::before {
          content: '';
          position: absolute;
          width: 1.25rem;
          height: 1.25rem;
          background-color: white;
          border-radius: 9999px;
          top: 0.25rem;
          left: 0.25rem;
          transition: transform 0.2s ease-in-out;
        }
        .toggle-checkbox:checked {
          background-color: #3b82f6;
        }
        .toggle-checkbox:checked::before {
          transform: translateX(1.75rem);
        }
      `}</style>
    </div>
  );
};

export default Settings;
