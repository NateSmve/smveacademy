import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SuccessPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-[#003366] mb-2">You&apos;re Registered!</h1>
          <p className="text-gray-600 mb-4">
            Your payment was successful. A confirmation email with class details is on its way to
            your inbox.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-left mb-6">
            <p className="font-semibold text-[#003366] mb-2">What happens next?</p>
            <ul className="text-gray-600 space-y-1">
              <li>✉️ Check your email for a confirmation with class details</li>
              <li>📋 Bring a valid photo ID to the class</li>
              <li>✏️ Your exam voucher will be provided at the class</li>
            </ul>
          </div>
          <p className="text-sm text-gray-500 mb-6">
            Questions? Email us at{" "}
            <a href="mailto:info@smveacademy.com" className="text-[#003366] underline">
              info@smveacademy.com
            </a>
          </p>
          <Link
            href="/"
            className="inline-block bg-[#003366] hover:bg-blue-900 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
      <Footer />
    </>
  );
}
