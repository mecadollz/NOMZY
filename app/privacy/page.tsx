import LegalPage from "@/components/LegalPage";
import { getSettings } from "@/lib/settings-server";
import { waLink } from "@/lib/settings";
export const dynamic = "force-dynamic";
export default async function Privacy() { const s = await getSettings(); const n = s.siteName;
  return <LegalPage title="Privacy Policy" contact={waLink(s.whatsapp, `Hello ${n}, I have a privacy question.`)} intro={`This policy explains what information ${n} collects, why we collect it and how we look after it, in line with applicable Nigerian data protection law.`} sections={[
    { h: "What we collect", p: ["Account details: your name, email address, phone number, date of birth and gender (if you provide it).", "Order details: items ordered, delivery address, city and any note you add.", "On your device: your cart, saved items and recently viewed products are stored in your browser."] },
    { h: "Why we collect it", p: ["To create and secure your account, confirm you are 18 or older, process and deliver your orders, contact you about them and give you support."] },
    { h: "Who sees it", p: ["Our authorised staff can see order and customer details needed to do their work. We use trusted service providers to host the website and send emails. We do not sell your personal information."] },
    { h: "Keeping it safe", p: ["Accounts are protected by email verification and access controls, and staff access is limited by role. No online service can be completely risk-free, so please keep your password private."] },
    { h: "Your choices", p: ["You can ask to see, correct or delete your information by contacting us. We may need to keep some order records where required by law."] }]} />; }
