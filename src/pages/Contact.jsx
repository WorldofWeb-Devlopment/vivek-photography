import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import AnimatedHeading from '../components/AnimatedHeading';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import { siteConfig, getWhatsAppUrl } from '../data/siteConfig';
import { usePageTransition } from '../hooks/usePageTransition';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function Contact({ isOutgoing = false }) {
  const { isCurtainCovering } = usePageTransition();
  const ready = !isOutgoing && !isCurtainCovering;
  const whatsappUrl = getWhatsAppUrl();

  useDocumentMeta({
    title: "Let's Tell Your Story — Contact Vivek Photography, Tamil Nadu",
    description:
      'Enquire about Tamil Nadu wedding photography and wedding films with Vivek Photography.',
  });

  return (
    <main className="w-full min-h-screen bg-[#FAF6ED] text-[#101010] overflow-x-clip">
      <section data-nav-theme="light" className="pt-32 pb-24 sm:pt-40 sm:pb-36">
        <div className="mx-auto max-w-[1800px] px-5 sm:px-8 lg:px-12">
          <div className="pb-14 sm:pb-20 border-b border-[#101010]/20">
            <p className="font-handwritten text-2xl sm:text-3xl text-[#781F32] mb-2">
              Your journey begins here.
            </p>
            <AnimatedHeading
              as="h1"
              lines={["LET'S TELL", 'YOUR STORY.']}
              className="heading-hero text-[#101010]"
              scrollTrigger={false}
              ready={ready}
            />
          </div>

          <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Left Direct Contact & Studio Info */}
            <aside className="lg:col-span-5 flex flex-col gap-10">
              <p className="text-base sm:text-lg leading-relaxed text-[#101010]/80 max-w-md">
                Share the dates, traditions, and cities shaping your celebration. We accept a
                limited number of weddings each season so every story receives unhurried
                attention.
              </p>

              <div className="flex flex-col gap-6 border-t border-[#101010]/20 pt-8">
                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 mt-1 text-[#781F32] shrink-0" strokeWidth={1.6} />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#101010]/55">
                      Studio Base
                    </p>
                    <p className="text-sm font-medium mt-0.5">
                      {siteConfig.contact.studioAddress}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <Mail className="w-4 h-4 mt-1 text-[#781F32] shrink-0" strokeWidth={1.6} />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#101010]/55">
                      Email
                    </p>
                    {siteConfig.contact.email ? (
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        data-cursor="nav"
                        className="editorial-link text-sm font-medium mt-0.5 hover:text-[#781F32]"
                      >
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      <p className="text-sm text-[#101010]/60 mt-0.5">
                        Configure studio email in <code className="text-xs">siteConfig.js</code>
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 mt-1 text-[#781F32] shrink-0" strokeWidth={1.6} />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#101010]/55">
                      Phone
                    </p>
                    {siteConfig.contact.phone ? (
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                        data-cursor="nav"
                        className="editorial-link text-sm font-medium mt-0.5 hover:text-[#781F32]"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    ) : (
                      <p className="text-sm text-[#101010]/60 mt-0.5">
                        Configure phone number in <code className="text-xs">siteConfig.js</code>
                      </p>
                    )}
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <MessageCircle
                    className="w-4 h-4 mt-1 text-[#781F32] shrink-0"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#101010]/55">
                      WhatsApp Enquiry
                    </p>
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="button"
                        className="inline-flex items-center gap-2 mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#781F32] hover:text-[#101010] transition-colors"
                      >
                        <span>Start WhatsApp Chat</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <p className="text-sm text-[#101010]/60 mt-0.5">
                        Configure WhatsApp number in <code className="text-xs">siteConfig.js</code>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Instagram */}
              <div className="pt-2">
                {siteConfig.contact.instagramUrl ? (
                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="nav"
                    className="editorial-link inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#101010] hover:text-[#781F32]"
                  >
                    <span>
                      Instagram{' '}
                      {siteConfig.contact.instagramHandle
                        ? `(${siteConfig.contact.instagramHandle})`
                        : ''}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <p className="text-xs uppercase tracking-[0.18em] text-[#101010]/55">
                    Instagram link configurable in siteConfig.js
                  </p>
                )}
              </div>
            </aside>

            {/* Right Validated Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
