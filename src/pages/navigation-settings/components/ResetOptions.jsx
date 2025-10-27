import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ResetOptions = ({ onResetSettings }) => {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [resetType, setResetType] = useState('');
  const [selectedSections, setSelectedSections] = useState({});

  const resetOptions = [
    {
      key: 'factory',
      label: 'Factory Reset',
      description: 'Reset all settings to factory defaults',
      icon: 'RotateCcw',
      color: 'text-error',
      bgColor: 'bg-error/10'
    },
    {
      key: 'tracking',
      label: 'Reset Tracking Settings',
      description: 'Reset only tracking and GPS preferences',
      icon: 'MapPin',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      key: 'display',
      label: 'Reset Display Settings',
      description: 'Reset map display and unit preferences',
      icon: 'Monitor',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      key: 'connection',
      label: 'Reset Connection Settings',
      description: 'Reset Bluetooth and device preferences',
      icon: 'Bluetooth',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      key: 'alerts',
      label: 'Reset Alert Settings',
      description: 'Reset all notification and alert preferences',
      icon: 'Bell',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    }
  ];

  const settingSections = [
    {
      key: 'tracking',
      label: 'Tracking Preferences',
      description: 'Location update intervals, GPS accuracy, data retention'
    },
    {
      key: 'mapDisplay',
      label: 'Map Display Options',
      description: 'Map layers, zoom levels, marker styles'
    },
    {
      key: 'connection',
      label: 'Connection Settings',
      description: 'Bluetooth devices, auto-reconnect, timeouts'
    },
    {
      key: 'alerts',
      label: 'Alert Preferences',
      description: 'Notifications, geofencing, emergency settings'
    },
    {
      key: 'displayUnits',
      label: 'Display Units',
      description: 'Measurement units, coordinate formats, time display'
    },
    {
      key: 'export',
      label: 'Export Settings',
      description: 'File formats, backup preferences, sharing options'
    }
  ];

  const handleResetClick = (type) => {
    setResetType(type);
    setShowConfirmDialog(true);
  };

  const handleConfirmReset = () => {
    if (resetType === 'selective') {
      onResetSettings('selective', selectedSections);
    } else {
      onResetSettings(resetType);
    }
    setShowConfirmDialog(false);
    setResetType('');
    setSelectedSections({});
  };

  const handleCancelReset = () => {
    setShowConfirmDialog(false);
    setResetType('');
    setSelectedSections({});
  };

  const handleSectionToggle = (sectionKey, checked) => {
    setSelectedSections(prev => ({
      ...prev,
      [sectionKey]: checked
    }));
  };

  const getResetOptionDetails = (type) => {
    return resetOptions?.find(option => option?.key === type);
  };

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      <div className="flex items-center space-x-3 p-4 border-b border-border">
        <div className="w-8 h-8 bg-error/10 rounded-lg flex items-center justify-center">
          <Icon name="RotateCcw" size={18} className="text-error" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Reset Options</h3>
          <p className="text-sm text-muted-foreground">Restore settings to default values</p>
        </div>
      </div>
      <div className="p-4 space-y-6">
        {/* Quick Reset Options */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Quick Reset Options</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {resetOptions?.map((option) => (
              <div key={option?.key} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg border border-border">
                <div className={`w-8 h-8 ${option?.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon name={option?.icon} size={16} className={option?.color} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h5 className="text-sm font-medium text-foreground">{option?.label}</h5>
                  <p className="text-xs text-muted-foreground">{option?.description}</p>
                </div>
                
                <Button
                  variant={option?.key === 'factory' ? 'destructive' : 'outline'}
                  size="sm"
                  onClick={() => handleResetClick(option?.key)}
                >
                  Reset
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Selective Reset */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Selective Reset</h4>
          <p className="text-xs text-muted-foreground">Choose specific setting sections to reset</p>
          
          <div className="space-y-3">
            {settingSections?.map((section) => (
              <div key={section?.key} className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
                <div className="flex-1 min-w-0">
                  <Checkbox
                    label={section?.label}
                    description={section?.description}
                    checked={selectedSections?.[section?.key] || false}
                    onChange={(e) => handleSectionToggle(section?.key, e?.target?.checked)}
                  />
                </div>
              </div>
            ))}
          </div>
          
          <Button
            variant="outline"
            onClick={() => handleResetClick('selective')}
            disabled={Object.keys(selectedSections)?.length === 0 || !Object.values(selectedSections)?.some(Boolean)}
            iconName="Settings"
          >
            Reset Selected Sections
          </Button>
        </div>

        {/* Backup Current Settings */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Backup & Restore</h4>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              iconName="Download"
              className="flex-1"
            >
              Backup Current Settings
            </Button>
            
            <Button
              variant="outline"
              iconName="Upload"
              className="flex-1"
            >
              Restore from Backup
            </Button>
          </div>
        </div>

        {/* Warning Notice */}
        <div className="bg-warning/5 border border-warning/20 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Icon name="AlertTriangle" size={20} className="text-warning flex-shrink-0 mt-0.5" />
            <div>
              <h5 className="text-sm font-medium text-warning mb-1">Important Notice</h5>
              <p className="text-xs text-warning/80">
                Resetting settings will permanently remove your current configuration. 
                Consider backing up your settings before performing a reset. 
                Factory reset will also remove all paired Bluetooth devices and tracking history.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg marine-shadow-modal max-w-md w-full">
            <div className="p-4 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-error/10 rounded-lg flex items-center justify-center">
                  <Icon name="AlertTriangle" size={18} className="text-error" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Confirm Reset</h3>
                  <p className="text-sm text-muted-foreground">This action cannot be undone</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 space-y-4">
              {resetType === 'selective' ? (
                <div>
                  <p className="text-sm text-foreground mb-3">
                    You are about to reset the following setting sections:
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {Object.entries(selectedSections)?.filter(([_, selected]) => selected)?.map(([key, _]) => {
                        const section = settingSections?.find(s => s?.key === key);
                        return (
                          <li key={key} className="flex items-center space-x-2">
                            <Icon name="Check" size={14} className="text-success" />
                            <span>{section?.label}</span>
                          </li>
                        );
                      })}
                  </ul>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-foreground mb-2">
                    You are about to perform: <strong>{getResetOptionDetails(resetType)?.label}</strong>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {getResetOptionDetails(resetType)?.description}
                  </p>
                </div>
              )}
              
              <div className="bg-error/5 border border-error/20 rounded-lg p-3">
                <p className="text-xs text-error">
                  This will permanently remove your current settings and cannot be undone. 
                  Make sure you have backed up any important configurations.
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-end space-x-3 p-4 border-t border-border">
              <Button
                variant="ghost"
                onClick={handleCancelReset}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleConfirmReset}
                iconName="RotateCcw"
              >
                Confirm Reset
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResetOptions;