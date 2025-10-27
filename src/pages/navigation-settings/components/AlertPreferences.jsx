import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const AlertPreferences = ({ settings, onSettingsChange }) => {
  const [localSettings, setLocalSettings] = useState(settings?.alerts);

  const soundOptions = [
    { value: 'beep', label: 'Standard Beep' },
    { value: 'horn', label: 'Air Horn' },
    { value: 'bell', label: 'Ship Bell' },
    { value: 'siren', label: 'Emergency Siren' },
    { value: 'custom', label: 'Custom Sound' }
  ];

  const priorityOptions = [
    { value: 'low', label: 'Low Priority' },
    { value: 'medium', label: 'Medium Priority' },
    { value: 'high', label: 'High Priority' },
    { value: 'critical', label: 'Critical Alert' }
  ];

  const handleChange = (key, value) => {
    const updated = { ...localSettings, [key]: value };
    setLocalSettings(updated);
    onSettingsChange('alerts', updated);
  };

  const alertTypes = [
    {
      key: 'geofence',
      label: 'Geofence Violations',
      description: 'Alert when vessel enters or exits defined boundaries',
      icon: 'MapPin',
      color: 'text-warning'
    },
    {
      key: 'speed',
      label: 'Speed Alerts',
      description: 'Notify when exceeding speed limits or unusual speeds',
      icon: 'Gauge',
      color: 'text-error'
    },
    {
      key: 'depth',
      label: 'Shallow Water Warning',
      description: 'Alert when approaching shallow or dangerous waters',
      icon: 'Waves',
      color: 'text-error'
    },
    {
      key: 'weather',
      label: 'Weather Warnings',
      description: 'Severe weather and marine condition alerts',
      icon: 'Cloud',
      color: 'text-warning'
    },
    {
      key: 'collision',
      label: 'Collision Risk',
      description: 'Warning when other vessels are too close',
      icon: 'AlertTriangle',
      color: 'text-error'
    },
    {
      key: 'anchor',
      label: 'Anchor Drag Alert',
      description: 'Notify if vessel drifts from anchored position',
      icon: 'Anchor',
      color: 'text-warning'
    },
    {
      key: 'battery',
      label: 'Low Battery Warning',
      description: 'Alert when device battery is running low',
      icon: 'Battery',
      color: 'text-warning'
    },
    {
      key: 'connection',
      label: 'Connection Loss',
      description: 'Notify when Bluetooth connection is lost',
      icon: 'BluetoothOff',
      color: 'text-error'
    }
  ];

  const geofenceZones = [
    {
      id: 'zone_001',
      name: 'Harbor Safety Zone',
      type: 'Restricted Area',
      radius: '500m',
      active: true
    },
    {
      id: 'zone_002',
      name: 'Fishing Grounds',
      type: 'Allowed Area',
      radius: '2km',
      active: true
    },
    {
      id: 'zone_003',
      name: 'Shallow Water Zone',
      type: 'Warning Area',
      radius: '1km',
      active: false
    }
  ];

  const handleTestAlert = (alertType) => {
    // Mock function for testing alerts
    console.log(`Testing ${alertType} alert`);
  };

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      <div className="flex items-center space-x-3 p-4 border-b border-border">
        <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
          <Icon name="Bell" size={18} className="text-warning" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Alert Preferences</h3>
          <p className="text-sm text-muted-foreground">Configure notifications and warning systems</p>
        </div>
      </div>
      <div className="p-4 space-y-6">
        {/* Global Alert Settings */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Global Settings</h4>
          
          <Checkbox
            label="Enable all alerts"
            description="Master switch for all notification types"
            checked={localSettings?.enabled}
            onChange={(e) => handleChange('enabled', e?.target?.checked)}
          />

          <Select
            label="Default Alert Sound"
            description="Sound to play for most alert types"
            options={soundOptions}
            value={localSettings?.defaultSound}
            onChange={(value) => handleChange('defaultSound', value)}
          />

          <Input
            label="Alert Volume (%)"
            type="number"
            description="Volume level for alert sounds"
            value={localSettings?.volume}
            onChange={(e) => handleChange('volume', e?.target?.value)}
            min="0"
            max="100"
            step="5"
          />

          <Checkbox
            label="Vibrate on alerts"
            description="Use device vibration for notifications"
            checked={localSettings?.vibrate}
            onChange={(e) => handleChange('vibrate', e?.target?.checked)}
          />
        </div>

        {/* Alert Types Configuration */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Alert Types</h4>
          
          <div className="space-y-3">
            {alertTypes?.map((alert) => (
              <div key={alert?.key} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg border border-border">
                <div className="flex-shrink-0 w-8 h-8 bg-muted rounded-lg flex items-center justify-center">
                  <Icon name={alert?.icon} size={16} className={alert?.color} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <Checkbox
                      label={alert?.label}
                      checked={localSettings?.types?.[alert?.key]?.enabled || false}
                      onChange={(e) => handleChange('types', {
                        ...localSettings?.types,
                        [alert?.key]: {
                          ...localSettings?.types?.[alert?.key],
                          enabled: e?.target?.checked
                        }
                      })}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground ml-6">{alert?.description}</p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Select
                    options={priorityOptions}
                    value={localSettings?.types?.[alert?.key]?.priority || 'medium'}
                    onChange={(value) => handleChange('types', {
                      ...localSettings?.types,
                      [alert?.key]: {
                        ...localSettings?.types?.[alert?.key],
                        priority: value
                      }
                    })}
                    className="w-32"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleTestAlert(alert?.key)}
                  >
                    Test
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geofencing Configuration */}
        <div className="space-y-4 pt-2 border-t border-border">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">Geofence Zones</h4>
            <Button variant="outline" size="sm" iconName="Plus">
              Add Zone
            </Button>
          </div>
          
          <div className="space-y-2">
            {geofenceZones?.map((zone) => (
              <div key={zone?.id} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg border border-border">
                <div className={`w-3 h-3 rounded-full ${zone?.active ? 'bg-success' : 'bg-muted-foreground'}`}></div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-foreground">{zone?.name}</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground">
                      {zone?.type}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">Radius: {zone?.radius}</p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox
                    checked={zone?.active}
                    onChange={() => {}}
                  />
                  <Button variant="ghost" size="icon">
                    <Icon name="Settings" size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Settings */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Emergency Broadcasting</h4>
          
          <Checkbox
            label="Enable emergency broadcast"
            description="Automatically broadcast location during emergencies"
            checked={localSettings?.emergencyBroadcast}
            onChange={(e) => handleChange('emergencyBroadcast', e?.target?.checked)}
          />

          <Input
            label="Emergency Contact"
            type="tel"
            description="Phone number to contact in emergencies"
            value={localSettings?.emergencyContact}
            onChange={(e) => handleChange('emergencyContact', e?.target?.value)}
            placeholder="+1 (555) 123-4567"
          />

          <Input
            label="Vessel Call Sign"
            type="text"
            description="Radio call sign for emergency communications"
            value={localSettings?.callSign}
            onChange={(e) => handleChange('callSign', e?.target?.value)}
            placeholder="WX1ABC"
          />
        </div>

        {/* Alert History */}
        <div className="bg-muted/50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Recent Alerts</span>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Speed Alert</span>
              <span className="text-foreground">2 hours ago</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Weather Warning</span>
              <span className="text-foreground">1 day ago</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Connection Lost</span>
              <span className="text-foreground">2 days ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertPreferences;