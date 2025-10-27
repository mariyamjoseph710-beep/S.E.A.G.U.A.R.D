import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AvailableDevicesList = ({ devices, onConnectDevice, isScanning, onStartScan }) => {
  const [connectingDeviceId, setConnectingDeviceId] = useState(null);

  const handleConnect = async (device) => {
    setConnectingDeviceId(device?.id);
    try {
      await onConnectDevice(device);
    } finally {
      setConnectingDeviceId(null);
    }
  };

  const getDeviceIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'gps':
        return 'Navigation';
      case 'marine radio':
        return 'Radio';
      case 'depth sounder':
        return 'Waves';
      case 'wind sensor':
        return 'Wind';
      default:
        return 'Bluetooth';
    }
  };

  const getSignalBars = (strength) => {
    const bars = Math.ceil(strength / 25);
    return Array.from({ length: 4 }, (_, i) => (
      <div
        key={i}
        className={`w-1 rounded-full ${
          i < bars ? 'bg-success' : 'bg-muted'
        }`}
        style={{ height: `${(i + 1) * 3 + 6}px` }}
      />
    ));
  };

  const getDistanceColor = (distance) => {
    if (distance <= 5) return 'text-success';
    if (distance <= 15) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Available Devices</h3>
          <p className="text-sm text-muted-foreground">
            {devices?.length} device{devices?.length !== 1 ? 's' : ''} found
          </p>
        </div>
        
        <Button
          variant={isScanning ? "outline" : "default"}
          onClick={onStartScan}
          disabled={isScanning}
          iconName={isScanning ? "Loader2" : "Search"}
          iconPosition="left"
          className={isScanning ? "animate-pulse" : ""}
        >
          {isScanning ? "Scanning..." : "Scan Devices"}
        </Button>
      </div>
      {/* Device List */}
      <div className="p-4">
        {devices?.length === 0 ? (
          <div className="text-center py-8 space-y-3">
            <Icon name="Bluetooth" size={32} className="text-muted-foreground mx-auto" />
            <div>
              <p className="text-sm font-medium text-foreground">No Devices Found</p>
              <p className="text-xs text-muted-foreground mt-1">
                Make sure your devices are in pairing mode and try scanning again
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {devices?.map((device) => (
              <div
                key={device?.id}
                className="flex items-center justify-between p-4 bg-muted/30 border border-muted rounded-lg marine-transition hover:bg-muted/50"
              >
                {/* Device Info */}
                <div className="flex items-center space-x-4 flex-1">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name={getDeviceIcon(device?.type)} size={20} className="text-primary" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-medium text-foreground truncate">{device?.name}</h4>
                      {device?.isPaired && (
                        <span className="px-2 py-0.5 bg-success/10 text-success text-xs rounded-full border border-success/20">
                          Paired
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{device?.type}</p>
                    <div className="flex items-center space-x-4 mt-1">
                      <div className="flex items-center space-x-1">
                        <span className="text-xs text-muted-foreground">Signal:</span>
                        <div className="flex items-end space-x-0.5 h-3">
                          {getSignalBars(device?.signalStrength)}
                        </div>
                        <span className="text-xs text-muted-foreground">{device?.signalStrength}%</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="MapPin" size={12} className="text-muted-foreground" />
                        <span className={`text-xs ${getDistanceColor(device?.distance)}`}>
                          {device?.distance}m
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Connection Actions */}
                <div className="flex items-center space-x-2">
                  {device?.batteryLevel && (
                    <div className="flex items-center space-x-1">
                      <Icon name="Battery" size={14} className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{device?.batteryLevel}%</span>
                    </div>
                  )}
                  
                  <Button
                    variant={device?.isPaired ? "outline" : "default"}
                    size="sm"
                    onClick={() => handleConnect(device)}
                    disabled={connectingDeviceId === device?.id}
                    loading={connectingDeviceId === device?.id}
                    iconName={device?.isPaired ? "Link" : "Plus"}
                    iconPosition="left"
                  >
                    {device?.isPaired ? "Connect" : "Pair"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Scanning Indicator */}
        {isScanning && devices?.length === 0 && (
          <div className="flex items-center justify-center py-6">
            <div className="text-center space-y-3">
              <div className="flex items-center justify-center space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
              <p className="text-sm text-muted-foreground">Searching for nearby devices...</p>
            </div>
          </div>
        )}

        {/* Help Text */}
        <div className="mt-4 p-3 bg-muted/20 rounded-lg border border-muted/40">
          <div className="flex items-start space-x-2">
            <Icon name="Info" size={16} className="text-primary mt-0.5" />
            <div>
              <p className="text-xs font-medium text-foreground">Connection Tips</p>
              <ul className="text-xs text-muted-foreground mt-1 space-y-0.5">
                <li>• Ensure devices are within 30 meters range</li>
                <li>• Enable Bluetooth and pairing mode on target device</li>
                <li>• Check device compatibility with marine protocols</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailableDevicesList;