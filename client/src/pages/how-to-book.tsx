import { motion } from "framer-motion";
import { CheckCircle, Mail, MessageCircle, Car, Star, CreditCard, Calendar, Users, Shield, Phone } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Link } from "wouter";

const steps = [
  {
    number: 1,
    title: "Choose Your Trip",
    icon: Calendar,
    description: "Browse our services and select your travel dates and preferences.",
    details: [
      "Visit our homepage and use the search bar to select your destination, dates, and number of guests.",
      "Choose your preferred vehicle type: Luxury Van (Mercedes V-Class), Mini Bus, or Large Bus.",
      "Optionally add an English-speaking guide for a more enriching experience.",
      "We recommend booking at least 7 days in advance for guaranteed availability.",
      "Peak seasons (Cherry Blossom in Spring, Autumn Leaves) may require earlier booking."
    ],
    illustration: "couple-planning"
  },
  {
    number: 2,
    title: "Pay Your Deposit",
    icon: CreditCard,
    description: "Secure your booking with a 20% deposit payment.",
    details: [
      "Click 'Pay Deposit' to proceed to our secure payment page powered by Stripe.",
      "A 20% deposit is required to confirm your booking.",
      "Credit card payment is required at the time of booking.",
      "The remaining balance is due 48 hours before your tour date.",
      "All payments are processed securely with bank-level encryption."
    ],
    illustration: "payment"
  },
  {
    number: 3,
    title: "Confirmation Email",
    icon: Mail,
    description: "Receive your booking confirmation and trip details within 24 hours.",
    details: [
      "Once you complete your deposit, we will send you a confirmation email within 24 hours.",
      "Your confirmation will include your driver's name and contact information.",
      "We will provide a detailed itinerary based on your preferences.",
      "In the rare case we cannot accommodate your booking, you will receive a full refund.",
      "Please check your spam folder if you don't receive our email."
    ],
    highlight: "Your booking is confirmed once you receive the driver assignment email.",
    illustration: "email"
  },
  {
    number: 4,
    title: "Plan Your Itinerary",
    icon: MessageCircle,
    description: "Work with our team to customize your perfect Japan experience.",
    details: [
      "Reply to our confirmation email with your detailed preferences and must-see destinations.",
      "Our travel coordinators will suggest the best routes and timing.",
      "We can arrange restaurant reservations, attraction tickets, and special experiences.",
      "Your driver will coordinate pickup location and time with you directly.",
      "Feel free to ask questions about accessibility, child seats, or special requirements."
    ],
    illustration: "planning"
  },
  {
    number: 5,
    title: "Enjoy Your Trip",
    icon: Car,
    description: "Meet your driver and explore Japan in comfort and style.",
    details: [
      "Your driver will meet you at your hotel lobby or preferred pickup point.",
      "All our vehicles are equipped with Wi-Fi, phone chargers, and bottled water.",
      "Your driver speaks English and can provide local insights and recommendations.",
      "Flexible itinerary - feel free to make changes during your tour.",
      "Emergency support available 24/7 throughout your trip."
    ],
    illustration: "travel"
  },
  {
    number: 6,
    title: "Share Your Experience",
    icon: Star,
    description: "Help other travelers by sharing your experience with us.",
    details: [
      "After your tour, we will send you a follow-up email.",
      "We appreciate your feedback to help us improve our services.",
      "Share your photos and stories on social media - tag us @AAJapanTours!",
      "Refer friends and family for special returning customer discounts.",
      "Thank you for choosing AA Japan Tours!"
    ],
    illustration: "review"
  }
];

const policies = [
  {
    icon: Shield,
    title: "Cancellation Policy",
    items: [
      "Full refund if cancelled 7+ days before tour date",
      "50% refund if cancelled 3-6 days before tour date",
      "No refund for cancellations within 48 hours",
      "Full refund if driver becomes unavailable"
    ]
  },
  {
    icon: CreditCard,
    title: "Payment Terms",
    items: [
      "20% deposit required at booking",
      "Remaining balance due 48 hours before tour",
      "Accepted: Visa, Mastercard, American Express",
      "All prices in USD"
    ]
  },
  {
    icon: Users,
    title: "Group Size",
    items: [
      "Luxury Van: Up to 6 passengers",
      "Mini Bus: Up to 13 passengers",
      "Large Bus: Up to 45 passengers",
      "Child seats available on request"
    ]
  }
];

function StepIllustration({ type }: { type: string }) {
  const illustrations: Record<string, React.ReactElement> = {
    "couple-planning": (
      <svg viewBox="0 0 200 160" className="w-full h-full">
        <rect x="60" y="100" width="80" height="50" rx="5" fill="#e8d5b7" />
        <rect x="65" y="105" width="70" height="35" rx="3" fill="#1a2e4a" opacity="0.1" />
        <circle cx="80" cy="60" r="25" fill="#e8d5b7" />
        <circle cx="80" cy="55" r="15" fill="#1a2e4a" opacity="0.2" />
        <rect x="65" y="80" width="30" height="25" rx="5" fill="#4a90a4" />
        <circle cx="130" cy="65" r="22" fill="#e8d5b7" />
        <circle cx="130" cy="60" r="13" fill="#1a2e4a" opacity="0.2" />
        <rect x="118" y="85" width="24" height="22" rx="5" fill="#c9a86c" />
        <path d="M90 115 L110 115" stroke="#1a2e4a" strokeWidth="2" />
        <path d="M85 125 L115 125" stroke="#1a2e4a" strokeWidth="2" />
        <circle cx="160" cy="30" r="8" fill="#c9a86c" opacity="0.5" />
        <circle cx="40" cy="45" r="6" fill="#4a90a4" opacity="0.3" />
      </svg>
    ),
    "payment": (
      <svg viewBox="0 0 200 160" className="w-full h-full">
        <rect x="40" y="50" width="120" height="80" rx="10" fill="#1a2e4a" />
        <rect x="40" y="70" width="120" height="20" fill="#c9a86c" />
        <rect x="50" y="100" width="60" height="10" rx="2" fill="white" opacity="0.3" />
        <rect x="120" y="100" width="30" height="10" rx="2" fill="white" opacity="0.3" />
        <circle cx="160" cy="30" r="15" fill="#4a90a4" opacity="0.3" />
        <path d="M155 30 L165 30 M160 25 L160 35" stroke="white" strokeWidth="2" />
        <circle cx="30" cy="120" r="10" fill="#c9a86c" opacity="0.4" />
      </svg>
    ),
    "email": (
      <svg viewBox="0 0 200 160" className="w-full h-full">
        <rect x="40" y="40" width="120" height="90" rx="8" fill="#e8d5b7" />
        <path d="M40 50 L100 90 L160 50" stroke="#1a2e4a" strokeWidth="3" fill="none" />
        <rect x="55" y="70" width="90" height="6" rx="2" fill="#1a2e4a" opacity="0.2" />
        <rect x="55" y="85" width="70" height="6" rx="2" fill="#1a2e4a" opacity="0.2" />
        <rect x="55" y="100" width="50" height="6" rx="2" fill="#1a2e4a" opacity="0.2" />
        <circle cx="170" cy="35" r="15" fill="#4a90a4" />
        <path d="M165 35 L170 40 L178 30" stroke="white" strokeWidth="2" fill="none" />
      </svg>
    ),
    "planning": (
      <svg viewBox="0 0 200 160" className="w-full h-full">
        <circle cx="100" cy="80" r="50" fill="#e8d5b7" opacity="0.5" />
        <circle cx="60" cy="60" r="20" fill="#e8d5b7" />
        <circle cx="60" cy="55" r="12" fill="#1a2e4a" opacity="0.2" />
        <rect x="50" y="78" width="20" height="18" rx="4" fill="#4a90a4" />
        <circle cx="140" cy="65" r="18" fill="#e8d5b7" />
        <circle cx="140" cy="60" r="10" fill="#1a2e4a" opacity="0.2" />
        <rect x="132" y="80" width="16" height="16" rx="4" fill="#c9a86c" />
        <rect x="85" y="100" width="30" height="40" rx="5" fill="white" stroke="#1a2e4a" strokeWidth="2" />
        <path d="M90 110 L110 110 M90 120 L105 120" stroke="#1a2e4a" strokeWidth="2" />
        <circle cx="100" cy="45" r="8" fill="#4a90a4" opacity="0.4" />
      </svg>
    ),
    "travel": (
      <svg viewBox="0 0 200 160" className="w-full h-full">
        <ellipse cx="100" cy="130" rx="70" ry="15" fill="#e8d5b7" opacity="0.5" />
        <rect x="50" y="80" width="100" height="45" rx="10" fill="#1a2e4a" />
        <rect x="45" y="95" width="20" height="20" rx="5" fill="#1a2e4a" />
        <rect x="135" y="95" width="20" height="20" rx="5" fill="#1a2e4a" />
        <rect x="60" y="85" width="35" height="25" rx="5" fill="#4a90a4" opacity="0.5" />
        <rect x="105" y="85" width="35" height="25" rx="5" fill="#4a90a4" opacity="0.5" />
        <circle cx="70" cy="125" r="12" fill="#333" />
        <circle cx="70" cy="125" r="6" fill="#666" />
        <circle cx="130" cy="125" r="12" fill="#333" />
        <circle cx="130" cy="125" r="6" fill="#666" />
        <circle cx="160" cy="50" r="20" fill="#c9a86c" opacity="0.3" />
        <path d="M155 50 L165 50 M160 45 L160 55" stroke="#c9a86c" strokeWidth="2" />
        <path d="M40 60 Q60 40 80 50 Q100 60 120 45" stroke="#4a90a4" strokeWidth="2" fill="none" opacity="0.5" />
      </svg>
    ),
    "review": (
      <svg viewBox="0 0 200 160" className="w-full h-full">
        <circle cx="100" cy="80" r="45" fill="#e8d5b7" opacity="0.3" />
        {[0, 1, 2, 3, 4].map((i) => (
          <polygon
            key={i}
            points="100,30 104,42 117,42 107,50 111,63 100,55 89,63 93,50 83,42 96,42"
            fill={i < 4 ? "#c9a86c" : "#e8d5b7"}
            transform={`translate(${(i - 2) * 25}, ${i === 2 ? 0 : 15})`}
          />
        ))}
        <circle cx="100" cy="110" r="25" fill="#e8d5b7" />
        <circle cx="100" cy="105" r="15" fill="#1a2e4a" opacity="0.2" />
        <rect x="88" y="130" width="24" height="20" rx="5" fill="#4a90a4" />
        <path d="M95 145 L105 145" stroke="white" strokeWidth="2" />
      </svg>
    )
  };

  return illustrations[type] || null;
}

export default function HowToBook() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#1a2e4a] mb-4">
              How to Book with AA Japan Tours
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to explore Japan with a private driver? Here's everything you need to know about booking your perfect trip!
            </p>
          </motion.div>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-6 md:p-8"
              >
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-[#1a2e4a] flex items-center justify-center text-white font-bold text-xl">
                        {step.number}
                      </div>
                      <h2 className="text-2xl font-serif font-bold text-[#1a2e4a]">
                        {step.title}
                      </h2>
                    </div>
                    
                    <p className="text-lg text-gray-700 mb-4">
                      {step.description}
                    </p>

                    {step.highlight && (
                      <div className="bg-[#c9a86c]/20 border-l-4 border-[#c9a86c] p-4 rounded-r-lg mb-4">
                        <p className="text-[#1a2e4a] font-medium italic">
                          *{step.highlight}
                        </p>
                      </div>
                    )}

                    <ul className="space-y-2">
                      {step.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-600">
                          <CheckCircle className="w-5 h-5 text-[#4a90a4] flex-shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="w-full md:w-48 h-40 flex-shrink-0">
                    <StepIllustration type={step.illustration} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16"
          >
            <h2 className="text-3xl font-serif font-bold text-[#1a2e4a] text-center mb-8">
              Important Information
            </h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {policies.map((policy, index) => (
                <div key={index} className="bg-[#1a2e4a]/5 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <policy.icon className="w-6 h-6 text-[#c9a86c]" />
                    <h3 className="text-lg font-semibold text-[#1a2e4a]">{policy.title}</h3>
                  </div>
                  <ul className="space-y-2">
                    {policy.items.map((item, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                        <span className="text-[#4a90a4]">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-16 bg-gradient-to-r from-[#1a2e4a] to-[#2a4a6a] rounded-2xl p-8 text-center text-white"
          >
            <h2 className="text-2xl font-serif font-bold mb-4">
              Have Questions?
            </h2>
            <p className="text-white/80 mb-6 max-w-lg mx-auto">
              Our team is here to help you plan your perfect Japan adventure. Feel free to reach out anytime!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 bg-[#c9a86c] hover:bg-[#b8976a] text-white font-semibold px-6 py-3 rounded-full transition-colors"
                data-testid="link-contact-how-to-book"
              >
                <Mail className="w-5 h-5" />
                Contact Us
              </a>
              <a
                href="tel:+81-3-XXXX-XXXX"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-full transition-colors"
                data-testid="link-phone-how-to-book"
              >
                <Phone className="w-5 h-5" />
                Call Us
              </a>
            </div>
          </motion.div>
        </div>
      </main>

      <footer className="bg-[#1a2e4a] text-white py-12 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-white/60 text-sm">
            &copy; {new Date().getFullYear()} AA Japan Tours. All rights reserved.
          </p>
          <div className="flex justify-center gap-6 mt-4 text-sm text-white/60">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <Link href="/about" className="hover:text-white transition-colors">About</Link>
            <Link href="/destinations" className="hover:text-white transition-colors">Destinations</Link>
            <Link href="/blogs" className="hover:text-white transition-colors">Blog</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
