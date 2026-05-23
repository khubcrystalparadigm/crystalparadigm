import { ContactInfo } from "@/components/contact/ContactInfo";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export default function ContactPage() {
  return (
    <section className="pt-20 sm:pt-24 lg:pt-28 relative overflow-hidden">
      <div className="container-main section-padding pt-12 sm:pt-16 lg:pt-20 pb-20 sm:pb-28">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 mb-12 sm:mb-16 lg:mb-20">
          <ContactInfo />
          <ContactForm />
        </div>

        {/* Google Map Section */}
        <Reveal delay={0.3}>
          <div className="w-full h-80 sm:h-[400px] lg:h-[480px] rounded-card overflow-hidden border border-border bg-white shadow-card relative group z-10">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.50289764516!2d78.6189236751642!3d17.394125383492723!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9fcca00e1c7f%3A0xf4e90cf1634579fa!2sTeleparadigm%20Towers!5e0!3m2!1sen!2sin!4v1716386400000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale-[15%] contrast-[105%] group-hover:grayscale-0 transition-all duration-500"
            />
          </div>
        </Reveal>
      </div>
      {/* Background molecular network */}
      <div className="absolute bottom-0 left-0 right-0 h-64 sm:h-80 lg:h-96 pointer-events-none opacity-20">
        <img
          src="/images/5_Abstract_3D_Render_of_a_Molecular.png"
          alt=""
          className="w-full h-full object-cover object-top"
        />
      </div>
    </section>
  );
}
