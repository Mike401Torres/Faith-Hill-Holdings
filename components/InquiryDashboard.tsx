"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Search,
  X,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Inbox,
  Phone,
  Mail,
  FlaskConical,
  ChevronDown,
} from "lucide-react";
import {
  filterInquiries,
  paginateInquiries,
  inquiryLabel,
  inquiryTypes,
  inquiryStatuses,
  inquirySources,
  type Inquiry,
  type InquiryFilters,
} from "@/lib/inquiries";

const emptyFilters: InquiryFilters = {
  query: "",
  inquiryType: "",
  status: "",
  source: "",
};
const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "America/New_York",
});

export default function InquiryDashboard({
  inquiries,
  demo,
}: {
  inquiries: Inquiry[];
  demo: boolean;
}) {
  const [filters, setFilters] = useState<InquiryFilters>(emptyFilters);
  const [page, setPage] = useState(1);
  const workspaceRef = useRef<HTMLElement>(null);
  const filtered = useMemo(
    () => filterInquiries(inquiries, filters),
    [inquiries, filters],
  );
  const paginated = paginateInquiries(filtered, page);
  const filteredActive = Object.values(filters).some(Boolean);
  const updateFilter = (key: keyof InquiryFilters, value: string) => {
    setFilters((previous) => ({ ...previous, [key]: value }));
    setPage(1);
  };
  const clearFilters = () => {
    setFilters(emptyFilters);
    setPage(1);
  };
  const stats = [
    {
      label: "Total inquiries",
      value: inquiries.length,
      detail: demo ? "Fictional sample records" : "Saved in your database",
    },
    {
      label: "New inquiries",
      value: inquiries.filter((inquiry) => inquiry.status === "new").length,
      detail: "Awaiting first follow-up",
    },
    {
      label: "Qualified",
      value: inquiries.filter((inquiry) => inquiry.status === "qualified")
        .length,
      detail: "Ready for the next step",
    },
    {
      label: "Phone inquiries",
      value: inquiries.filter((inquiry) => inquiry.source === "phone_call")
        .length,
      detail: "Recorded from phone calls",
    },
  ];

  return (
    <main className="crm-shell">
      <header className="crm-header">
        <Link href="/" className="crm-brand">
          <Image src="/brand/fhh-monogram.svg" width={44} height={44} alt="" />
          <span>
            Faith Hill Holdings<small>INQUIRY MANAGEMENT</small>
          </span>
        </Link>
        <Link href="/" className="crm-website">
          View website <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </header>
      <div className="crm-content">
        <div className="crm-title-row">
          <div>
            <p className="crm-eyebrow">YOUR LOCAL CONNECTIONS</p>
            <h1>Inquiries</h1>
            <p>Every conversation. One place to follow up.</p>
          </div>
          <span className={`crm-mode ${demo ? "is-demo" : ""}`}>
            <span />
            {demo ? "Sample data" : "Live records"}
          </span>
        </div>
        <nav className="crm-tabs" aria-label="Inquiry data views">
          <Link href="/admin/leads" aria-current={!demo ? "page" : undefined}>
            Live inquiries
          </Link>
          <Link
            href="/admin/leads?view=demo"
            aria-current={demo ? "page" : undefined}
          >
            <FlaskConical size={16} aria-hidden="true" />
            Demo · 500 inquiries
          </Link>
        </nav>
        {demo && (
          <aside className="crm-demo-notice">
            <FlaskConical size={20} aria-hidden="true" />
            <div>
              <strong>Demo workspace · 500 fictional inquiries</strong>
              <p>
                Sample names, messages, and contact details for demonstration.
                These are not actual customer inquiries.
              </p>
            </div>
          </aside>
        )}
        <section
          className="crm-stats"
          aria-label={
            demo ? "Sample inquiry statistics" : "Live inquiry statistics"
          }
        >
          {stats.map((stat) => (
            <div className="crm-stat" key={stat.label}>
              <p>{stat.label}</p>
              <strong>{stat.value.toLocaleString("en-US")}</strong>
              <span>{stat.detail}</span>
            </div>
          ))}
        </section>
        <section
          ref={workspaceRef}
          className="crm-workspace"
          aria-label="Search and browse inquiries"
        >
          <div className="crm-toolbar">
            <div className="crm-search">
              <Search size={19} aria-hidden="true" />
              <label className="sr-only" htmlFor="inquiry-search">
                Search inquiries
              </label>
              <input
                id="inquiry-search"
                type="search"
                value={filters.query}
                onChange={(event) => updateFilter("query", event.target.value)}
                placeholder="Search name, email, phone, or message…"
                autoComplete="off"
              />
              {filters.query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => updateFilter("query", "")}
                >
                  <X size={17} />
                </button>
              )}
            </div>
            <div className="crm-filters">
              <span className="crm-filter-label">
                <SlidersHorizontal size={16} aria-hidden="true" />
                Filter by
              </span>
              {[
                {
                  key: "inquiryType" as const,
                  label: "Inquiry type",
                  all: "All types",
                  options: inquiryTypes,
                },
                {
                  key: "status" as const,
                  label: "Status",
                  all: "All statuses",
                  options: inquiryStatuses,
                },
                {
                  key: "source" as const,
                  label: "Source",
                  all: "All sources",
                  options: inquirySources,
                },
              ].map((filter) => (
                <div key={filter.key}>
                  <label className="sr-only" htmlFor={`filter-${filter.key}`}>
                    {filter.label}
                  </label>
                  <select
                    id={`filter-${filter.key}`}
                    value={filters[filter.key]}
                    onChange={(event) =>
                      updateFilter(filter.key, event.target.value)
                    }
                  >
                    <option value="">{filter.all}</option>
                    {filter.options.map((option) => (
                      <option key={option} value={option}>
                        {inquiryLabel(option)}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
              {filteredActive && (
                <button
                  type="button"
                  className="crm-reset"
                  onClick={clearFilters}
                >
                  Reset filters
                </button>
              )}
            </div>
          </div>
          <div className="crm-results-summary">
            <p role="status" aria-live="polite">
              {filtered.length
                ? `Showing ${paginated.start + 1}–${paginated.start + paginated.items.length} of ${filtered.length.toLocaleString("en-US")} ${demo ? "sample " : ""}inquiries`
                : "No matching inquiries"}
            </p>
            <span>Newest first</span>
          </div>
          {paginated.items.length ? (
            <div className="crm-list">
              {paginated.items.map((inquiry) => (
                <details className="crm-inquiry" key={inquiry.id}>
                  <summary>
                    <div className="crm-person">
                      <span className="crm-avatar" aria-hidden="true">
                        {inquiry.fullName
                          .split(/\s+/)
                          .slice(0, 2)
                          .map((name) => name[0])
                          .join("")}
                      </span>
                      <div>
                        <h2>{inquiry.fullName}</h2>
                        <p>
                          {inquiry.email ||
                            inquiry.phone ||
                            "No contact details"}
                        </p>
                      </div>
                    </div>
                    <div className="crm-row-meta">
                      <span className="crm-type">
                        {inquiryLabel(inquiry.inquiryType)}
                      </span>
                      <span className={`crm-status status-${inquiry.status}`}>
                        {inquiryLabel(inquiry.status)}
                      </span>
                      <span className="crm-source">
                        {inquiryLabel(inquiry.source)}
                      </span>
                      <time dateTime={inquiry.createdAt}>
                        {inquiry.createdAt
                          ? dateFormat.format(new Date(inquiry.createdAt))
                          : "Date unavailable"}
                      </time>
                      <ChevronDown
                        className="crm-expand"
                        size={18}
                        aria-hidden="true"
                      />
                      <span className="sr-only">View inquiry details</span>
                    </div>
                  </summary>
                  <div className="crm-inquiry-detail">
                    <dl>
                      <div>
                        <dt>Phone</dt>
                        <dd>{inquiry.phone || "Not provided"}</dd>
                      </div>
                      <div>
                        <dt>Email</dt>
                        <dd>{inquiry.email || "Not provided"}</dd>
                      </div>
                      <div>
                        <dt>Preferred contact</dt>
                        <dd>{inquiryLabel(inquiry.preferredContactMethod)}</dd>
                      </div>
                      <div>
                        <dt>Timeline</dt>
                        <dd>{inquiry.timeline || "Not provided"}</dd>
                      </div>
                    </dl>
                    <div className="crm-message">
                      <h3>Inquiry message</h3>
                      <p>{inquiry.message || "No message provided."}</p>
                    </div>
                    {!demo && (
                      <div className="crm-actions">
                        {inquiry.phone && (
                          <a href={`tel:${inquiry.phone}`}>
                            <Phone size={16} aria-hidden="true" /> Call
                          </a>
                        )}
                        {inquiry.email && (
                          <a href={`mailto:${inquiry.email}`}>
                            <Mail size={16} aria-hidden="true" /> Email
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </details>
              ))}
            </div>
          ) : (
            <div className="crm-empty">
              <Inbox size={30} strokeWidth={1.5} aria-hidden="true" />
              <h2>
                {inquiries.length
                  ? "No inquiries match your search"
                  : "Your next conversation starts here"}
              </h2>
              <p>
                {inquiries.length
                  ? "Try a different name, phone number, or combination of filters."
                  : "New website inquiries will appear here after they are submitted."}
              </p>
              {filteredActive && (
                <button type="button" onClick={clearFilters}>
                  Clear search and filters
                </button>
              )}
            </div>
          )}
          <nav className="crm-pagination" aria-label="Inquiry pages">
            <span>
              25 per page · Page {paginated.page} of {paginated.totalPages}
            </span>
            <div>
              {[
                {
                  label: "First page",
                  icon: ChevronsLeft,
                  destination: 1,
                  disabled: paginated.page === 1,
                },
                {
                  label: "Previous page",
                  icon: ChevronLeft,
                  destination: paginated.page - 1,
                  disabled: paginated.page === 1,
                },
                {
                  label: "Next page",
                  icon: ChevronRight,
                  destination: paginated.page + 1,
                  disabled: paginated.page === paginated.totalPages,
                },
                {
                  label: "Last page",
                  icon: ChevronsRight,
                  destination: paginated.totalPages,
                  disabled: paginated.page === paginated.totalPages,
                },
              ].map(({ label, icon: Icon, destination, disabled }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  disabled={disabled}
                  onClick={() => {
                    setPage(destination);
                    workspaceRef.current?.scrollIntoView({ block: "start" });
                  }}
                >
                  <Icon size={18} aria-hidden="true" />
                </button>
              ))}
            </div>
          </nav>
        </section>
        <footer className="crm-footer">
          <span>Faith Hill Holdings LLC · Central Maine</span>
          <span>
            {demo ? "Demonstration data only" : "Private CRM workspace"}
          </span>
        </footer>
      </div>
    </main>
  );
}
