import LegalPage from "@/components/site/LegalPage";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      lead="What we do with your details and photos."
      sections={[
        ["What we collect", "The name, phone number and event details you send us, and the photos you give us for printing or that we take for you."],
        ["How we use it", "To answer you, plan your shoot and make your order. We do not sell your details."],
        ["Your photos", "We show your photos on our website or social media only if you agree."],
        ["Other services", "Messages go through WhatsApp, and the map is provided by Google. Their own privacy policies apply."],
        ["Removing your data", "Contact us and we will delete your details and photos that we no longer need to keep."],
      ]}
    />
  );
}
