import React from "react";
import ProfileDetails from "./components/ProfileDetails";
import EmailForm from "./components/EmailForm";
import NameCompanyCard from "./components/NameCompanyCard"; // ✅ Import NameCompanyCard

const App = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <ProfileDetails />
      <EmailForm />
      <NameCompanyCard /> {/* Add the new card below the email form */}
    </div>
  );
};

export default App;
