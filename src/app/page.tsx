"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="mediumSizeLargeTitles"
        background="floatingGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Properties",
          id: "products",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Housay"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="Housay"
      description="Connecting people with their dream homes through verified listings and expert guidance. Find your place, start your journey."
      buttons={[
        {
          text: "View Properties",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-house-surrounded-by-flowers_23-2150790338.jpg"
      imageAlt="Dream home exterior"
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Why Choose Housay?"
      description="We simplify the real estate process. With years of experience and thousands of successful matches, we are here to support your real estate goals."
      metrics={[
        {
          value: "10k+",
          title: "Homes Sold",
        },
        {
          value: "95%",
          title: "Customer Satisfaction",
        },
        {
          value: "24/7",
          title: "Expert Support",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/business-person-planning-alternative-energies_23-2149205428.jpg"
      imageAlt="Real estate consultation"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Luxury Homes",
          name: "Modern Villa",
          price: "$850,000",
          rating: 5,
          reviewCount: "24",
          imageSrc: "http://img.b2bpic.net/free-photo/dining-set-modern-luxury-dining-room_105762-1797.jpg",
        },
        {
          id: "p2",
          brand: "Urban Living",
          name: "Downtown Apartment",
          price: "$450,000",
          rating: 4,
          reviewCount: "18",
          imageSrc: "http://img.b2bpic.net/free-photo/family-is-resting-windowsill-bed_651396-2780.jpg",
        },
        {
          id: "p3",
          brand: "Family Estates",
          name: "Suburban Estate",
          price: "$620,000",
          rating: 5,
          reviewCount: "32",
          imageSrc: "http://img.b2bpic.net/free-photo/suburban-housing_53876-14307.jpg",
        },
        {
          id: "p4",
          brand: "Luxury Homes",
          name: "Penthouse Suite",
          price: "$1,200,000",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-contemporary-bedroom-interior_1048-10250.jpg",
        },
        {
          id: "p5",
          brand: "Urban Living",
          name: "Chic Studio",
          price: "$320,000",
          rating: 4,
          reviewCount: "40",
          imageSrc: "http://img.b2bpic.net/free-photo/fluffy-white-towel-warms-sleek-radiator-modern-bathroom_157027-4095.jpg",
        },
        {
          id: "p6",
          brand: "Family Estates",
          name: "Garden House",
          price: "$580,000",
          rating: 5,
          reviewCount: "21",
          imageSrc: "http://img.b2bpic.net/free-photo/person-working-from-home-with-pet-dog_23-2149104765.jpg",
        },
      ]}
      title="Featured Listings"
      description="Discover a curated selection of properties that match your lifestyle and budget. Our top picks for this season."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Verified Listings",
          description: "Every property is checked for accuracy and quality.",
          imageSrc: "http://img.b2bpic.net/free-photo/interior-design-with-photoframes-comfortable-couch_23-2149385450.jpg",
          imageAlt: "Verified listing",
        },
        {
          title: "Market Insights",
          description: "Data-driven analytics for smarter property investments.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-scandinavian-vintage-modern-kitchen-with-dining-area_105762-2184.jpg",
          imageAlt: "Market insights",
        },
        {
          title: "Expert Consultation",
          description: "Professional advice at every step of your journey.",
          imageSrc: "http://img.b2bpic.net/free-photo/outdoor-portrait-stylish-european-woman-pink-fashion-suit-outside-villa_343596-2149.jpg",
          imageAlt: "Expert consultation",
        },
      ]}
      title="Comprehensive Real Estate Tools"
      description="From search to signature, our platform offers all the tools you need to make informed decisions effortlessly."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "500+",
          description: "Active Property Agents",
        },
        {
          id: "m2",
          value: "25k+",
          description: "Successful Closings",
        },
        {
          id: "m3",
          value: "40+",
          description: "Cities Served",
        },
      ]}
      title="Our Impact"
      description="Housay is changing the way people find their homes, backed by powerful results."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          date: "Oct 2023",
          title: "First Time Home Buyer",
          quote: "Housay made the entire process so easy and transparent. I love my new home!",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-man-showing-new-apartment-his-surprised-happy-girlfriend_74855-10258.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/interior-design-neoclassical-style-with-furnishings-decor_23-2151199290.jpg",
        },
        {
          id: "t2",
          name: "Michael C.",
          date: "Nov 2023",
          title: "Investor",
          quote: "Excellent market insights that really helped me secure the best property for my portfolio.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-excited-handsome-man-looking-home-showing-house-thumbup-recommending-real-esta_1258-154956.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-living-room-with-large-windows-gray-sofa-tv_9975-33067.jpg",
        },
        {
          id: "t3",
          name: "Emily R.",
          date: "Dec 2023",
          title: "Home Owner",
          quote: "Professional support from start to finish. Highly recommend to everyone.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/man-street-using-mobile-phone_657883-744.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/young-asian-woman-checking-her-smartphone-outdoors_23-2149122994.jpg",
        },
        {
          id: "t4",
          name: "David K.",
          date: "Jan 2024",
          title: "Professional",
          quote: "The platform is incredibly user-friendly and feature-rich. Five stars!",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/married-couple-buying-first-house-together-having-keys-being-property-homeowners-start-new-beginnings-celebrating-relationship-event-with-household-relocation-moving_482257-49167.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/vintage-old-doors-windows-facade-house_169016-20604.jpg",
        },
        {
          id: "t5",
          name: "Lisa M.",
          date: "Feb 2024",
          title: "Home Owner",
          quote: "Housay provided clarity when I needed it most. Exceptional service.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/celebrating-first-day-new-home_329181-9762.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/person-enjoying-coffee_23-2149447147.jpg",
        },
      ]}
      title="Trusted by Thousands"
      description="Read what our clients have to say about their experience with Housay."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "How do I start a search?",
          content: "Simply use the search bar on our homepage to filter by location, price, and property type.",
        },
        {
          id: "f2",
          title: "Are all listings verified?",
          content: "Yes, our team manually verifies every listing to ensure accuracy for our users.",
        },
        {
          id: "f3",
          title: "Can I get expert help?",
          content: "Absolutely. You can connect with certified agents directly through our platform.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/hr-manager-shakes-hands-with-upbeat-person-with-paraplegia_482257-123033.jpg"
      mediaAnimation="slide-up"
      title="Frequently Asked Questions"
      description="Answers to the most common questions about buying, selling, and renting with Housay."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "canvas-reveal",
      }}
      text="Ready to find your dream property? Let's get started today."
      buttons={[
        {
          text: "Contact Our Team",
          href: "mailto:hello@housay.org",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Housay"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Housay. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
