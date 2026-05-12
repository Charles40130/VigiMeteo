import React, { useEffect } from "react";
import { Check, X } from "lucide-react";
import { useAuth } from "../AuthContext";

function Alert({ affAlert, setAffAlert, message }) {
  const { user } = useAuth();

  useEffect(() => {
    if (affAlert) {
      const timer = setTimeout(() => {
        setAffAlert(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [affAlert, setAffAlert]);

  return (
    affAlert && user?.role !== "user" && (
      <div className="fixed top-6 right-4 z-50 bg-slate-700 text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-4 w-[90%] sm:w-[350px]">
        <Check className="text-green-400 w-6 h-6 flex-shrink-0" />
        <p className="text-sm sm:text-base flex-grow">{message}</p>
        <button
          onClick={() => setAffAlert(false)}
          className="text-white hover:text-gray-300"
        >
          <X />
        </button>
      </div>
    )
  );
}

export default Alert;
