import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertsPanel = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'emergency',
      title: 'Emergency Signal',
      vessel: 'Ocean Explorer',
      message: 'Distress signal activated - immediate assistance required',
      timestamp: '2 minutes ago',
      priority: 'critical',
      status: 'active',
      coordinates: '25.7617°N, 80.1918°W'
    },
    {
      id: 2,
      type: 'geofence',
      title: 'Geofence Violation',
      vessel: 'Sea Ranger',
      message: 'Vessel has exited authorized fishing zone',
      timestamp: '15 minutes ago',
      priority: 'high',
      status: 'active',
      coordinates: '25.8234°N, 80.2456°W'
    },
    {
      id: 3,
      type: 'maintenance',
      title: 'Maintenance Due',
      vessel: 'Blue Horizon',
      message: 'Scheduled maintenance overdue by 3 days',
      timestamp: '1 hour ago',
      priority: 'medium',
      status: 'pending',
      coordinates: '25.7891°N, 80.1345°W'
    },
    {
      id: 4,
      type: 'connection',
      title: 'Connection Lost',
      vessel: 'Wave Rider',
      message: 'Bluetooth connection lost - last known position available',
      timestamp: '2 hours ago',
      priority: 'low',
      status: 'acknowledged',
      coordinates: '25.7234°N, 80.1567°W'
    }
  ]);

  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const priorityOptions = [
    { value: 'all', label: 'All Priorities' },
    { value: 'critical', label: 'Critical' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'pending', label: 'Pending' },
    { value: 'acknowledged', label: 'Acknowledged' },
    { value: 'resolved', label: 'Resolved' }
  ];

  const getAlertIcon = (type) => {
    switch (type) {
      case 'emergency':
        return 'AlertTriangle';
      case 'geofence':
        return 'Shield';
      case 'maintenance':
        return 'Wrench';
      case 'connection':
        return 'WifiOff';
      default:
        return 'Bell';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical':
        return 'error';
      case 'high':
        return 'warning';
      case 'medium':
        return 'accent';
      case 'low':
        return 'muted';
      default:
        return 'muted';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'error';
      case 'pending':
        return 'warning';
      case 'acknowledged':
        return 'accent';
      case 'resolved':
        return 'success';
      default:
        return 'muted';
    }
  };

  const handleAlertAction = (alertId, action) => {
    setAlerts(prev => prev?.map(alert => 
      alert?.id === alertId 
        ? { ...alert, status: action === 'acknowledge' ? 'acknowledged' : 'resolved' }
        : alert
    ));
  };

  const handleEmergencyResponse = (alert) => {
    alert(`Emergency response initiated for ${alert?.vessel}\nCoordinates: ${alert?.coordinates}\nDispatching nearest coast guard unit.`);
  };

  const filteredAlerts = alerts?.filter(alert => {
    const matchesPriority = filterPriority === 'all' || alert?.priority === filterPriority;
    const matchesStatus = filterStatus === 'all' || alert?.status === filterStatus;
    return matchesPriority && matchesStatus;
  });

  const activeAlertsCount = alerts?.filter(alert => alert?.status === 'active')?.length;
  const criticalAlertsCount = alerts?.filter(alert => alert?.priority === 'critical')?.length;

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Icon name="Bell" size={20} className="text-primary" />
            {activeAlertsCount > 0 && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-error text-error-foreground rounded-full flex items-center justify-center text-xs font-bold">
                {activeAlertsCount}
              </div>
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Fleet Alerts</h3>
            <p className="text-sm text-muted-foreground">
              {criticalAlertsCount} critical, {activeAlertsCount} active
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          iconName="Settings"
          iconPosition="left"
        >
          Configure
        </Button>
      </div>
      {/* Filters */}
      <div className="p-4 border-b border-border">
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e?.target?.value)}
            className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {priorityOptions?.map(option => (
              <option key={option?.value} value={option?.value}>{option?.label}</option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e?.target?.value)}
            className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {statusOptions?.map(option => (
              <option key={option?.value} value={option?.value}>{option?.label}</option>
            ))}
          </select>
        </div>
      </div>
      {/* Alerts List */}
      <div className="max-h-96 overflow-y-auto">
        {filteredAlerts?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Icon name="CheckCircle" size={48} className="text-success mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No alerts</h3>
            <p className="text-sm text-muted-foreground">
              All systems are operating normally
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredAlerts?.map((alert) => (
              <div key={alert?.id} className="p-4 hover:bg-muted/30 marine-transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start space-x-3">
                    <div className={`w-8 h-8 rounded-lg bg-${getPriorityColor(alert?.priority)}/10 flex items-center justify-center flex-shrink-0`}>
                      <Icon 
                        name={getAlertIcon(alert?.type)} 
                        size={16} 
                        className={`text-${getPriorityColor(alert?.priority)}`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium text-foreground">{alert?.title}</h4>
                        <div className={`px-2 py-0.5 rounded-full bg-${getPriorityColor(alert?.priority)}/10`}>
                          <span className={`text-xs font-medium text-${getPriorityColor(alert?.priority)} capitalize`}>
                            {alert?.priority}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-1">{alert?.vessel}</p>
                      <p className="text-sm text-foreground">{alert?.message}</p>
                      <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                        <span>{alert?.timestamp}</span>
                        <span>{alert?.coordinates}</span>
                      </div>
                    </div>
                  </div>

                  <div className={`px-2 py-1 rounded-full bg-${getStatusColor(alert?.status)}/10 flex-shrink-0`}>
                    <span className={`text-xs font-medium text-${getStatusColor(alert?.status)} capitalize`}>
                      {alert?.status}
                    </span>
                  </div>
                </div>

                {/* Alert Actions */}
                <div className="flex items-center space-x-2">
                  {alert?.type === 'emergency' && alert?.status === 'active' && (
                    <Button
                      variant="destructive"
                      size="xs"
                      iconName="Siren"
                      iconPosition="left"
                      onClick={() => handleEmergencyResponse(alert)}
                    >
                      Emergency Response
                    </Button>
                  )}
                  
                  {alert?.status === 'active' && (
                    <Button
                      variant="outline"
                      size="xs"
                      iconName="Check"
                      onClick={() => handleAlertAction(alert?.id, 'acknowledge')}
                    >
                      Acknowledge
                    </Button>
                  )}
                  
                  {alert?.status === 'acknowledged' && (
                    <Button
                      variant="outline"
                      size="xs"
                      iconName="CheckCircle"
                      onClick={() => handleAlertAction(alert?.id, 'resolve')}
                    >
                      Resolve
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    size="xs"
                    iconName="MapPin"
                  >
                    Locate
                  </Button>

                  <Button
                    variant="ghost"
                    size="xs"
                    iconName="MessageSquare"
                  >
                    Contact
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertsPanel;``