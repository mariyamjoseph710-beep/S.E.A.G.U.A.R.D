import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const TrackingPreferences = ({ settings, onSettingsChange }) => {
  const [localSettings, setLocalSettings] = useState(settings?.tracking);

  const updateIntervalOptions = [
    { value: '1', label: '1 second (High precision)' },
    { value: '5', label: '5 seconds (Balanced)' },
    { value: '10', label: '10 seconds (Standard)' },
    { value: '30', label: '30 seconds (Battery saver)' },
    { value: '60', label: '1 minute (Low frequency)' }
  ];

  const accuracyOptions = [
    { value: 'high', label: 'High (±3 meters)' },
    { value: 'medium', label: 'Medium (±10 meters)' },
    { value: 'low', label: 'Low (±50 meters)' }
  ];

  const retentionOptions = [
    { value: '7', label: '7 days' },
    { value: '30', label: '30 days' },
    { value: '90', label: '90 days' },
    { value: '365', label: '1 year' },
    { value: 'unlimited', label: 'Unlimited' }
  ];

  const handleChange = (key, value) => {
    const updated = { ...localSettings, [key]: value };
    setLocalSettings(updated);
    onSettingsChange('tracking', updated);
  };

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      <div className="flex items-center space-x-3 p-4 border-b border-border">
        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="MapPin" size={18} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Tracking Preferences</h3>
          <p className="text-sm text-muted-foreground">Configure location tracking and data collection settings</p>
        </div>
      </div>
      <div className="p-4 space-y-6">
        {/* Update Interval */}
        <div className="space-y-3">
          <Select
            label="Location Update Interval"
            description="How frequently to update vessel position"
            options={updateIntervalOptions}
            value={localSettings?.updateInterval}
            onChange={(value) => handleChange('updateInterval', value)}
          />
        </div>

        {/* GPS Accuracy */}
        <div className="space-y-3">
          <Select
            label="GPS Accuracy Threshold"
            description="Minimum accuracy required for position updates"
            options={accuracyOptions}
            value={localSettings?.accuracy}
            onChange={(value) => handleChange('accuracy', value)}
          />
        </div>

        {/* Data Retention */}
        <div className="space-y-3">
          <Select
            label="Data Retention Period"
            description="How long to keep tracking history"
            options={retentionOptions}
            value={localSettings?.retention}
            onChange={(value) => handleChange('retention', value)}
          />
        </div>

        {/* Speed Threshold */}
        <div className="space-y-3">
          <Input
            label="Speed Threshold (knots)"
            type="number"
            description="Minimum speed to record as movement"
            value={localSettings?.speedThreshold}
            onChange={(e) => handleChange('speedThreshold', e?.target?.value)}
            min="0"
            max="100"
            step="0.1"
          />
        </div>

        {/* Advanced Options */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Advanced Options</h4>
          
          <Checkbox
            label="Auto-start tracking on connection"
            description="Begin tracking immediately when Bluetooth connects"
            checked={localSettings?.autoStart}
            onChange={(e) => handleChange('autoStart', e?.target?.checked)}
          />

          <Checkbox
            label="Track when stationary"
            description="Continue recording position even when not moving"
            checked={localSettings?.trackStationary}
            onChange={(e) => handleChange('trackStationary', e?.target?.checked)}
          />

          <Checkbox
            label="High accuracy mode"
            description="Use maximum GPS precision (increases battery usage)"
            checked={localSettings?.highAccuracy}
            onChange={(e) => handleChange('highAccuracy', e?.target?.checked)}
          />

          <Checkbox
            label="Background tracking"
            description="Continue tracking when app is in background"
            checked={localSettings?.backgroundTracking}
            onChange={(e) => handleChange('backgroundTracking', e?.target?.checked)}
          />
        </div>

        {/* Current Status */}
        <div className="bg-muted/50 rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Current Accuracy:</span>
            <span className="text-foreground font-medium">±5.2 meters</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Last Update:</span>
            <span className="text-foreground font-medium">2 seconds ago</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Storage Used:</span>
            <span className="text-foreground font-medium">2.4 MB</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackingPreferences;