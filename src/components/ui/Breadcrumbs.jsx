import React from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';

const Breadcrumb = () => {
  const location = useLocation();

  const breadcrumbMap = {
    '/live-tracking-dashboard': {
      title: 'Live Tracking Dashboard',
      description: 'Real-time vessel monitoring and location tracking'
    },
    '/bluetooth-connection-manager': {
      title: 'Bluetooth Connection Manager',
      description: 'Device connectivity and pairing management'
    },
    '/fleet-management-overview': {
      title: 'Fleet Management Overview',
      description: 'Multi-vessel monitoring and operational oversight'
    },
    '/navigation-settings': {
      title: 'Navigation Settings',
      description: 'System configuration and user preferences'
    }
  };

  const currentPage = breadcrumbMap?.[location?.pathname];

  if (!currentPage) {
    return null;
  }

  const handleHomeNavigation = () => {
    window.location.href = '/live-tracking-dashboard';
  };

  return (
    <div className="bg-background border-b border-border">
      <div className="px-4 lg:px-6 py-4">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center space-x-2 text-sm mb-2">
          <button
            onClick={handleHomeNavigation}
            className="flex items-center space-x-1 text-muted-foreground hover:text-foreground marine-transition"
          >
            <Icon name="Home" size={14} />
            <span>Dashboard</span>
          </button>
          
          <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
          
          <span className="text-foreground font-medium">{currentPage?.title}</span>
        </nav>

        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground mb-1">
              {currentPage?.title}
            </h1>
            <p className="text-sm text-muted-foreground">
              {currentPage?.description}
            </p>
          </div>

          {/* Quick Actions based on current page */}
          <div className="hidden sm:flex items-center space-x-2">
            {location?.pathname === '/live-tracking-dashboard' && (
              <>
                <button className="flex items-center space-x-2 px-3 py-1.5 bg-accent text-accent-foreground rounded-lg marine-transition hover:bg-accent/90">
                  <Icon name="AlertTriangle" size={14} />
                  <span className="text-xs font-medium">Emergency</span>
                </button>
                <button className="flex items-center space-x-2 px-3 py-1.5 bg-muted text-muted-foreground rounded-lg marine-transition hover:bg-muted/80">
                  <Icon name="RefreshCw" size={14} />
                  <span className="text-xs font-medium">Refresh</span>
                </button>
              </>
            )}
            
            {location?.pathname === '/bluetooth-connection-manager' && (
              <button className="flex items-center space-x-2 px-3 py-1.5 bg-secondary text-secondary-foreground rounded-lg marine-transition hover:bg-secondary/90">
                <Icon name="Search" size={14} />
                <span className="text-xs font-medium">Scan Devices</span>
              </button>
            )}
            
            {location?.pathname === '/fleet-management-overview' && (
              <button className="flex items-center space-x-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg marine-transition hover:bg-primary/90">
                <Icon name="Plus" size={14} />
                <span className="text-xs font-medium">Add Vessel</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Quick Actions */}
        <div className="sm:hidden mt-3 flex items-center space-x-2">
          {location?.pathname === '/live-tracking-dashboard' && (
            <>
              <button className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-accent text-accent-foreground rounded-lg marine-transition">
                <Icon name="AlertTriangle" size={16} />
                <span className="text-sm font-medium">Emergency</span>
              </button>
              <button className="flex items-center justify-center px-3 py-2 bg-muted text-muted-foreground rounded-lg marine-transition">
                <Icon name="RefreshCw" size={16} />
              </button>
            </>
          )}
          
          {location?.pathname === '/bluetooth-connection-manager' && (
            <button className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-secondary text-secondary-foreground rounded-lg marine-transition">
              <Icon name="Search" size={16} />
              <span className="text-sm font-medium">Scan Devices</span>
            </button>
          )}
          
          {location?.pathname === '/fleet-management-overview' && (
            <button className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-primary text-primary-foreground rounded-lg marine-transition">
              <Icon name="Plus" size={16} />
              <span className="text-sm font-medium">Add Vessel</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Breadcrumb;