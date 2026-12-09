import { PageHero } from "@/components/PageHero";

const PRIVACY_SECTIONS = [
  {
    title: "1. Information We Collect",
    body: "When you submit a booking enquiry or event request on our website, we collect your name, phone or WhatsApp number, preferred visit date, group size, and any message details you provide.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use your contact details solely to respond to your enquiries, confirm visit or event bookings, share pricing information, and coordinate your experience at Nankhoma Urban Farm.",
  },
  {
    title: "3. Data Sharing & Security",
    body: "We do not sell, rent, or trade your personal information to third parties. Your enquiry details are accessed only by authorized Nankhoma Urban Farm staff.",
  },
  {
    title: "4. Photography & Social Media",
    body: "Photographs or videos taken during public events or shared by visitors on social media may be featured with permission. Please let our team know if you prefer not to be photographed.",
  },
  {
    title: "5. Contact Us",
    body: "If you have questions about this Privacy Policy or wish to update or delete your enquiry details, please contact us via our Visit & Contact page.",
  },
];

export default function PrivacyPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        title="Privacy Policy"
        description="How Nankhoma Urban Farm collects, uses, and protects your visitor and booking enquiry information."
        breadcrumb="Privacy Policy"
      />

      <section className="py-16 bg-[#f8faf6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {PRIVACY_SECTIONS.map((sec) => (
            <div
              key={sec.title}
              className="bg-white border border-[#e5ede6] rounded-2xl p-6 sm:p-8 shadow-sm space-y-2"
            >
              <h2 className="text-lg font-extrabold text-[#071a11]">
                {sec.title}
              </h2>
              <p className="text-sm text-[#3f5949] leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
