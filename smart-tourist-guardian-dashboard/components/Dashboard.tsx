
import React from 'react';
import { MOCK_TOURISTS, MOCK_ALERTS } from '../constants';
import { Tourist, SosAlert } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const StatCard: React.FC<{ title: string; value: string | number; change?: string; changeType?: 'increase' | 'decrease'; icon: JSX.Element }> = ({ title, value, change, changeType, icon }) => {
    const changeColor = changeType === 'increase' ? 'text-green-500' : 'text-red-500';
    return (
        <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between transition-transform transform hover:scale-105">
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-3xl font-bold text-gray-800">{value}</p>
                {change && (
                    <p className={`text-xs ${changeColor} flex items-center`}>
                        {changeType === 'increase' ? '▲' : '▼'} {change}
                    </p>
                )}
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                {icon}
            </div>
        </div>
    );
};


const Dashboard: React.FC = () => {
  const activeAlerts = MOCK_ALERTS.filter(a => a.status === 'Active').length;
  
  const touristStatusData = MOCK_TOURISTS.reduce((acc, tourist) => {
    const status = tourist.status;
    const existing = acc.find(item => item.name === status);
    if (existing) {
      existing.value += 1;
    } else {
      acc.push({ name: status, value: 1 });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  const COLORS = { 'Safe': '#22c55e', 'Warning': '#f59e0b', 'Danger': '#ef4444' };

  const safetyScoreData = [
      { name: '0-20', count: MOCK_TOURISTS.filter(t => t.safetyScore <= 20).length },
      { name: '21-40', count: MOCK_TOURISTS.filter(t => t.safetyScore > 20 && t.safetyScore <= 40).length },
      { name: '41-60', count: MOCK_TOURISTS.filter(t => t.safetyScore > 40 && t.safetyScore <= 60).length + 1}, // +1 for C. Brown
      { name: '61-80', count: MOCK_TOURISTS.filter(t => t.safetyScore > 60 && t.safetyScore <= 80).length + 1 }, // +1 for B. Williams
      { name: '81-100', count: MOCK_TOURISTS.filter(t => t.safetyScore > 80).length },
  ]

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Tourists" value={MOCK_TOURISTS.length} change="+2 this week" changeType="increase" icon={<UsersIcon />} />
        <StatCard title="Active SOS Alerts" value={activeAlerts} change="+1 today" changeType="increase" icon={<BellIcon />} />
        <StatCard title="High-Risk Tourists" value={MOCK_TOURISTS.filter(t => t.status === 'Danger').length} icon={<WarningIcon />} />
        <StatCard title="Overall Safety Score" value="82" change="-3 points" changeType="decrease" icon={<ShieldIcon />} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Tourist Safety Score Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={safetyScoreData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#3b82f6" name="Number of Tourists"/>
                </BarChart>
            </ResponsiveContainer>
        </div>
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Tourist Status Overview</h3>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie data={touristStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                        {touristStatusData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
      </div>
       <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">Recent High-Priority Alerts</h3>
             <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Tourist Name</th>
                            <th scope="col" className="px-6 py-3">Alert Type</th>
                            <th scope="col" className="px-6 py-3">Time</th>
                            <th scope="col" className="px-6 py-3">Status</th>
                            <th scope="col" className="px-6 py-3">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_ALERTS.filter(a => a.status === 'Active').slice(0, 3).map(alert => (
                            <tr key={alert.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{alert.touristName}</td>
                                <td className="px-6 py-4">{alert.type}</td>
                                <td className="px-6 py-4">{new Date(alert.timestamp).toLocaleString()}</td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 text-xs font-semibold text-red-800 bg-red-100 rounded-full">{alert.status}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <button className="font-medium text-blue-600 hover:underline">View Details</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
       </div>
    </div>
  );
};

// Icons
const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-3-5.197" /></svg>
);
const BellIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" /></svg>
);
const WarningIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>
);
const ShieldIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" /></svg>
);


export default Dashboard;
