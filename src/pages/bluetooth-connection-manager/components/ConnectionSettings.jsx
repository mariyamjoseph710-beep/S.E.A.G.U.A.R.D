import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const ConnectionSettings = ({ settings, onUpdateSettings }) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [hasChanges, setHasChanges] = useState(false);

  const handleSettingChange = (key, value) => {
    const newSettings = { ...localSettings, [key]: value };
    setLocalSettings(newSettings);
    setHasChanges(JSON.stringify(newSettings) !== JSON.stringify(settings));
  };

  const handleSave = () => {
    onUpdateSettings(localSettings);
    setHasChanges(false);
  };

  const handleReset = () => {
    setLocalSettings(settings);
    setHasChanges(false);
  };

  const pollingIntervalOptions = [
    { value: 1000, label: '1 second (High frequency)' },
    { value: 2000, label: '2 seconds (Recommended)' },
    { value: 5000, label: '5 seconds (Standard)' },
    { value: 10000, label: '10 seconds (Low frequency)' },
    { value: 30000, label: '30 seconds (Battery saving)' }
  ];

  const timeoutOptions = [
    { value: 5000, label: '5 seconds' },
    { value: 10000, label: '10 seconds (Recommended)' },
    { value: 15000, label: '15 seconds' },
    { value: 30000, label: '30 seconds' },
    { value: 60000, label: '1 minute' }
  ];

  const retryOptions = [
    { value: 1, label: '1 attempt' },
    { value: 3, label: '3 attempts (Recommended)' },
    { value: 5, label: '5 attempts' },
    { value: 10, label: '10 attempts' },
    { value: -1, label: 'Unlimited' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Connection Settings</h3>
          <p className="text-sm text-muted-foreground">Configure Bluetooth connection preferences</p>
        </div>
        
        {hasChanges && (
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" onClick={handleReset}>
              Reset
            </Button>
            <Button variant="default" size="sm" onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        )}
      </div>
      {/* Settings Content */}
      <div className="p-4 space-y-6">
        {/* Auto Connection Settings */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={18} className="text-primary" />
            <h4 className="text-sm font-semibold text-foreground">Auto Connection</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
            <Checkbox
              label="Auto-reconnect on startup"
              description="Automatically connect to last paired device"
              checked={localSettings?.autoReconnect}
              onChange={(e) => handleSettingChange('autoReconnect', e?.target?.checked)}
            />
            
            <Checkbox
              label="Auto-discover devices"
              description="Continuously scan for new devices"
              checked={localSettings?.autoDiscover}
              onChange={(e) => handleSettingChange('autoDiscover', e?.target?.checked)}
            />
            
            <Checkbox
              label="Remember paired devices"
              description="Save device information for quick reconnection"
              checked={localSettings?.rememberDevices}
              onChange={(e) => handleSettingChange('rememberDevices', e?.target?.checked)}
            />
            
            <Checkbox
              label="Priority connection"
              description="Connect to preferred device first"
              checked={localSettings?.priorityConnection}
              onChange={(e) => handleSettingChange('priorityConnection', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Data Transfer Settings */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Icon name="Database" size={18} className="text-secondary" />
            <h4 className="text-sm font-semibold text-foreground">Data Transfer</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
            <Select
              label="Data Polling Interval"
              description="How often to request data from device"
              options={pollingIntervalOptions}
              value={localSettings?.pollingInterval}
              onChange={(value) => handleSettingChange('pollingInterval', value)}
            />
            
            <Input
              label="Buffer Size (KB)"
              type="number"
              description="Data buffer size for smooth streaming"
              value={localSettings?.bufferSize}
              onChange={(e) => handleSettingChange('bufferSize', parseInt(e?.target?.value))}
              min={1}
              max={1024}
            />
            
            <Checkbox
              label="Data compression"
              description="Compress data to reduce bandwidth usage"
              checked={localSettings?.dataCompression}
              onChange={(e) => handleSettingChange('dataCompression', e?.target?.checked)}
              className="md:col-span-2"
            />
          </div>
        </div>

        {/* Connection Reliability */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={18} className="text-accent" />
            <h4 className="text-sm font-semibold text-foreground">Connection Reliability</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
            <Select
              label="Connection Timeout"
              description="Maximum time to wait for connection"
              options={timeoutOptions}
              value={localSettings?.connectionTimeout}
              onChange={(value) => handleSettingChange('connectionTimeout', value)}
            />
            
            <Select
              label="Retry Attempts"
              description="Number of reconnection attempts"
              options={retryOptions}
              value={localSettings?.retryAttempts}
              onChange={(value) => handleSettingChange('retryAttempts', value)}
            />
            
            <Input
              label="Retry Delay (seconds)"
              type="number"
              description="Wait time between retry attempts"
              value={localSettings?.retryDelay / 1000}
              onChange={(e) => handleSettingChange('retryDelay', parseInt(e?.target?.value) * 1000)}
              min={1}
              max={60}
            />
            
            <Input
              label="Keep-alive Interval (seconds)"
              type="number"
              description="Heartbeat signal frequency"
              value={localSettings?.keepAliveInterval / 1000}
              onChange={(e) => handleSettingChange('keepAliveInterval', parseInt(e?.target?.value) * 1000)}
              min={5}
              max={300}
            />
          </div>
        </div>

        {/* Security Settings */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Icon name="Lock" size={18} className="text-error" />
            <h4 className="text-sm font-semibold text-foreground">Security</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
            <Checkbox
              label="Require authentication"
              description="Require PIN or passkey for pairing"
              checked={localSettings?.requireAuth}
              onChange={(e) => handleSettingChange('requireAuth', e?.target?.checked)}
            />
            
            <Checkbox
              label="Encrypt data transmission"
              description="Enable encryption for sensitive data"
              checked={localSettings?.encryptData}
              onChange={(e) => handleSettingChange('encryptData', e?.target?.checked)}
            />
            
            <Checkbox
              label="Verify device identity"
              description="Check device certificates before connecting"
              checked={localSettings?.verifyIdentity}
              onChange={(e) => handleSettingChange('verifyIdentity', e?.target?.checked)}
            />
            
            <Checkbox
              label="Log connection attempts"
              description="Keep security logs for audit purposes"
              checked={localSettings?.logConnections}
              onChange={(e) => handleSettingChange('logConnections', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Advanced Settings */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Icon name="Settings2" size={18} className="text-muted-foreground" />
            <h4 className="text-sm font-semibold text-foreground">Advanced</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-6">
            <Checkbox
              label="Debug mode"
              description="Enable detailed connection logging"
              checked={localSettings?.debugMode}
              onChange={(e) => handleSettingChange('debugMode', e?.target?.checked)}
            />
            
            <Checkbox
              label="Low power mode"
              description="Optimize for battery-powered devices"
              checked={localSettings?.lowPowerMode}
              onChange={(e) => handleSettingChange('lowPowerMode', e?.target?.checked)}
            />
          </div>
        </div>

        {/* Action Buttons */}
        {hasChanges && (
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-border">
            <Button variant="outline" onClick={handleReset}>
              <Icon name="RotateCcw" size={16} className="mr-2" />
              Reset to Defaults
            </Button>
            <Button variant="default" onClick={handleSave}>
              <Icon name="Save" size={16} className="mr-2" />
              Save Settings
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConnectionSettings;