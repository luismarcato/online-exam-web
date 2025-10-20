import { FileText } from "lucide-react";

export default function LoadingScreen() {
  return (
    <div className="flex flex-1 justify-center items-center h-64">
      <div className="relative w-32 h-32">
        <FileText className="w-full h-full text-gray-300" />

        <FileText
          className="w-full h-full text-blue-500 absolute top-0 left-0"
          style={{
            animation: "var(--animate-fill-propagate)",
          }}
        />
      </div>
    </div>
  );
}

