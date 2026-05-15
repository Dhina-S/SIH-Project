
import React from 'react';
import { MOCK_ALERTS } from '../constants';
import { SosAlert } from '../types';

const AlertCard: React.FC<{ alert: SosAlert }> = ({ alert }) => {
  const isResolved = alert.status === 'Resolved';
  const cardBg = isResolved ? 'bg-white' : 'bg-red-50';
  const borderColor = isResolved ? 'border-gray-200' : 'border-red-300';
  const statusColor = isResolved ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';

  return (
    <div className={`p-4 rounded-lg border ${borderColor} ${cardBg} shadow-sm`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="font-bold text-gray-800">{alert.touristName}</p>
          <p className="text-sm text-gray-500">ID: {alert.touristId}</p>
          <p className="text-sm font-semibold text-red-600 mt-1">{alert.type}</p>
        </div>
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColor}`}>
          {alert.status}
        </span>
      </div>
      <div className="mt-4 text-sm text-gray-600 space-y-1">
        <p><strong>Time:</strong> {new Date(alert.timestamp).toLocaleString()}</p>
        <p><strong>Location:</strong> {alert.location.lat.toFixed(4)}, {alert.location.lng.toFixed(4)}</p>
      </div>
      <div className="mt-4 flex space-x-2">
        <button className="w-full px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
          View on Map
        </button>
        {!isResolved && (
          <button className="w-full px-3 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">
            Resolve
          </button>
        )}
      </div>
    </div>
  );
};

const Alerts: React.FC = () => {
  const activeAlerts = MOCK_ALERTS.filter(a => a.status === 'Active');
  const resolvedAlerts = MOCK_ALERTS.filter(a => a.status === 'Resolved');

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Active Alerts ({activeAlerts.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeAlerts.length > 0 ? (
            activeAlerts.map(alert => <AlertCard key={alert.id} alert={alert} />)
          ) : (
            <p className="text-gray-500 md:col-span-2 lg:col-span-3">No active alerts at the moment.</p>
          )}
        </div>
      </div>
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Resolved Alerts ({resolvedAlerts.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resolvedAlerts.map(alert => <AlertCard key={alert.id} alert={alert} />)}
        </div>
      </div>
    </div>
  );
};

export default Alerts;
