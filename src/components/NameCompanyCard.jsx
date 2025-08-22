import React, { useEffect, useMemo, useState, useCallback } from "react";
import axios from "axios";
import {
  UserIcon,
  BuildingOffice2Icon,
  MapPinIcon,
  HomeIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClockIcon,
  LinkIcon,
  InformationCircleIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";

/* --------------------------------------------------------------------------------
   CollapsibleSection
   - Clickable header with chevron
   - Smooth height + opacity transition
   - Accessible (aria-expanded / aria-controls)
--------------------------------------------------------------------------------- */
const CollapsibleSection = ({
  id,
  title,
  initiallyOpen = true,
  onToggleStateChange,
  children,
  headerClassName = "",
  contentClassName = "",
}) => {
  const [open, setOpen] = useState(initiallyOpen);

  // Allow parent to control “expand/collapse all”
  useEffect(() => {
    if (typeof onToggleStateChange === "function") {
      onToggleStateChange(id, open);
    }
  }, [id, open, onToggleStateChange]);

  const toggle = () => setOpen((prev) => !prev);

  return (
    <section
      className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
      aria-labelledby={`${id}-header`}
    >
      <button
        id={`${id}-header`}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls={`${id}-content`}
        className={`w-full flex items-center justify-between px-5 py-4 text-left ${headerClassName}`}
      >
        <div className="flex items-center gap-3">
          {/* Accent bar */}
          <span className="w-1 h-6 bg-teal-600 rounded-full" />
          {/* Title node */}
          <div className="text-lg md:text-xl font-semibold text-gray-900">
            {title}
          </div>
        </div>
        <ChevronDownIcon
          className={`w-6 h-6 text-gray-500 transition-transform duration-200 ${
            open ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {/* Content wrapper with height animation */}
      <div
        id={`${id}-content`}
        className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${
          open ? "max-h-[1000px]" : "max-h-0"
        }`}
      >
        <div
          className={`px-5 pb-5 pt-1 opacity-100 transition-opacity duration-200 ${
            open ? "opacity-100" : "opacity-0"
          } ${contentClassName}`}
        >
          {children}
        </div>
      </div>
    </section>
  );
};

/* --------------------------------------------------------------------------------
   Tiny helpers
--------------------------------------------------------------------------------- */
const Row = ({ label, value, bordered = true }) => (
  <li
    className={`flex justify-between items-center ${
      bordered ? "border-b border-gray-200 pb-2" : ""
    }`}
  >
    <span className="font-medium text-gray-900">{label}</span>
    <span className="text-gray-800">{value}</span>
  </li>
);

const Pill = ({ children }) => (
  <span className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-medium hover:bg-teal-200 transition-colors">
    {children}
  </span>
);

/* --------------------------------------------------------------------------------
   Main Component
--------------------------------------------------------------------------------- */
const NameCompanyCard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // For global expand/collapse controls
  const sectionIds = useMemo(
    () => [
      "sec-name-company",
      "sec-billing-address",
      "sec-pricing",
      "sec-capabilities",
      "sec-websites",
      "sec-phone-status",
      "sec-languages",
      "sec-shipping-address",
      "sec-insurance",
      "sec-background",
      "sec-custom-fields",
      "sec-availability",
      "sec-doc-links",
    ],
    []
  );

  const [openMap, setOpenMap] = useState(() =>
    sectionIds.reduce((acc, id) => {
      acc[id] = true; // default open
      return acc;
    }, {})
  );

  const handleChildOpenChange = useCallback((id, open) => {
    setOpenMap((prev) => ({ ...prev, [id]: open }));
  }, []);

  

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.post(
          "https://api.thenotary.app/directory/getUserDetails",
          { username: "nandhakumar1411" }
        );
        if (response.data.status === 0 && response.data.userDirectory) {
          setUser(response.data.userDirectory);
        }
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
      <p className="text-center mt-6 text-gray-600 animate-pulse">
        Loading user details...
      </p>
    );
  if (!user)
    return (
      <p className="text-center mt-6 text-gray-600">No user data found.</p>
    );

  // Destructuring user data
  const {
    userId,
    billingAddress = {},
    shippingAddress = {},
    fullServices = [],
    insuranceCheck,
    capabilities = {},
    availability = {},
    customFields = {},
    spokenLanguages = [],
    backgroundCheck,
    websites = [],
    documentLinks = [],
  } = user;

  const fullName = userId?.fullName || "N/A";
  const companyName =
    userId?.businessInfo?.businessName &&
    userId.businessInfo.businessName !== ""
      ? userId.businessInfo.businessName
      : "N/A";
  const inBusinessSince = userId?.createdAt
    ? new Date(userId.createdAt).toLocaleDateString()
    : "N/A";
  const phone = userId?.phoneNumber || "N/A";
  const status = userId?.status || "Active";

  return (
    <div className="max-w-5xl mx-auto bg-gradient-to-r from-cyan-50 via-blue-50 to-indigo-100 shadow-lg p-6 md:p-8">
      {/* Header + Global controls */}
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <HomeIcon className="w-7 h-7 text-teal-600" />
          <h1 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-teal-600 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
            Profile Overview
          </h1>
        </div>

        
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Left Column */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Name & Company */}
          <CollapsibleSection
            id="sec-name-company"
            initiallyOpen={openMap["sec-name-company"]}
            onToggleStateChange={handleChildOpenChange}
            title={
              <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Name & Company
              </span>
            }
          >
            <div className="space-y-3">
              {/* Name */}
              <div className="flex items-center space-x-3 bg-gray-100 p-3 rounded-lg shadow-sm">
                <UserIcon className="w-6 h-6 text-teal-500" />
                <div>
                  <p className="text-gray-700 text-sm">Name</p>
                  <p className="font-semibold text-gray-900">{fullName}</p>
                </div>
              </div>

              {/* Company */}
              <div className="flex items-center space-x-3 bg-gray-100 p-3 rounded-lg shadow-sm">
                <BuildingOffice2Icon className="w-6 h-6 text-teal-500" />
                <div>
                  <p className="text-gray-700 text-sm">Company</p>
                  <p className="font-semibold text-gray-900">{companyName}</p>
                </div>
              </div>

              {/* In Business Since */}
              <div className="flex items-center space-x-3 bg-gray-100 p-3 rounded-lg shadow-sm">
                <BuildingOffice2Icon className="w-6 h-6 text-teal-500" />
                <div>
                  <p className="text-gray-700 text-sm">In Business Since</p>
                  <p className="font-semibold text-gray-900">
                    {inBusinessSince}
                  </p>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          {/* Billing Address */}
          <CollapsibleSection
            id="sec-billing-address"
            initiallyOpen={openMap["sec-billing-address"]}
            onToggleStateChange={handleChildOpenChange}
            title={
              <div className="flex items-center gap-2 text-teal-600">
                <MapPinIcon className="w-6 h-6" />
                <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Billing Address
                </span>
              </div>
            }
          >
            <ul className="space-y-2 text-gray-700">
              <Row
                label="Address"
                value={
                  <>
                    {billingAddress.address1 || "—"}
                    {billingAddress.address2
                      ? `, ${billingAddress.address2}`
                      : ""}
                  </>
                }
              />
              <Row
                label="Street"
                value={billingAddress.streetAddress || "—"}
              />
              <Row label="City" value={billingAddress.city || "—"} />
              <Row label="State" value={billingAddress.state || "—"} />
              <Row label="ZIP" value={billingAddress.zip || "—"} />
              <Row label="Area" value={billingAddress.area || "—"} bordered={false} />
              <Row
                label="Preferred"
                value={billingAddress.preferred ? "Yes" : "No"}
                bordered={false}
              />
            </ul>
          </CollapsibleSection>

          {/* Pricing Information */}
          {fullServices.length > 0 && (
            <CollapsibleSection
              id="sec-pricing"
              initiallyOpen={openMap["sec-pricing"]}
              onToggleStateChange={handleChildOpenChange}
              title={
                <div className="flex items-center gap-2">
                  <InformationCircleIcon className="h-6 w-6 text-teal-600" />
                  <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Pricing Information
                  </span>
                </div>
              }
            >
              <div className="space-y-6">
                <ul className="space-y-2 text-gray-700">
                  {fullServices.map((service, index) => (
                    <li
                      key={service._id || `${service.name}-${index}`}
                      className={`flex justify-between items-center ${
                        index !== fullServices.length - 1
                          ? "border-b border-gray-200 pb-2"
                          : ""
                      }`}
                    >
                      <span className="font-medium text-gray-900">
                        {service.name}
                      </span>
                      <span className="text-gray-800 font-medium">
                        ${service.cost}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="text-gray-600 text-sm italic">
                  Rates are flexible and may vary depending on distance, timing,
                  and other factors. Final rates will be confirmed at the time
                  of hiring.
                </p>
              </div>
            </CollapsibleSection>
          )}

          {/* Capabilities */}
          {Object.keys(capabilities).length > 0 && (
            <CollapsibleSection
              id="sec-capabilities"
              initiallyOpen={openMap["sec-capabilities"]}
              onToggleStateChange={handleChildOpenChange}
              title={
                <div className="flex items-center gap-2 text-teal-600">
                  <Cog6ToothIcon className="w-6 h-6" />
                  <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Capabilities
                  </span>
                </div>
              }
            >
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(capabilities).map(([key, value]) => (
                  <label key={key} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={!!value}
                      readOnly
                      className="w-4 h-4 accent-teal-500"
                    />
                    <span className="capitalize">{key}</span>
                  </label>
                ))}
              </div>
            </CollapsibleSection>
          )}

          {/* Websites */}
          <CollapsibleSection
            id="sec-websites"
            initiallyOpen={openMap["sec-websites"]}
            onToggleStateChange={handleChildOpenChange}
            title={
              <div className="flex items-center space-x-2">
                <LinkIcon className="w-6 h-6 text-teal-500" />
                <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Websites
                </span>
              </div>
            }
          >
            {websites.length > 0 ? (
              <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <ul className="list-disc pl-5 space-y-2">
                  {websites.map((site, idx) => (
                    <li key={idx}>
                      <a
                        href={site}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-600 underline hover:text-teal-800 transition-colors break-all"
                      >
                        {site}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="text-gray-500 italic">No websites available.</p>
            )}
          </CollapsibleSection>
        </div>

        {/* Right Column */}
        <div className="flex-[1.4] flex flex-col gap-6">
          {/* Phone & Status */}
          <CollapsibleSection
            id="sec-phone-status"
            initiallyOpen={openMap["sec-phone-status"]}
            onToggleStateChange={handleChildOpenChange}
            title={
              <div className="flex items-center space-x-2">
                <svg
                  className="w-6 h-6 text-teal-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5h2l.4 2M7 13l3 3m0 0l4-4m-4 4V13m0-8h8m-8 0l-1-2m1 2l1 2"
                  />
                </svg>
                <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Phone & Status
                </span>
              </div>
            }
          >
            <div className="bg-white shadow-sm rounded-lg p-4 border border-gray-200">
              <ul className="space-y-2 text-gray-700">
                <Row label="Phone Number" value={phone} />
                <li className="flex justify-between items-center">
                  <span className="font-medium text-gray-900">Status</span>
                  <span
                    className={`px-2 py-1 rounded-full text-sm font-semibold ${
                      status.toLowerCase() === "active"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {status}
                  </span>
                </li>
              </ul>
            </div>
          </CollapsibleSection>

          {/* Spoken Languages */}
          {spokenLanguages.length > 0 && (
            <CollapsibleSection
              id="sec-languages"
              initiallyOpen={openMap["sec-languages"]}
              onToggleStateChange={handleChildOpenChange}
              title={
                <div className="flex items-center space-x-2">
                  <ChatBubbleLeftRightIcon className="h-6 w-6 text-teal-500" />
                  <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Spoken Languages
                  </span>
                </div>
              }
            >
              <div className="bg-white shadow-sm rounded-lg p-4 border border-gray-200">
                <div className="flex flex-wrap gap-3">
                  {spokenLanguages.map((lang, idx) => (
                    <Pill key={idx}>{lang}</Pill>
                  ))}
                </div>
              </div>
            </CollapsibleSection>
          )}

          {/* Shipping Address */}
          <CollapsibleSection
            id="sec-shipping-address"
            initiallyOpen={openMap["sec-shipping-address"]}
            onToggleStateChange={handleChildOpenChange}
            title={
              <div className="flex items-center gap-2 text-teal-600">
                <MapPinIcon className="w-6 h-6" />
                <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Shipping Address
                </span>
              </div>
            }
          >
            <ul className="space-y-2 text-gray-700">
              <Row
                label="Address"
                value={
                  <>
                    {shippingAddress.address1 || "—"}
                    {shippingAddress.address2
                      ? `, ${shippingAddress.address2}`
                      : ""}
                  </>
                }
              />
              <Row label="City" value={shippingAddress.city || "—"} />
              <Row label="State" value={shippingAddress.state || "—"} />
              <Row label="ZIP" value={shippingAddress.zip || "—"} />
              <Row
                label="Preferred"
                value={shippingAddress.preferred ? "Yes" : "No"}
                bordered={false}
              />
            </ul>
          </CollapsibleSection>

          {/* Insurance Information */}
          {insuranceCheck && (
            <CollapsibleSection
              id="sec-insurance"
              initiallyOpen={openMap["sec-insurance"]}
              onToggleStateChange={handleChildOpenChange}
              title={
                <div className="flex items-center space-x-2">
                  <ShieldCheckIcon className="h-6 w-6 text-teal-500" />
                  <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Insurance Information
                  </span>
                </div>
              }
            >
              <div className="bg-white shadow-sm rounded-lg p-4 border border-gray-200">
                <ul className="space-y-2 text-gray-700">
                  <Row
                    label="Insurer Name"
                    value={insuranceCheck.insurerName || "—"}
                  />
                  <Row
                    label="Insured Amount"
                    value={
                      typeof insuranceCheck.insuredAmount === "number"
                        ? `$${insuranceCheck.insuredAmount.toLocaleString()}`
                        : "—"
                    }
                  />
                  <Row
                    label="Start Date"
                    value={
                      insuranceCheck.startDate
                        ? new Date(
                            insuranceCheck.startDate
                          ).toLocaleDateString()
                        : "—"
                    }
                  />
                  <Row
                    label="End Date"
                    value={
                      insuranceCheck.endDate
                        ? new Date(
                            insuranceCheck.endDate
                          ).toLocaleDateString()
                        : "—"
                    }
                    bordered={false}
                  />
                </ul>
              </div>
            </CollapsibleSection>
          )}

          {/* Background Check */}
          {backgroundCheck?.isUploaded && (
            <CollapsibleSection
              id="sec-background"
              initiallyOpen={openMap["sec-background"]}
              onToggleStateChange={handleChildOpenChange}
              title={
                <div className="flex items-center gap-2">
                  <ShieldCheckIcon className="w-6 h-6 text-teal-500" />
                  <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Background Check
                  </span>
                </div>
              }
            >
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 shadow-sm">
                <ul className="divide-y divide-gray-200 text-gray-700">
                  <li className="flex justify-between items-center py-3">
                    <span className="font-medium text-gray-900">Name</span>
                    <span>{backgroundCheck.name || "—"}</span>
                  </li>
                  <li className="flex justify-between items-center py-3">
                    <span className="font-medium text-gray-900">Verified</span>
                    <span
                      className={`font-semibold ${
                        backgroundCheck.isVerified
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {backgroundCheck.isVerified ? "Yes" : "No"}
                    </span>
                  </li>
                  <li className="flex justify-between items-center py-3">
                    <span className="font-medium text-gray-900">
                      Start Date
                    </span>
                    <span>
                      {backgroundCheck.startDate
                        ? new Date(
                            backgroundCheck.startDate
                          ).toLocaleDateString()
                        : "—"}
                    </span>
                  </li>
                  <li className="flex justify-between items-center py-3">
                    <span className="font-medium text-gray-900">End Date</span>
                    <span>
                      {backgroundCheck.endDate
                        ? new Date(
                            backgroundCheck.endDate
                          ).toLocaleDateString()
                        : "—"}
                    </span>
                  </li>
                </ul>
              </div>
            </CollapsibleSection>
          )}

          {/* Custom Fields */}
          {Object.keys(customFields).length > 0 && (
            <CollapsibleSection
              id="sec-custom-fields"
              initiallyOpen={openMap["sec-custom-fields"]}
              onToggleStateChange={handleChildOpenChange}
              title={
                <div className="flex items-center gap-2">
                  <InformationCircleIcon className="h-6 w-6 text-teal-600" />
                  <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Custom Fields
                  </span>
                </div>
              }
            >
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 shadow-sm">
                <ul className="divide-y divide-gray-200 text-gray-700">
                  {Object.entries(customFields).map(([key, value], index) => (
                    <li
                      key={`${key}-${index}`}
                      className="flex justify-between items-center py-3"
                    >
                      <span className="font-medium text-gray-900">{key}</span>
                      <span className="text-gray-800">{`${value}`}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CollapsibleSection>
          )}

          {/* Availability */}
          <CollapsibleSection
            id="sec-availability"
            initiallyOpen={openMap["sec-availability"]}
            onToggleStateChange={handleChildOpenChange}
            title={
              <div className="flex items-center space-x-2">
                <ClockIcon className="w-6 h-7 text-black" />
                <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Availability
                </span>
              </div>
            }
          >
            {/* AM/PM */}
            <div className="flex items-center space-x-4 mb-4">
              <label className="flex items-center space-x-1 text-gray-600 text-sm">
                <input
                  type="checkbox"
                  checked={true}
                  readOnly
                  className="w-4 h-4 accent-teal-500"
                />
                <span>AM</span>
              </label>
              <label className="flex items-center space-x-1 text-gray-600 text-sm">
                <input
                  type="checkbox"
                  checked={true}
                  readOnly
                  className="w-4 h-4 accent-teal-500"
                />
                <span>PM</span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {Object.entries(availability)
                .filter(([day]) => day !== "am" && day !== "pm")
                .map(([day, available]) => (
                  <div key={day} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={!!available}
                      readOnly
                      className="w-4 h-4 accent-teal-500"
                    />
                    <span className="capitalize">{day}</span>
                  </div>
                ))}
            </div>
          </CollapsibleSection>

          {/* Document Links */}
          <CollapsibleSection
            id="sec-doc-links"
            initiallyOpen={openMap["sec-doc-links"]}
            onToggleStateChange={handleChildOpenChange}
            title={
              <div className="flex items-center space-x-2">
                <LinkIcon className="w-6 h-6 text-teal-500" />
                <span className="bg-gradient-to-r from-teal-500 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Document Links
                </span>
              </div>
            }
          >
            {documentLinks.length > 0 ? (
              <div className="space-y-4">
                {documentLinks.map((doc) => (
                  <div
                    key={doc._id}
                    className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col md:flex-row md:justify-between md:items-center"
                  >
                    <div className="space-y-2">
                      <p className="text-gray-800">
                        <span className="font-semibold text-gray-900">
                          Type:
                        </span>{" "}
                        {doc.documentType}
                      </p>
                      <p className="text-gray-800">
                        <span className="font-semibold text-gray-900">
                          Description:
                        </span>{" "}
                        {doc.description}
                      </p>
                      <p className="text-gray-500 text-sm">
                        <span className="font-medium">Uploaded At:</span>{" "}
                        {doc.uploadedAt
                          ? new Date(doc.uploadedAt).toLocaleDateString()
                          : "—"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 italic">
                No profile documents available.
              </p>
            )}
          </CollapsibleSection>
        </div>
      </div>
    </div>
  );
};

export default NameCompanyCard;
