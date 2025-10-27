import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FleetMap = ({ vessels, selectedVessel, onVesselSelect }) => {
  const [mapView, setMapView] = useState('satellite');
  const [showGeofences, setShowGeofences] = useState(true);

  const mapViewOptions = [
    { value: 'satellite', label: 'Satellite', icon: 'Satellite' },
    { value: 'terrain', label: 'Terrain', icon: 'Mountain' },
    { value: 'roadmap', label: 'Roadmap', icon: 'Map' }
  ];

  const getVesselStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success';
      case 'idle':
        return 'bg-warning';
      case 'maintenance':
        return 'bg-error';
      case 'offline':
        return 'bg-muted-foreground';
      default:
        return 'bg-primary';
    }
  };

  const handleEmergencyAlert = () => {
    alert('Emergency alert sent to all vessels in the fleet');
  };

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card h-full flex flex-col">
      {/* Map Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Map" size={20} className="text-primary" />
          <div>
            <h3 className="text-lg font-semibold text-foreground">Fleet Map</h3>
            <p className="text-sm text-muted-foreground">Real-time vessel positions</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Map View Selector */}
          <div className="hidden sm:flex items-center space-x-1 bg-muted rounded-lg p-1">
            {mapViewOptions?.map((option) => (
              <button
                key={option?.value}
                onClick={() => setMapView(option?.value)}
                className={`
                  flex items-center space-x-1 px-2 py-1 rounded-md marine-transition text-xs
                  ${mapView === option?.value
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                  }
                `}
              >
                <Icon name={option?.icon} size={14} />
                <span className="hidden md:inline">{option?.label}</span>
              </button>
            ))}
          </div>

          {/* Emergency Button */}
          <button
            onClick={handleEmergencyAlert}
            className="flex items-center space-x-1 px-3 py-1.5 bg-error text-error-foreground rounded-lg marine-transition hover:bg-error/90"
          >
            <Icon name="AlertTriangle" size={14} />
            <span className="hidden sm:inline text-xs font-medium">Emergency</span>
          </button>
        </div>
      </div>
      {/* Map Content */}
      <div className="flex-1 relative">
        {/* Google Maps Iframe */}
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Fleet Management Map"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps?q=25.7617,-80.1918&z=10&output=embed"
          className="rounded-b-lg"
        />

        {/* Map Controls Overlay */}
        <div className="absolute top-4 right-4 space-y-2">
          <button
            onClick={() => setShowGeofences(!showGeofences)}
            className={`
              flex items-center space-x-1 px-2 py-1 rounded-lg marine-transition text-xs
              ${showGeofences
                ? 'bg-primary text-primary-foreground'
                : 'bg-background/90 text-foreground border border-border'
              }
            `}
          >
            <Icon name="Shield" size={14} />
            <span>Geofences</span>
          </button>

          <button className="flex items-center space-x-1 px-2 py-1 bg-background/90 text-foreground border border-border rounded-lg marine-transition hover:bg-background text-xs">
            <Icon name="Layers" size={14} />
            <span>Layers</span>
          </button>

          <button className="flex items-center space-x-1 px-2 py-1 bg-background/90 text-foreground border border-border rounded-lg marine-transition hover:bg-background text-xs">
            <Icon name="Maximize2" size={14} />
          </button>
        </div>

        {/* Vessel Status Legend */}
        <div className="absolute bottom-4 left-4 bg-background/95 border border-border rounded-lg p-3 space-y-2">
          <h4 className="text-xs font-semibold text-foreground mb-2">Vessel Status</h4>
          <div className="space-y-1">
            {[
              { status: 'active', label: 'Active', count: 15 },
              { status: 'idle', label: 'Idle', count: 6 },
              { status: 'maintenance', label: 'Maintenance', count: 2 },
              { status: 'offline', label: 'Offline', count: 1 }
            ]?.map((item) => (
              <div key={item?.status} className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${getVesselStatusColor(item?.status)}`} />
                <span className="text-xs text-foreground">{item?.label}</span>
                <span className="text-xs text-muted-foreground">({item?.count})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Vessel Info Popup */}
        {selectedVessel && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-card border border-border rounded-lg p-4 marine-shadow-modal min-w-64">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${getVesselStatusColor(selectedVessel?.status)}`} />
                <h4 className="font-semibold text-foreground">{selectedVessel?.name}</h4>
              </div>
              <button
                onClick={() => onVesselSelect(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <Icon name="X" size={16} />
              </button>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Position:</span>
                <span className="text-foreground font-mono">{selectedVessel?.coordinates}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Speed:</span>
                <span className="text-foreground">{selectedVessel?.speed} knots</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Heading:</span>
                <span className="text-foreground">{selectedVessel?.heading}°</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Update:</span>
                <span className="text-foreground">{selectedVessel?.lastUpdate}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2 mt-3 pt-3 border-t border-border">
              <button className="flex-1 flex items-center justify-center space-x-1 px-2 py-1 bg-primary text-primary-foreground rounded-md marine-transition hover:bg-primary/90 text-xs">
                <Icon name="Navigation" size={12} />
                <span>Track</span>
              </button>
              <button className="flex items-center justify-center px-2 py-1 bg-muted text-muted-foreground rounded-md marine-transition hover:bg-muted/80">
                <Icon name="MessageSquare" size={12} />
              </button>
              <button className="flex items-center justify-center px-2 py-1 bg-muted text-muted-foreground rounded-md marine-transition hover:bg-muted/80">
                <Icon name="MoreHorizontal" size={12} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FleetMap;