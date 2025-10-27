import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import BluetoothConnectionManager from './pages/bluetooth-connection-manager';
import NavigationSettings from './pages/navigation-settings';
import FleetManagementOverview from './pages/fleet-management-overview';
import LiveTrackingDashboard from './pages/live-tracking-dashboard';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LiveTrackingDashboard />} />
        <Route path="/bluetooth-connection-manager" element={<BluetoothConnectionManager />} />
        <Route path="/navigation-settings" element={<NavigationSettings />} />
        <Route path="/fleet-management-overview" element={<FleetManagementOverview />} />
        <Route path="/live-tracking-dashboard" element={<LiveTrackingDashboard />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
