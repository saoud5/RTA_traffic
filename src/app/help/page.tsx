"use client";

import { useState } from "react";
import { ChevronDown, Phone, Mail, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/Card";

const faqs = [
  {
    q: "How do I book a school zone slot?",
    a: "Search for your school, select morning or evening slots, choose a time with low congestion (green indicator), and confirm your booking. You'll receive an SMS confirmation.",
  },
  {
    q: "What do the congestion indicators mean?",
    a: "Green = Low traffic, ideal for quick pickup/drop-off. Yellow = Medium traffic, allow extra time. Red = High congestion, consider an alternative slot.",
  },
  {
    q: "How do I verify my vehicle and license?",
    a: "Go to Account, enter your UAE vehicle plate and driving license number, then tap Verify. The system checks against RTA records.",
  },
  {
    q: "Can I change or cancel a booking?",
    a: "Currently, bookings cannot be modified. Please book a new slot if your plans change. Cancellation support is coming soon.",
  },
  {
    q: "What if I miss my slot?",
    a: "Arrive as close to your slot as possible. Repeated no-shows may affect future booking eligibility.",
  },
];

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen pb-24">
      <div className="px-4 py-6 max-w-2xl mx-auto space-y-6">
        <header>
          <h1 className="text-xl font-bold text-[var(--foreground)]">Help & FAQs</h1>
          <p className="text-[var(--muted)] text-sm mt-1">
            Find answers and get support
          </p>
        </header>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <Card key={i}>
              <button
                type="button"
                className="w-full text-start flex justify-between items-center gap-4"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-medium text-[var(--foreground)]">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[var(--muted)] flex-shrink-0 transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <p className="mt-3 text-sm text-[var(--muted)] border-t border-[var(--card-border)] pt-3">
                  {faq.a}
                </p>
              )}
            </Card>
          ))}
        </div>

        <Card>
          <h2 className="font-semibold text-[var(--foreground)] mb-4">
            Emergency & Support
          </h2>
          <div className="space-y-3">
            <a
              href="tel:8009090"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-black/5 transition-colors"
            >
              <Phone className="w-5 h-5 text-[var(--primary)]" />
              <span>RTA Call Center: 800 9090</span>
            </a>
            <a
              href="mailto:support@rta.ae"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-black/5 transition-colors"
            >
              <Mail className="w-5 h-5 text-[var(--primary)]" />
              <span>support@rta.ae</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-black/5 transition-colors"
            >
              <MessageCircle className="w-5 h-5 text-[var(--primary)]" />
              <span>Live Chat</span>
            </a>
          </div>
        </Card>

        <div className="text-center py-4 space-y-2">
          <a
            href="/admin"
            className="block text-sm text-[var(--primary)] font-medium hover:underline"
          >
            Admin Dashboard →
          </a>
          <p className="text-xs text-[var(--muted)]">
            Dubai Road & Transport Authority • Smart Dubai
          </p>
        </div>
      </div>
    </div>
  );
}
