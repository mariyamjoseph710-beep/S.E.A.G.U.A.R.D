import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumbs';
import TrackingPreferences from './components/TrackingPreferences';
import MapDisplayOptions from './components/MapDisplayOptions';
import ConnectionSettings from './components/ConnectionSettings';
import AlertPreferences from './components/AlertPreferences';
import DisplayUnits from './components/DisplayUnits';
import ExportSettings from './components/ExportSettings';
import ResetOptions from './components/ResetOptions';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const NavigationSettings = () => {
  const [activeTab, setActiveTab] = useState('tracking');
  const [settings, setSettings] = useState({
    tracking: {
      updateInterval: '5',
      accuracy: 'high',
      retention: '90',
      speedThreshold: '0.5',
      autoStart: true,
      trackStationary: false,
      highAccuracy: true,
      backgroundTracking: true
    },
    mapDisplay: {
      mapType: 'nautical',
      defaultZoom: '14',
      markerStyle: 'vessel',
      trailLength: '100',
      layers: {
        weather: true,
        traffic: true,
        depth: true,
        hazards: true,
        ports: false,
        fishing: false
      },
      showCoordinates: true,
      showScale: true,
      showCompass: true,
      autoCenter: true,
      rotateWithHeading: false
    },
    connection: {
      autoReconnect: true,
      timeout: '10',
      retryAttempts: '5',
      retryInterval: '30',
      multipleConnections: false,
      backgroundScanning: true,
      lowEnergyMode: true,
      connectionNotifications: true
    },
    alerts: {
      enabled: true,
      defaultSound: 'horn',
      volume: '75',
      vibrate: true,
      types: {
        geofence: { enabled: true, priority: 'high' },
        speed: { enabled: true, priority: 'medium' },
        depth: { enabled: true, priority: 'high' },
        weather: { enabled: true, priority: 'medium' },
        collision: { enabled: true, priority: 'critical' },
        anchor: { enabled: true, priority: 'high' },
        battery: { enabled: true, priority: 'low' },
        connection: { enabled: true, priority: 'medium' }
      },
      emergencyBroadcast: true,
      emergencyContact: '+1 (555) 123-4567',
      callSign: 'WX1ABC'
    },
    displayUnits: {
      distance: 'nautical',
      speed: 'knots',
      depth: 'meters',
      coordinates: 'dms',
      timeFormat: '24h',
      dateFormat: 'mdy',
      temperature: 'celsius',
      pressure: 'hpa',
      showUnits: true,
      useLocalTimezone: true,
      highPrecisionCoords: true,
      autoConversion: false
    },
    export: {
      format: 'gpx',
      interval: 'realtime',
      compression: 'zip',
      fields: {
        timestamp: true,
        coordinates: true,
        speed: true,
        heading: true,
        altitude: false,
        accuracy: true,
        depth: false,
        temperature: false,
        weather: false
      },
      filePrefix: 'marine_track',
      includeDate: true,
      includeTimeRange: false,
      autoBackup: true,
      backupFrequency: 'daily',
      backupLocation: '/Documents/Marine_Backups',
      maxBackupFiles: '30',
      includeVesselInfo: true,
      removeSensitiveData: false,
      includeMetadata: true
    }
  });

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const settingsTabs = [
    {
      key: 'tracking',
      label: 'Tracking',
      icon: 'MapPin',
      description: 'GPS and location settings'
    },
    {
      key: 'display',
      label: 'Map Display',
      icon: 'Map',
      description: 'Map layers and appearance'
    },
    {
      key: 'connection',
      label: 'Connection',
      icon: 'Bluetooth',
      description: 'Bluetooth and devices'
    },
    {
      key: 'alerts',
      label: 'Alerts',
      icon: 'Bell',
      description: 'Notifications and warnings'
    },
    {
      key: 'units',
      label: 'Units',
      icon: 'Ruler',
      description: 'Measurement units'
    },
    {
      key: 'export',
      label: 'Export',
      icon: 'Download',
      description: 'Data export and backup'
    },
    {
      key: 'reset',
      label: 'Reset',
      icon: 'RotateCcw',
      description: 'Reset to defaults'
    }
  ];

  const handleSettingsChange = (section, newSettings) => {
    setSettings(prev => ({
      ...prev,
      [section]: newSettings
    }));
    setHasUnsavedChanges(true);
  };

  const handleSaveSettings = async () => {
    setIsSaving(true);
    
    // Mock save operation
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setHasUnsavedChanges(false);
    setIsSaving(false);
    
    // Show success notification (mock)
    console.log('Settings saved successfully');
  };

  const handleResetSettings = (resetType, selectedSections = {}) => {
    if (resetType === 'factory') {
      // Reset all settings to defaults
      setSettings({
        tracking: {
          updateInterval: '10',
          accuracy: 'medium',
          retention: '30',
          speedThreshold: '1.0',
          autoStart: false,
          trackStationary: true,
          highAccuracy: false,
          backgroundTracking: false
        },
        mapDisplay: {
          mapType: 'satellite',
          defaultZoom: '12',
          markerStyle: 'classic',
          trailLength: '50',
          layers: {},
          showCoordinates: false,
          showScale: false,
          showCompass: false,
          autoCenter: false,
          rotateWithHeading: false
        },
        connection: {
          autoReconnect: false,
          timeout: '15',
          retryAttempts: '3',
          retryInterval: '60',
          multipleConnections: false,
          backgroundScanning: false,
          lowEnergyMode: false,
          connectionNotifications: false
        },
        alerts: {
          enabled: false,
          defaultSound: 'beep',
          volume: '50',
          vibrate: false,
          types: {},
          emergencyBroadcast: false,
          emergencyContact: '',
          callSign: ''
        },
        displayUnits: {
          distance: 'kilometers',
          speed: 'kmh',
          depth: 'meters',
          coordinates: 'dd',
          timeFormat: '12h',
          dateFormat: 'mdy',
          temperature: 'celsius',
          pressure: 'hpa',
          showUnits: false,
          useLocalTimezone: false,
          highPrecisionCoords: false,
          autoConversion: true
        },
        export: {
          format: 'csv',
          interval: '10',
          compression: 'none',
          fields: {
            timestamp: true,
            coordinates: true
          },
          filePrefix: 'export',
          includeDate: false,
          includeTimeRange: false,
          autoBackup: false,
          backupFrequency: 'manual',
          backupLocation: '',
          maxBackupFiles: '10',
          includeVesselInfo: false,
          removeSensitiveData: true,
          includeMetadata: false
        }
      });
    }
    
    setHasUnsavedChanges(true);
    console.log(`Reset performed: ${resetType}`, selectedSections);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'tracking':
        return (
          <TrackingPreferences
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        );
      case 'display':
        return (
          <MapDisplayOptions
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        );
      case 'connection':
        return (
          <ConnectionSettings
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        );
      case 'alerts':
        return (
          <AlertPreferences
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        );
      case 'units':
        return (
          <DisplayUnits
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        );
      case 'export':
        return (
          <ExportSettings
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        );
      case 'reset':
        return (
          <ResetOptions
            onResetSettings={handleResetSettings}
          />
        );
      default:
        return null;
    }
  };

  // Auto-save functionality
  useEffect(() => {
    if (hasUnsavedChanges) {
      const autoSaveTimer = setTimeout(() => {
        handleSaveSettings();
      }, 5000); // Auto-save after 5 seconds of inactivity

      return () => clearTimeout(autoSaveTimer);
    }
  }, [hasUnsavedChanges, settings]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <Breadcrumb />
        
        <div className="px-4 lg:px-6 py-6">
          <div className="max-w-7xl mx-auto">
            {/* Settings Navigation */}
            <div className="bg-card border border-border rounded-lg marine-shadow-card mb-6">
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">Navigation Settings</h2>
                    <p className="text-sm text-muted-foreground">Configure your marine tracking preferences</p>
                  </div>
                  
                  {hasUnsavedChanges && (
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2 text-warning">
                        <div className="w-2 h-2 bg-warning rounded-full marine-pulse"></div>
                        <span className="text-sm">Unsaved changes</span>
                      </div>
                      <Button
                        variant="default"
                        size="sm"
                        loading={isSaving}
                        onClick={handleSaveSettings}
                        iconName="Save"
                      >
                        Save Settings
                      </Button>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Tab Navigation */}
              <div className="overflow-x-auto">
                <div className="flex space-x-1 p-2 min-w-max">
                  {settingsTabs?.map((tab) => (
                    <button
                      key={tab?.key}
                      onClick={() => setActiveTab(tab?.key)}
                      className={`
                        flex items-center space-x-2 px-4 py-3 rounded-lg marine-transition whitespace-nowrap
                        ${activeTab === tab?.key
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                        }
                      `}
                    >
                      <Icon name={tab?.icon} size={18} />
                      <div className="text-left">
                        <div className="text-sm font-medium">{tab?.label}</div>
                        <div className="text-xs opacity-75">{tab?.description}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Settings Content */}
            <div className="space-y-6">
              {renderTabContent()}
            </div>

            {/* Mobile Save Button */}
            {hasUnsavedChanges && (
              <div className="fixed bottom-4 left-4 right-4 md:hidden">
                <Button
                  variant="default"
                  size="lg"
                  fullWidth
                  loading={isSaving}
                  onClick={handleSaveSettings}
                  iconName="Save"
                >
                  Save All Settings
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavigationSettings;