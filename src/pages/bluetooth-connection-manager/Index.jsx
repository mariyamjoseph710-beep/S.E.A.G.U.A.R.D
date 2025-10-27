  import React, { useState, useEffect } from 'react';
  import Header from '../../components/ui/Header';
  import Breadcrumb from '../../components/ui/Breadcrumbs';
  import ConnectionStatusCard from './components/ConnectionStatusCard';
  import AvailableDevicesList from './components/AvailableDevicesList';
  import ConnectionSettings from './components/ConnectionSettings';
  import ConnectionHistory from './components/ConnectionHistory';
  import TroubleshootingPanel from './components/TroubleshootingPanel';

  const BluetoothConnectionManager = () => {
    const [connectionState, setConnectionState] = useState('disconnected'); // connected, disconnected, searching, pairing
    const [isScanning, setIsScanning] = useState(false);
    const [activeTab, setActiveTab] = useState('devices');

    // Mock current device info
    const [currentDevice, setCurrentDevice] = useState(null);

    // Mock available devices
    const [availableDevices, setAvailableDevices] = useState([
      {
        id: 'gps-001',
        name: 'Marine GPS Pro X1',
        type: 'GPS',
        signalStrength: 92,
        distance: 3,
        batteryLevel: 87,
        isPaired: true,
        macAddress: '00:1A:7D:DA:71:13'
      },
      {
        id: 'radio-002',
        name: 'VHF Radio Station',
        type: 'Marine Radio',
        signalStrength: 78,
        distance: 8,
        batteryLevel: 65,
        isPaired: false,
        macAddress: '00:1B:8E:EB:82:24'
      },
      {
        id: 'depth-003',
        name: 'Depth Sounder DS-200',
        type: 'Depth Sounder',
        signalStrength: 85,
        distance: 5,
        batteryLevel: 92,
        isPaired: true,
        macAddress: '00:1C:9F:FC:93:35'
      },
      {
        id: 'wind-004',
        name: 'Wind Sensor WS-Pro',
        type: 'Wind Sensor',
        signalStrength: 67,
        distance: 12,
        batteryLevel: 78,
        isPaired: false,
        macAddress: '00:1D:A0:0D:A4:46'
      }
    ]);

    // Mock connection history
    const [connectionHistory, setConnectionHistory] = useState([
      {
        id: 'gps-001',
        name: 'Marine GPS Pro X1',
        type: 'GPS',
        macAddress: '00:1A:7D:DA:71:13',
        lastConnected: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        lastConnectionStatus: 'successful',
        connectionCount: 47,
        averageSession: '2h 15m',
        totalDataTransferred: '1.2 GB',
        recentSessions: [
          {
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
            status: 'successful',
            duration: '1h 45m',
            dataTransferred: '45 MB'
          },
          {
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
            status: 'successful',
            duration: '3h 20m',
            dataTransferred: '78 MB'
          },
          {
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            status: 'timeout',
            duration: '12m',
            dataTransferred: '2 MB'
          }
        ]
      },
      {
        id: 'depth-003',
        name: 'Depth Sounder DS-200',
        type: 'Depth Sounder',
        macAddress: '00:1C:9F:FC:93:35',
        lastConnected: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        lastConnectionStatus: 'successful',
        connectionCount: 23,
        averageSession: '1h 30m',
        totalDataTransferred: '650 MB',
        recentSessions: [
          {
            timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
            status: 'successful',
            duration: '2h 10m',
            dataTransferred: '32 MB'
          },
          {
            timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
            status: 'failed',
            duration: '0m',
            dataTransferred: '0 MB'
          }
        ]
      }
    ]);

    // Mock connection settings
    const [connectionSettings, setConnectionSettings] = useState({
      autoReconnect: true,
      autoDiscover: false,
      rememberDevices: true,
      priorityConnection: true,
      pollingInterval: 2000,
      bufferSize: 64,
      dataCompression: true,
      connectionTimeout: 10000,
      retryAttempts: 3,
      retryDelay: 5000,
      keepAliveInterval: 30000,
      requireAuth: false,
      encryptData: true,
      verifyIdentity: false,
      logConnections: true,
      debugMode: false,
      lowPowerMode: false
    });

    // Simulate connection state changes
    useEffect(() => {
      if (connectionState === 'connected' && currentDevice) {
        const interval = setInterval(() => {
          setCurrentDevice(prev => ({
            ...prev,
            dataReceived: `${(Math.random() * 100 + 500)?.toFixed(1)} MB`,
            dataRate: `${(Math.random() * 50 + 25)?.toFixed(1)} KB/s`
          }));
        }, 3000);
        return () => clearInterval(interval);
      }
    }, [connectionState, currentDevice]);

    const handleConnectDevice = async (device) => {
      setConnectionState('pairing');
      
      // Simulate pairing process
      setTimeout(() => {
        setConnectionState('connected');
        setCurrentDevice({
          ...device,
          dataReceived: '523.4 MB',
          dataRate: '42.3 KB/s'
        });
        
        // Update connection history
        const existingHistoryIndex = connectionHistory?.findIndex(h => h?.id === device?.id);
        if (existingHistoryIndex >= 0) {
          const updatedHistory = [...connectionHistory];
          updatedHistory[existingHistoryIndex] = {
            ...updatedHistory?.[existingHistoryIndex],
            lastConnected: new Date(),
            lastConnectionStatus: 'successful',
            connectionCount: updatedHistory?.[existingHistoryIndex]?.connectionCount + 1
          };
          setConnectionHistory(updatedHistory);
        } else {
          setConnectionHistory(prev => [{
            id: device?.id,
            name: device?.name,
            type: device?.type,
            macAddress: device?.macAddress,
            lastConnected: new Date(),
            lastConnectionStatus: 'successful',
            connectionCount: 1,
            averageSession: '0m',
            totalDataTransferred: '0 MB',
            recentSessions: []
          }, ...prev]);
        }
      }, 2000);
    };

    const handleRetryConnection = () => {
      setConnectionState('searching');
      setIsScanning(true);
      
      setTimeout(() => {
        setConnectionState('disconnected');
        setIsScanning(false);
      }, 3000);
    };

    const handleStartScan = () => {
      setIsScanning(true);
      setConnectionState('searching');
      
      // Simulate finding new devices
      setTimeout(() => {
        setIsScanning(false);
        setConnectionState('disconnected');
        
        // Add a new mock device occasionally
        if (Math.random() < 0.3) {
          const newDevice = {
            id: `device-${Date.now()}`,
            name: 'New Marine Device',
            type: 'GPS',
            signalStrength: Math.floor(Math.random() * 40) + 60,
            distance: Math.floor(Math.random() * 20) + 5,
            batteryLevel: Math.floor(Math.random() * 30) + 70,
            isPaired: false,
            macAddress: `00:${Math.floor(Math.random() * 256)?.toString(16)?.padStart(2, '0')}:${Math.floor(Math.random() * 256)?.toString(16)?.padStart(2, '0')}:${Math.floor(Math.random() * 256)?.toString(16)?.padStart(2, '0')}:${Math.floor(Math.random() * 256)?.toString(16)?.padStart(2, '0')}:${Math.floor(Math.random() * 256)?.toString(16)?.padStart(2, '0')}`
          };
          setAvailableDevices(prev => [newDevice, ...prev]);
        }
      }, 3000);
    };

    const handleQuickConnect = (device) => {
      handleConnectDevice(device);
    };

    const handleRemoveDevice = (deviceId) => {
      setConnectionHistory(prev => prev?.filter(device => device?.id !== deviceId));
    };

    const handleUpdateSettings = (newSettings) => {
      setConnectionSettings(newSettings);
    };

    const handleRunDiagnostic = () => {
      console.log('Running Bluetooth diagnostic...');
    };

    const handleResetBluetooth = () => {
      setConnectionState('disconnected');
      setCurrentDevice(null);
      setIsScanning(false);
      console.log('Bluetooth service reset');
    };

    const tabs = [
      { id: 'devices', label: 'Available Devices', icon: 'Bluetooth' },
      { id: 'settings', label: 'Settings', icon: 'Settings' },
      { id: 'history', label: 'History', icon: 'History' },
      { id: 'troubleshooting', label: 'Troubleshooting', icon: 'Wrench' }
    ];

    return (
      <div className="min-h-screen bg-background">
        <Header />
        <Breadcrumb />
        <main className="pt-4 pb-8">
          <div className="max-w-7xl mx-auto px-4 lg:px-6 space-y-6">
            {/* Connection Status */}
            <ConnectionStatusCard
              connectionState={connectionState}
              deviceInfo={currentDevice}
              onRetryConnection={handleRetryConnection}
            />

            {/* Tab Navigation */}
            <div className="bg-card border border-border rounded-lg marine-shadow-card">
              <div className="border-b border-border">
                <nav className="flex space-x-1 p-1">
                  {tabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`flex items-center space-x-2 px-4 py-3 rounded-lg marine-transition text-sm font-medium ${
                        activeTab === tab?.id
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`}
                    >
                      <span className="text-xs">{tab?.label}</span>
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'devices' && (
                  <AvailableDevicesList
                    devices={availableDevices}
                    onConnectDevice={handleConnectDevice}
                    isScanning={isScanning}
                    onStartScan={handleStartScan}
                  />
                )}

                {activeTab === 'settings' && (
                  <ConnectionSettings
                    settings={connectionSettings}
                    onUpdateSettings={handleUpdateSettings}
                  />
                )}

                {activeTab === 'history' && (
                  <ConnectionHistory
                    history={connectionHistory}
                    onQuickConnect={handleQuickConnect}
                    onRemoveDevice={handleRemoveDevice}
                  />
                )}

                {activeTab === 'troubleshooting' && (
                  <TroubleshootingPanel
                    onRunDiagnostic={handleRunDiagnostic}
                    onResetBluetooth={handleResetBluetooth}
                  />
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  };

  export default BluetoothConnectionManager;