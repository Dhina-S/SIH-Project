
import React from 'react';
import { MOCK_TOURISTS } from '../constants';
import { Tourist } from '../types';

const getStatusClasses = (status: 'Safe' | 'Warning' | 'Danger') => {
  switch (status) {
    case 'Safe':
      return 'bg-green-100 text-green-800';
    case 'Warning':
      return 'bg-yellow-100 text-yellow-800';
    case 'Danger':
      return 'bg-red-100 text-red-800';
  }
};

const TouristRow: React.FC<{ tourist: Tourist }> = ({ tourist }) => {
  const statusClasses = getStatusClasses(tourist.status);
  const scoreColor = tourist.safetyScore > 80 ? 'text-green-600' : tourist.safetyScore > 50 ? 'text-yellow-600' : 'text-red-600';

  return (
    <tr className="bg-white border-b hover:bg-gray-50">
      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{tourist.name}</td>
      <td className="px-6 py-4">{tourist.nationality}</td>
      <td className={`px-6 py-4 font-bold ${scoreColor}`}>{tourist.safetyScore}</td>
      <td className="px-6 py-4">
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusClasses}`}>
          {tourist.status}
        </span>
      </td>
      <td className="px-6 py-4 text-sm text-gray-600">{tourist.lastSeen}</td>
      <td className="px-6 py-4 text-right">
        <button className="font-medium text-blue-600 hover:underline">View Details</button>
      </td>
    </tr>
  );
};

const Tourists: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Tourist Directory</h2>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3">Name</th>
              <th scope="col" className="px-6 py-3">Nationality</th>
              <th scope="col" className="px-6 py-3">Safety Score</th>
              <th scope="col" className="px-6 py-3">Status</th>
              <th scope="col" className="px-6 py-3">Last Seen</th>
              <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {MOCK_TOURISTS.map(tourist => <TouristRow key={tourist.id} tourist={tourist} />)}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Tourists;
