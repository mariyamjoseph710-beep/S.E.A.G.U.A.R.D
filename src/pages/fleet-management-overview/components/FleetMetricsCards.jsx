import React from 'react';
import Icon from '../../../components/AppIcon';

const FleetMetricsCards = () => {
  const metricsData = [
    {
      id: 1,
      title: "Total Vessels",
      value: "24",
      change: "+2",
      changeType: "positive",
      icon: "Ship",
      color: "primary",
      description: "Active fleet size"
    },
    {
      id: 2,
      title: "Connected Devices",
      value: "18",
      change: "-1",
      changeType: "negative",
      icon: "Bluetooth",
      color: "success",
      description: "Bluetooth connections"
    },
    {
      id: 3,
      title: "Active Alerts",
      value: "3",
      change: "+1",
      changeType: "warning",
      icon: "AlertTriangle",
      color: "warning",
      description: "Requires attention"
    },
    {
      id: 4,
      title: "Operational Status",
      value: "92%",
      change: "+5%",
      changeType: "positive",
      icon: "Activity",
      color: "success",
      description: "Fleet efficiency"
    }
  ];

  const getChangeColor = (type) => {
    switch (type) {
      case 'positive':
        return 'text-success';
      case 'negative':
        return 'text-error';
      case 'warning':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  const getChangeIcon = (type) => {
    switch (type) {
      case 'positive':
        return 'TrendingUp';
      case 'negative':
        return 'TrendingDown';
      case 'warning':
        return 'AlertCircle';
      default:
        return 'Minus';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {metricsData?.map((metric) => (
        <div
          key={metric?.id}
          className="bg-card border border-border rounded-lg p-4 marine-shadow-card marine-transition hover:marine-shadow-modal"
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`w-10 h-10 rounded-lg bg-${metric?.color}/10 flex items-center justify-center`}>
              <Icon 
                name={metric?.icon} 
                size={20} 
                className={`text-${metric?.color}`}
              />
            </div>
            <div className={`flex items-center space-x-1 ${getChangeColor(metric?.changeType)}`}>
              <Icon name={getChangeIcon(metric?.changeType)} size={14} />
              <span className="text-xs font-medium">{metric?.change}</span>
            </div>
          </div>
          
          <div className="space-y-1">
            <h3 className="text-2xl font-bold text-foreground">{metric?.value}</h3>
            <p className="text-sm font-medium text-foreground">{metric?.title}</p>
            <p className="text-xs text-muted-foreground">{metric?.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FleetMetricsCards;