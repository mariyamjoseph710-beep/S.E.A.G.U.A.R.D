import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TroubleshootingPanel = ({ onRunDiagnostic, onResetBluetooth }) => {
  const [diagnosticResults, setDiagnosticResults] = useState(null);
  const [isRunningDiagnostic, setIsRunningDiagnostic] = useState(false);
  const [expandedSection, setExpandedSection] = useState(null);

  const commonIssues = [
    {
      id: 'pairing-failed',
      title: 'Device Pairing Failed',
      description: 'Unable to establish connection with target device',
      icon: 'AlertCircle',
      color: 'error',
      solutions: [
        'Ensure device is in pairing mode',
        'Check if device is already connected to another system',
        'Clear Bluetooth cache and restart pairing process',
        'Verify device compatibility with marine protocols'
      ]
    },
    {
      id: 'connection-drops',
      title: 'Connection Keeps Dropping',
      description: 'Established connection becomes unstable or disconnects',
      icon: 'Wifi',
      color: 'warning',
      solutions: [
        'Check signal strength and reduce distance to device',
        'Remove interference sources (other Bluetooth devices)',
        'Update device firmware if available',
        'Adjust connection timeout settings'
      ]
    },
    {
      id: 'slow-data',
      title: 'Slow Data Transfer',
      description: 'Data streaming is slower than expected',
      icon: 'Gauge',
      color: 'warning',
      solutions: [
        'Reduce data polling frequency',
        'Enable data compression in settings',
        'Check for background applications using Bluetooth',
        'Verify device battery level is sufficient'
      ]
    },
    {
      id: 'no-devices',
      title: 'No Devices Found',
      description: 'Scanning does not discover any available devices',
      icon: 'Search',
      color: 'muted',
      solutions: [
        'Ensure Bluetooth is enabled on both devices',
        'Check device visibility settings',
        'Restart Bluetooth service',
        'Verify devices are within range (30 meters)'
      ]
    }
  ];

  const diagnosticTests = [
    { name: 'Bluetooth Adapter Status', status: 'pass', message: 'Adapter is active and functional' },
    { name: 'Driver Compatibility', status: 'pass', message: 'All drivers are up to date' },
    { name: 'Signal Interference', status: 'warning', message: 'Moderate interference detected' },
    { name: 'Power Management', status: 'pass', message: 'Power settings optimized' },
    { name: 'Protocol Support', status: 'pass', message: 'Marine protocols supported' }
  ];

  const handleRunDiagnostic = async () => {
    setIsRunningDiagnostic(true);
    
    // Simulate diagnostic process
    setTimeout(() => {
      setDiagnosticResults(diagnosticTests);
      setIsRunningDiagnostic(false);
      onRunDiagnostic();
    }, 3000);
  };

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pass':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'fail':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pass':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'fail':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getIssueColor = (color) => {
    switch (color) {
      case 'error':
        return 'text-error';
      case 'warning':
        return 'text-warning';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Troubleshooting</h3>
          <p className="text-sm text-muted-foreground">Diagnose and resolve connection issues</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRunDiagnostic}
            disabled={isRunningDiagnostic}
            loading={isRunningDiagnostic}
            iconName="Stethoscope"
            iconPosition="left"
          >
            Run Diagnostic
          </Button>
          
          <Button
            variant="destructive"
            size="sm"
            onClick={onResetBluetooth}
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset Bluetooth
          </Button>
        </div>
      </div>
      <div className="p-4 space-y-6">
        {/* Diagnostic Results */}
        {diagnosticResults && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Icon name="Activity" size={18} className="text-primary" />
              <h4 className="text-sm font-semibold text-foreground">Diagnostic Results</h4>
            </div>
            
            <div className="ml-6 space-y-2">
              {diagnosticResults?.map((test, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon 
                      name={getStatusIcon(test?.status)} 
                      size={16} 
                      className={getStatusColor(test?.status)} 
                    />
                    <span className="text-sm font-medium text-foreground">{test?.name}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{test?.message}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Running Diagnostic */}
        {isRunningDiagnostic && (
          <div className="flex items-center justify-center py-8">
            <div className="text-center space-y-3">
              <Icon name="Loader2" size={32} className="text-primary mx-auto animate-spin" />
              <p className="text-sm text-muted-foreground">Running system diagnostic...</p>
              <div className="flex items-center justify-center space-x-1">
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}

        {/* Common Issues */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Icon name="HelpCircle" size={18} className="text-secondary" />
            <h4 className="text-sm font-semibold text-foreground">Common Issues</h4>
          </div>
          
          <div className="ml-6 space-y-3">
            {commonIssues?.map((issue) => (
              <div key={issue?.id} className="border border-muted rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleSection(issue?.id)}
                  className="w-full flex items-center justify-between p-4 bg-muted/10 hover:bg-muted/20 marine-transition text-left"
                >
                  <div className="flex items-center space-x-3">
                    <Icon name={issue?.icon} size={16} className={getIssueColor(issue?.color)} />
                    <div>
                      <h5 className="text-sm font-medium text-foreground">{issue?.title}</h5>
                      <p className="text-xs text-muted-foreground">{issue?.description}</p>
                    </div>
                  </div>
                  <Icon 
                    name={expandedSection === issue?.id ? "ChevronUp" : "ChevronDown"} 
                    size={16} 
                    className="text-muted-foreground"
                  />
                </button>
                
                {expandedSection === issue?.id && (
                  <div className="p-4 border-t border-muted">
                    <h6 className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                      Recommended Solutions
                    </h6>
                    <ul className="space-y-2">
                      {issue?.solutions?.map((solution, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Icon name="ArrowRight" size={12} className="text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-xs text-foreground">{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Icon name="Zap" size={18} className="text-accent" />
            <h4 className="text-sm font-semibold text-foreground">Quick Actions</h4>
          </div>
          
          <div className="ml-6 grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button variant="outline" className="justify-start" iconName="RefreshCw" iconPosition="left">
              Restart Bluetooth Service
            </Button>
            <Button variant="outline" className="justify-start" iconName="Trash2" iconPosition="left">
              Clear Bluetooth Cache
            </Button>
            <Button variant="outline" className="justify-start" iconName="Download" iconPosition="left">
              Update Drivers
            </Button>
            <Button variant="outline" className="justify-start" iconName="Settings" iconPosition="left">
              Reset to Defaults
            </Button>
          </div>
        </div>

        {/* Contact Support */}
        <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
          <div className="flex items-start space-x-3">
            <Icon name="Headphones" size={18} className="text-primary mt-0.5" />
            <div>
              <h5 className="text-sm font-medium text-foreground">Need Additional Help?</h5>
              <p className="text-xs text-muted-foreground mt-1">
                If you're still experiencing issues, our technical support team is available 24/7 to assist with marine equipment connectivity.
              </p>
              <div className="flex items-center space-x-2 mt-3">
                <Button variant="outline" size="sm" iconName="Phone" iconPosition="left">
                  Call Support
                </Button>
                <Button variant="outline" size="sm" iconName="Mail" iconPosition="left">
                  Email Support
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TroubleshootingPanel;