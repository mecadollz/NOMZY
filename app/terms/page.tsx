import LegalPage from "@/components/LegalPage";
import { getSettings } from "@/lib/settings-server";
import { waLink } from "@/lib/settings";
export const dynamic = "force-dynamic";
export default async function Terms() { const s = await getSettings(); const n = s.siteName;
  return <LegalPage title="Terms of Service" contact={waLink(s.whatsapp, `Hello ${n}, I have a question about your terms.`)} intro={`These terms explain how you may use ${n}. By creating an account or placing an order you agree to them.`} sections={[
    { h: "Your account", p: ["You must be 18 or older to create an account. You agree to give accurate information and to keep your login details private.", "We verify your email with a one-time code. You are responsible for activity on your account."] },
    { h: "Products and prices", p: ["Prices are shown in Nigerian Naira (₦). We work to keep product details, prices and stock accurate, but errors can happen. We may correct an error or cancel an affected order and will tell you if we do."] },
    { h: "Orders and delivery", p: ["Placing an order is a request to buy. An order is accepted once our team confirms it. Delivery fees and timing are confirmed with you after you place the order.", "Please provide a complete delivery address and a phone number we can reach."] },
    { h: "Payment", p: ["Payment is arranged with our team when your order is confirmed. If online payment options are added, the details will be shown at checkout."] },
    { h: "Returns and refunds", p: ["Please read our Returns page for what to do if something is damaged, faulty or not what you ordered."] },
    { h: "Acceptable use", p: ["Do not misuse the site, attempt to access other people's accounts or data, or place orders you do not intend to complete."] },
    { h: "Changes", p: ["We may update these terms from time to time. The date at the top shows when they last changed. Continuing to use the site means you accept the updated terms."] }]} />; }
