import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ConnectionHistory = ({ history, onQuickConnect, onRemoveDevice }) => {
  const [expandedDevice, setExpandedDevice] = useState(null);

  const formatDate = (date) => {
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
  };

  const getDeviceIcon = (type) => {
    switch (type?.toLowerCase()) {
      case 'gps':
        return 'Navigation';
      case 'marine radio':
        return 'Radio';
      case 'depth sounder':
        return 'Waves';
      case 'wind sensor':
        return 'Wind';
      default:
        return 'Bluetooth';
    }
  };

  const getConnectionStatusColor = (status) => {
    switch (status) {
      case 'successful':
        return 'text-success';
      case 'failed':
        return 'text-error';
      case 'timeout':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  const getConnectionStatusIcon = (status) => {
    switch (status) {
      case 'successful':
        return 'CheckCircle';
      case 'failed':
        return 'XCircle';
      case 'timeout':
        return 'Clock';
      default:
        return 'Circle';
    }
  };

  const toggleExpanded = (deviceId) => {
    setExpandedDevice(expandedDevice === deviceId ? null : deviceId);
  };

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Connection History</h3>
          <p className="text-sm text-muted-foreground">
            {history?.length} recent connection{history?.length !== 1 ? 's' : ''}
          </p>
        </div>
        
        <Button variant="outline" size="sm" iconName="Trash2" iconPosition="left">
          Clear History
        </Button>
      </div>
      {/* History List */}
      <div className="p-4">
        {history?.length === 0 ? (
          <div className="text-center py-8 space-y-3">
            <Icon name="History" size={32} className="text-muted-foreground mx-auto" />
            <div>
              <p className="text-sm font-medium text-foreground">No Connection History</p>
              <p className="text-xs text-muted-foreground mt-1">
                Your device connection history will appear here
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {history?.map((device) => (
              <div key={device?.id} className="border border-muted rounded-lg overflow-hidden">
                {/* Device Header */}
                <div className="flex items-center justify-between p-4 bg-muted/20 hover:bg-muted/30 marine-transition">
                  <div className="flex items-center space-x-4 flex-1">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name={getDeviceIcon(device?.type)} size={20} className="text-primary" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <h4 className="text-sm font-medium text-foreground truncate">{device?.name}</h4>
                        <Icon 
                          name={getConnectionStatusIcon(device?.lastConnectionStatus)} 
                          size={14} 
                          className={getConnectionStatusColor(device?.lastConnectionStatus)} 
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">{device?.type}</p>
                      <p className="text-xs text-muted-foreground">
                        Last connected: {formatDate(device?.lastConnected)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onQuickConnect(device)}
                      iconName="Link"
                      iconPosition="left"
                    >
                      Connect
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleExpanded(device?.id)}
                      className="h-8 w-8"
                    >
                      <Icon 
                        name={expandedDevice === device?.id ? "ChevronUp" : "ChevronDown"} 
                        size={16} 
                      />
                    </Button>
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedDevice === device?.id && (
                  <div className="p-4 border-t border-muted space-y-4">
                    {/* Device Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">MAC Address</label>
                          <p className="text-sm font-mono text-foreground">{device?.macAddress}</p>
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Total Connections</label>
                          <p className="text-sm text-foreground">{device?.connectionCount}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div>
                          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Average Session</label>
                          <p className="text-sm text-foreground">{device?.averageSession}</p>
                        </div>
                        <div>
                          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Data Transferred</label>
                          <p className="text-sm text-foreground">{device?.totalDataTransferred}</p>
                        </div>
                      </div>
                    </div>

                    {/* Recent Sessions */}
                    <div>
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2 block">Recent Sessions</label>
                      <div className="space-y-2">
                        {device?.recentSessions?.map((session, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-muted/10 rounded">
                            <div className="flex items-center space-x-2">
                              <Icon 
                                name={getConnectionStatusIcon(session?.status)} 
                                size={12} 
                                className={getConnectionStatusColor(session?.status)} 
                              />
                              <span className="text-xs text-foreground">{formatDate(session?.timestamp)}</span>
                            </div>
                            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                              <span>Duration: {session?.duration}</span>
                              <span>Data: {session?.dataTransferred}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-2 border-t border-muted">
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" iconName="Settings" iconPosition="left">
                          Configure
                        </Button>
                        <Button variant="outline" size="sm" iconName="BarChart3" iconPosition="left">
                          Statistics
                        </Button>
                      </div>
                      
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        onClick={() => onRemoveDevice(device?.id)}
                        iconName="Trash2"
                        iconPosition="left"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ConnectionHistory;