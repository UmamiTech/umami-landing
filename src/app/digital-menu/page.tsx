import LandingPage, { landingMetadata } from "@/components/LandingPage";

export const metadata = landingMetadata("digital-menu");

export default function Page() {
  return <LandingPage slug="digital-menu" />;
}
