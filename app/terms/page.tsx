import { PageHero } from "@/components/PageHero";
import { MotionReveal } from "@/components/MotionReveal";

const TERMS_SECTIONS = [
  {
    title: "1. General Admission & Entry",
    body: "All visitors are required to pay the applicable gate admission fee upon arrival unless covered by a pre-arranged group or event package. Management reserves the right to refuse entry or ask visitors to leave if venue rules are not respected.",
  },
  {
    title: "2. Swimming Pool Safety",
    body: "Children must be supervised by a responsible adult at all times around the swimming pool. Proper swimwear is required, and visitors must follow all posted pool safety instructions and staff guidance.",
  },
  {
    title: "3. Adventure Activities (Segway & Paintball)",
    body: "Participants in Segway riding and paintball shooting must attend the mandatory safety briefing and wear all provided protective gear (helmets, masks). Age and health restrictions may apply.",
  },
  {
    title: "4. Farm Animals & Grounds",
    body: "During rabbit feeding and animal viewing, visitors must handle animals gently and follow staff instructions. Please respect all garden displays, sculptures, and natural areas.",
  },
  {
    title: "5. Bookings, Events & Cancellations",
    body: "Group outings, corporate team-building sessions, and private events require advance confirmation. Cancellation or rescheduling policies are confirmed at the time of booking.",
  },
  {
    title: "6. Liability & Personal Property",
    body: "Visitors participate in outdoor and recreational activities at their own risk. Nankhoma Urban Farm is not responsible for lost, stolen, or damaged personal belongings.",
  },
];

export default function TermsPage() {
  return (
    <div className="flex flex-col">
      <PageHero
        title="Terms & Conditions"
        description="Visitor guidelines, safety rules, and booking terms for Nankhoma Urban Farm in Area 49, New Shire, Lilongwe."
        breadcrumb="Terms & Conditions"
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {TERMS_SECTIONS.map((sec, idx) => (
            <MotionReveal
              key={sec.title}
              delay={idx * 0.07}
              className="border-b border-[#e5ede6] pb-6 last:border-b-0"
            >
              <div className="space-y-2">
                <h2 className="text-lg font-extrabold text-[#071a11]">
                  {sec.title}
                </h2>
                <p className="text-sm text-[#3f5949] leading-relaxed">
                  {sec.body}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
