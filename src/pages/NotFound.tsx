import { FileQuestion } from "lucide-react";

interface Props {
  onNavigate: (page: string) => void;
}

export default function NotFound({ onNavigate }: Props) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F4F2]">
      <div className="text-center px-6 py-16 max-w-md">
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 rounded-full bg-[#3F3A36]/10 flex items-center justify-center">
            <FileQuestion className="w-12 h-12 text-[#3F3A36]" />
          </div>
        </div>

        <h1 className="text-6xl font-bold text-[#3F3A36] mb-3">404</h1>
        <h2 className="text-2xl font-semibold text-[#3F3A36] mb-2">
          Page Not Found
        </h2>
        <p className="text-gray-500 mb-8">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>

        <button
          onClick={() => onNavigate("people")}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#3F3A36] text-white rounded-lg font-medium hover:bg-[#2E2A27] transition-colors cursor-pointer"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
}
