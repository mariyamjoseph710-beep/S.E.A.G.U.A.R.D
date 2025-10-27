import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const ConnectionSettings = ({ settings, onSettingsChange }) => {
  const [localSettings, setLocalSettings] = useState(settings?.connection);

  const timeoutOptions = [
    { value: '5', label: '5 seconds' },
    { value: '10', label: '10 seconds' },
    { value: '15', label: '15 seconds' },
    { value: '30', label: '30 seconds' },
    { value: '60', label: '1 minute' }
  ];

  const retryOptions = [
    { value: '3', label: '3 attempts' },
    { value: '5', label: '5 attempts' },
    { value: '10', label: '10 attempts' },
    { value: 'unlimited', label: 'Unlimited' }
  ];

  const handleChange = (key, value) => {
    const updated = { ...localSettings, [key]: value };
    setLocalSettings(updated);
    onSettingsChange('connection', updated);
  };

  const pairedDevices = [
    {
      id: 'device_001',
      name: 'Marine GPS Unit Pro',
      address: '00:1B:44:11:3A:B7',
      type: 'GPS Receiver',
      lastConnected: '2025-10-22 08:30:15',
      priority: 1,
      trusted: true
    },
    {
      id: 'device_002',
      name: 'NavComm Bluetooth',
      address: '00:1A:7D:DA:71:13',
      type: 'Communication',
      lastConnected: '2025-10-21 14:22:30',
      priority: 2,
      trusted: true
    },
    {
      id: 'device_003',
      name: 'Depth Sounder BT',
      address: '00:15:83:3D:0A:57',
      type: 'Depth Sensor',
      lastConnected: '2025-10-20 09:15:45',
      priority: 3,
      trusted: false
    }
  ];

  const handleDevicePriority = (deviceId, direction) => {
    // Mock function for demo - would update device priority
    console.log(`Moving device ${deviceId} ${direction}`);
  };

  const handleRemoveDevice = (deviceId) => {
    // Mock function for demo - would remove paired device
    console.log(`Removing device ${deviceId}`);
  };

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      <div className="flex items-center space-x-3 p-4 border-b border-border">
        <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="Bluetooth" size={18} className="text-accent" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Connection Settings</h3>
          <p className="text-sm text-muted-foreground">Manage Bluetooth connectivity and device preferences</p>
        </div>
      </div>
      <div className="p-4 space-y-6">
        {/* Auto-Reconnect Settings */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Auto-Reconnect Behavior</h4>
          
          <Checkbox
            label="Enable auto-reconnect"
            description="Automatically reconnect to known devices when available"
            checked={localSettings?.autoReconnect}
            onChange={(e) => handleChange('autoReconnect', e?.target?.checked)}
          />

          <Select
            label="Connection Timeout"
            description="How long to wait before timing out connection attempts"
            options={timeoutOptions}
            value={localSettings?.timeout}
            onChange={(value) => handleChange('timeout', value)}
          />

          <Select
            label="Retry Attempts"
            description="Number of times to retry failed connections"
            options={retryOptions}
            value={localSettings?.retryAttempts}
            onChange={(value) => handleChange('retryAttempts', value)}
          />

          <Input
            label="Retry Interval (seconds)"
            type="number"
            description="Wait time between connection retry attempts"
            value={localSettings?.retryInterval}
            onChange={(e) => handleChange('retryInterval', e?.target?.value)}
            min="1"
            max="300"
            step="1"
          />
        </div>

        {/* Device Priority List */}
        <div className="space-y-4 pt-2 border-t border-border">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">Device Priority List</h4>
            <Button variant="outline" size="sm" iconName="Search">
              Scan Devices
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">Devices are connected in priority order. Drag to reorder or use arrow buttons.</p>
          
          <div className="space-y-2">
            {pairedDevices?.map((device, index) => (
              <div key={device?.id} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg border border-border">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded">
                    #{device?.priority}
                  </span>
                  <div className={`w-3 h-3 rounded-full ${device?.trusted ? 'bg-success' : 'bg-warning'}`}></div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <Icon name="Bluetooth" size={16} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">{device?.name}</span>
                    {device?.trusted && (
                      <Icon name="Shield" size={14} className="text-success" />
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground space-y-1">
                    <p>Address: {device?.address}</p>
                    <p>Type: {device?.type} • Last: {device?.lastConnected}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDevicePriority(device?.id, 'up')}
                    disabled={index === 0}
                  >
                    <Icon name="ChevronUp" size={16} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDevicePriority(device?.id, 'down')}
                    disabled={index === pairedDevices?.length - 1}
                  >
                    <Icon name="ChevronDown" size={16} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveDevice(device?.id)}
                  >
                    <Icon name="Trash2" size={16} className="text-error" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advanced Connection Options */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Advanced Options</h4>
          
          <Checkbox
            label="Allow multiple connections"
            description="Connect to multiple Bluetooth devices simultaneously"
            checked={localSettings?.multipleConnections}
            onChange={(e) => handleChange('multipleConnections', e?.target?.checked)}
          />

          <Checkbox
            label="Background scanning"
            description="Continue scanning for devices when app is in background"
            checked={localSettings?.backgroundScanning}
            onChange={(e) => handleChange('backgroundScanning', e?.target?.checked)}
          />

          <Checkbox
            label="Low energy mode"
            description="Use Bluetooth Low Energy for better battery life"
            checked={localSettings?.lowEnergyMode}
            onChange={(e) => handleChange('lowEnergyMode', e?.target?.checked)}
          />

          <Checkbox
            label="Connection notifications"
            description="Show notifications when devices connect or disconnect"
            checked={localSettings?.connectionNotifications}
            onChange={(e) => handleChange('connectionNotifications', e?.target?.checked)}
          />
        </div>

        {/* Connection Status */}
        <div className="bg-muted/50 rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Active Connections:</span>
            <span className="text-foreground font-medium">1 device</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Signal Strength:</span>
            <span className="text-foreground font-medium">85% (Strong)</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Data Rate:</span>
            <span className="text-foreground font-medium">2.1 Mbps</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConnectionSettings;