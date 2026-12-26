import { connectToDatabase } from "@/lib/mongodb";
import Lead from "@/models/Lead";

// Read current leads at request time; do not query the database during builds.
export const dynamic = "force-dynamic";

function getSourceLabel(source: string) {
  switch (source) {
    case "website_chat":
      return "Chat";
    case "website_form":
      return "Form";
    case "phone_call":
      return "Phone";
    default:
      return source;
  }
}

function getInquiryColor(type: string) {
  switch (type) {
    case "housing":
      return "bg-blue-100 text-blue-800";
    case "commercial":
      return "bg-emerald-100 text-emerald-800";
    case "partnership":
      return "bg-amber-100 text-amber-800";
    default:
      return "bg-stone-100 text-stone-700";
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case "new":
      return "bg-red-100 text-red-700";
    case "contacted":
      return "bg-sky-100 text-sky-700";
    case "qualified":
      return "bg-violet-100 text-violet-700";
    case "closed":
      return "bg-stone-200 text-stone-800";
    default:
      return "bg-stone-100 text-stone-700";
  }
}

export default async function LeadsPage() {
  await connectToDatabase();

  const leads = await Lead.find().sort({ createdAt: -1 }).lean();

  return (
    <main className="min-h-screen bg-stone-50 px-6 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-stone-500">
              Admin
            </p>
            <h1 className="mt-2 text-4xl font-semibold text-stone-900 md:text-5xl">
              Leads Dashboard
            </h1>
            <p className="mt-3 text-stone-600">
              View and manage incoming form and chat leads.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-2xl bg-white p-4 shadow-sm border border-stone-200">
              <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
                Total
              </p>
              <p className="mt-2 text-2xl font-semibold">{leads.length}</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm border border-stone-200">
              <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
                New
              </p>
              <p className="mt-2 text-2xl font-semibold">
                {leads.filter((lead) => lead.status === "new").length}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm border border-stone-200">
              <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
                Chat
              </p>
              <p className="mt-2 text-2xl font-semibold">
                {leads.filter((lead) => lead.source === "website_chat").length}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm border border-stone-200">
              <p className="text-xs uppercase tracking-[0.2em] text-stone-500">
                Forms
              </p>
              <p className="mt-2 text-2xl font-semibold">
                {leads.filter((lead) => lead.source === "website_form").length}
              </p>
            </div>
          </div>
        </div>

        {leads.length === 0 ? (
          <div className="rounded-3xl border border-stone-200 bg-white p-8 text-stone-500 shadow-sm">
            No leads yet.
          </div>
        ) : (
          <div className="grid gap-5">
            {leads.map((lead) => (
              <div
                key={String(lead._id)}
                className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-2xl font-semibold text-stone-900">
                        {lead.fullName || "Unnamed Lead"}
                      </h2>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getInquiryColor(
                          lead.inquiryType,
                        )}`}
                      >
                        {lead.inquiryType}
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusColor(
                          lead.status,
                        )}`}
                      >
                        {lead.status}
                      </span>

                      <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
                        {getSourceLabel(lead.source)}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-2 text-sm text-stone-600">
                      <p>
                        <span className="font-medium text-stone-800">
                          Phone:
                        </span>{" "}
                        {lead.phone || "—"}
                      </p>
                      <p>
                        <span className="font-medium text-stone-800">
                          Email:
                        </span>{" "}
                        {lead.email || "—"}
                      </p>
                      <p>
                        <span className="font-medium text-stone-800">
                          Preferred Contact:
                        </span>{" "}
                        {lead.preferredContactMethod || "—"}
                      </p>
                      <p>
                        <span className="font-medium text-stone-800">
                          Timeline:
                        </span>{" "}
                        {lead.timeline || "—"}
                      </p>
                      <p>
                        <span className="font-medium text-stone-800">
                          Created:
                        </span>{" "}
                        {lead.createdAt
                          ? new Date(lead.createdAt).toLocaleString()
                          : "—"}
                      </p>
                    </div>

                    {lead.message && (
                      <div className="mt-5 rounded-2xl bg-stone-50 p-4 text-sm leading-7 text-stone-700 border border-stone-200">
                        {lead.message}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3 lg:justify-end">
                    {lead.phone && (
                      <a
                        href={`tel:${lead.phone}`}
                        className="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white"
                      >
                        Call
                      </a>
                    )}

                    {lead.email && (
                      <a
                        href={`mailto:${lead.email}`}
                        className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800"
                      >
                        Email
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
