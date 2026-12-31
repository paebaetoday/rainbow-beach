import AboutUsClient from "./about-us-client"

export const metadata = {
  title: "About Us",
  description:
    "Rainbow Beach Stays is an independent accommodation and travel guide for Rainbow Beach, Queensland — not affiliated with any holiday park.",
  alternates: { canonical: "/about-us" },
}

export default function AboutUs() {
  return <AboutUsClient />
}
