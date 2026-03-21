"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { loadStripe } from "@stripe/stripe-js";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { upcomingClasses, formatDate, formatPrice, ClassSession } from "@/lib/classes";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

function ClassesContent() {
  const searchParams = useSearchParams();
  const preselectedId = searchParams.get("session");

  const [selectedSession, setSelectedSession] = useState<ClassSession | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (preselectedId) {
      const found = upcomingClasses.find((c) => c.id === preselectedId);
      if (found) setSelectedSession(found);
    }
  }, [preselectedId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSession) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: selectedSession.id,
          customerName: form.name,
          customerEmail: form.email,
          customerPhone: form.phone,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create checkout session");

      const stripe = await stripePromise;
      if (!stripe) throw new Error("Stripe failed to load");

      const { error: stripeError } = await stripe.redirectToCheckout({
        sessionId: data.stripeSessionId,
      });
      if (stripeError) throw stripeError;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-[#003366] mb-2">Register for a Class</h1>
        <p className="text-gray-500 mb-8">
          Choose a class date, fill in your details, and complete payment to secure your spot.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Session selection */}
          <div>
            <h2 className="text-lg font-semibold text-[#003366] mb-3">1. Select a Date</h2>
            <div className="space-y-3">
              {upcomingClasses.map((cls) => (
                <button
                  key={cls.id}
                  onClick={() => setSelectedSession(cls)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    selectedSession?.id === cls.id
                      ? "border-[#003366] bg-blue-50"
                      : "border-gray-200 bg-white hover:border-blue-300"
                  }`}
                >
                  <div className="font-semibold text-[#003366]">{formatDate(cls.date)}</div>
                  <div className="text-sm text-gray-500 mt-0.5">{cls.time}</div>
                  <div className="flex gap-2 mt-2">
                    <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 rounded-full px-2 py-0.5">
                      {cls.language}
                    </span>
                    <span className="text-xs text-gray-500">{cls.spotsRemaining} spots left</span>
                  </div>
                  <div className="text-right font-bold text-[#C8102E] mt-1">
                    {formatPrice(cls.priceInCents)}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Registration form */}
          <div>
            <h2 className="text-lg font-semibold text-[#003366] mb-3">2. Your Information</h2>
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-xl border border-gray-200 p-6 space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Jane Smith"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003366]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="jane@example.com"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003366]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="(214) 555-0100"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#003366]"
                />
              </div>

              {selectedSession && (
                <div className="bg-blue-50 rounded-lg p-4 text-sm text-[#003366] border border-blue-200">
                  <div className="font-semibold mb-1">Order Summary</div>
                  <div className="flex justify-between">
                    <span>ServSafe® Manager Class</span>
                    <span className="font-bold">{formatPrice(selectedSession.priceInCents)}</span>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {formatDate(selectedSession.date)} &middot; {selectedSession.time}
                  </div>
                  <div className="text-xs text-green-600 mt-1">✓ Exam voucher included</div>
                </div>
              )}

              {error && (
                <div className="bg-red-50 text-red-700 text-sm rounded-lg p-3 border border-red-200">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={!selectedSession || loading}
                className="w-full bg-[#C8102E] hover:bg-red-700 disabled:bg-gray-300 text-white font-bold py-3 rounded-lg transition-colors"
              >
                {loading
                  ? "Redirecting to payment..."
                  : selectedSession
                  ? `Pay ${formatPrice(selectedSession.priceInCents)} & Register`
                  : "Select a Class Date First"}
              </button>

              <p className="text-xs text-gray-400 text-center">
                Secure payment via Stripe. Your card information never touches our servers.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ClassesPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<div className="min-h-screen bg-gray-50 py-12 px-4 flex items-center justify-center text-gray-400">Loading...</div>}>
        <ClassesContent />
      </Suspense>
      <Footer />
    </>
  );
}
