import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ConnectionStatusCard = ({ connectionState, deviceInfo, onRetryConnection }) => {
  const [signalStrength, setSignalStrength] = useState(deviceInfo?.signalStrength || 0);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    if (connectionState === 'connected') {
      const interval = setInterval(() => {
        setLastUpdate(new Date());
        // Simulate signal fluctuation
        setSignalStrength(prev => Math.max(60, Math.min(100, prev + (Math.random() - 0.5) * 10)));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [connectionState]);

  const getStatusConfig = () => {
    switch (connectionState) {
      case 'connected':
        return {
          icon: 'Bluetooth',
          text: 'Connected',
          bgClass: 'bg-success/10',
          textClass: 'text-success',
          borderClass: 'border-success/20',
          pulseClass: 'marine-pulse'
        };
      case 'searching':
        return {
          icon: 'Search',
          text: 'Searching',
          bgClass: 'bg-warning/10',
          textClass: 'text-warning',
          borderClass: 'border-warning/20',
          pulseClass: 'marine-pulse'
        };
      case 'pairing':
        return {
          icon: 'Loader2',
          text: 'Pairing',
          bgClass: 'bg-primary/10',
          textClass: 'text-primary',
          borderClass: 'border-primary/20',
          pulseClass: 'animate-spin'
        };
      case 'disconnected':
        return {
          icon: 'BluetoothOff',
          text: 'Disconnected',
          bgClass: 'bg-error/10',
          textClass: 'text-error',
          borderClass: 'border-error/20',
          pulseClass: ''
        };
      default:
        return {
          icon: 'Bluetooth',
          text: 'Unknown',
          bgClass: 'bg-muted/10',
          textClass: 'text-muted-foreground',
          borderClass: 'border-muted/20',
          pulseClass: ''
        };
    }
  };

  const status = getStatusConfig();

  const formatLastUpdate = () => {
    const now = new Date();
    const diff = Math.floor((now - lastUpdate) / 1000);
    
    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  const getSignalBars = () => {
    const bars = Math.ceil(signalStrength / 25);
    return Array.from({ length: 4 }, (_, i) => (
      <div
        key={i}
        className={`w-1 rounded-full ${
          i < bars ? 'bg-success' : 'bg-muted'
        }`}
        style={{ height: `${(i + 1) * 4 + 8}px` }}
      />
    ));
  };

  return (
    <div className={`bg-card border rounded-lg marine-shadow-card ${status?.borderClass}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className={`w-4 h-4 rounded-full ${status?.pulseClass}`} 
               style={{ backgroundColor: `var(--color-${connectionState === 'connected' ? 'success' : connectionState === 'searching' || connectionState === 'pairing' ? 'warning' : 'error'})` }}>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Connection Status</h3>
            <p className="text-sm text-muted-foreground">Primary Device</p>
          </div>
        </div>
        
        <div className={`px-3 py-1.5 rounded-full ${status?.bgClass} border ${status?.borderClass}`}>
          <div className="flex items-center space-x-2">
            <Icon name={status?.icon} size={16} className={`${status?.textClass} ${status?.pulseClass}`} />
            <span className={`text-sm font-medium ${status?.textClass}`}>
              {status?.text}
            </span>
          </div>
        </div>
      </div>
      {/* Device Information */}
      <div className="p-4 space-y-4">
        {connectionState === 'connected' && deviceInfo && (
          <>
            {/* Device Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Device Name</label>
                  <p className="text-sm font-medium text-foreground mt-1">{deviceInfo?.name}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Device Type</label>
                  <p className="text-sm text-foreground mt-1">{deviceInfo?.type}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">MAC Address</label>
                  <p className="text-sm font-mono text-foreground mt-1">{deviceInfo?.macAddress}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Signal Strength</label>
                  <div className="flex items-center space-x-3 mt-1">
                    <div className="flex items-end space-x-1 h-6">
                      {getSignalBars()}
                    </div>
                    <span className="text-sm font-medium text-foreground">{Math.round(signalStrength)}%</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Battery Level</label>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="w-8 h-4 border border-muted rounded-sm relative">
                      <div 
                        className="h-full bg-success rounded-sm transition-all duration-300"
                        style={{ width: `${deviceInfo?.batteryLevel}%` }}
                      />
                    </div>
                    <span className="text-sm text-foreground">{deviceInfo?.batteryLevel}%</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Last Update</label>
                  <p className="text-sm font-mono text-foreground mt-1">{formatLastUpdate()}</p>
                </div>
              </div>
            </div>

            {/* Data Transfer Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Data Received</p>
                <p className="text-lg font-semibold text-foreground">{deviceInfo?.dataReceived}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-muted-foreground">Data Rate</p>
                <p className="text-lg font-semibold text-foreground">{deviceInfo?.dataRate}</p>
              </div>
            </div>
          </>
        )}

        {connectionState === 'searching' && (
          <div className="flex items-center justify-center py-8">
            <div className="text-center space-y-3">
              <Icon name="Search" size={32} className="text-warning mx-auto animate-pulse" />
              <p className="text-sm text-muted-foreground">Scanning for available devices...</p>
              <div className="flex items-center justify-center space-x-1">
                <div className="w-2 h-2 bg-warning rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-warning rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-warning rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}

        {connectionState === 'pairing' && (
          <div className="flex items-center justify-center py-8">
            <div className="text-center space-y-3">
              <Icon name="Loader2" size={32} className="text-primary mx-auto animate-spin" />
              <p className="text-sm text-muted-foreground">Establishing connection...</p>
              <p className="text-xs text-muted-foreground">Please wait while we pair with the device</p>
            </div>
          </div>
        )}

        {connectionState === 'disconnected' && (
          <div className="text-center py-8 space-y-4">
            <Icon name="BluetoothOff" size={32} className="text-error mx-auto" />
            <div>
              <p className="text-sm font-medium text-foreground">No Device Connected</p>
              <p className="text-xs text-muted-foreground mt-1">Connect a Bluetooth device to start receiving data</p>
            </div>
            <button
              onClick={onRetryConnection}
              className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg marine-transition hover:bg-primary/90 mx-auto"
            >
              <Icon name="RefreshCw" size={16} />
              <span className="text-sm font-medium">Start Scanning</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConnectionStatusCard;