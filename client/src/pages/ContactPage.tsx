import Navigation from "@/components/Navigation";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <ContactForm />
      </div>
    </div>
  );
}