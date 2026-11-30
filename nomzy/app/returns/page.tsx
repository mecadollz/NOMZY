import LegalPage from "@/components/LegalPage";
import { getSettings } from "@/lib/settings-server";
import { waLink } from "@/lib/settings";
export const dynamic = "force-dynamic";
export default async function Returns() { const s = await getSettings(); const n = s.siteName;
  return <LegalPage title="Returns & Refunds" contact={waLink(s.whatsapp, `Hello ${n}, I need help with a return for order #`)} intro="We want you to be happy with what you order. Here is what to do if something is not right." sections={[
    { h: "Damaged, faulty or wrong items", p: ["If your item arrives damaged, faulty or different from what you ordered, contact us as soon as possible with your order number and clear photos. We will review it and tell you the options available, which may include a replacement or refund."] },
    { h: "Cancelling an order", p: ["You can ask us to cancel an order before it has been shipped. Contact us with your order number. Orders that are already on the way may not be cancellable."] },
    { h: "How refunds are handled", p: ["Approved refunds are returned using the method agreed with you when we review the request."] }]} />; }
