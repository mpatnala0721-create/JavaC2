
import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  FaSearch,
  FaEye,
  FaEdit,
  FaTrash,
  FaTimes,
  FaCheck,
  FaBan,
} from "react-icons/fa";

const initialPurohits = [
  {
    id: "PH001",
    name: "Pandit Ravi Sharma",
    services: [
      "Griha Pravesh",
      "Satyanarayana Puja",
      "Ganapathi Homam",
      "Navagraha Shanti",
      "Vastu Puja",
    ],
    mobile: "+91 98765 11101",
    email: "ravi.sharma@gmail.com",
    experience: "12 Years",
    languages: ["Hindi", "Telugu"],
    location: "Hyderabad",
    status: "Accepted",
    photo: "https://pbs.twimg.com/profile_images/1366809141591891968/-0l8DLln_400x400.jpg",
    idProof:
      "https://img.freepik.com/premium-vector/aadhaar-pan-card-vector-design-demo-aadhaar-card-pan-card-identification-card-india_789916-8849.jpg",
    documents:
      "https://content3.jdmagicbox.com/v2/comp/kolkata/u1/033pxx33.xx33.230808203803.c7u1/catalogue/purohit-ratna-bholanath-mukherjee-new-town-kolkata-priests-umis8khfj9.jpg",
    rating: 4.5,
    blocked: false,
  },
  {
    id: "PH002",
    name: "Pandit Srinivas Rao",
    services: ["Lakshmi Puja", "Ayudha Puja"],
    mobile: "+91 98765 11102",
    email: "srinivas.rao@gmail.com",
    experience: "10 Years",
    languages: ["Telugu", "Sanskrit"],
    location: "Vijayawada",
    status: "Pending",
    photo: "https://hindupriestdewansha.com.au/wp-content/uploads/2022/04/Hindu-Priest-Aacharya-Pandit-Dewansha-Australia-7.png",
    idProof:
      "https://img.freepik.com/premium-vector/aadhaar-pan-card-vector-design-demo-aadhaar-card-pan-card-identification-card-india_789916-8849.jpg",
    documents:
      "https://content3.jdmagicbox.com/v2/comp/kolkata/u1/033pxx33.xx33.230808203803.c7u1/catalogue/purohit-ratna-bholanath-mukherjee-new-town-kolkata-priests-umis8khfj9.jpg",
    rating: 4.2,
    blocked: false,
  },
  {
    id: "PH003",
    name: "Pandit Ravisastri Sharma",
    services: ["Griha Pravesh", "Satyanarayana Puja", "Vastu Puja"],
    mobile: "+91 98765 11185",
    email: "ravisastri.sharma@gmail.com",
    experience: "12 Years",
    languages: ["Hindi", "Telugu"],
    location: "Hyderabad",
    status: "Accepted",
    photo: "https://randomuser.me/api/portraits/men/11.jpg",
    idProof:
      "https://img.freepik.com/premium-vector/aadhaar-pan-card-vector-design-demo-aadhaar-card-pan-card-identification-card-india_789916-8849.jpg",
    documents:
      "https://content3.jdmagicbox.com/v2/comp/kolkata/u1/033pxx33.xx33.230808203803.c7u1/catalogue/purohit-ratna-bholanath-mukherjee-new-town-kolkata-priests-umis8khfj9.jpg",
    rating: 4.5,
    blocked: false,
  },
  {
    id: "PH004",
    name: "Pavan Sharma",
    services: [
      "Satyanarayana Puja",
      "Ganapathi Homam",
      "Navagraha Shanti",
      "Vastu Puja",
    ],
    mobile: "+91 98765 11178",
    email: "pavan.sharma@gmail.com",
    experience: "12 Years",
    languages: ["Hindi", "Telugu"],
    location: "Hyderabad",
    status: "Pending",
    photo: "https://hindupriestdewansha.com.au/wp-content/uploads/2022/04/Hindu-Priest-Aacharya-Pandit-Dewansha-Australia-7.png",
    idProof:
      "https://img.freepik.com/premium-vector/aadhaar-pan-card-vector-design-demo-aadhaar-card-pan-card-identification-card-india_789916-8849.jpg",
    documents:
      "https://content3.jdmagicbox.com/v2/comp/kolkata/u1/033pxx33.xx33.230808203803.c7u1/catalogue/purohit-ratna-bholanath-mukherjee-new-town-kolkata-priests-umis8khfj9.jpg",
    rating: 4.5,
    blocked: false,
  },
  {
    id: "PH005",
    name: "Pandit Raju Sharma",
    services: ["Ganapathi Homam", "Navagraha Shanti", "Vastu Puja"],
    mobile: "+91 98765 11179",
    email: "raju.sharma@gmail.com",
    experience: "5 Years",
    languages: ["Hindi", "Telugu"],
    location: "Hyderabad",
    status: "Pending",
    photo: "https://hindupriestdewansha.com.au/wp-content/uploads/2022/04/Hindu-Priest-Aacharya-Pandit-Dewansha-Australia-7.png",
    idProof:
      "https://img.freepik.com/premium-vector/aadhaar-pan-card-vector-design-demo-aadhaar-card-pan-card-identification-card-india_789916-8849.jpg",
    documents:
      "https://content3.jdmagicbox.com/v2/comp/kolkata/u1/033pxx33.xx33.230808203803.c7u1/catalogue/purohit-ratna-bholanath-mukherjee-new-town-kolkata-priests-umis8khfj9.jpg",
    rating: 4.5,
    blocked: false,
  },
  {
    id: "PH006",
    name: "Pandit Srinivas Sharma",
    services: [
      "Griha Pravesh",
      "Satyanarayana Puja",
      "Ganapathi Homam",
      "Navagraha Shanti",
      "Vastu Puja",
    ],
    mobile: "+91 98765 11196",
    email: "srinivas.sharma@gmail.com",
    experience: "8 Years",
    languages: ["Hindi", "Telugu"],
    location: "Hyderabad",
    status: "Accepted",
    photo: "https://hindupriestdewansha.com.au/wp-content/uploads/2022/04/Hindu-Priest-Aacharya-Pandit-Dewansha-Australia-7.png",
    idProof:
      "https://img.freepik.com/premium-vector/aadhaar-pan-card-vector-design-demo-aadhaar-card-pan-card-identification-card-india_789916-8849.jpg",
    documents:
      "https://content3.jdmagicbox.com/v2/comp/kolkata/u1/033pxx33.xx33.230808203803.c7u1/catalogue/purohit-ratna-bholanath-mukherjee-new-town-kolkata-priests-umis8khfj9.jpg",
    rating: 4.5,
    blocked: false,
  },
  {
    id: "PH007",
    name: "Pandit Damodar Sharma",
    services: [
      "Griha Pravesh",
      "Satyanarayana Puja",
      "Ganapathi Homam",
      "Navagraha Shanti",
      "Vastu Puja",
    ],
    mobile: "+91 98765 11145",
    email: "damu.sharma@gmail.com",
    experience: "15 Years",
    languages: ["Hindi", "Telugu"],
    location: "Hyderabad",
    status: "Accepted",
    photo: "https://pbs.twimg.com/profile_images/1366809141591891968/-0l8DLln_400x400.jpg",
    idProof:
      "https://img.freepik.com/premium-vector/aadhaar-pan-card-vector-design-demo-aadhaar-card-pan-card-identification-card-india_789916-8849.jpg",
    documents:
      "https://content3.jdmagicbox.com/v2/comp/kolkata/u1/033pxx33.xx33.230808203803.c7u1/catalogue/purohit-ratna-bholanath-mukherjee-new-town-kolkata-priests-umis8khfj9.jpg",
    rating: 4.5,
    blocked: false,
  },
  {
    id: "PH008",
    name: "Pandit Ankoor Sharma",
    services: [
      "Griha Pravesh",
      "Satyanarayana Puja",
      "Ganapathi Homam",
      "Navagraha Shanti",
      "Vastu Puja",
    ],
    mobile: "+91 98765 11154",
    email: "ankoor.sharma@gmail.com",
    experience: "12 Years",
    languages: ["Hindi", "Telugu"],
    location: "Hyderabad",
    status: "Pending",
    photo: "https://randomuser.me/api/portraits/men/11.jpg",
    idProof:
      "https://img.freepik.com/premium-vector/aadhaar-pan-card-vector-design-demo-aadhaar-card-pan-card-identification-card-india_789916-8849.jpg",
    documents:
      "https://content3.jdmagicbox.com/v2/comp/kolkata/u1/033pxx33.xx33.230808203803.c7u1/catalogue/purohit-ratna-bholanath-mukherjee-new-town-kolkata-priests-umis8khfj9.jpg",
    rating: 4.5,
    blocked: false,
  },
];

// ✅ Improved scroll lock (completely removes top/bottom white strip)
let scrollY = 0;

const lockScroll = () => {
  scrollY = window.scrollY;
  document.body.style.position = "fixed";
  document.body.style.top = `-${scrollY}px`;
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.width = "100%";
  document.body.style.overflow = "hidden";
};

const unlockScroll = () => {
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.body.style.width = "";
  document.body.style.overflow = "";
  window.scrollTo(0, scrollY);
};


/* -------------------------
   Main Component
   ------------------------- */
export default function PurohitList() {
  const [purohits, setPurohits] = useState(initialPurohits);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [selectedPurohit, setSelectedPurohit] = useState(null);
  const [step, setStep] = useState(1);
  const [editMode, setEditMode] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [purohitToDelete, setPurohitToDelete] = useState(null);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [showServices, setShowServices] = useState(false);
  const [serviceList, setServiceList] = useState([]);

  /* ---------- Filtering + Sorting ---------- */
  const filteredPurohits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = purohits.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.mobile.toLowerCase().includes(q)
    );
    return filtered.sort((a, b) =>
      a.status === "Pending" && b.status !== "Pending" ? -1 : 1
    );
  }, [searchQuery, purohits]);

  useEffect(() => setPage(1), [searchQuery, purohits]);

  // 🔒 Handle scroll lock when Services popup opens/closes
    useEffect(() => {
    if (showServices) lockScroll();
    return () => unlockScroll();
  }, [showServices]);

  // ✅ keep this
  useEffect(() => {
    if (showDeleteConfirm) lockScroll();
    return () => unlockScroll();
  }, [showDeleteConfirm]);

  // ✅ keep this
  useEffect(() => {
    if (showSuccessPopup) lockScroll();
    return () => unlockScroll();
  }, [showSuccessPopup]);


  const total = filteredPurohits.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;
  const pageRows = filteredPurohits.slice(start, start + pageSize);

  /* ---------- Handlers ---------- */
  const handleView = (p) => {
    setSelectedPurohit({ ...p });
    setEditMode(false);
    setStep(1);
  };

  const handleEdit = (p) => {
    setSelectedPurohit({ ...p });
    setEditMode(true);
    setStep(1);
  };

  const handleDeleteClick = (p) => {
    setPurohitToDelete(p);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setPurohits((prev) => prev.filter((x) => x.id !== purohitToDelete.id));
    setShowDeleteConfirm(false);
    setSuccessMessage(`Purohit "${purohitToDelete.name}" deleted successfully!`);
    setShowSuccessPopup(true);
    setTimeout(() => setShowSuccessPopup(false), 2200);
  };

  const updateField = (field, value) => {
    setSelectedPurohit((prev) => ({ ...prev, [field]: value }));
  };

  const updateRecord = () => {
    setPurohits((prev) =>
      prev.map((p) => (p.id === selectedPurohit.id ? selectedPurohit : p))
    );
    setSelectedPurohit(null);
    setSuccessMessage("Purohit updated successfully!");
    setShowSuccessPopup(true);
    setTimeout(() => setShowSuccessPopup(false), 2000);
  };

  const acceptPurohit = () => {
    setPurohits((prev) =>
      prev.map((p) =>
        p.id === selectedPurohit.id ? { ...p, status: "Accepted" } : p
      )
    );
    setSelectedPurohit(null);
    setSuccessMessage("Purohit accepted successfully!");
    setShowSuccessPopup(true);
    setTimeout(() => setShowSuccessPopup(false), 2000);
  };

  const declinePurohit = () => {
    if (window.confirm("Decline this Purohit?")) {
      setPurohits((prev) => prev.filter((p) => p.id !== selectedPurohit.id));
      setSelectedPurohit(null);
      setSuccessMessage("Purohit declined successfully!");
      setShowSuccessPopup(true);
      setTimeout(() => setShowSuccessPopup(false), 2000);
    }
  };

  const toggleBlock = (id) => {
    setPurohits((prev) =>
      prev.map((p) => (p.id === id ? { ...p, blocked: !p.blocked } : p))
    );
  };

 


  return (
<div className="space-y-4 md:space-y-6 w-full max-w-full">

      <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-orange-900">
            Purohits
          </h1>
          <p className="text-xs md:text-sm text-orange-800">
            Manage Purohit Approvals
          </p>
        </div>
      </header>

      {/* Table */}
      <div className="p-4 md:p-6 bg-white rounded-xl shadow-md">
        <div className="relative mb-4">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-orange-400" />
          <input
            type="text"
            placeholder="Search by name, email, or mobile..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-orange-200 placeholder:text-orange-400
 focus:ring-2 focus:ring-orange-500 outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-sm text-left border-collapse">
            <thead className="bg-orange-50 border-b border-orange-200 text-xs sm:text-sm">
              <tr>
                <th className="px-3 sm:px-5 py-2 sm:py-3 font-semibold text-orange-900">
                  ID
                </th>
                <th className="px-3 sm:px-5 py-2 sm:py-3 font-semibold text-orange-900">
                  Purohit
                </th>
                <th className="px-3 sm:px-5 py-2 sm:py-3 font-semibold text-orange-900">
                  Services
                </th>
                <th className="px-3 sm:px-5 py-2 sm:py-3 font-semibold text-orange-900">
                  Email
                </th>
                <th className="px-3 sm:px-5 py-2 sm:py-3 font-semibold text-orange-900">
                  Phone
                </th>
                <th className="px-3 sm:px-5 py-2 sm:py-3 font-semibold text-orange-900 text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {pageRows.map((p) => (
              <tr
  key={p.id}
  className={`border-b transition-colors ${
    p.blocked
      ? "bg-gray-100 opacity-90"                // dull row
      : "border-orange-100 hover:bg-orange-50"
  }`}
>

                  <td className="px-3 sm:px-5 py-2 sm:py-3 text-orange-900 font-medium">
                    {p.id}
                  </td>


            <td className="px-3 sm:px-5 py-2 sm:py-3 whitespace-nowrap max-w-[180px] text-ellipsis">
  <div className="flex items-center gap-2 relative">
    {/* IMAGE */}
    {p.status === "Accepted" && (
      <img
        src={p.photo}
        alt=""
        className="w-8 h-8 rounded-full border border-orange-200 shrink-0"
      />
    )}

    {/* NAME + DIAGONAL BADGE */}
    <div className="relative inline-block">
      {/* Name with truncate */}
      <span className="truncate block max-w-[140px] text-xs md:text-sm text-orange-900 font-medium">
        {p.name}
      </span>

      {/* Diagonal “Blocked” badge */}
      {p.blocked && (
        <span className="absolute -top-2 -right-4 rotate-45 bg-red-600 text-white text-[8px] px-2 py-[2px] rounded shadow">
          BLOCKED
        </span>
      )}
    </div>
  </div>
</td>




                  {/* Services: show one badge + "+N more" */}
<td className="px-3 sm:px-5 py-2 sm:py-3 max-w-[200px] overflow-hidden">
  <div className="flex items-center gap-1 whitespace-nowrap overflow-hidden">
    <span className="px-2 py-0.5 text-xs rounded-full bg-orange-100 text-orange-800 border border-orange-200 shrink-0">
      {p.services[0]}
    </span>
    {p.services.length > 1 && (
      <button
        onClick={() => {
          setServiceList(p.services);
          setShowServices(true);
        }}
        className="px-2 py-0.5 text-xs rounded-full bg-orange-50 text-orange-700 border border-orange-200 hover:bg-orange-100 shrink-0"
      >
        +{p.services.length - 1} more
      </button>
    )}
  </div>
</td>
                  <td className="px-3 sm:px-5 py-2 sm:py-3 text-orange-700">
                    {p.email}
                  </td>
                 <td className="px-3 sm:px-5 py-2 sm:py-3 text-orange-700 whitespace-nowrap max-w-[140px] overflow-hidden text-ellipsis">
  {p.mobile}
</td>
                  <td className="px-3 sm:px-5 py-2 sm:py-3 text-center">
                    {p.status === "Pending" ? (
                      <button
                        className="bg-green-600 text-white text-xs px-3 py-1 rounded-md hover:bg-green-700"
                        onClick={() => handleView(p)}
                      >
                        Review
                      </button>
                    ) : (
                      <div className="flex justify-center gap-2">
                        <button
                          className="p-2 text-orange-600 hover:bg-orange-100 rounded"
                          onClick={() => handleView(p)}
                        >
                          <FaEye size={14} />
                        </button>
                        <button
                          className="p-2 text-orange-600 hover:bg-orange-100 rounded"
                          onClick={() => handleEdit(p)}
                        >
                          <FaEdit size={14} />
                        </button>
                        <button
                          className={`p-2 rounded ${
                            p.blocked
                              ? "text-black-600 hover:bg-green-100"
                              : "text-red-600 hover:bg-red-100"
                          }`}
                          onClick={() => toggleBlock(p.id)}
                          title={p.blocked ? "Unblock Purohit" : "Block Purohit"}
                        >
                          <FaBan size={14} />
                        </button>
                        <button
                          className="p-2 text-red-600 hover:bg-red-100 rounded"
                          onClick={() => handleDeleteClick(p)}
                        >
                          <FaTrash size={14} />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stepper Modal */}
      {selectedPurohit && (
        <StepperModal
          selectedPurohit={selectedPurohit}
          setSelectedPurohit={setSelectedPurohit}
          step={step}
          setStep={setStep}
          editMode={editMode}
          updateField={updateField}
          updateRecord={updateRecord}
          acceptPurohit={acceptPurohit}
          declinePurohit={declinePurohit}
        />
      )}
      


  {/* Services popup (no scrollbar) */}
{/* ✅ Services popup (no scrollbar + perfect mobile fit) */}
{showServices && (
  <div
    className="fixed top-0 left-0 w-screen h-[100dvh] bg-black/60 flex items-center justify-center z-[9999]"
    style={{ margin: 0, padding: 0 }}
    onClick={() => setShowServices(false)}
  >
    <div
      className="bg-white rounded-lg shadow-2xl w-[90%] sm:w-full sm:max-w-md p-4 max-h-[80vh] overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-semibold text-orange-900">Services</h3>
        <button
          className="text-gray-500 hover:text-gray-700"
          onClick={() => setShowServices(false)}
        >
          <FaTimes />
        </button>
      </div>

      <ul className="text-sm text-orange-800 space-y-2 flex flex-col items-start">
        {serviceList.map((s, i) => (
          <li
            key={i}
            className="px-2 py-1 bg-orange-50 rounded border border-orange-100 w-full text-center"
          >
            {s}
          </li>
        ))}
      </ul>

      <div className="mt-4 text-right">
        <button
          className="px-3 py-1 bg-orange-600 text-white rounded hover:bg-orange-700"
          onClick={() => setShowServices(false)}
        >
          Close
        </button>
      </div>
    </div>
  </div>
)}


      {/* Delete Confirmation */}
      {showDeleteConfirm && (
   <div
  className="fixed top-0 left-0 w-screen h-[100dvh] bg-black/50 flex items-center justify-center z-[9999]"
  style={{ margin: 0, padding: 0 }}
  onClick={() => setShowDeleteConfirm(false)}
>


          <div
            className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Confirm Delete
            </h3>
            <p className="text-gray-700 mb-6">
              Are you sure you want to delete <b>{purohitToDelete?.name}</b>?
              This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={() => confirmDelete()}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

   {/* Success Popup */}

      {/* Success Popup */}
      {showSuccessPopup && (
        <div
          className="fixed top-0 left-0 w-screen h-[100dvh] bg-black/50 flex items-center justify-center z-[9999]"
          style={{ margin: 0, padding: 0 }}
          onClick={() => setShowSuccessPopup(false)}
        >
          <div
            className="bg-white rounded-lg p-6 shadow-2xl max-w-sm w-[90%] mx-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Success Icon */}
            <div className="mx-auto flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-4">
              <FaCheck className="text-green-600 text-xl" />
            </div>

            {/* Success Title */}
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Success!
            </h3>

            {/* Success Message */}
            <p className="text-gray-600">{successMessage}</p>

            {/* Close Button */}
            <button
              onClick={() => setShowSuccessPopup(false)}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              OK
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

/* -------------------------
   Stepper Modal */


function StepperModal({
  selectedPurohit,
  setSelectedPurohit,
  step,
  setStep,
  editMode,
  updateField,
  updateRecord,
  acceptPurohit,
  declinePurohit,
}) {
  const scrollRef = useRef(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [activeImage, setActiveImage] = useState(null);
  const [activeLabel, setActiveLabel] = useState("");

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [step]);

  // ✅ Locks background scroll to remove 5–10% background strip issue
 useEffect(() => {
  lockScroll();
  return () => unlockScroll();
}, []);


  const isPendingReview = !editMode && selectedPurohit.status === "Pending";

  return (
  <div
  className="fixed top-0 left-0 w-screen min-h-screen bg-black/50 flex items-center justify-center z-[9999]"
  style={{ margin: 0, padding: 0 }}
  onClick={() => setSelectedPurohit(null)}
>

      <div
        className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-semibold text-orange-900">
            {editMode
              ? "Edit Purohit"
              : isPendingReview
              ? "Review Purohit"
              : "View Purohit"}
          </h2>
          <button
            onClick={() => setSelectedPurohit(null)}
            className="text-gray-500 hover:text-gray-700"
          >
            <FaTimes />
          </button>
        </div>

        {/* Stepper */}
        <div className="relative flex items-center justify-between mb-6 px-6">
          <div className="absolute top-1/2 left-6 right-6 h-1 bg-orange-200 -translate-y-1/2"></div>
          <div
            className={`absolute top-1/2 left-6 h-1 bg-orange-600 transition-all duration-300 -translate-y-1/2 ${
              step === 1 ? "w-1/2" : "w-[calc(100%-48px)]"
            }`}
          ></div>
          {[1, 2].map((n) => (
            <div
              key={n}
              className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold relative z-10 ${
                step >= n
                  ? "bg-orange-600 text-white"
                  : "bg-orange-200 text-orange-700"
              }`}
            >
              {n}
            </div>
          ))}
        </div>

        {/* Step Content */}
<div
  ref={scrollRef}
  className="flex-1 min-h-[350px] max-h-[350px] overflow-y-auto pr-1"
>
<div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7 w-full">







          {step === 1 ? (
            <>
              <FieldEditable label="ID" value={selectedPurohit.id} editable={false} />
              <FieldEditable
                label="Name"
                value={selectedPurohit.name}
                editable={editMode}
                onChange={(v) => updateField("name", v)}
              />
              <FieldEditable
                label="Email"
                value={selectedPurohit.email}
                editable={!isPendingReview && editMode}
                onChange={(v) => updateField("email", v)}
              />
              <FieldEditable
                label="Phone"
                value={selectedPurohit.mobile}
                editable={!isPendingReview && editMode}
                onChange={(v) => updateField("mobile", v)}
              />
              <FieldEditable
                label="Experience"
                value={selectedPurohit.experience}
                editable={!isPendingReview && editMode}
                onChange={(v) => updateField("experience", v)}
              />
              <FieldEditable
                label="Languages"
                value={selectedPurohit.languages.join(", ")}
                editable={!isPendingReview && editMode}
                onChange={(v) =>
                  updateField(
                    "languages",
                    v.split(",").map((s) => s.trim())
                  )
                }
              />
              <FieldEditable
                label="Location"
                value={selectedPurohit.location}
                editable={!isPendingReview && editMode}
                onChange={(v) => updateField("location", v)}
              />
              <div className="sm:col-span-2">
                <label className="font-semibold text-orange-900">Services</label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedPurohit.services.map((svc) => (
                    <span
                      key={svc}
                      className="px-2 py-0.5 text-xs rounded-full bg-orange-100 text-orange-800 border border-orange-200"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {["photo", "idProof", "documents"].map((key) => (
                <div key={key} className={key === "documents" ? "sm:col-span-2" : ""}>
                  <label className="font-semibold text-orange-900 capitalize">
                    {key.replace(/([A-Z])/g, " $1")}
                  </label>
                  <img
                    src={selectedPurohit[key]}
                    className="w-40 h-40 rounded object-cover mt-1 cursor-pointer border border-orange-200 hover:scale-105 transition-transform"
                    onClick={() => {
                      setActiveImage(selectedPurohit[key]);
                      setActiveLabel(key);
                      setShowImageModal(true);
                    }}
                    alt={key}
                  />
                </div>
              ))}
            </>
          )}
        </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between mt-6 flex-wrap gap-3">
          {step > 1 && (
            <button
              className="px-4 py-2 border border-orange-300 text-orange-800 rounded-md hover:bg-orange-50"
              onClick={() => setStep(step - 1)}
            >
              Back
            </button>
          )}
          {step === 1 ? (
            <button
              className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700"
              onClick={() => setStep(2)}
            >
              Next
            </button>
          ) : isPendingReview ? (
            <div className="flex gap-2 flex-wrap">
              <button
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                onClick={acceptPurohit}
              >
                Accept
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                onClick={declinePurohit}
              >
                Decline
              </button>
            </div>
          ) : editMode ? (
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              onClick={() => {
                updateRecord();
                setSelectedPurohit(null);
              }}
            >
              Save
            </button>
          ) : (
            <button
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              onClick={() => setSelectedPurohit(null)}
            >
              Done
            </button>
          )}
        </div>
      </div>

      {/* Image Preview Modal */}
      {showImageModal && (
     <div
  className="fixed top-0 left-0 w-screen h-[100dvh] z-[10000] bg-black/70 flex items-center justify-center p-4"

          onClick={() => setShowImageModal(false)}
        >
          <div
            className="bg-white p-4 rounded-lg shadow-2xl relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-3 text-gray-600 hover:text-black"
              onClick={() => setShowImageModal(false)}
            >
              <FaTimes />
            </button>
            <h3 className="text-lg text-center font-semibold text-orange-900 mb-3">
              {activeLabel}
            </h3>
            <div style={{ maxHeight: "80vh", overflow: "auto" }}>
              <img
                src={activeImage}
                alt={activeLabel}
                className="w-full object-contain rounded-lg border border-orange-200"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* -------------------------
   Helper Field Components
   ------------------------- */
function FieldEditable({ label, value, editable, onChange }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 w-full">
      {/* Label */}
      <label className="text-sm font-semibold text-orange-800 sm:w-40 sm:text-right">
        {label}
      </label>

      {/* Value/Input */}
      {editable ? (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-orange-300 p-2 rounded text-sm focus:ring-2 focus:ring-orange-500 outline-none"
        />
      ) : (
        <p className="w-full text-orange-900 font-medium bg-orange-50 border border-orange-100 p-2 rounded break-words">
          {value}
        </p>
      )}
    </div>
  );
}





