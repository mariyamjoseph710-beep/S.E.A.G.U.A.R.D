import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const VesselInfoPanel = ({ connectionStatus, isCollapsed, onToggleCollapse }) => {
  const [vesselData, setVesselData] = useState([
  {
    id: 'vessel-001',
    name: 'Atlantic Explorer',
    type: 'Fishing Vessel',
    coordinates: { lat: 40.7128, lng: -74.0060 },
    speed: 12.5,
    heading: 45,
    depth: 15.2,
    fuel: 78,
    crew: 6,
    lastUpdate: new Date(),
    status: 'active',
    captain: 'Captain Rodriguez',
    image: "https://images.unsplash.com/photo-1629719995289-d7a19e818f25",
    imageAlt: 'Large commercial fishing vessel with blue and white hull sailing on calm ocean waters'
  },
  {
    id: 'vessel-002',
    name: 'Ocean Pioneer',
    type: 'Research Vessel',
    coordinates: { lat: 40.7200, lng: -74.0100 },
    speed: 8.3,
    heading: 180,
    depth: 22.8,
    fuel: 65,
    crew: 12,
    lastUpdate: new Date(Date.now() - 120000),
    status: 'active',
    captain: 'Dr. Sarah Chen',
    image: "https://images.unsplash.com/photo-1732370274229-dace90c91023",
    imageAlt: 'Modern white research vessel with scientific equipment and crane on deck in harbor'
  },
  {
    id: 'vessel-003',
    name: 'Coastal Guardian',
    type: 'Coast Guard',
    coordinates: { lat: 40.7050, lng: -74.0200 },
    speed: 0,
    heading: 90,
    depth: 8.5,
    fuel: 92,
    crew: 8,
    lastUpdate: new Date(Date.now() - 300000),
    status: 'anchored',
    captain: 'Lt. Commander Johnson',
    image: "https://images.unsplash.com/photo-1559952446-c9c249ec24f4",
    imageAlt: 'Orange and white coast guard patrol boat with rescue equipment docked at pier'
  }]
  );

  // Simulate real-time updates when connected
  useEffect(() => {
    if (connectionStatus === 'connected') {
      const interval = setInterval(() => {
        setVesselData((prev) => prev?.map((vessel) => ({
          ...vessel,
          coordinates: {
            lat: vessel?.coordinates?.lat + (Math.random() - 0.5) * 0.001,
            lng: vessel?.coordinates?.lng + (Math.random() - 0.5) * 0.001
          },
          speed: vessel?.status === 'anchored' ? 0 : Math.max(0, vessel?.speed + (Math.random() - 0.5) * 2),
          heading: (vessel?.heading + (Math.random() - 0.5) * 10) % 360,
          depth: Math.max(0, vessel?.depth + (Math.random() - 0.5) * 2),
          fuel: Math.max(0, Math.min(100, vessel?.fuel + (Math.random() - 0.5) * 1)),
          lastUpdate: new Date()
        })));
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [connectionStatus]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':return 'text-success';
      case 'anchored':return 'text-warning';
      case 'emergency':return 'text-error';
      default:return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':return 'Navigation';
      case 'anchored':return 'Anchor';
      case 'emergency':return 'AlertTriangle';
      default:return 'Ship';
    }
  };

  const formatCoordinates = (coords) => {
    return `${coords?.lat?.toFixed(4)}, ${coords?.lng?.toFixed(4)}`;
  };

  const formatLastUpdate = (date) => {
    const now = new Date();
    const diff = Math.floor((now - date) / 1000);

    if (diff < 60) return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    return `${Math.floor(diff / 3600)}h ago`;
  };

  return (
    <div className={`bg-card border border-border rounded-lg marine-shadow-card marine-transition-slow ${
    isCollapsed ? 'w-12' : 'w-80'}`
    }>
      {/* Panel Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!isCollapsed &&
        <div>
            <h2 className="text-lg font-semibold text-foreground">Fleet Status</h2>
            <p className="text-xs text-muted-foreground">
              {connectionStatus === 'connected' ? 'Live tracking active' : 'Offline mode'}
            </p>
          </div>
        }
        
        <button
          onClick={onToggleCollapse}
          className="flex items-center justify-center w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg marine-transition">

          <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
        </button>
      </div>
      {/* Collapsed State */}
      {isCollapsed &&
      <div className="p-2 space-y-2">
          {vesselData?.slice(0, 3)?.map((vessel) =>
        <div key={vessel?.id} className="flex items-center justify-center">
              <div className={`w-3 h-3 rounded-full ${
          connectionStatus === 'connected' && vessel?.status === 'active' ? 'bg-success marine-pulse' :
          vessel?.status === 'anchored' ? 'bg-warning' : 'bg-muted-foreground'}`
          } />
            </div>
        )}
        </div>
      }
      {/* Expanded State */}
      {!isCollapsed &&
      <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
          {connectionStatus !== 'connected' &&
        <div className="p-3 bg-muted/50 border border-border rounded-lg text-center">
              <Icon name="WifiOff" size={24} className="text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">
                Connect Bluetooth device for live vessel data
              </p>
            </div>
        }

          {vesselData?.map((vessel) =>
        <div key={vessel?.id} className="bg-muted/30 border border-border rounded-lg p-3 marine-transition hover:bg-muted/50">
              {/* Vessel Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted">
                    <img
                  src={vessel?.image}
                  alt={vessel?.imageAlt}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = '/assets/images/no_image.png';
                  }} />

                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{vessel?.name}</h3>
                    <p className="text-xs text-muted-foreground">{vessel?.type}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Icon name={getStatusIcon(vessel?.status)} size={12} className={getStatusColor(vessel?.status)} />
                  <span className={`text-xs font-medium capitalize ${getStatusColor(vessel?.status)}`}>
                    {vessel?.status}
                  </span>
                </div>
              </div>

              {/* Vessel Data Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-muted-foreground">Speed:</span>
                  <span className="ml-1 font-mono text-foreground">
                    {connectionStatus === 'connected' ? `${vessel?.speed?.toFixed(1)} kts` : '--'}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Heading:</span>
                  <span className="ml-1 font-mono text-foreground">
                    {connectionStatus === 'connected' ? `${vessel?.heading?.toFixed(0)}°` : '--'}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Depth:</span>
                  <span className="ml-1 font-mono text-foreground">
                    {connectionStatus === 'connected' ? `${vessel?.depth?.toFixed(1)}m` : '--'}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Fuel:</span>
                  <span className="ml-1 font-mono text-foreground">
                    {connectionStatus === 'connected' ? `${vessel?.fuel}%` : '--'}
                  </span>
                </div>
              </div>

              {/* Coordinates */}
              <div className="mt-2 pt-2 border-t border-border">
                <div className="text-xs">
                  <span className="text-muted-foreground">Position:</span>
                  <span className="ml-1 font-mono text-foreground">
                    {connectionStatus === 'connected' ? formatCoordinates(vessel?.coordinates) : '--'}
                  </span>
                </div>
              </div>

              {/* Captain & Last Update */}
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{vessel?.captain}</span>
                <span className="text-muted-foreground font-mono">
                  {connectionStatus === 'connected' ? formatLastUpdate(vessel?.lastUpdate) : '--'}
                </span>
              </div>

              {/* Quick Actions */}
              <div className="mt-3 flex items-center space-x-2">
                <button className="flex-1 flex items-center justify-center space-x-1 px-2 py-1.5 bg-primary/10 text-primary rounded-lg marine-transition hover:bg-primary/20 text-xs">
                  <Icon name="MapPin" size={12} />
                  <span>Track</span>
                </button>
                <button className="flex items-center justify-center px-2 py-1.5 bg-muted text-muted-foreground rounded-lg marine-transition hover:bg-muted/80">
                  <Icon name="MessageCircle" size={12} />
                </button>
                <button className="flex items-center justify-center px-2 py-1.5 bg-muted text-muted-foreground rounded-lg marine-transition hover:bg-muted/80">
                  <Icon name="MoreVertical" size={12} />
                </button>
              </div>
            </div>
        )}
        </div>
      }
    </div>);

};

export default VesselInfoPanel;