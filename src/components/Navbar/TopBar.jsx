import {
  FaPhoneAlt,
  FaEnvelope,
  FaLeaf,
} from "react-icons/fa";

const TopBar = () => {
  return (
    <div className="hidden lg:block bg-[#1B5E20] text-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-10 text-sm">

          <div className="flex items-center gap-8">

            <div className="flex items-center gap-2">
              <FaLeaf className="text-green-300" />
              <span>100% Natural Products</span>
            </div>

            <div className="flex items-center gap-2">
              <FaLeaf className="text-green-300" />
              <span>Premium Quality</span>
            </div>

            <div className="flex items-center gap-2">
              <FaLeaf className="text-green-300" />
              <span>Worldwide Export</span>
            </div>

          </div>

          <div className="flex items-center gap-6">

            <div className="flex items-center gap-2">
              <FaEnvelope />
              info@karipatta.com
            </div>

            <div className="flex items-center gap-2">
              <FaPhoneAlt />
              +91 98765 43210
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default TopBar;