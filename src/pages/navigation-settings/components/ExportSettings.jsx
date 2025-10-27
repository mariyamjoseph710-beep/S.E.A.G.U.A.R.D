import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const ExportSettings = ({ settings, onSettingsChange }) => {
  const [localSettings, setLocalSettings] = useState(settings?.export);

  const formatOptions = [
    { value: 'gpx', label: 'GPX (GPS Exchange Format)' },
    { value: 'kml', label: 'KML (Google Earth)' },
    { value: 'csv', label: 'CSV (Comma Separated)' },
    { value: 'json', label: 'JSON (JavaScript Object)' },
    { value: 'nmea', label: 'NMEA 0183 Format' }
  ];

  const intervalOptions = [
    { value: 'realtime', label: 'Real-time (as recorded)' },
    { value: '1', label: 'Every 1 second' },
    { value: '5', label: 'Every 5 seconds' },
    { value: '10', label: 'Every 10 seconds' },
    { value: '30', label: 'Every 30 seconds' },
    { value: '60', label: 'Every 1 minute' }
  ];

  const backupFrequencyOptions = [
    { value: 'manual', label: 'Manual only' },
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' }
  ];

  const compressionOptions = [
    { value: 'none', label: 'No compression' },
    { value: 'zip', label: 'ZIP compression' },
    { value: 'gzip', label: 'GZIP compression' }
  ];

  const handleChange = (key, value) => {
    const updated = { ...localSettings, [key]: value };
    setLocalSettings(updated);
    onSettingsChange('export', updated);
  };

  const dataFields = [
    {
      key: 'timestamp',
      label: 'Timestamp',
      description: 'Date and time of each position record',
      required: true
    },
    {
      key: 'coordinates',
      label: 'Coordinates (Lat/Lng)',
      description: 'GPS latitude and longitude coordinates',
      required: true
    },
    {
      key: 'speed',
      label: 'Speed',
      description: 'Vessel speed at each position',
      required: false
    },
    {
      key: 'heading',
      label: 'Heading/Course',
      description: 'Direction of travel in degrees',
      required: false
    },
    {
      key: 'altitude',
      label: 'Altitude',
      description: 'Height above sea level',
      required: false
    },
    {
      key: 'accuracy',
      label: 'GPS Accuracy',
      description: 'Position accuracy in meters',
      required: false
    },
    {
      key: 'depth',
      label: 'Water Depth',
      description: 'Depth readings from sonar',
      required: false
    },
    {
      key: 'temperature',
      label: 'Water Temperature',
      description: 'Temperature sensor readings',
      required: false
    },
    {
      key: 'weather',
      label: 'Weather Data',
      description: 'Wind, pressure, and weather conditions',
      required: false
    }
  ];

  const handleExportNow = () => {
    // Mock export function
    console.log('Exporting data with current settings...');
  };

  const handleScheduleBackup = () => {
    // Mock backup scheduling
    console.log('Scheduling automatic backup...');
  };

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      <div className="flex items-center space-x-3 p-4 border-b border-border">
        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Download" size={18} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Export Settings</h3>
          <p className="text-sm text-muted-foreground">Configure data export and backup preferences</p>
        </div>
      </div>
      <div className="p-4 space-y-6">
        {/* Export Format */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Export Format</h4>
          
          <Select
            label="Default Export Format"
            description="File format for exported tracking data"
            options={formatOptions}
            value={localSettings?.format}
            onChange={(value) => handleChange('format', value)}
          />

          <Select
            label="Data Point Interval"
            description="Frequency of data points in exported files"
            options={intervalOptions}
            value={localSettings?.interval}
            onChange={(value) => handleChange('interval', value)}
          />

          <Select
            label="File Compression"
            description="Compression method for exported files"
            options={compressionOptions}
            value={localSettings?.compression}
            onChange={(value) => handleChange('compression', value)}
          />
        </div>

        {/* Data Fields Selection */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Data Fields to Include</h4>
          <p className="text-xs text-muted-foreground">Select which data fields to include in exports</p>
          
          <div className="space-y-3">
            {dataFields?.map((field) => (
              <div key={field?.key} className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
                <div className="flex-1 min-w-0">
                  <Checkbox
                    label={field?.label}
                    description={field?.description}
                    checked={field?.required || localSettings?.fields?.[field?.key] || false}
                    disabled={field?.required}
                    onChange={(e) => handleChange('fields', {
                      ...localSettings?.fields,
                      [field?.key]: e?.target?.checked
                    })}
                  />
                </div>
                {field?.required && (
                  <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded">
                    Required
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* File Naming */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">File Naming</h4>
          
          <Input
            label="File Name Prefix"
            type="text"
            description="Prefix for exported file names"
            value={localSettings?.filePrefix}
            onChange={(e) => handleChange('filePrefix', e?.target?.value)}
            placeholder="marine_track"
          />

          <Checkbox
            label="Include date in filename"
            description="Add export date to filename (e.g., marine_track_2025-10-22)"
            checked={localSettings?.includeDate}
            onChange={(e) => handleChange('includeDate', e?.target?.checked)}
          />

          <Checkbox
            label="Include time range in filename"
            description="Add start and end times to filename"
            checked={localSettings?.includeTimeRange}
            onChange={(e) => handleChange('includeTimeRange', e?.target?.checked)}
          />
        </div>

        {/* Automatic Backup */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Automatic Backup</h4>
          
          <Checkbox
            label="Enable automatic backups"
            description="Automatically export and save tracking data"
            checked={localSettings?.autoBackup}
            onChange={(e) => handleChange('autoBackup', e?.target?.checked)}
          />

          {localSettings?.autoBackup && (
            <>
              <Select
                label="Backup Frequency"
                description="How often to create automatic backups"
                options={backupFrequencyOptions}
                value={localSettings?.backupFrequency}
                onChange={(value) => handleChange('backupFrequency', value)}
              />

              <Input
                label="Backup Location"
                type="text"
                description="Local folder path for backup files"
                value={localSettings?.backupLocation}
                onChange={(e) => handleChange('backupLocation', e?.target?.value)}
                placeholder="/Documents/Marine_Backups"
              />

              <Input
                label="Maximum Backup Files"
                type="number"
                description="Number of backup files to keep (0 = unlimited)"
                value={localSettings?.maxBackupFiles}
                onChange={(e) => handleChange('maxBackupFiles', e?.target?.value)}
                min="0"
                max="100"
              />
            </>
          )}
        </div>

        {/* Sharing Options */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Sharing Options</h4>
          
          <Checkbox
            label="Include vessel information"
            description="Add vessel name and details to exported files"
            checked={localSettings?.includeVesselInfo}
            onChange={(e) => handleChange('includeVesselInfo', e?.target?.checked)}
          />

          <Checkbox
            label="Remove sensitive data"
            description="Exclude personal information from shared exports"
            checked={localSettings?.removeSensitiveData}
            onChange={(e) => handleChange('removeSensitiveData', e?.target?.checked)}
          />

          <Checkbox
            label="Add export metadata"
            description="Include export settings and creation info"
            checked={localSettings?.includeMetadata}
            onChange={(e) => handleChange('includeMetadata', e?.target?.checked)}
          />
        </div>

        {/* Export Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={handleExportNow}
            iconName="Download"
            className="flex-1"
          >
            Export Current Data
          </Button>
          
          <Button
            variant="outline"
            onClick={handleScheduleBackup}
            iconName="Calendar"
            className="flex-1"
          >
            Schedule Backup
          </Button>
          
          <Button
            variant="ghost"
            iconName="FolderOpen"
          >
            Open Export Folder
          </Button>
        </div>

        {/* Export Status */}
        <div className="bg-muted/50 rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Last Export:</span>
            <span className="text-foreground font-medium">2025-10-21 15:30:22</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Export Size:</span>
            <span className="text-foreground font-medium">2.4 MB (1,250 points)</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Next Backup:</span>
            <span className="text-foreground font-medium">2025-10-23 00:00:00</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportSettings;
