import Navbar from "../components/Navbar";
import Hero from "../components/homepage/Hero";
import ReasonPreview from "../components/homepage/ReasonPreview";
import StepsPreview from "../components/homepage/StepsPreview";
import ForecastPreview from "../components/homepage/ForecastPreview";
import EvidencePreview from "../components/homepage/EvidencePreview";
import UpcomingAgenda from "../components/homepage/UpcomingAgenda";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "IMG Foundation",
    template: "%s | IMG Foundation",
  },
  description:
    "Foundational Pillars & Field Dossier (Vol. 01): Addressing the Almajiri crisis, out-of-school children, IDP literacy, maternal empowerment, and grassroots child protection.",
  keywords: [
    "IMG Foundation",
    "Almajiri child rights",
    "out-of-school children Nigeria",
    "grassroots empowerment",
    "IDP camp literacy",
    "child protection Nigeria",
    "MORAC discourse",
    "vocational training displaced women",
    "menstrual hygiene intervention",
    "peacebuilding and humanitarian aid",
  ],
  authors: [{ name: "IMG Foundation" }],
  creator: "IMG Foundation",
  publisher: "IMG Foundation",
  // metadataBase: new URL("https://your-domain.org"), // Replace with your live domain
  alternates: {
    canonical: "/",
  },
  // openGraph: {
  //   type: "website",
  //   locale: "en_NG",
  //   url: "https://your-domain.org",
  //   siteName:
  //     "IMG Foundation — Rights of Almajiri Child & Grassroots Empowerment",
  //   title: "Our Foundation, Our Steps, Our Horizon | IMG Foundation",
  //   description:
  //     "Documentary Archive Vol. 01: Root cause analysis (REASON), ground-level community interventions (STEPS), and policy imperatives (FORECAST) for vulnerable children and displaced families.",
  //   images: [
  //     {
  //       url: "/og-dossier.jpg",
  //       width: 1200,
  //       height: 630,
  //       alt: "IMG Foundation — Foundational Pillars & Field Dossier",
  //     },
  //   ],
  // },
  // twitter: {
  //   card: "summary_large_image",
  //   title: "Our Foundation, Our Steps, Our Horizon | IMG Foundation",
  //   description:
  //     "Documentary Archive Vol. 01: Confronting the out-of-school child crisis, IDP literacy, and grassroots empowerment.",
  //   images: ["/og-dossier.jpg"],
  // },
  robots: {
    index: true,
    follow: true,
  },
};

const page = () => {
  return (
    <main className="w-full bg-surface min-h-screen">
      <div className="flex flex-col w-full">
        <Hero />
        <ReasonPreview />
        <StepsPreview />
        <ForecastPreview />
        <EvidencePreview />
        <UpcomingAgenda />
      </div>
    </main>
  );
};

export default page;
