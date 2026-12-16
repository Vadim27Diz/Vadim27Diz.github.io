import { Navigate, Route, Routes } from "react-router-dom";
import PhoneFrame from "./PhoneFrame";

export default function PrototypeApp() {
  return (
    <Routes>
      <Route index element={<Navigate to="onboarding-1" replace />} />
      <Route path=":screenId" element={<PhoneFrame />} />
    </Routes>
  );
}
