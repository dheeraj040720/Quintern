import { useState } from 'react';
import type { ScreenId } from './types';
import { LoginScreen } from './components/LoginScreen';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { PortfolioScreen } from './components/screens/PortfolioScreen';
import { AttendanceScreen } from './components/screens/AttendanceScreen';
import { RatingsScreen } from './components/screens/RatingsScreen';
import { TasksScreen } from './components/screens/TasksScreen';
import { AiAssistanceScreen } from './components/screens/AiAssistanceScreen';
import { TeamScreen } from './components/screens/TeamScreen';
import { AnalyticsScreen } from './components/screens/AnalyticsScreen';
import { SystemAuditsScreen } from './components/screens/SystemAuditsScreen';
import { DataExportScreen } from './components/screens/DataExportScreen';

export function App() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [activeScreen, setActiveScreen] = useState<ScreenId>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  if (!userEmail) {
    return <LoginScreen onLogin={(email) => setUserEmail(email)} />;
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] pl-[240px]">
      <Sidebar activeScreen={activeScreen} onSelect={setActiveScreen} />
      <div className="flex flex-col min-h-screen">
        <TopBar
          userEmail={userEmail}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onLogout={() => {
            setUserEmail(null);
            setActiveScreen('dashboard');
            setSearchQuery('');
          }}
        />
        <main className="flex-1 p-8 max-w-[1280px] w-full mx-auto">
          {activeScreen === 'dashboard' && <DashboardScreen onNavigate={setActiveScreen} />}
          {activeScreen === 'portfolio' && <PortfolioScreen searchQuery={searchQuery} />}
          {activeScreen === 'attendance' && <AttendanceScreen searchQuery={searchQuery} />}
          {activeScreen === 'ratings' && <RatingsScreen searchQuery={searchQuery} />}
          {activeScreen === 'tasks' && <TasksScreen searchQuery={searchQuery} />}
          {activeScreen === 'ai-assistance' && <AiAssistanceScreen />}
          {activeScreen === 'team' && <TeamScreen searchQuery={searchQuery} />}
          {activeScreen === 'analytics' && <AnalyticsScreen />}
          {activeScreen === 'system-audits' && <SystemAuditsScreen searchQuery={searchQuery} />}
          {activeScreen === 'data-export' && <DataExportScreen />}
        </main>
      </div>
    </div>
  );
}

export default App;
