import type { Metadata } from "next";
import { connectToDatabase } from "@/lib/mongodb";
import { createDemoInquiries } from "@/lib/demo-inquiries";
import Lead from "@/models/Lead";
import InquiryDashboard from "@/components/InquiryDashboard";
import "./crm.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Inquiries | Faith Hill Holdings LLC",
  robots: { index: false, follow: false },
};

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const demo = (await searchParams).view === "demo";
  if (demo)
    return (
      <InquiryDashboard key="demo" inquiries={createDemoInquiries()} demo />
    );

  await connectToDatabase();
  const leads = await Lead.find().sort({ createdAt: -1 }).lean();
  const inquiries = leads.map((lead) => ({
    id: String(lead._id),
    fullName: lead.fullName || "Unnamed inquiry",
    phone: lead.phone || "",
    email: lead.email || "",
    inquiryType: lead.inquiryType || "general",
    preferredContactMethod: lead.preferredContactMethod || "phone",
    timeline: lead.timeline || "",
    message: lead.message || "",
    source: lead.source || "website_form",
    status: lead.status || "new",
    createdAt: lead.createdAt ? new Date(lead.createdAt).toISOString() : "",
  }));
  return <InquiryDashboard key="live" inquiries={inquiries} demo={false} />;
}
