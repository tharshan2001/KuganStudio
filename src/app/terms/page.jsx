import LegalPage from "@/components/site/LegalPage";

export const metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      lead="What to expect when you book a shoot or place an order."
      sections={[
        ["Bookings", "A date is confirmed once we accept it and receive the advance."],
        ["Payment", "An advance is paid to start, and the balance before delivery or on collection."],
        ["Cancellations", "Tell us as early as possible. The advance may not be refunded."],
        ["Custom orders", "Personalised prints and frames cannot be returned once made, unless damaged or wrong."],
        ["Delivery times", "Times given are estimates. We will tell you if something is delayed."],
      ]}
    />
  );
}
