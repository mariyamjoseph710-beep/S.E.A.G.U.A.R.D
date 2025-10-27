import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Live Tracking',
      path: '/live-tracking-dashboard',
      icon: 'MapPin',
      tooltip: 'Real-time vessel monitoring and tracking'
    },
    {
      label: 'Fleet Overview',
      path: '/fleet-management-overview',
      icon: 'Ship',
      tooltip: 'Multi-vessel management and oversight'
    },
    {
      label: 'Connection',
      path: '/bluetooth-connection-manager',
      icon: 'Bluetooth',
      tooltip: 'Bluetooth device management'
    },
    {
      label: 'Settings',
      path: '/navigation-settings',
      icon: 'Settings',
      tooltip: 'System configuration and preferences'
    }
  ];

  const isActivePath = (path) => location?.pathname === path;

  const handleNavigation = (path) => {
    window.location.href = path;
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-1000 bg-card border-b border-border marine-shadow-card">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo Section */}
        <div className="flex items-center">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="Anchor" size={20} color="white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-foreground">Marine Tracker Pro</h1>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-lg marine-transition
                ${isActivePath(item?.path)
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
              `}
              title={item?.tooltip}
            >
              <Icon name={item?.icon} size={18} />
              <span className="text-sm font-medium">{item?.label}</span>
            </button>
          ))}
        </nav>

        {/* Connection Status Indicator */}
        <div className="hidden md:flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-3 py-1.5 bg-success/10 rounded-full">
            <div className="w-2 h-2 bg-success rounded-full marine-pulse"></div>
            <span className="text-xs font-medium text-success">Connected</span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-2">
          {/* Mobile Connection Status */}
          <div className="flex items-center space-x-1 px-2 py-1 bg-success/10 rounded-full">
            <div className="w-1.5 h-1.5 bg-success rounded-full marine-pulse"></div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="h-8 w-8"
          >
            <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border marine-shadow-modal">
          <nav className="px-4 py-2 space-y-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`
                  w-full flex items-center space-x-3 px-3 py-3 rounded-lg marine-transition text-left
                  ${isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }
                `}
              >
                <Icon name={item?.icon} size={20} />
                <div>
                  <span className="text-sm font-medium">{item?.label}</span>
                  <p className="text-xs opacity-75">{item?.tooltip}</p>
                </div>
              </button>
            ))}
          </nav>
          
          {/* Mobile Connection Details */}
          <div className="px-4 py-3 border-t border-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full marine-pulse"></div>
                <span className="text-sm font-medium text-success">Bluetooth Connected</span>
              </div>
              <Button variant="outline" size="sm">
                <Icon name="Settings" size={14} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;