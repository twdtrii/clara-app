import { Link, useNavigate } from "react-router-dom";

export default function Oncology() {
  const navigate = useNavigate();

  const doctors = [
    {
      id: 1,
      name: "Dr. David Smith, M.D.",
      specialty: "Medical Oncology",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop",
      favorite: true,
    },
    {
      id: 2,
      name: "Dr. Matthew Lee, M.D.",
      specialty: "Surgical Oncology",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
      favorite: false,
    },
    {
      id: 3,
      name: "Dr. Rachel Kim, Ph.D.",
      specialty: "Radiation Oncology",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop",
      favorite: false,
    },
    {
      id: 4,
      name: "Dr. Sophia Patel, M.D.",
      specialty: "Pediatric Oncology",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&h=300&fit=crop",
      favorite: false,
    },
  ];

  return (
    <div className="min-h-screen bg-white font-spartan flex flex-col max-w-[360px] mx-auto relative">
      {/* Status Bar */}
      <div className="h-7 bg-[#E9F6FE] flex items-center justify-between px-7">
        <span className="text-[13px] font-medium text-[#252525]">16:04</span>
        <div className="flex items-center gap-1.5">
          {/* Signal */}
          <svg width="13" height="11" viewBox="0 0 13 11" fill="none">
            <path d="M1.2612 11C0.564657 11 2.50961e-07 10.5383 2.20514e-07 9.96875L0 5.84375C-3.04467e-08 5.27421 0.564657 4.8125 1.2612 4.8125C1.95773 4.8125 2.52239 5.27421 2.52239 5.84375L2.52239 9.96875C2.52239 10.5383 1.95773 11 1.2612 11Z" fill="#252525"/>
            <path d="M4.75374 11C4.0572 11 3.49255 10.5383 3.49255 9.96875L3.49255 4.46875C3.49255 3.89921 4.0572 3.4375 4.75374 3.4375C5.45028 3.4375 6.01494 3.89921 6.01494 4.46875L6.01494 9.96875C6.01494 10.5383 5.45028 11 4.75374 11Z" fill="#252525"/>
            <path d="M8.24629 11C7.54975 11 6.98509 10.5383 6.98509 9.96875V2.75C6.98509 2.18046 7.54975 1.71875 8.24629 1.71875C8.94283 1.71875 9.50748 2.18046 9.50748 2.75V9.96875C9.50748 10.5383 8.94283 11 8.24629 11Z" fill="#252525"/>
            <path d="M11.7388 11C11.0423 11 10.4776 10.5383 10.4776 9.96875V1.03125C10.4776 0.461706 11.0423 2.48955e-08 11.7388 0C12.4353 -2.48955e-08 13 0.461706 13 1.03125V9.96875C13 10.5383 12.4353 11 11.7388 11Z" fill="#252525"/>
          </svg>
          {/* WiFi */}
          <svg width="15" height="8" viewBox="0 0 15 8" fill="none">
            <path d="M0 3.38462C3.40909 -1.12821 11.25 -1.12821 15 3.38462M11.5 5.61538C9.60606 3.35897 5.25 3.35897 3.16667 5.61538M7.33333 8H6.5" stroke="#252525" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          {/* Battery */}
          <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
            <rect x="0.5" y="0.5" width="21" height="10" rx="2" stroke="#252525"/>
            <rect x="21.5" y="3" width="2" height="5" fill="#252525"/>
            <rect x="2" y="2" width="17" height="7" rx="1" fill="#252525"/>
          </svg>
        </div>
      </div>

      {/* Header with Back Button and Title */}
      <div className="bg-gradient-to-b from-[#33E4DB] to-[#00BBD3] px-5 pt-4 pb-6">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => navigate(-1)}
            className="flex-shrink-0 w-8 h-8 flex items-center justify-center"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18L9 12L15 6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <h1 className="text-2xl font-bold text-white">Oncology</h1>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2 bg-white/30 rounded-lg px-4 py-2">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="6.5" cy="6.5" r="5.5" stroke="white" strokeWidth="2"/>
            <path d="M11 11L14.5 14.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Search doctor..."
            className="bg-transparent text-white placeholder-white/60 outline-none flex-1 text-sm"
          />
        </div>
      </div>

      {/* Sort and Filter */}
      <div className="px-5 py-3 flex items-center justify-between border-b border-[#EFEFEF]">
        <button className="flex items-center gap-1.5 text-sm text-[#252525]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 4H13M1 8H15M2 12H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Sort
        </button>
        <button className="flex items-center gap-1.5 text-sm text-[#252525]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 2H14V5H2V2ZM2 7H14V14H2V7Z" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
          Filter
        </button>
      </div>

      {/* Doctor List */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {doctors.map((doctor) => (
          <div key={doctor.id} className="flex gap-3 pb-4 border-b border-[#EFEFEF]">
            {/* Doctor Image */}
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-[100px] h-[100px] rounded-full object-cover flex-shrink-0"
            />

            {/* Doctor Info */}
            <div className="flex-1">
              <h3 className="text-sm font-bold mb-1">
                <span className="bg-gradient-to-r from-[#33E4DB] to-[#00BBD3] bg-clip-text text-transparent">
                  {doctor.name}
                </span>
              </h3>
              <p className="text-[11px] text-[#989898] mb-3">{doctor.specialty}</p>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button className="w-6 h-6 flex items-center justify-center rounded border border-[#E0E0E0] hover:bg-gray-50">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6.5" stroke="#666" strokeWidth="1"/>
                    <path d="M7 5V9M5 7H9" stroke="#666" strokeWidth="1" strokeLinecap="round"/>
                  </svg>
                </button>

                <button className="w-6 h-6 flex items-center justify-center rounded border border-[#E0E0E0] hover:bg-gray-50">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <rect x="1" y="4" width="12" height="8" rx="1" stroke="#666" strokeWidth="1"/>
                    <path d="M1 5L7 9L13 5" stroke="#666" strokeWidth="1"/>
                  </svg>
                </button>

                <button className="w-6 h-6 flex items-center justify-center rounded border border-[#E0E0E0] hover:bg-gray-50">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6.5" stroke="#666" strokeWidth="1"/>
                    <path d="M7 5V9M5 7H9" stroke="#666" strokeWidth="1" strokeLinecap="round"/>
                  </svg>
                </button>

                <button className="w-6 h-6 flex items-center justify-center rounded border border-[#E0E0E0] hover:bg-gray-50">
                  {doctor.favorite ? (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M7 1.5L9 5.5H13.5L10 8.5L11 12.5L7 9.5L3 12.5L4 8.5L0.5 5.5H5L7 1.5Z" fill="#FF4A60" stroke="#FF4A60" strokeWidth="1"/>
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M7 1.5L9 5.5H13.5L10 8.5L11 12.5L7 9.5L3 12.5L4 8.5L0.5 5.5H5L7 1.5Z" stroke="#666" strokeWidth="1" fill="none"/>
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <div className="border-t border-[#EFEFEF] bg-white px-5 py-3 flex items-center justify-between">
        <Link to="/home" className="flex flex-col items-center gap-1 text-[11px] text-[#989898] hover:text-[#33E4DB]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M3 13H5V20H19V13H21V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V13Z" fill="currentColor"/>
            <path d="M12 2L2 10H5V20H9V16H15V20H19V10H22L12 2Z" fill="currentColor" fillOpacity="0.5"/>
          </svg>
          Home
        </Link>
        <Link to="/specialties" className="flex flex-col items-center gap-1 text-[11px] text-[#33E4DB]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="7" r="4" fill="currentColor"/>
            <path d="M6 15C6 12.7909 8.68629 11 12 11C15.3137 11 18 12.7909 18 15V20C18 21.1046 17.1046 22 16 22H8C6.89543 22 6 21.1046 6 20V15Z" fill="currentColor"/>
          </svg>
          Specialties
        </Link>
        <Link to="/appointments" className="flex flex-col items-center gap-1 text-[11px] text-[#989898] hover:text-[#33E4DB]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="4" width="18" height="17" rx="2" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M3 10H21" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M7 1V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M17 1V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Appointments
        </Link>
        <Link to="/profile" className="flex flex-col items-center gap-1 text-[11px] text-[#989898] hover:text-[#33E4DB]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M3 20C3 15.5817 7.02944 12 12 12C16.9706 12 21 15.5817 21 20" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
          Profile
        </Link>
      </div>
    </div>
  );
}
