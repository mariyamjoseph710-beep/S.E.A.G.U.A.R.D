import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const MapContainer = ({ vesselData, connectionStatus, onEmergencyBroadcast }) => {
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.0060 });
  const [zoomLevel, setZoomLevel] = useState(12);
  const [selectedVessel, setSelectedVessel] = useState(null);
  const [mapLayer, setMapLayer] = useState('satellite');

  // Mock vessel positions that update when connected
  const [vesselPositions, setVesselPositions] = useState([
    {
      id: 'vessel-001',
      name: 'Atlantic Explorer',
      lat: 40.7128,
      lng: -74.0060,
      heading: 45,
      speed: 12.5,
      lastUpdate: new Date(),
      status: 'active'
    },
    {
      id: 'vessel-002', 
      name: 'Ocean Pioneer',
      lat: 40.7200,
      lng: -74.0100,
      heading: 180,
      speed: 8.3,
      lastUpdate: new Date(Date.now() - 120000),
      status: 'active'
    }
  ]);

  // Simulate real-time position updates when connected
  useEffect(() => {
    if (connectionStatus === 'connected') {
      const interval = setInterval(() => {
        setVesselPositions(prev => prev?.map(vessel => ({
          ...vessel,
          lat: vessel?.lat + (Math.random() - 0.5) * 0.001,
          lng: vessel?.lng + (Math.random() - 0.5) * 0.001,
          heading: (vessel?.heading + (Math.random() - 0.5) * 10) % 360,
          speed: Math.max(0, vessel?.speed + (Math.random() - 0.5) * 2),
          lastUpdate: new Date()
        })));
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [connectionStatus]);

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 1, 18));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 1, 1));
  };

  const handleVesselClick = (vessel) => {
    setSelectedVessel(vessel);
    setMapCenter({ lat: vessel?.lat, lng: vessel?.lng });
  };

  const handleLayerToggle = () => {
    setMapLayer(prev => prev === 'satellite' ? 'nautical' : 'satellite');
  };

  return (
    <div className="relative w-full h-full bg-muted rounded-lg overflow-hidden marine-shadow-card">
      {/* Map Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
        {/* Zoom Controls */}
        <div className="bg-card border border-border rounded-lg marine-shadow-modal">
          <button
            onClick={handleZoomIn}
            className="flex items-center justify-center w-10 h-10 text-foreground hover:bg-muted marine-transition border-b border-border"
          >
            <Icon name="Plus" size={16} />
          </button>
          <button
            onClick={handleZoomOut}
            className="flex items-center justify-center w-10 h-10 text-foreground hover:bg-muted marine-transition"
          >
            <Icon name="Minus" size={16} />
          </button>
        </div>

        {/* Layer Toggle */}
        <button
          onClick={handleLayerToggle}
          className="flex items-center justify-center w-10 h-10 bg-card border border-border rounded-lg text-foreground hover:bg-muted marine-transition marine-shadow-modal"
          title={`Switch to ${mapLayer === 'satellite' ? 'Nautical' : 'Satellite'} view`}
        >
          <Icon name={mapLayer === 'satellite' ? 'Map' : 'Satellite'} size={16} />
        </button>

        {/* Emergency Button */}
        <button
          onClick={onEmergencyBroadcast}
          className="flex items-center justify-center w-10 h-10 bg-error text-error-foreground rounded-lg hover:bg-error/90 marine-transition marine-shadow-modal"
          title="Emergency Broadcast"
        >
          <Icon name="AlertTriangle" size={16} />
        </button>
      </div>
      {/* Map Display */}
      <div className="w-full h-full relative">
        {/* Google Maps Iframe */}
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Marine Tracking Map"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${mapCenter?.lat},${mapCenter?.lng}&z=${zoomLevel}&output=embed&maptype=${mapLayer === 'satellite' ? 'satellite' : 'roadmap'}`}
          className="w-full h-full"
        />

        {/* Vessel Markers Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {vesselPositions?.map((vessel, index) => (
            <div
              key={vessel?.id}
              className="absolute pointer-events-auto cursor-pointer"
              style={{
                left: `${50 + index * 10}%`,
                top: `${40 + index * 8}%`,
                transform: 'translate(-50%, -50%)'
              }}
              onClick={() => handleVesselClick(vessel)}
            >
              {/* Vessel Marker */}
              <div className="relative">
                <div className={`w-6 h-6 rounded-full border-2 border-white marine-shadow-modal ${
                  connectionStatus === 'connected' ? 'bg-success' : 'bg-muted-foreground'
                } ${connectionStatus === 'connected' ? 'marine-pulse' : ''}`}>
                  <Icon name="Navigation" size={12} color="white" className="absolute inset-0 m-auto" 
                        style={{ transform: `rotate(${vessel?.heading}deg)` }} />
                </div>
                
                {/* Vessel Info Popup */}
                {selectedVessel?.id === vessel?.id && (
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-card border border-border rounded-lg p-3 marine-shadow-modal min-w-48">
                    <div className="text-xs space-y-1">
                      <div className="font-semibold text-foreground">{vessel?.name}</div>
                      <div className="text-muted-foreground">
                        Speed: {vessel?.speed?.toFixed(1)} knots
                      </div>
                      <div className="text-muted-foreground">
                        Heading: {vessel?.heading?.toFixed(0)}°
                      </div>
                      <div className="text-muted-foreground">
                        Coords: {vessel?.lat?.toFixed(4)}, {vessel?.lng?.toFixed(4)}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Connection Status Overlay */}
        {connectionStatus !== 'connected' && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
            <div className="bg-card border border-border rounded-lg p-6 marine-shadow-modal text-center max-w-sm">
              <Icon name="WifiOff" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Map Not Available</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {connectionStatus === 'searching' ?'Connecting to GPS device...' :'Bluetooth connection required for live tracking'
                }
              </p>
              <button
                onClick={() => window.location.href = '/bluetooth-connection-manager'}
                className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg marine-transition hover:bg-primary/90 mx-auto"
              >
                <Icon name="Bluetooth" size={16} />
                <span className="text-sm font-medium">Connect Device</span>
              </button>
            </div>
          </div>
        )}
      </div>
      {/* Map Info Bar */}
      <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Icon name="MapPin" size={12} className="text-muted-foreground" />
              <span className="text-muted-foreground">
                {mapCenter?.lat?.toFixed(4)}, {mapCenter?.lng?.toFixed(4)}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="ZoomIn" size={12} className="text-muted-foreground" />
              <span className="text-muted-foreground">Zoom: {zoomLevel}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <Icon name="Ship" size={12} className="text-muted-foreground" />
              <span className="text-muted-foreground">{vesselPositions?.length} vessels</span>
            </div>
            <div className={`w-2 h-2 rounded-full ${
              connectionStatus === 'connected' ? 'bg-success marine-pulse' : 'bg-muted-foreground'
            }`} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapContainer;