import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  EnvelopeIcon,
  PhoneIcon,
  CheckBadgeIcon,
  CalendarDaysIcon,
  BuildingOffice2Icon,
} from "@heroicons/react/24/outline";

const ProfileDetails = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.post(
          "https://api.thenotary.app/directory/getUserDetails",
          { username: "nandhakumar1411" }
        );
        setUser(response.data.userDirectory);
      } catch (error) {
        console.error("Error fetching user details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading)
    return (
      <div className="text-center mt-10 text-gray-600 animate-pulse text-lg">
        Loading profile...
      </div>
    );
  if (!user)
    return (
      <div className="text-center mt-10 text-red-500 font-semibold">
        User not found
      </div>
    );

  const { userId, zipcodes, insuranceCheck, fullServices, yearsExp } = user;

  return (
    <div className="max-w-5xl mx-auto bg-gradient-to-r from-cyan-50 via-blue-50 to-indigo-100 shadow-xl p-8 border-gray-200 mt-10 flex flex-col md:flex-row gap-10">

      
      {/* Left - Profile Image */}
      <div className="flex flex-col items-center md:items-start gap-6 w-full md:w-1/5">
        <div className="relative">
          <img
            src={userId.photoURL || "/placeholder.png"}
            alt="Profile"
            className="w-40 h-40 rounded-full border-4 border-teal-500 shadow-md object-cover"
          />
          <span
            className="absolute bottom-2 right-2 bg-green-500 w-5 h-5 rounded-full border-2 border-white"
            title="Active"
          ></span>
        </div>

        {/* Extra Images / Thumbnails */}
        <div className="flex gap-3">
          <img
            src={userId.photoURL}
            alt="Thumb1"
            className="w-14 h-14 rounded-md object-cover border border-gray-300"
          />
          <div className="w-14 h-14 bg-gray-100 rounded-md flex items-center justify-center text-gray-400 font-bold">
            +
          </div>
          <div className="w-14 h-14 bg-gray-100 rounded-md flex items-center justify-center text-gray-400 font-bold">
            +
          </div>
        </div>
      </div>

      {/* Right - Details */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Name & Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-2">
              {userId.fullName}
              <CheckBadgeIcon className="w-6 h-6 text-blue-500" />
            </h1>
            <p className="text-gray-500 mt-1 flex items-center gap-2 text-sm">
              <BuildingOffice2Icon className="w-5 h-5" /> Notary Signing Agent
            </p>
          </div>
          <div className="mt-3 md:mt-0 text-gray-500 flex items-center gap-2 text-sm">
            <CalendarDaysIcon className="w-5 h-5" />
            <span>Zip Codes: {zipcodes.join(", ")}</span>
          </div>
        </div>

        {/* Professional Intro */}
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
            Professional Introduction
            <CheckBadgeIcon className="w-5 h-5 text-green-500 " />
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            
            
            I’m a mobile notary signing agent with{" "}
            <strong>{yearsExp}+ years</strong> of experience. I specialize in{" "}
            <strong>{fullServices.map((s) => s.name).join(", ")}</strong>.
            <br />
            E&O insured (${insuranceCheck.insuredAmount}) with{" "}
            {insuranceCheck.insurerName}. Thank you for your trust!
          </p>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row gap-6 mt-2">
          <div className="flex items-center gap-2 text-gray-700">
            <EnvelopeIcon className="w-5 h-5 text-teal-500 relative bottom-0.5" />
            <span>Email: </span>
            <a
              href={`mailto:${userId.email}`}
              className="text-teal-600 font-medium hover:underline"
            >
              {userId.email}
            </a>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <PhoneIcon className="w-5 h-5 text-teal-500 relative bottom-0.5" />
            <span>Phone: {userId.phoneNumber}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetails;
