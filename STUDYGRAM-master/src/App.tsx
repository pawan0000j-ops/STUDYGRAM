import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import GetStarted from "./pages/GetStarted";
import SignUp from "./pages/SignUp";
import NotFound from "./pages/NotFound";
import ExploreTopics from "./pages/ExploreTopics";
import ProtectedRoute from "./components/ProtectedRoute";
import StartLearning from "./pages/StartLearning";
import EnrolledCourses from "./pages/EnrolledCourses";
import BeginnerTopics from "./pages/BeginnerTopics";
import IntermediateTopics from "./pages/IntermediateTopics";
import AdvancedTopics from "./pages/AdvancedTopics";
import CoursePage from "./pages/CoursePage";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/get-started" element={<GetStarted />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/start-learning" element={<StartLearning />} />
            <Route
              path="/explore-topics"
              element={
                <ProtectedRoute>
                  <ExploreTopics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/enrolled-courses"
              element={
                <ProtectedRoute>
                  <EnrolledCourses />
                </ProtectedRoute>
              }
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route
              path="/topics/beginner"
              element={
                <ProtectedRoute>
                  <BeginnerTopics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/topics/intermediate"
              element={
                <ProtectedRoute>
                  <IntermediateTopics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/topics/advanced"
              element={
                <ProtectedRoute>
                  <AdvancedTopics />
                </ProtectedRoute>
              }
            />
            <Route
              path="/course/:id"
              element={
                <ProtectedRoute>
                  <CoursePage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
