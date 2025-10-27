import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const ConnectionStatus = ({ className = "" }) => {
  const [connectionState, setConnectionState] = useState('connected'); // connected, disconnected, searching
  const [deviceName, setDeviceName] = useState('Marine GPS Unit');
  const [signalStrength, setSignalStrength] = useState(85);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Simulate connection state changes for demo
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
      // Simulate occasional connection issues
      if (Math.random() < 0.05) {
        setConnectionState('searching');
        setTimeout(() => setConnectionState('connected'), 3000);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusConfig = () => {
    switch (connectionState) {
      case 'connected':
        return {
          color: 'success',
          icon: 'Bluetooth',
          text: 'Connected',
          bgClass: 'bg-success/10',
          textClass: 'text-success',
          pulseClass: 'marine-pulse'
        };
      case 'searching':
        return {
          color: 'warning',
          icon: 'Search',
          text: 'Searching',
          bgClass: 'bg-warning/10',
          textClass: 'text-warning',
          pulseClass: 'marine-pulse'
        };
      case 'disconnected':
        return {
          color: 'error',
          icon: 'BluetoothOff',
          text: 'Disconnected',
          bgClass: 'bg-error/10',
          textClass: 'text-error',
          pulseClass: ''
        };
      default:
        return {
          color: 'muted',
          icon: 'Bluetooth',
          text: 'Unknown',
          bgClass: 'bg-muted',
          textClass: 'text-muted-foreground',
          pulseClass: ''
        };
    }
  };

  const status = getStatusConfig();

  const handleRetryConnection = () => {
    setConnectionState('searching');
    setTimeout(() => {
      setConnectionState('connected');
      setLastUpdate(new Date());
    }, 2000);
  };

  const formatLastUpdate = () => {
    const now = new Date();
    const diff = Math.floor((now - lastUpdate) / 1000);
    
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  return (
    <div className={`bg-card border border-border rounded-lg marine-shadow-card ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${status?.pulseClass}`} 
               style={{ backgroundColor: `var(--color-${status?.color})` }}>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Bluetooth Connection</h3>
            <p className="text-xs text-muted-foreground">Device Status</p>
          </div>
        </div>
        
        <div className={`px-2 py-1 rounded-full ${status?.bgClass}`}>
          <span className={`text-xs font-medium ${status?.textClass}`}>
            {status?.text}
          </span>
        </div>
      </div>
      {/* Connection Details */}
      <div className="p-4 space-y-3">
        {/* Device Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name={status?.icon} size={16} className={status?.textClass} />
            <span className="text-sm text-foreground">{deviceName}</span>
          </div>
          
          {connectionState === 'connected' && (
            <div className="flex items-center space-x-1">
              <Icon name="Signal" size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{signalStrength}%</span>
            </div>
          )}
        </div>

        {/* Last Update */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Last Update:</span>
          <span className="text-foreground font-mono">{formatLastUpdate()}</span>
        </div>

        {/* Connection Actions */}
        <div className="flex items-center space-x-2 pt-2">
          {connectionState === 'disconnected' && (
            <button
              onClick={handleRetryConnection}
              className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-primary text-primary-foreground rounded-lg marine-transition hover:bg-primary/90"
            >
              <Icon name="RefreshCw" size={14} />
              <span className="text-xs font-medium">Retry</span>
            </button>
          )}
          
          <button className="flex items-center justify-center px-3 py-2 bg-muted text-muted-foreground rounded-lg marine-transition hover:bg-muted/80">
            <Icon name="Settings" size={14} />
          </button>
          
          <button className="flex items-center justify-center px-3 py-2 bg-muted text-muted-foreground rounded-lg marine-transition hover:bg-muted/80">
            <Icon name="Info" size={14} />
          </button>
        </div>

        {/* Status Messages */}
        {connectionState === 'searching' && (
          <div className="flex items-center space-x-2 p-2 bg-warning/5 rounded-lg border border-warning/20">
            <Icon name="Loader2" size={14} className="text-warning animate-spin" />
            <span className="text-xs text-warning">Scanning for devices...</span>
          </div>
        )}
        
        {connectionState === 'disconnected' && (
          <div className="flex items-center space-x-2 p-2 bg-error/5 rounded-lg border border-error/20">
            <Icon name="AlertCircle" size={14} className="text-error" />
            <span className="text-xs text-error">Connection lost. Check device power.</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConnectionStatus;