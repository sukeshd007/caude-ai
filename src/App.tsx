import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { RequireAuth, RequireOnboarded } from "./components/RequireAuth";

import Login from "./pages/Login";
import CheckEmail from "./pages/CheckEmail";
import VerifyEmailLink from "./pages/VerifyEmailLink";
import AccountSetup from "./pages/AccountSetup";
import NameSetup from "./pages/NameSetup";
import ImproveModels from "./pages/ImproveModels";
import Chat from "./pages/Chat";
import ChatsList from "./pages/ChatsList";
import ProjectsList from "./pages/ProjectsList";
import ProjectDetail from "./pages/ProjectDetail";
import FilesList from "./pages/FilesList";
import Settings from "./pages/Settings";
import ProfileSettings from "./pages/ProfileSettings";
import BillingSettings from "./pages/BillingSettings";
import CapabilitiesSettings from "./pages/CapabilitiesSettings";
import ConnectorsSettings from "./pages/ConnectorsSettings";
import BrowseConnectors from "./pages/BrowseConnectors";
import PermissionsSettings from "./pages/PermissionsSettings";
import AppearanceSettings from "./pages/AppearanceSettings";
import VoiceSettings from "./pages/VoiceSettings";
import TimeFocusSettings from "./pages/TimeFocusSettings";
import PrivacySettings from "./pages/PrivacySettings";
import SharedLinksSettings from "./pages/SharedLinksSettings";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/chat" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/check-email" element={<CheckEmail />} />
            <Route path="/verify" element={<VerifyEmailLink />} />

            <Route
              path="/onboarding/account"
              element={
                <RequireAuth>
                  <AccountSetup />
                </RequireAuth>
              }
            />
            <Route
              path="/onboarding/name"
              element={
                <RequireAuth>
                  <NameSetup />
                </RequireAuth>
              }
            />
            <Route
              path="/onboarding/improve-models"
              element={
                <RequireAuth>
                  <ImproveModels />
                </RequireAuth>
              }
            />

            <Route
              path="/chat"
              element={
                <RequireOnboarded>
                  <Chat />
                </RequireOnboarded>
              }
            />
            <Route
              path="/chat/:chatId"
              element={
                <RequireOnboarded>
                  <Chat />
                </RequireOnboarded>
              }
            />
            <Route
              path="/chats"
              element={
                <RequireOnboarded>
                  <ChatsList />
                </RequireOnboarded>
              }
            />
            <Route
              path="/projects"
              element={
                <RequireOnboarded>
                  <ProjectsList />
                </RequireOnboarded>
              }
            />
            <Route
              path="/projects/:projectId"
              element={
                <RequireOnboarded>
                  <ProjectDetail />
                </RequireOnboarded>
              }
            />
            <Route
              path="/files"
              element={
                <RequireOnboarded>
                  <FilesList />
                </RequireOnboarded>
              }
            />

            <Route
              path="/settings"
              element={
                <RequireOnboarded>
                  <Settings />
                </RequireOnboarded>
              }
            />
            <Route
              path="/settings/profile"
              element={
                <RequireOnboarded>
                  <ProfileSettings />
                </RequireOnboarded>
              }
            />
            <Route
              path="/settings/billing"
              element={
                <RequireOnboarded>
                  <BillingSettings />
                </RequireOnboarded>
              }
            />
            <Route
              path="/settings/capabilities"
              element={
                <RequireOnboarded>
                  <CapabilitiesSettings />
                </RequireOnboarded>
              }
            />
            <Route
              path="/settings/connectors"
              element={
                <RequireOnboarded>
                  <ConnectorsSettings />
                </RequireOnboarded>
              }
            />
            <Route
              path="/settings/connectors/browse"
              element={
                <RequireOnboarded>
                  <BrowseConnectors />
                </RequireOnboarded>
              }
            />
            <Route
              path="/settings/permissions"
              element={
                <RequireOnboarded>
                  <PermissionsSettings />
                </RequireOnboarded>
              }
            />
            <Route
              path="/settings/appearance"
              element={
                <RequireOnboarded>
                  <AppearanceSettings />
                </RequireOnboarded>
              }
            />
            <Route
              path="/settings/voice"
              element={
                <RequireOnboarded>
                  <VoiceSettings />
                </RequireOnboarded>
              }
            />
            <Route
              path="/settings/time-focus"
              element={
                <RequireOnboarded>
                  <TimeFocusSettings />
                </RequireOnboarded>
              }
            />
            <Route
              path="/settings/privacy"
              element={
                <RequireOnboarded>
                  <PrivacySettings />
                </RequireOnboarded>
              }
            />
            <Route
              path="/settings/shared-links"
              element={
                <RequireOnboarded>
                  <SharedLinksSettings />
                </RequireOnboarded>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
