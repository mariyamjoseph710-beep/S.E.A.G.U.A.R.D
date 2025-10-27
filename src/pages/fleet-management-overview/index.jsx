import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Breadcrumb from '../../components/ui/Breadcrumbs';
import FleetMetricsCards from './components/FleetMetricsCards';
import FleetMap from './components/FleetMap';
import VesselListPanel from './components/VesselListPanel';
import AlertsPanel from './components/AlertsPanel';

const FleetManagementOverview = () => {
  const [selectedVessel, setSelectedVessel] = useState(null);
  const [activeTab, setActiveTab] = useState('map');

  // Mock vessel data
  const [vessels] = useState([
    {
      id: 1,
      name: "Ocean Explorer",
      captain: "Captain James Rodriguez",
      coordinates: "25.7617°N, 80.1918°W",
      speed: 12.5,
      heading: "045",
      status: "active",
      connectionStatus: "connected",
      lastUpdate: "2 minutes ago",
      vesselType: "Research Vessel",
      batteryLevel: 85
    },
    {
      id: 2,
      name: "Sea Ranger",
      captain: "Captain Maria Santos",
      coordinates: "25.8234°N, 80.2456°W",
      speed: 8.3,
      heading: "180",
      status: "idle",
      connectionStatus: "connected",
      lastUpdate: "5 minutes ago",
      vesselType: "Patrol Boat",
      batteryLevel: 92
    },
    {
      id: 3,
      name: "Blue Horizon",
      captain: "Captain Michael Chen",
      coordinates: "25.7891°N, 80.1345°W",
      speed: 0.0,
      heading: "270",
      status: "maintenance",
      connectionStatus: "disconnected",
      lastUpdate: "1 hour ago",
      vesselType: "Fishing Vessel",
      batteryLevel: 45
    },
    {
      id: 4,
      name: "Wave Rider",
      captain: "Captain Sarah Johnson",
      coordinates: "25.7234°N, 80.1567°W",
      speed: 15.2,
      heading: "090",
      status: "active",
      connectionStatus: "connected",
      lastUpdate: "1 minute ago",
      vesselType: "Speed Boat",
      batteryLevel: 78
    },
    {
      id: 5,
      name: "Deep Current",
      captain: "Captain Robert Wilson",
      coordinates: "25.8456°N, 80.2789°W",
      speed: 6.7,
      heading: "315",
      status: "active",
      connectionStatus: "connected",
      lastUpdate: "3 minutes ago",
      vesselType: "Cargo Vessel",
      batteryLevel: 67
    },
    {
      id: 6,
      name: "Storm Chaser",
      captain: "Captain Lisa Anderson",
      coordinates: "25.7678°N, 80.1234°W",
      speed: 0.0,
      heading: "000",
      status: "offline",
      connectionStatus: "disconnected",
      lastUpdate: "4 hours ago",
      vesselType: "Research Vessel",
      batteryLevel: 12
    }
  ]);

  const handleVesselSelect = (vessel) => {
    setSelectedVessel(vessel);
  };

  const handleBulkAction = (action, vesselIds) => {
    const vesselNames = vessels
      .filter(v => vesselIds.includes(v.id))
      .map(v => v.name)
      .join(', ');
    
    switch (action) {
      case 'export':
        alert(`Exporting data for: ${vesselNames}`);
        break;
      case 'message':
        alert(`Sending message to: ${vesselNames}`);
        break;
      case 'alert':
        alert(`Sending alert to: ${vesselNames}`);
        break;
      default:
        break;
    }
  };

  // Auto-refresh vessel data simulation
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time updates
      console.log('Refreshing vessel data...');
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <Breadcrumb />
        
        <main className="px-4 lg:px-6 py-6">
          {/* Fleet Metrics */}
          <FleetMetricsCards />

          {/* Desktop Layout */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-6 mb-6">
            {/* Map Section */}
            <div className="lg:col-span-8">
              <FleetMap 
                vessels={vessels}
                selectedVessel={selectedVessel}
                onVesselSelect={handleVesselSelect}
              />
            </div>

            {/* Vessel List Panel */}
            <div className="lg:col-span-4">
              <VesselListPanel
                vessels={vessels}
                selectedVessel={selectedVessel}
                onVesselSelect={handleVesselSelect}
                onBulkAction={handleBulkAction}
              />
            </div>
          </div>

          {/* Mobile/Tablet Layout */}
          <div className="lg:hidden mb-6">
            {/* Tab Navigation */}
            <div className="flex bg-muted rounded-lg p-1 mb-4">
              <button
                onClick={() => setActiveTab('map')}
                className={`
                  flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md marine-transition text-sm font-medium
                  ${activeTab === 'map' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                  }
                `}
              >
                <span>Map View</span>
              </button>
              <button
                onClick={() => setActiveTab('list')}
                className={`
                  flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md marine-transition text-sm font-medium
                  ${activeTab === 'list' ?'bg-background text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                  }
                `}
              >
                <span>Vessel List</span>
              </button>
            </div>

            {/* Tab Content */}
            <div className="h-96">
              {activeTab === 'map' ? (
                <FleetMap 
                  vessels={vessels}
                  selectedVessel={selectedVessel}
                  onVesselSelect={handleVesselSelect}
                />
              ) : (
                <VesselListPanel
                  vessels={vessels}
                  selectedVessel={selectedVessel}
                  onVesselSelect={handleVesselSelect}
                  onBulkAction={handleBulkAction}
                />
              )}
            </div>
          </div>

          {/* Alerts Panel */}
          <AlertsPanel />
        </main>
      </div>
    </div>
  );
};

export default FleetManagementOverview;