import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const DisplayUnits = ({ settings, onSettingsChange }) => {
  const [localSettings, setLocalSettings] = useState(settings?.displayUnits);

  const distanceOptions = [
    { value: 'nautical', label: 'Nautical Miles (nm)' },
    { value: 'kilometers', label: 'Kilometers (km)' },
    { value: 'miles', label: 'Statute Miles (mi)' }
  ];

  const speedOptions = [
    { value: 'knots', label: 'Knots (kn)' },
    { value: 'kmh', label: 'Kilometers/hour (km/h)' },
    { value: 'mph', label: 'Miles/hour (mph)' }
  ];

  const depthOptions = [
    { value: 'meters', label: 'Meters (m)' },
    { value: 'feet', label: 'Feet (ft)' },
    { value: 'fathoms', label: 'Fathoms (fm)' }
  ];

  const coordinateOptions = [
    { value: 'dms', label: 'Degrees, Minutes, Seconds (DMS)' },
    { value: 'dm', label: 'Degrees, Decimal Minutes (DM)' },
    { value: 'dd', label: 'Decimal Degrees (DD)' }
  ];

  const timeFormatOptions = [
    { value: '12h', label: '12-hour (AM/PM)' },
    { value: '24h', label: '24-hour' }
  ];

  const dateFormatOptions = [
    { value: 'mdy', label: 'MM/DD/YYYY' },
    { value: 'dmy', label: 'DD/MM/YYYY' },
    { value: 'ymd', label: 'YYYY-MM-DD' },
    { value: 'iso', label: 'ISO 8601' }
  ];

  const temperatureOptions = [
    { value: 'celsius', label: 'Celsius (°C)' },
    { value: 'fahrenheit', label: 'Fahrenheit (°F)' }
  ];

  const pressureOptions = [
    { value: 'hpa', label: 'Hectopascals (hPa)' },
    { value: 'inhg', label: 'Inches of Mercury (inHg)' },
    { value: 'mbar', label: 'Millibars (mbar)' }
  ];

  const handleChange = (key, value) => {
    const updated = { ...localSettings, [key]: value };
    setLocalSettings(updated);
    onSettingsChange('displayUnits', updated);
  };

  const getExampleValue = (type, unit) => {
    const examples = {
      distance: {
        nautical: '12.5 nm',
        kilometers: '23.2 km',
        miles: '14.4 mi'
      },
      speed: {
        knots: '15.2 kn',
        kmh: '28.1 km/h',
        mph: '17.5 mph'
      },
      depth: {
        meters: '45.2 m',
        feet: '148.3 ft',
        fathoms: '24.7 fm'
      },
      coordinates: {
        dms: `41°24'12.2"N 2°10'26.5"E`,
        dm: `41°24.203'N 2°10.442'E`,
        dd: '41.40338°N 2.17403°E'
      },
      time: {
        '12h': '2:30:45 PM',
        '24h': '14:30:45'
      },
      date: {
        mdy: '10/22/2025',
        dmy: '22/10/2025',
        ymd: '2025-10-22',
        iso: '2025-10-22T14:30:45Z'
      },
      temperature: {
        celsius: '22.5°C',
        fahrenheit: '72.5°F'
      },
      pressure: {
        hpa: '1013.2 hPa',
        inhg: '29.92 inHg',
        mbar: '1013.2 mbar'
      }
    };
    return examples?.[type]?.[unit] || '';
  };

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      <div className="flex items-center space-x-3 p-4 border-b border-border">
        <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
          <Icon name="Ruler" size={18} className="text-success" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Display Units</h3>
          <p className="text-sm text-muted-foreground">Configure measurement units and display formats</p>
        </div>
      </div>
      <div className="p-4 space-y-6">
        {/* Distance & Speed Units */}
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">Navigation Units</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Select
                label="Distance Unit"
                description="Unit for measuring distances and ranges"
                options={distanceOptions}
                value={localSettings?.distance}
                onChange={(value) => handleChange('distance', value)}
              />
              <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                Example: {getExampleValue('distance', localSettings?.distance)}
              </div>
            </div>
            
            <div className="space-y-2">
              <Select
                label="Speed Unit"
                description="Unit for displaying vessel speed"
                options={speedOptions}
                value={localSettings?.speed}
                onChange={(value) => handleChange('speed', value)}
              />
              <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                Example: {getExampleValue('speed', localSettings?.speed)}
              </div>
            </div>
          </div>
        </div>

        {/* Depth & Environmental Units */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Environmental Units</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Select
                label="Depth Unit"
                description="Unit for water depth measurements"
                options={depthOptions}
                value={localSettings?.depth}
                onChange={(value) => handleChange('depth', value)}
              />
              <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                Example: {getExampleValue('depth', localSettings?.depth)}
              </div>
            </div>
            
            <div className="space-y-2">
              <Select
                label="Temperature Unit"
                description="Unit for temperature readings"
                options={temperatureOptions}
                value={localSettings?.temperature}
                onChange={(value) => handleChange('temperature', value)}
              />
              <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                Example: {getExampleValue('temperature', localSettings?.temperature)}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Select
              label="Atmospheric Pressure Unit"
              description="Unit for barometric pressure readings"
              options={pressureOptions}
              value={localSettings?.pressure}
              onChange={(value) => handleChange('pressure', value)}
            />
            <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
              Example: {getExampleValue('pressure', localSettings?.pressure)}
            </div>
          </div>
        </div>

        {/* Coordinate & Time Formats */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Display Formats</h4>
          
          <div className="space-y-2">
            <Select
              label="Coordinate Format"
              description="How to display latitude and longitude coordinates"
              options={coordinateOptions}
              value={localSettings?.coordinates}
              onChange={(value) => handleChange('coordinates', value)}
            />
            <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
              Example: {getExampleValue('coordinates', localSettings?.coordinates)}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Select
                label="Time Format"
                description="12-hour or 24-hour time display"
                options={timeFormatOptions}
                value={localSettings?.timeFormat}
                onChange={(value) => handleChange('timeFormat', value)}
              />
              <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                Example: {getExampleValue('time', localSettings?.timeFormat)}
              </div>
            </div>
            
            <div className="space-y-2">
              <Select
                label="Date Format"
                description="How to display dates and timestamps"
                options={dateFormatOptions}
                value={localSettings?.dateFormat}
                onChange={(value) => handleChange('dateFormat', value)}
              />
              <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                Example: {getExampleValue('date', localSettings?.dateFormat)}
              </div>
            </div>
          </div>
        </div>

        {/* Display Options */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Display Options</h4>
          
          <Checkbox
            label="Show unit symbols"
            description="Display unit abbreviations with values (e.g., 'nm', 'kn')"
            checked={localSettings?.showUnits}
            onChange={(e) => handleChange('showUnits', e?.target?.checked)}
          />

          <Checkbox
            label="Use local timezone"
            description="Display times in device's local timezone"
            checked={localSettings?.useLocalTimezone}
            onChange={(e) => handleChange('useLocalTimezone', e?.target?.checked)}
          />

          <Checkbox
            label="High precision coordinates"
            description="Show coordinates with maximum available precision"
            checked={localSettings?.highPrecisionCoords}
            onChange={(e) => handleChange('highPrecisionCoords', e?.target?.checked)}
          />

          <Checkbox
            label="Automatic unit conversion"
            description="Convert between units based on value magnitude"
            checked={localSettings?.autoConversion}
            onChange={(e) => handleChange('autoConversion', e?.target?.checked)}
          />
        </div>

        {/* Current Display Preview */}
        <div className="bg-muted/50 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-foreground">Current Display Preview</span>
            <Icon name="Eye" size={16} className="text-muted-foreground" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Position:</span>
                <span className="text-foreground font-mono">
                  {getExampleValue('coordinates', localSettings?.coordinates)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Speed:</span>
                <span className="text-foreground font-mono">
                  {getExampleValue('speed', localSettings?.speed)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Distance:</span>
                <span className="text-foreground font-mono">
                  {getExampleValue('distance', localSettings?.distance)}
                </span>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Time:</span>
                <span className="text-foreground font-mono">
                  {getExampleValue('time', localSettings?.timeFormat)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date:</span>
                <span className="text-foreground font-mono">
                  {getExampleValue('date', localSettings?.dateFormat)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Depth:</span>
                <span className="text-foreground font-mono">
                  {getExampleValue('depth', localSettings?.depth)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisplayUnits;