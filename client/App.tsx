import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Splash from "./pages/Splash";
import Onboarding from "./pages/Onboarding";
import Auth from "./pages/Auth";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import Specialties from "./pages/Specialties";
import Cardiology from "./pages/Cardiology";
import Dermatology from "./pages/Dermatology";
import GeneralMedicine from "./pages/GeneralMedicine";
import Gynecology from "./pages/Gynecology";
import Odontology from "./pages/Odontology";
import Oncology from "./pages/Oncology";
import Ophtamology from "./pages/Ophtamology";
import Orthopedics from "./pages/Orthopedics";
import Doctors from "./pages/Doctors";
import Favorite from "./pages/Favorite";
import Rating from "./pages/Rating";
import DoctorInfo from "./pages/DoctorInfo";
import FemaleDoctors from "./pages/FemaleDoctors";
import MaleDoctors from "./pages/MaleDoctors";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/home" element={<Home />} />
          <Route path="/specialties" element={<Specialties />} />
          <Route path="/specialties/cardiology" element={<Cardiology />} />
          <Route path="/specialties/dermatology" element={<Dermatology />} />
          <Route path="/specialties/general-medicine" element={<GeneralMedicine />} />
          <Route path="/specialties/gynecology" element={<Gynecology />} />
          <Route path="/specialties/odontology" element={<Odontology />} />
          <Route path="/specialties/oncology" element={<Oncology />} />
          <Route path="/specialties/ophtamology" element={<Ophtamology />} />
          <Route path="/specialties/orthopedics" element={<Orthopedics />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/rating" element={<Rating />} />
          <Route path="/doctor/:id" element={<DoctorInfo />} />
          <Route path="/doctors/female" element={<FemaleDoctors />} />
          <Route path="/doctors/male" element={<MaleDoctors />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

const rootElement = document.getElementById("root");
if (rootElement && !rootElement.hasChildNodes()) {
  createRoot(rootElement).render(<App />);
}
