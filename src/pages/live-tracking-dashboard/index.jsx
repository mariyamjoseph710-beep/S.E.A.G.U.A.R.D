import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumbs';
import MapContainer from './components/MapContainer';
import StatusPanel from './components/StatusPanel';
import VesselInfoPanel from './components/VesselInfoPanel';
import QuickActions from './components/QuickActions';
import Icon from '../../components/AppIcon';

const LiveTrackingDashboard = () => {
  const [connectionStatus, setConnectionStatus] = useState('disconnected'); // connected, searching, disconnected
  const [isPanelCollapsed, setIsPanelCollapsed] = useState(false);
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const [lastDataRefresh, setLastDataRefresh] = useState(new Date());

  // Simulate connection state changes
  useEffect(() => {
    // Auto-connect after 3 seconds for demo
    const timer = setTimeout(() => {
      setConnectionStatus('searching');
      setTimeout(() => {
        setConnectionStatus('connected');
      }, 2000);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Handle connection retry
  const handleConnectionRetry = () => {
    setConnectionStatus('searching');
    setTimeout(() => {
      setConnectionStatus('connected');
    }, 2000);
  };

  // Handle emergency broadcast
  const handleEmergencyBroadcast = () => {
    setIsEmergencyActive(true);
    console.log('Emergency broadcast activated');
    
    // Auto-deactivate after 5 minutes for demo
    setTimeout(() => {
      setIsEmergencyActive(false);
    }, 300000);
  };

  // Handle data refresh
  const handleDataRefresh = () => {
    setLastDataRefresh(new Date());
    console.log('Data refreshed');
  };

  // Handle panel toggle
  const handlePanelToggle = () => {
    setIsPanelCollapsed(!isPanelCollapsed);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />
      {/* Breadcrumb */}
      <div className="pt-16">
        <Breadcrumb />
      </div>
      {/* Main Content */}
      <div className="p-4 lg:p-6 space-y-4">
        {/* Emergency Alert Banner */}
        {isEmergencyActive && (
          <div className="bg-error/10 border border-error/30 rounded-lg p-4 marine-shadow-card">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-error rounded-full marine-pulse" />
                <div>
                  <h3 className="text-sm font-semibold text-error">Emergency Broadcast Active</h3>
                  <p className="text-xs text-error/80">
                    Emergency signal is being transmitted to all stations and vessels
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsEmergencyActive(false)}
                className="flex items-center space-x-1 px-3 py-1.5 bg-error text-error-foreground rounded-lg marine-transition hover:bg-error/90 text-xs"
              >
                <Icon name="X" size={12} />
                <span>Cancel</span>
              </button>
            </div>
          </div>
        )}

        {/* Status Panel */}
        <StatusPanel 
          connectionStatus={connectionStatus}
          onConnectionRetry={handleConnectionRetry}
        />

        {/* Main Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-280px)] min-h-[500px]">
          {/* Map Container - Takes most space */}
          <div className="lg:col-span-3 h-full">
            <MapContainer
              connectionStatus={connectionStatus}
              onEmergencyBroadcast={handleEmergencyBroadcast}
              vesselData={{}}
            />
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-1 flex flex-col space-y-4 h-full">
            {/* Vessel Info Panel */}
            <div className="flex-1">
              <VesselInfoPanel
                connectionStatus={connectionStatus}
                isCollapsed={isPanelCollapsed}
                onToggleCollapse={handlePanelToggle}
              />
            </div>

            {/* Quick Actions */}
            <div className="flex-shrink-0">
              <QuickActions
                connectionStatus={connectionStatus}
                onEmergencyBroadcast={handleEmergencyBroadcast}
                onRefreshData={handleDataRefresh}
              />
            </div>
          </div>
        </div>

        {/* Mobile Bottom Actions */}
        <div className="lg:hidden fixed bottom-4 left-4 right-4 bg-card border border-border rounded-lg marine-shadow-modal p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                connectionStatus === 'connected' ? 'bg-success marine-pulse' : 'bg-muted-foreground'
              }`} />
              <span className="text-sm font-medium text-foreground">
                {connectionStatus === 'connected' ? 'Live Tracking' : 'Offline Mode'}
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={handleDataRefresh}
                disabled={connectionStatus !== 'connected'}
                className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-lg marine-transition hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Icon name="RefreshCw" size={14} />
              </button>
              
              <button
                onClick={handleEmergencyBroadcast}
                className="flex items-center justify-center w-8 h-8 bg-error text-error-foreground rounded-lg marine-transition hover:bg-error/90"
              >
                <Icon name="AlertTriangle" size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Connection Status Footer */}
        <div className="text-center py-4">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-card border border-border rounded-full marine-shadow-card">
            <Icon name="Clock" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              Last updated: {lastDataRefresh?.toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveTrackingDashboard;