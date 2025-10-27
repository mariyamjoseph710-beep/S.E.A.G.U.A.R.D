import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const MapDisplayOptions = ({ settings, onSettingsChange }) => {
  const [localSettings, setLocalSettings] = useState(settings?.mapDisplay);

  const mapTypeOptions = [
    { value: 'satellite', label: 'Satellite View' },
    { value: 'nautical', label: 'Nautical Chart' },
    { value: 'terrain', label: 'Terrain Map' },
    { value: 'hybrid', label: 'Hybrid View' }
  ];

  const zoomLevelOptions = [
    { value: '10', label: 'City Level (10)' },
    { value: '12', label: 'District Level (12)' },
    { value: '14', label: 'Neighborhood (14)' },
    { value: '16', label: 'Street Level (16)' },
    { value: '18', label: 'Building Level (18)' }
  ];

  const markerStyleOptions = [
    { value: 'classic', label: 'Classic Pin' },
    { value: 'vessel', label: 'Vessel Icon' },
    { value: 'arrow', label: 'Direction Arrow' },
    { value: 'dot', label: 'Simple Dot' }
  ];

  const handleChange = (key, value) => {
    const updated = { ...localSettings, [key]: value };
    setLocalSettings(updated);
    onSettingsChange('mapDisplay', updated);
  };

  const layerOptions = [
    {
      key: 'weather',
      label: 'Weather Overlay',
      description: 'Show current weather conditions and forecasts',
      icon: 'Cloud'
    },
    {
      key: 'traffic',
      label: 'Marine Traffic',
      description: 'Display other vessels and shipping lanes',
      icon: 'Ship'
    },
    {
      key: 'depth',
      label: 'Depth Contours',
      description: 'Show water depth information',
      icon: 'Waves'
    },
    {
      key: 'hazards',
      label: 'Navigation Hazards',
      description: 'Mark rocks, shoals, and other dangers',
      icon: 'AlertTriangle'
    },
    {
      key: 'ports',
      label: 'Ports & Harbors',
      description: 'Show nearby ports and marinas',
      icon: 'Anchor'
    },
    {
      key: 'fishing',
      label: 'Fishing Zones',
      description: 'Display fishing areas and restrictions',
      icon: 'Fish'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      <div className="flex items-center space-x-3 p-4 border-b border-border">
        <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center">
          <Icon name="Map" size={18} className="text-secondary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Map Display Options</h3>
          <p className="text-sm text-muted-foreground">Customize map appearance and overlay preferences</p>
        </div>
      </div>
      <div className="p-4 space-y-6">
        {/* Map Type */}
        <div className="space-y-3">
          <Select
            label="Default Map Type"
            description="Choose the primary map view for navigation"
            options={mapTypeOptions}
            value={localSettings?.mapType}
            onChange={(value) => handleChange('mapType', value)}
          />
        </div>

        {/* Default Zoom */}
        <div className="space-y-3">
          <Select
            label="Default Zoom Level"
            description="Initial zoom when opening map view"
            options={zoomLevelOptions}
            value={localSettings?.defaultZoom}
            onChange={(value) => handleChange('defaultZoom', value)}
          />
        </div>

        {/* Marker Style */}
        <div className="space-y-3">
          <Select
            label="Vessel Marker Style"
            description="How to display your vessel on the map"
            options={markerStyleOptions}
            value={localSettings?.markerStyle}
            onChange={(value) => handleChange('markerStyle', value)}
          />
        </div>

        {/* Trail Length */}
        <div className="space-y-3">
          <Input
            label="Trail Length (points)"
            type="number"
            description="Number of previous positions to show as trail"
            value={localSettings?.trailLength}
            onChange={(e) => handleChange('trailLength', e?.target?.value)}
            min="0"
            max="1000"
            step="10"
          />
        </div>

        {/* Map Layers */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Map Layers</h4>
          <p className="text-xs text-muted-foreground">Select which information layers to display on the map</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {layerOptions?.map((layer) => (
              <div key={layer?.key} className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
                <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded flex items-center justify-center mt-0.5">
                  <Icon name={layer?.icon} size={14} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <Checkbox
                    label={layer?.label}
                    description={layer?.description}
                    checked={localSettings?.layers?.[layer?.key] || false}
                    onChange={(e) => handleChange('layers', {
                      ...localSettings?.layers,
                      [layer?.key]: e?.target?.checked
                    })}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Display Options */}
        <div className="space-y-4 pt-2 border-t border-border">
          <h4 className="text-sm font-medium text-foreground">Display Options</h4>
          
          <Checkbox
            label="Show coordinates on map"
            description="Display latitude/longitude coordinates"
            checked={localSettings?.showCoordinates}
            onChange={(e) => handleChange('showCoordinates', e?.target?.checked)}
          />

          <Checkbox
            label="Show scale bar"
            description="Display distance scale on map"
            checked={localSettings?.showScale}
            onChange={(e) => handleChange('showScale', e?.target?.checked)}
          />

          <Checkbox
            label="Show compass"
            description="Display navigation compass"
            checked={localSettings?.showCompass}
            onChange={(e) => handleChange('showCompass', e?.target?.checked)}
          />

          <Checkbox
            label="Auto-center on vessel"
            description="Keep vessel centered when moving"
            checked={localSettings?.autoCenter}
            onChange={(e) => handleChange('autoCenter', e?.target?.checked)}
          />

          <Checkbox
            label="Rotate map with heading"
            description="Rotate map based on vessel direction"
            checked={localSettings?.rotateWithHeading}
            onChange={(e) => handleChange('rotateWithHeading', e?.target?.checked)}
          />
        </div>

        {/* Preview */}
        <div className="bg-muted/50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Map Preview</span>
            <Icon name="Eye" size={16} className="text-muted-foreground" />
          </div>
          <div className="w-full h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded border border-border flex items-center justify-center">
            <div className="text-center">
              <Icon name="Map" size={32} className="text-blue-600 mx-auto mb-2" />
              <p className="text-xs text-blue-700">Preview with current settings</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapDisplayOptions;