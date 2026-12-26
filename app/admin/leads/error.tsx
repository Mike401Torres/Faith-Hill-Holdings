"use client";

import Link from "next/link";
import { AlertCircle, ArrowLeft, RotateCw } from "lucide-react";

export default function LeadsError() {
  return (
    <main className="min-h-screen bg-background px-6 py-16 text-foreground">
      <div className="mx-auto max-w-xl rounded-xl border border-stone-200 bg-white p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
          Faith Hill Holdings · CRM
        </p>
        <AlertCircle
          className="mt-8 h-8 w-8 text-amber-700"
          aria-hidden="true"
        />
        <h1 className="mt-5 font-serif text-3xl">
          We couldn’t load the leads.
        </h1>
        <p className="mt-4 leading-7 text-stone-600">
          The database is temporarily unavailable. Try again shortly. No empty
          or sample records are being shown in place of your leads.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-foreground px-5 py-3 text-sm font-medium text-white"
          >
            <RotateCw size={16} aria-hidden="true" /> Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 px-3 py-3 text-sm"
          >
            <ArrowLeft size={16} aria-hidden="true" /> Back to website
          </Link>
        </div>
      </div>
    </main>
  );
}
