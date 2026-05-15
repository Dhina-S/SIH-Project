
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import MapView from './components/MapView';
import Alerts from './components/Alerts';
import Tourists from './components/Tourists';
import Chatbot from './components/Chatbot';
import Settings from './components/Settings';

export type View = 'Dashboard' | 'Map' | 'Alerts' | 'Tourists' | 'Chatbot' | 'Settings';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('Dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Map':
        return <MapView />;
      case 'Alerts':
        return <Alerts />;
      case 'Tourists':
        return <Tourists />;
      case 'Chatbot':
        return <Chatbot />;
      case 'Settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header currentView={currentView} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-8">
          {renderView()}
        </main>
      </div>
    </div>
  );
};

export default App;
