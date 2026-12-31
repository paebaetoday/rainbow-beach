import ContactUsClient from "./contact-us-client"

export const metadata = {
  title: "Contact Us",
  description: "Send a message to Rainbow Beach Stays.",
  alternates: { canonical: "/contact-us" },
}

export default function ContactUs() {
  return <ContactUsClient />
}
