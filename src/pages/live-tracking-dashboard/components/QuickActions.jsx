import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ connectionStatus, onEmergencyBroadcast, onRefreshData }) => {
  const [isEmergencyMode, setIsEmergencyMode] = useState(false);
  const [showEmergencyConfirm, setShowEmergencyConfirm] = useState(false);

  const handleEmergencyClick = () => {
    if (isEmergencyMode) {
      // Cancel emergency
      setIsEmergencyMode(false);
      setShowEmergencyConfirm(false);
    } else {
      // Show confirmation
      setShowEmergencyConfirm(true);
    }
  };

  const handleEmergencyConfirm = () => {
    setIsEmergencyMode(true);
    setShowEmergencyConfirm(false);
    onEmergencyBroadcast();
    
    // Auto-cancel emergency after 5 minutes for demo
    setTimeout(() => {
      setIsEmergencyMode(false);
    }, 300000);
  };

  const handleEmergencyCancel = () => {
    setShowEmergencyConfirm(false);
  };

  const quickActionButtons = [
    {
      id: 'refresh',
      label: 'Refresh',
      icon: 'RefreshCw',
      variant: 'outline',
      disabled: connectionStatus !== 'connected',
      onClick: onRefreshData,
      tooltip: 'Refresh vessel data'
    },
    {
      id: 'center-map',
      label: 'Center Map',
      icon: 'Crosshair',
      variant: 'outline',
      disabled: connectionStatus !== 'connected',
      onClick: () => console.log('Center map'),
      tooltip: 'Center map on fleet'
    },
    {
      id: 'export',
      label: 'Export',
      icon: 'Download',
      variant: 'outline',
      disabled: connectionStatus !== 'connected',
      onClick: () => console.log('Export data'),
      tooltip: 'Export tracking data'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'Settings',
      variant: 'ghost',
      disabled: false,
      onClick: () => window.location.href = '/navigation-settings',
      tooltip: 'Open settings'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      <div className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">Quick Actions</h3>
          <div className="flex items-center space-x-1">
            <div className={`w-2 h-2 rounded-full ${
              connectionStatus === 'connected' ? 'bg-success marine-pulse' : 'bg-muted-foreground'
            }`} />
            <span className="text-xs text-muted-foreground">
              {connectionStatus === 'connected' ? 'Live' : 'Offline'}
            </span>
          </div>
        </div>

        {/* Emergency Section */}
        <div className="mb-4">
          {!showEmergencyConfirm && (
            <Button
              variant={isEmergencyMode ? 'destructive' : 'outline'}
              fullWidth
              iconName={isEmergencyMode ? 'AlertTriangle' : 'AlertTriangle'}
              iconPosition="left"
              onClick={handleEmergencyClick}
              className={`${isEmergencyMode ? 'marine-pulse' : ''}`}
            >
              {isEmergencyMode ? 'Cancel Emergency' : 'Emergency Broadcast'}
            </Button>
          )}

          {/* Emergency Confirmation */}
          {showEmergencyConfirm && (
            <div className="bg-error/5 border border-error/20 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="AlertTriangle" size={16} className="text-error" />
                <span className="text-sm font-medium text-error">Confirm Emergency Broadcast</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                This will send an emergency signal to all connected vessels and coast guard stations.
              </p>
              <div className="flex items-center space-x-2">
                <Button
                  variant="destructive"
                  size="sm"
                  iconName="AlertTriangle"
                  iconPosition="left"
                  onClick={handleEmergencyConfirm}
                  className="flex-1"
                >
                  Confirm
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleEmergencyCancel}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Emergency Active Status */}
        {isEmergencyMode && (
          <div className="mb-4 p-3 bg-error/10 border border-error/30 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-3 h-3 bg-error rounded-full marine-pulse" />
              <span className="text-sm font-semibold text-error">Emergency Active</span>
            </div>
            <p className="text-xs text-error/80">
              Broadcasting emergency signal to all stations
            </p>
          </div>
        )}

        {/* Action Buttons Grid */}
        <div className="grid grid-cols-2 gap-2">
          {quickActionButtons?.map((action) => (
            <Button
              key={action?.id}
              variant={action?.variant}
              size="sm"
              disabled={action?.disabled}
              iconName={action?.icon}
              iconPosition="left"
              onClick={action?.onClick}
              title={action?.tooltip}
              className="text-xs"
            >
              {action?.label}
            </Button>
          ))}
        </div>

        {/* Connection Status Message */}
        {connectionStatus !== 'connected' && (
          <div className="mt-4 p-3 bg-muted/50 border border-border rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Info" size={14} className="text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground">Limited Functionality</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Some actions require an active Bluetooth connection to marine devices.
            </p>
            <Button
              variant="outline"
              size="sm"
              iconName="Bluetooth"
              iconPosition="left"
              onClick={() => window.location.href = '/bluetooth-connection-manager'}
              className="mt-2 text-xs"
            >
              Connect Device
            </Button>
          </div>
        )}

        {/* Last Action Timestamp */}
        <div className="mt-4 pt-3 border-t border-border">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Last Action:</span>
            <span className="text-muted-foreground font-mono">
              {new Date()?.toLocaleTimeString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;