import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import ChatView from './components/ChatView';
import ProductsView from './components/ProductsView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import AuthModal from './components/AuthModal';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Check for logged-in user session on load
  useEffect(() => {
    const savedUser = localStorage.getItem('medica_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed to parse user session", e);
        localStorage.removeItem('medica_user');
      }
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('medica_user');
    setUser(null);
  };

  // Render active view based on state routing
  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <HomeView 
            setActiveTab={setActiveTab} 
            user={user} 
            onOpenAuth={() => setAuthOpen(true)} 
          />
        );
      case 'chat':
        return <ChatView user={user} />;
      case 'products':
        return <ProductsView setActiveTab={setActiveTab} />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeView 
            setActiveTab={setActiveTab} 
            user={user} 
            onOpenAuth={() => setAuthOpen(true)} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      
      {/* Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={user}
        onLogout={handleLogout}
        onOpenAuth={() => setAuthOpen(true)}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      {/* Top Navbar for Mobile Viewports */}
      <Navbar 
        onToggleSidebar={() => setSidebarOpen(true)} 
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
      />

      {/* Main Content Content Container */}
      <div className="flex-1 flex flex-col lg:pl-72 min-h-0">
        <main className="flex-1 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto w-full overflow-y-auto">
          {renderActiveView()}
        </main>
      </div>

      {/* Authentication Modal */}
      <AuthModal 
        isOpen={authOpen} 
        onClose={() => setAuthOpen(false)} 
        onLogin={handleLogin}
      />
    </div>
  );
}

export default App;
