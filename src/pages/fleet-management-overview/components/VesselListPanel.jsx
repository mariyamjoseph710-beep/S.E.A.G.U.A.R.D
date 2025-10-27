import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VesselListPanel = ({ vessels, selectedVessel, onVesselSelect, onBulkAction }) => {
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedVessels, setSelectedVessels] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'idle', label: 'Idle' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'offline', label: 'Offline' }
  ];

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSelectVessel = (vesselId) => {
    setSelectedVessels(prev => 
      prev?.includes(vesselId)
        ? prev?.filter(id => id !== vesselId)
        : [...prev, vesselId]
    );
  };

  const handleSelectAll = () => {
    const filteredVesselIds = getFilteredAndSortedVessels()?.map(v => v?.id);
    setSelectedVessels(
      selectedVessels?.length === filteredVesselIds?.length ? [] : filteredVesselIds
    );
  };

  const getFilteredAndSortedVessels = () => {
    let filtered = vessels?.filter(vessel => {
      const matchesSearch = vessel?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           vessel?.captain?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesStatus = filterStatus === 'all' || vessel?.status === filterStatus;
      return matchesSearch && matchesStatus;
    });

    return filtered?.sort((a, b) => {
      let aValue = a?.[sortField];
      let bValue = b?.[sortField];
      
      if (sortField === 'lastUpdate') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }
      
      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  };

  const getStatusBadge = (status, connectionStatus) => {
    const statusConfig = {
      active: { color: 'success', label: 'Active' },
      idle: { color: 'warning', label: 'Idle' },
      maintenance: { color: 'error', label: 'Maintenance' },
      offline: { color: 'muted', label: 'Offline' }
    };

    const config = statusConfig?.[status] || statusConfig?.offline;
    
    return (
      <div className="flex items-center space-x-2">
        <div className={`flex items-center space-x-1 px-2 py-1 rounded-full bg-${config?.color}/10`}>
          <div className={`w-2 h-2 rounded-full bg-${config?.color}`} />
          <span className={`text-xs font-medium text-${config?.color}`}>{config?.label}</span>
        </div>
        {connectionStatus === 'connected' && (
          <Icon name="Bluetooth" size={12} className="text-success" />
        )}
      </div>
    );
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return 'ArrowUpDown';
    return sortDirection === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  const filteredVessels = getFilteredAndSortedVessels();

  return (
    <div className="bg-card border border-border rounded-lg marine-shadow-card h-full flex flex-col">
      {/* Panel Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Icon name="List" size={20} className="text-primary" />
            <div>
              <h3 className="text-lg font-semibold text-foreground">Vessel List</h3>
              <p className="text-sm text-muted-foreground">{filteredVessels?.length} vessels</p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            onClick={() => onBulkAction('export', selectedVessels)}
          >
            Export
          </Button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search vessels or captains..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e?.target?.value)}
            className="px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {statusOptions?.map(option => (
              <option key={option?.value} value={option?.value}>{option?.label}</option>
            ))}
          </select>
        </div>

        {/* Bulk Actions */}
        {selectedVessels?.length > 0 && (
          <div className="flex items-center justify-between mt-3 p-2 bg-primary/5 border border-primary/20 rounded-lg">
            <span className="text-sm text-primary font-medium">
              {selectedVessels?.length} vessel(s) selected
            </span>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="xs"
                iconName="MessageSquare"
                onClick={() => onBulkAction('message', selectedVessels)}
              >
                Message
              </Button>
              <Button
                variant="outline"
                size="xs"
                iconName="AlertTriangle"
                onClick={() => onBulkAction('alert', selectedVessels)}
              >
                Alert
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Vessel Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full">
          <thead className="bg-muted/50 sticky top-0">
            <tr>
              <th className="p-3 text-left">
                <input
                  type="checkbox"
                  checked={selectedVessels?.length === filteredVessels?.length && filteredVessels?.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-border"
                />
              </th>
              <th className="p-3 text-left">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary marine-transition"
                >
                  <span>Vessel</span>
                  <Icon name={getSortIcon('name')} size={14} />
                </button>
              </th>
              <th className="p-3 text-left hidden md:table-cell">
                <button
                  onClick={() => handleSort('coordinates')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary marine-transition"
                >
                  <span>Position</span>
                  <Icon name={getSortIcon('coordinates')} size={14} />
                </button>
              </th>
              <th className="p-3 text-left">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary marine-transition"
                >
                  <span>Status</span>
                  <Icon name={getSortIcon('status')} size={14} />
                </button>
              </th>
              <th className="p-3 text-left hidden lg:table-cell">
                <button
                  onClick={() => handleSort('lastUpdate')}
                  className="flex items-center space-x-1 text-sm font-medium text-foreground hover:text-primary marine-transition"
                >
                  <span>Last Update</span>
                  <Icon name={getSortIcon('lastUpdate')} size={14} />
                </button>
              </th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredVessels?.map((vessel) => (
              <tr
                key={vessel?.id}
                className={`
                  border-b border-border marine-transition hover:bg-muted/30 cursor-pointer
                  ${selectedVessel?.id === vessel?.id ? 'bg-primary/5' : ''}
                `}
                onClick={() => onVesselSelect(vessel)}
              >
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={selectedVessels?.includes(vessel?.id)}
                    onChange={(e) => {
                      e?.stopPropagation();
                      handleSelectVessel(vessel?.id);
                    }}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-3">
                  <div>
                    <div className="font-medium text-foreground">{vessel?.name}</div>
                    <div className="text-sm text-muted-foreground">{vessel?.captain}</div>
                  </div>
                </td>
                <td className="p-3 hidden md:table-cell">
                  <div className="font-mono text-sm text-foreground">{vessel?.coordinates}</div>
                </td>
                <td className="p-3">
                  {getStatusBadge(vessel?.status, vessel?.connectionStatus)}
                </td>
                <td className="p-3 hidden lg:table-cell">
                  <div className="text-sm text-muted-foreground">{vessel?.lastUpdate}</div>
                </td>
                <td className="p-3">
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={(e) => {
                        e?.stopPropagation();
                        onVesselSelect(vessel);
                      }}
                      className="p-1 text-muted-foreground hover:text-primary marine-transition"
                      title="View on map"
                    >
                      <Icon name="MapPin" size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e?.stopPropagation();
                        alert(`Messaging ${vessel?.name}`);
                      }}
                      className="p-1 text-muted-foreground hover:text-primary marine-transition"
                      title="Send message"
                    >
                      <Icon name="MessageSquare" size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e?.stopPropagation();
                        alert(`More options for ${vessel?.name}`);
                      }}
                      className="p-1 text-muted-foreground hover:text-primary marine-transition"
                      title="More options"
                    >
                      <Icon name="MoreHorizontal" size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredVessels?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Icon name="Ship" size={48} className="text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No vessels found</h3>
            <p className="text-sm text-muted-foreground">
              {searchTerm || filterStatus !== 'all' ?'Try adjusting your search or filter criteria' :'No vessels are currently registered in the fleet'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VesselListPanel;