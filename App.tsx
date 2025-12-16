import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { WeightTracker } from './components/WeightTracker';
import { Nutrition } from './components/Nutrition';
import { Education } from './components/Education';
import { WeightEntry, UserProfile, ViewState } from './types';

// Mock initial data
const INITIAL_PROFILE: UserProfile = {
  name: "Usuario",
  startWeight: 85.0,
  goalWeight: 70.0,
  heightCm: 175
};

const INITIAL_ENTRIES: WeightEntry[] = [
  { id: '1', date: '2023-10-01', weight: 85.0 },
  { id: '2', date: '2023-10-08', weight: 84.2 },
  { id: '3', date: '2023-10-15', weight: 83.5 },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  
  // Persistent State
  const [entries, setEntries] = useState<WeightEntry[]>(() => {
    const saved = localStorage.getItem('nutri_entries');
    return saved ? JSON.parse(saved) : INITIAL_ENTRIES;
  });

  const [userProfile] = useState<UserProfile>(INITIAL_PROFILE);

  useEffect(() => {
    localStorage.setItem('nutri_entries', JSON.stringify(entries));
  }, [entries]);

  const handleAddEntry = (entry: WeightEntry) => {
    setEntries(prev => [...prev, entry]);
    // Optional: Switch to dashboard to see update
    // setCurrentView('dashboard');
  };

  const renderView = () => {
    switch(currentView) {
      case 'dashboard':
        return <Dashboard entries={entries} userProfile={userProfile} />;
      case 'tracker':
        return <WeightTracker entries={entries} onAddEntry={handleAddEntry} userHeightCm={userProfile.heightCm} />;
      case 'nutrition':
        return <Nutrition />;
      case 'education':
        return <Education />;
      default:
        return <Dashboard entries={entries} userProfile={userProfile} />;
    }
  };

  return (
    <Layout currentView={currentView} onChangeView={setCurrentView}>
      {renderView()}
    </Layout>
  );
};

export default App;