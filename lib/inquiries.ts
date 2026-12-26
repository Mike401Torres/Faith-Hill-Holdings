export type Inquiry = {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  inquiryType: string;
  preferredContactMethod: string;
  timeline: string;
  message: string;
  source: string;
  status: string;
  createdAt: string;
};

export type InquiryFilters = {
  query: string;
  inquiryType: string;
  status: string;
  source: string;
};

export const inquiryTypes = ["housing", "commercial", "partnership", "general"];
export const inquiryStatuses = ["new", "contacted", "qualified", "closed"];
export const inquirySources = ["website_form", "website_chat", "phone_call"];

export function inquiryLabel(value: string) {
  const labels: Record<string, string> = {
    housing: "Housing",
    commercial: "Commercial",
    partnership: "Partnership",
    general: "General",
    email: "Email",
    phone: "Phone",
    text: "Text",
    new: "New",
    contacted: "Contacted",
    qualified: "Qualified",
    closed: "Closed",
    website_form: "Website form",
    website_chat: "Chat",
    phone_call: "Phone",
  };
  return labels[value] || value.replaceAll("_", " ") || "Not provided";
}

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export function filterInquiries(inquiries: Inquiry[], filters: InquiryFilters) {
  const query = normalize(filters.query.trim());
  const terms = query.split(/\s+/).filter(Boolean);
  const phoneQuery = /^[+\d\s().-]+$/.test(query)
    ? query.replace(/\D/g, "")
    : "";
  return inquiries.filter((inquiry) => {
    if (filters.inquiryType && inquiry.inquiryType !== filters.inquiryType)
      return false;
    if (filters.status && inquiry.status !== filters.status) return false;
    if (filters.source && inquiry.source !== filters.source) return false;
    if (!terms.length) return true;
    if (phoneQuery && inquiry.phone.replace(/\D/g, "").includes(phoneQuery))
      return true;
    const text = normalize(
      [
        inquiry.fullName,
        inquiry.email,
        inquiry.phone,
        inquiry.phone.replace(/\D/g, ""),
        inquiryLabel(inquiry.inquiryType),
        inquiryLabel(inquiry.status),
        inquiryLabel(inquiry.source),
        inquiry.timeline,
        inquiry.message,
        inquiry.preferredContactMethod,
        inquiry.id,
      ].join(" "),
    );
    return terms.every((term) => text.includes(term));
  });
}

export function paginateInquiries(
  inquiries: Inquiry[],
  requestedPage: number,
  pageSize = 25,
) {
  const size = Number.isFinite(pageSize)
    ? Math.max(1, Math.floor(pageSize))
    : 25;
  const totalPages = Math.max(1, Math.ceil(inquiries.length / size));
  const page = Number.isFinite(requestedPage)
    ? Math.max(1, Math.min(Math.floor(requestedPage), totalPages))
    : 1;
  const start = (page - 1) * size;
  return {
    items: inquiries.slice(start, start + size),
    page,
    totalPages,
    start,
    total: inquiries.length,
  };
}
