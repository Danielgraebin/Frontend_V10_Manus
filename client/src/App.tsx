import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";
import { RequireAuth } from "./components/RouteGuards";
import Login from "./pages/Login";
import UserConsole from "./pages/UserConsole";
import AdminConsole from "./pages/AdminConsole";
import NotFound from "./pages/NotFound";

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      
      <Route path="/app">
        <RequireAuth requiredRole="user">
          <UserConsole />
        </RequireAuth>
      </Route>
      
      <Route path="/admin">
        <RequireAuth requiredRole="admin">
          <AdminConsole />
        </RequireAuth>
      </Route>

      <Route path="/" component={Login} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
