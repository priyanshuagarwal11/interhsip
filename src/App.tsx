import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Patient Module
import PatientLogin from "./pages/PatientLogin";
import ReportsLocker from "./pages/ReportsLocker";
import ReportDetails from "./pages/ReportDetails";

// Doctor Module
import DoctorLogin from "./pages/DoctorLogin";
import DoctorAppointments from "./pages/DoctorAppointments";
import BookAppointment from "./pages/BookAppointment";
import PatientProfile from "./pages/PatientProfile";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<PatientLogin />} />
          <Route path="/home" element={<Index />} />

          {/* Patient Module Routes */}
          <Route path="/reports" element={<ReportsLocker />} />
          <Route path="/report/:id" element={<ReportDetails />} />

          {/* Doctor Module Routes */}
          <Route path="/doctor/login" element={<DoctorLogin />} />
          <Route path="/doctor/appointments" element={<DoctorAppointments />} />
          <Route path="/doctor/book" element={<BookAppointment />} />
          <Route path="/doctor/patient/:id" element={<PatientProfile />} />

          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
