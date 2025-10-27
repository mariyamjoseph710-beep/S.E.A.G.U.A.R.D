import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const StatusPanel = ({ connectionStatus, onConnectionRetry }) => {
  const [gpsAccuracy, setGpsAccuracy] = useState(3.2);
  const [batteryLevel, setBatteryLevel] = useState(78);
  const [signalStrength, setSignalStrength] = useState(85);
  const [deviceTemp, setDeviceTemp] = useState(42);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Simulate real-time status updates when connected
  useEffect(() => {
    if (connectionStatus === 'connected') {
      const interval = setInterval(() => {
        setGpsAccuracy(prev => Math.max(1, prev + (Math.random() - 0.5) * 0.5));
        setBatteryLevel(prev => Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 2)));
        setSignalStrength(prev => Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 10)));
        setDeviceTemp(prev => Math.max(20, Math.min(60, prev + (Math.random() - 0.5) * 2)));
        setLastUpdate(new Date());
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [connectionStatus]);

  const getConnectionStatusConfig = () => {
    switch (connectionStatus) {
      case 'connected':
        return {
          color: 'success',
          icon: 'Bluetooth',
          text: 'Connected',
          bgClass: 'bg-success/10',
          textClass: 'text-success'
        };
      case 'searching':
        return {
          color: 'warning',
          icon: 'Search',
          text: 'Searching',
          bgClass: 'bg-warning/10',
          textClass: 'text-warning'
        };
      default:
        return {
          color: 'error',
          icon: 'BluetoothOff',
          text: 'Disconnected',
          bgClass: 'bg-error/10',
          textClass: 'text-error'
        };
    }
  };

  const getBatteryIcon = () => {
    if (batteryLevel > 75) return 'Battery';
    if (batteryLevel > 50) return 'Battery';
    if (batteryLevel > 25) return 'Battery';
    return 'BatteryLow';
  };

  const getSignalIcon = () => {
    if (signalStrength > 75) return 'Signal';
    if (signalStrength > 50) return 'Signal';
    if (signalStrength > 25) return 'Signal';
    return 'SignalLow';
  };

  const status = getConnectionStatusConfig();

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      <div className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">System Status</h2>
          <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full ${status?.bgClass}`}>
            <div className={`w-2 h-2 rounded-full ${connectionStatus === 'connected' ? 'marine-pulse' : ''}`}
                 style={{ backgroundColor: `var(--color-${status?.color})` }} />
            <span className={`text-sm font-medium ${status?.textClass}`}>{status?.text}</span>
          </div>
        </div>

        {/* Status Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* GPS Accuracy */}
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <Icon name="Crosshair" size={16} className="text-muted-foreground" />
              <span className={`text-xs font-medium ${
                gpsAccuracy <= 5 ? 'text-success' : gpsAccuracy <= 10 ? 'text-warning' : 'text-error'
              }`}>
                {connectionStatus === 'connected' ? `±${gpsAccuracy?.toFixed(1)}m` : '--'}
              </span>
            </div>
            <div className="text-xs text-muted-foreground">GPS Accuracy</div>
          </div>

          {/* Battery Level */}
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <Icon name={getBatteryIcon()} size={16} className={
                batteryLevel > 25 ? 'text-muted-foreground' : 'text-error'
              } />
              <span className={`text-xs font-medium ${
                batteryLevel > 50 ? 'text-success' : batteryLevel > 25 ? 'text-warning' : 'text-error'
              }`}>
                {connectionStatus === 'connected' ? `${batteryLevel}%` : '--'}
              </span>
            </div>
            <div className="text-xs text-muted-foreground">Battery</div>
          </div>

          {/* Signal Strength */}
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <Icon name={getSignalIcon()} size={16} className="text-muted-foreground" />
              <span className={`text-xs font-medium ${
                signalStrength > 50 ? 'text-success' : signalStrength > 25 ? 'text-warning' : 'text-error'
              }`}>
                {connectionStatus === 'connected' ? `${signalStrength}%` : '--'}
              </span>
            </div>
            <div className="text-xs text-muted-foreground">Signal</div>
          </div>

          {/* Device Temperature */}
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <Icon name="Thermometer" size={16} className="text-muted-foreground" />
              <span className={`text-xs font-medium ${
                deviceTemp <= 50 ? 'text-success' : deviceTemp <= 55 ? 'text-warning' : 'text-error'
              }`}>
                {connectionStatus === 'connected' ? `${deviceTemp}°C` : '--'}
              </span>
            </div>
            <div className="text-xs text-muted-foreground">Temperature</div>
          </div>
        </div>

        {/* Connection Details */}
        {connectionStatus === 'connected' && (
          <div className="mt-4 p-3 bg-success/5 border border-success/20 rounded-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Icon name="CheckCircle" size={16} className="text-success" />
                <span className="text-sm font-medium text-success">Marine GPS Unit Connected</span>
              </div>
              <span className="text-xs text-muted-foreground font-mono">
                {lastUpdate?.toLocaleTimeString()}
              </span>
            </div>
          </div>
        )}

        {/* Disconnected State */}
        {connectionStatus === 'disconnected' && (
          <div className="mt-4 p-3 bg-error/5 border border-error/20 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Icon name="AlertCircle" size={16} className="text-error" />
                <span className="text-sm font-medium text-error">Device Not Connected</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={onConnectionRetry}
                className="flex items-center space-x-1 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg marine-transition hover:bg-primary/90 text-xs"
              >
                <Icon name="RefreshCw" size={12} />
                <span>Retry</span>
              </button>
              <button
                onClick={() => window.location.href = '/bluetooth-connection-manager'}
                className="flex items-center space-x-1 px-3 py-1.5 bg-muted text-muted-foreground rounded-lg marine-transition hover:bg-muted/80 text-xs"
              >
                <Icon name="Settings" size={12} />
                <span>Settings</span>
              </button>
            </div>
          </div>
        )}

        {/* Searching State */}
        {connectionStatus === 'searching' && (
          <div className="mt-4 p-3 bg-warning/5 border border-warning/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <Icon name="Loader2" size={16} className="text-warning animate-spin" />
              <span className="text-sm font-medium text-warning">Scanning for devices...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatusPanel;