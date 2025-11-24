import { LuDownload, LuFileText, LuGlasses } from "react-icons/lu";
import details from "../helpers/Details";
import pdf from "../assets/pdf/resume.pdf"

export default function Download() {
  const fileName = `Resume_${details.name.first}_${details.name.last}.pdf`;

  return (
    <div className="fixed bottom-[var(--nav-safe-area-inset-bottom,0)] w-full flex justify-center z-20">
      <div
        className="
          rounded-xl p-2 shadow-lg backdrop-blur-md border border-white/20 
          bg-black/40
          w-[calc(100%-6rem)] mx-4 mb-4
          sm:w-[30rem] sm:mx-0
        "
      >
        <div className="flex items-center gap-2 justify-between">
          
          {/* File Name */}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <LuFileText className="text-lg" />
            <span className="font-medium text-sm truncate text-white">{fileName}</span>
          </div>

          {/* Mobile View Button (Icon) */}
          <a
            href={pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="
              p-2 rounded-md hover:bg-gray-700 transition text-white
              sm:hidden
            "
            title="View PDF"
          >
            <LuGlasses className="text-lg" />
          </a>

          {/* Desktop View Button (Full Button) */}
          <a
            href={pdf}
            target="_blank"
            rel="noopener noreferrer"
            className="
              hidden sm:flex items-center gap-1 px-3 py-1 rounded-md 
              text-white
              hover:bg-gray-700 transition
            "
          >
            <LuGlasses /> View
          </a>

          {/* Mobile Download Button (Icon) */}
          <a
            href={pdf}
            download={fileName}
            className="
              p-2 rounded-md bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white hover:bg-gray-800 transition
              sm:hidden
            "
            title="Download PDF"
          >
            <LuDownload className="text-lg" />
          </a>

          {/* Desktop Download Button (Full Button) */}
          <a
            href={pdf}
            download={fileName}
            className="
              hidden sm:flex items-center gap-1 px-3 py-1 rounded-md
              text-white bg-gradient-to-r from-[#6366f1] to-[#a855f7] hover:bg-gray-800 transition
              whitespace-nowrap
            "
          >
            <LuDownload /> Download
          </a>
        </div>
      </div>
    </div>
  );
}
