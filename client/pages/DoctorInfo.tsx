import { Link, useNavigate, useParams } from "react-router-dom";

export default function DoctorInfo() {
  const navigate = useNavigate();
  const { id } = useParams();

  // In a real app, you'd fetch the doctor data based on the ID
  const doctor = {
    id: "1",
    name: "Dr. Jacob Lopez, M.D.",
    specialty: "Surgical Dermatology",
    rating: 5,
    reviews: 40,
    experience: "15 years",
    schedule: "Mon-Sat / 9:00AM - 5:00PM",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
    focus:
      "The impact of hormonal imbalances on skin conditions, specializing in acne, hirsutism, and other skin disorders.",
    profile:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    careerPath:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    highlights:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo conseq uat.",
    isFavorite: false,
  };

  return (
    <div className="min-h-screen bg-white font-spartan flex flex-col max-w-[360px] mx-auto relative pb-20">
      {/* Status Bar */}
      <div className="h-7 bg-[#00BBD3] flex items-center justify-between px-7">
        <span className="text-[13px] font-medium text-white">16:04</span>
        <div className="flex items-center gap-1.5">
          {/* Signal */}
          <svg width="13" height="11" viewBox="0 0 13 11" fill="none">
            <path
              d="M1.2612 11C0.564657 11 2.50961e-07 10.5383 2.20514e-07 9.96875L0 5.84375C-3.04467e-08 5.27421 0.564657 4.8125 1.2612 4.8125C1.95773 4.8125 2.52239 5.27421 2.52239 5.84375L2.52239 9.96875C2.52239 10.5383 1.95773 11 1.2612 11Z"
              fill="white"
            />
            <path
              d="M4.75374 11C4.0572 11 3.49255 10.5383 3.49255 9.96875L3.49255 4.46875C3.49255 3.89921 4.0572 3.4375 4.75374 3.4375C5.45028 3.4375 6.01494 3.89921 6.01494 4.46875L6.01494 9.96875C6.01494 10.5383 5.45028 11 4.75374 11Z"
              fill="white"
            />
            <path
              d="M8.24629 11C7.54975 11 6.98509 10.5383 6.98509 9.96875V2.75C6.98509 2.18046 7.54975 1.71875 8.24629 1.71875C8.94283 1.71875 9.50748 2.18046 9.50748 2.75V9.96875C9.50748 10.5383 8.94283 11 8.24629 11Z"
              fill="white"
            />
            <path
              d="M11.7388 11C11.0423 11 10.4776 10.5383 10.4776 9.96875V1.03125C10.4776 0.461706 11.0423 2.48955e-08 11.7388 0C12.4353 -2.48955e-08 13 0.461706 13 1.03125V9.96875C13 10.5383 12.4353 11 11.7388 11Z"
              fill="white"
            />
          </svg>
          {/* WiFi */}
          <svg width="15" height="8" viewBox="0 0 15 8" fill="none">
            <path
              d="M0 3.38462C3.40909 -1.12821 11.25 -1.12821 15 3.38462M11.5 5.61538C9.60606 3.35897 5.25 3.35897 3.16667 5.61538M7.33333 8H6.5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          {/* Battery */}
          <svg width="17" height="9" viewBox="0 0 17 9" fill="none">
            <path
              d="M1 1.62018C1 1.28563 1.31185 1 1.71716 1H12.2828C12.6882 1 13 1.28564 13 1.62018V7.37982C13 7.71436 12.6882 8 12.2828 8H1.71716C1.31185 8 1 7.71436 1 7.37982L1 1.62018Z"
              fill="white"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M3.66054e-07 0.797368C3.99331e-07 0.367245 0.401889 -2.82338e-08 0.924222 0L14.5404 2.25871e-07C15.0628 2.54105e-07 15.4647 0.367245 15.4647 0.797369C15.4647 1.22174 15.7492 1.59341 16.1588 1.70419L16.4523 1.78355C16.7103 1.8684 17 2.07067 17 2.38973V6.54461C17 6.86367 16.7103 7.06595 16.4523 7.15079L16.4313 7.1577L16.2427 7.20064C15.7876 7.30425 15.4647 7.70893 15.4647 8.17569V8.20263C15.4647 8.63275 15.0628 9 14.5404 9H0.924222C0.401887 9 -3.32776e-08 8.63275 0 8.20263L3.66054e-07 0.797368Z"
              stroke="white"
            />
          </svg>
        </div>
      </div>

      {/* Header with Action Buttons */}
      <div className="bg-gradient-to-b from-[#33E4DB] to-[#00BBD3] px-6 pt-4 pb-6">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(-1)}>
            <svg width="13" height="23" viewBox="0 0 13 23" fill="none">
              <path
                d="M11 2L2 11.5L11 21"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <button className="h-10 px-4 rounded-full bg-white flex items-center gap-2">
              <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
                <path
                  d="M1 5H17M1 10H17M1 15H17"
                  stroke="#00BBD3"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-sm font-medium text-[#00BBD3]">
                Schedule
              </span>
            </button>
            <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M2 5.8C2 4.11984 2 3.27976 2.32698 2.63803C2.6146 2.07354 3.07354 1.6146 3.63803 1.32698C4.27976 1 5.11984 1 6.8 1H13.2C14.8802 1 15.7202 1 16.362 1.32698C16.9265 1.6146 17.3854 2.07354 17.673 2.63803C18 3.27976 18 4.11984 18 5.8V14.2C18 15.8802 18 16.7202 17.673 17.362C17.3854 17.9265 16.9265 18.3854 16.362 18.673C15.7202 19 14.8802 19 13.2 19H6.8C5.11984 19 4.27976 19 3.63803 18.673C3.07354 18.3854 2.6146 17.9265 2.32698 17.362C2 16.7202 2 15.8802 2 14.2V5.8Z"
                  stroke="#00BBD3"
                  strokeWidth="2"
                />
                <path
                  d="M6 6L10 10L6 14M12 6L16 10L12 14"
                  stroke="#00BBD3"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <svg width="20" height="18" viewBox="0 0 20 18" fill="none">
                <rect
                  x="1"
                  y="1"
                  width="18"
                  height="16"
                  rx="2"
                  stroke="#00BBD3"
                  strokeWidth="2"
                />
                <path
                  d="M5 6L10 10L15 6"
                  stroke="#00BBD3"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="9" stroke="#00BBD3" strokeWidth="2" />
                <path
                  d="M10 5V11L14 13"
                  stroke="#00BBD3"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7.5" stroke="white" />
                <path
                  d="M8 4V9M8 11.5V12"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
              {doctor.isFavorite ? (
                <svg width="20" height="18" viewBox="0 0 20 18" fill="none">
                  <path
                    d="M1.46447 1.55975C3.41709 -0.519918 6.58291 -0.519918 8.53553 1.55975L10 3.11951L11.4645 1.55975C13.4171 -0.519918 16.5829 -0.519918 18.5355 1.55975C20.4882 3.63942 20.4882 7.01124 18.5355 9.09091L10 18L1.46447 9.09091C-0.488155 7.01124 -0.488155 3.63942 1.46447 1.55975Z"
                    fill="white"
                  />
                </svg>
              ) : (
                <svg width="20" height="18" viewBox="0 0 20 18" fill="none">
                  <path
                    d="M1.46447 1.55975C3.41709 -0.519918 6.58291 -0.519918 8.53553 1.55975L10 3.11951L11.4645 1.55975C13.4171 -0.519918 16.5829 -0.519918 18.5355 1.55975C20.4882 3.63942 20.4882 7.01124 18.5355 9.09091L10 18L1.46447 9.09091C-0.488155 7.01124 -0.488155 3.63942 1.46447 1.55975Z"
                    stroke="white"
                    strokeWidth="2"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Doctor Info Card */}
        <div className="flex items-start gap-4">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-28 h-28 rounded-full object-cover flex-shrink-0 border-4 border-white"
          />
          <div className="flex-1 pt-2">
            <h1 className="text-xl font-bold text-white mb-1">
              {doctor.name}
            </h1>
            <p className="text-sm font-normal text-white mb-3">
              {doctor.specialty}
            </p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-white rounded-full px-3 py-1">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M6 1L7.545 4.13L11 4.635L8.5 7.07L9.09 10.51L6 8.885L2.91 10.51L3.5 7.07L1 4.635L4.455 4.13L6 1Z"
                    fill="#00BBD3"
                  />
                </svg>
                <span className="text-sm font-semibold text-[#252525]">
                  {doctor.rating}
                </span>
              </div>
              <div className="flex items-center gap-1.5 bg-white rounded-full px-3 py-1">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle
                    cx="7"
                    cy="7"
                    r="6"
                    stroke="#00BBD3"
                    strokeWidth="2"
                  />
                  <path
                    d="M7 10C8.65685 10 10 8.65685 10 7C10 5.34315 8.65685 4 7 4C5.34315 4 4 5.34315 4 7C4 8.65685 5.34315 10 7 10Z"
                    fill="#00BBD3"
                  />
                </svg>
                <span className="text-sm font-semibold text-[#252525]">
                  {doctor.reviews}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Experience and Schedule */}
      <div className="flex gap-3 px-6 py-4">
        <div className="flex-1 bg-white border border-[#E9F6FE] rounded-[18px] px-4 py-3 flex items-center gap-2">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18Z"
              stroke="#00BBD3"
              strokeWidth="2"
            />
            <path
              d="M10 6V10H14"
              stroke="#00BBD3"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <div>
            <p className="text-xs font-semibold text-[#00BBD3]">
              {doctor.experience}
            </p>
            <p className="text-[10px] font-normal text-[#252525]">
              experience
            </p>
          </div>
        </div>
        <div className="flex-1 bg-white border border-[#E9F6FE] rounded-[18px] px-4 py-3 flex items-center gap-2">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect
              x="3"
              y="4"
              width="14"
              height="14"
              rx="2"
              stroke="#00BBD3"
              strokeWidth="2"
            />
            <path
              d="M3 8H17M7 2V6M13 2V6"
              stroke="#00BBD3"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <div>
            <p className="text-xs font-semibold text-[#00BBD3]">
              {doctor.schedule}
            </p>
          </div>
        </div>
      </div>

      {/* Focus Section */}
      <div className="px-6 mb-4">
        <div className="bg-[#E9F6FE] rounded-[20px] p-4">
          <p className="text-sm font-normal text-[#252525] leading-relaxed">
            <span className="font-semibold">Focus:</span> {doctor.focus}
          </p>
        </div>
      </div>

      {/* Content Sections */}
      <div className="flex-1 px-6 pb-4 overflow-y-auto">
        <div className="mb-6">
          <h2 className="text-lg font-semibold bg-gradient-to-b from-[#33E4DB] to-[#00BBD3] bg-clip-text text-transparent mb-3">
            Profile
          </h2>
          <p className="text-sm font-normal text-[#252525] leading-relaxed">
            {doctor.profile}
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold bg-gradient-to-b from-[#33E4DB] to-[#00BBD3] bg-clip-text text-transparent mb-3">
            Career Path
          </h2>
          <p className="text-sm font-normal text-[#252525] leading-relaxed">
            {doctor.careerPath}
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold bg-gradient-to-b from-[#33E4DB] to-[#00BBD3] bg-clip-text text-transparent mb-3">
            Highlights
          </h2>
          <p className="text-sm font-normal text-[#252525] leading-relaxed">
            {doctor.highlights}
          </p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

function BottomNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-[360px] mx-auto h-[67px] bg-[#E9F6FE] flex items-center justify-around z-50">
      <Link to="/home" className="flex flex-col items-center">
        <svg width="24" height="23" viewBox="0 0 24 23" fill="none">
          <path
            d="M20.3006 10.4175V20.6075C20.3006 20.8381 20.255 21.0665 20.1664 21.2795C20.0779 21.4925 19.9481 21.6858 19.7845 21.8485C19.621 22.0111 19.4269 22.1398 19.2134 22.2272C18.9999 22.3145 18.7713 22.3588 18.5406 22.3575H4.67065C4.20653 22.3575 3.76136 22.1731 3.43317 21.8449C3.10498 21.5167 2.92065 21.0716 2.92065 20.6075V10.4175M8.45062 22.3575V18.6975C8.45968 18.2926 8.54878 17.8934 8.71277 17.5231C8.87676 17.1528 9.1124 16.8186 9.40613 16.5397C9.69986 16.2608 10.0459 16.0429 10.4243 15.8983C10.8026 15.7538 11.2058 15.6855 11.6107 15.6975C12.0155 15.6855 12.4187 15.7538 12.7971 15.8983C13.1754 16.0429 13.5214 16.2608 13.8151 16.5397C14.1089 16.8186 14.3445 17.1528 14.5085 17.5231C14.6725 17.8934 14.7616 18.2926 14.7706 18.6975V22.3575M1.59063 10.4175H21.5906C21.913 10.4161 22.2268 10.3136 22.4878 10.1244C22.7488 9.93519 22.9439 9.66885 23.0455 9.36292C23.1471 9.05698 23.1502 8.72686 23.0542 8.4191C22.9582 8.11134 22.7681 7.84147 22.5106 7.64749L13.0306 0.487488C12.6097 0.171073 12.0973 0 11.5706 0C11.044 0 10.5316 0.171073 10.1107 0.487488L0.620603 7.53748C0.357317 7.74257 0.164268 8.02442 0.0681739 8.34402C-0.0279206 8.66363 -0.0222999 9.00522 0.0842261 9.3215C0.190752 9.63779 0.392968 9.91315 0.662839 10.1095C0.932711 10.3058 1.25692 10.4135 1.59063 10.4175Z"
            stroke="url(#paint0_linear_home_nav)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient
              id="paint0_linear_home_nav"
              x1="11.562"
              y1="0"
              x2="11.562"
              y2="22.3575"
            >
              <stop stopColor="#33E4DB" />
              <stop offset="1" stopColor="#00BBD3" />
            </linearGradient>
          </defs>
        </svg>
      </Link>

      <Link to="#" className="flex flex-col items-center">
        <svg width="25" height="22" viewBox="0 0 25 22" fill="none">
          <path
            d="M4.56862 6.90687C3.21607 7.5193 2.06823 8.49865 1.25922 9.73051C0.450214 10.9624 0.013455 12.3958 2.98824e-06 13.8634C-0.00150936 15.5465 0.571071 17.1811 1.62562 18.5046L0.276256 21.6476C0.264223 21.6944 0.264539 21.7434 0.277164 21.7901C0.289789 21.8367 0.314288 21.8794 0.348367 21.914C0.382446 21.9487 0.424951 21.9742 0.471838 21.9881C0.518725 22.0019 0.568455 22.0038 0.616255 21.9933L4.29243 20.7152C5.49491 21.3267 6.82805 21.6464 8.18105 21.6476C9.95938 21.6487 11.6924 21.095 13.1321 20.0656M25 9.92413C24.9856 12.0797 24.2373 14.168 22.8751 15.854L24.6069 19.8351C24.6249 19.8961 24.6265 19.9607 24.6116 20.0225C24.5967 20.0843 24.5659 20.1412 24.5219 20.1877C24.478 20.2341 24.4226 20.2686 24.3611 20.2876C24.2996 20.3066 24.2342 20.3095 24.1712 20.2961L19.4645 18.6513C17.9275 19.4338 16.2219 19.8399 14.4921 19.8351C11.7717 19.8885 9.1412 18.8744 7.17876 17.0159C5.21631 15.1574 4.08261 12.6066 4.02681 9.92413C4.08263 7.24074 5.21598 4.68888 7.17811 2.82872C9.14024 0.968567 11.7707 -0.0478434 14.4921 0.00268072C15.8414 -0.0279339 17.1836 0.203932 18.442 0.684972C19.7004 1.16601 20.8505 1.8868 21.8263 2.80621C22.8021 3.72563 23.5846 4.82563 24.1292 6.04335C24.6737 7.26108 24.9697 8.57267 25 9.90319V9.92413Z"
            stroke="url(#paint0_linear_msg_nav)"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient
              id="paint0_linear_msg_nav"
              x1="12.5"
              y1="0"
              x2="12.5"
              y2="22"
            >
              <stop stopColor="#33E4DB" />
              <stop offset="1" stopColor="#00BBD3" />
            </linearGradient>
          </defs>
        </svg>
      </Link>

      <Link to="#" className="flex flex-col items-center">
        <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
          <path
            d="M15.3759 7.6306C15.5878 6.90163 15.6498 6.13748 15.558 5.38407C15.3979 3.83868 14.6425 2.41542 13.4508 1.41373C12.2591 0.412035 10.724 -0.0899934 9.16847 0.0132817C8.40934 0.0741734 7.67036 0.287309 6.99594 0.639893C6.32153 0.992476 5.72558 1.47722 5.24385 2.06505C4.76212 2.65288 4.40456 3.33167 4.19263 4.06064C3.9807 4.78962 3.91875 5.55376 4.01055 6.30718C4.16809 7.85361 4.92276 9.27845 6.11504 10.2807C7.30733 11.2829 8.84387 11.7839 10.4 11.678C11.1592 11.6171 11.8981 11.4039 12.5726 11.0514C13.247 10.6988 13.8429 10.214 14.3247 9.62619C14.8064 9.03836 15.1639 8.35958 15.3759 7.6306Z"
            stroke="url(#paint0_linear_profile_nav)"
            strokeLinecap="round"
          />
          <path
            d="M13.1474 14.206C19.4316 14.206 20 17.5418 20 20.888C19.9986 21.0354 19.9681 21.1811 19.9102 21.3168C19.8524 21.4524 19.7683 21.5754 19.6627 21.6786C19.5571 21.7819 19.4322 21.8634 19.295 21.9185C19.1578 21.9737 19.0111 22.0013 18.8631 21.9999H1.1474C0.847682 22.0028 0.558922 21.8875 0.344046 21.6793C0.129169 21.471 0.00553719 21.1867 0 20.888C0 15.5907 2.29474 14.206 6.57895 14.206H13.1474Z"
            stroke="url(#paint1_linear_profile_nav)"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id="paint0_linear_profile_nav"
              x1="10"
              y1="0"
              x2="10"
              y2="22"
            >
              <stop stopColor="#33E4DB" />
              <stop offset="1" stopColor="#00BBD3" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_profile_nav"
              x1="10"
              y1="0"
              x2="10"
              y2="22"
            >
              <stop stopColor="#33E4DB" />
              <stop offset="1" stopColor="#00BBD3" />
            </linearGradient>
          </defs>
        </svg>
      </Link>

      <Link to="#" className="flex flex-col items-center">
        <svg width="19" height="22" viewBox="0 0 19 22" fill="none">
          <path
            d="M5.49008 12.643H6.19338H5.49008ZM9.34254 12.643H10.0354H9.34254ZM13.1846 12.643H13.8773H13.1846ZM5.49008 16.1792H6.19338H5.49008ZM9.34254 16.1792H10.0354H9.34254ZM13.1846 16.1792H13.8773H13.1846ZM0.115521 8.45993H19M5.85749 0V4.34993M13.531 0V4.34993M5.49008 12.643H6.19338M9.34254 12.643H10.0354M13.1846 12.643H13.8773M5.49008 16.1792H6.19338M9.34254 16.1792H10.0354M13.1846 16.1792H13.8773M19 3.77619V20.404C19 20.8273 18.8308 21.2332 18.5296 21.5325C18.2284 21.8318 17.8199 22 17.3939 22H5.09116C4.88026 22.0006 4.6714 21.9594 4.47673 21.8788C4.28206 21.7982 4.10548 21.6798 3.95744 21.5306L0.461914 18.0673C0.167182 17.7652 0.00164168 17.3615 3.45572e-05 16.9407V3.77619C-0.00134979 3.5671 0.0388705 3.35979 0.118436 3.16622C0.198001 2.97264 0.315343 2.79661 0.463644 2.64827C0.611945 2.49993 0.788275 2.38218 0.982546 2.30185C1.17682 2.22152 1.38515 2.18017 1.59557 2.18018H17.3414C17.5567 2.17318 17.7712 2.20928 17.9721 2.28635C18.1731 2.36342 18.3564 2.47988 18.5112 2.62879C18.6659 2.7777 18.7889 2.95601 18.8729 3.15313C18.9569 3.35025 19.0001 3.56214 19 3.77619ZM4.42983 18.9331V21.3115C4.43171 21.3692 4.41575 21.426 4.38408 21.4743C4.35242 21.5227 4.30661 21.5602 4.2528 21.5818C4.199 21.6034 4.13978 21.6081 4.08321 21.5952C4.02664 21.5823 3.97545 21.5525 3.93649 21.5097L0.482868 18.0882C0.444902 18.0475 0.419411 17.9969 0.409315 17.9424C0.39922 17.8878 0.404986 17.8315 0.425909 17.7801C0.446833 17.7286 0.482044 17.6842 0.52746 17.6519C0.572877 17.6197 0.626573 17.6022 0.681554 17.6016H4.0614C4.17104 17.6022 4.2763 17.6467 4.35388 17.7256C4.43146 17.8044 4.47521 17.9109 4.47521 18.0218L4.42983 18.9331Z"
            stroke="url(#paint0_linear_booking_nav)"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id="paint0_linear_booking_nav"
              x1="9.5"
              y1="0"
              x2="9.5"
              y2="22"
            >
              <stop stopColor="#33E4DB" />
              <stop offset="1" stopColor="#00BBD3" />
            </linearGradient>
          </defs>
        </svg>
      </Link>
    </div>
  );
}
