"use client";

import { useState } from "react";

export function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-navy">{label}</span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-lg border border-navy/15 px-3.5 py-2 text-sm text-navy outline-none transition-colors focus:border-orange";

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputClass} ${props.className || ""}`} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      rows={3}
      {...props}
      className={`${inputClass} resize-none ${props.className || ""}`}
    />
  );
}

export function Checkbox({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="flex items-center gap-2 text-sm text-navy">
      <input type="checkbox" {...props} className="h-4 w-4 accent-orange" />
      {label}
    </label>
  );
}

export function CollectionCard({
  title,
  onRemove,
  children,
}: {
  title: string;
  onRemove: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-navy/10 bg-offwhite p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-navy/70">{title}</span>
        <button
          type="button"
          onClick={onRemove}
          className="rounded-full px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-red-50"
        >
          Remove
        </button>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center justify-center rounded-full border-2 border-dashed border-navy/20 px-5 py-2.5 text-sm font-medium text-navy/60 transition-colors hover:border-orange hover:text-orange"
    >
      + {label}
    </button>
  );
}

export function ImageUploadField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok) onChange(data.url);
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <Field label={label}>
      <div className="flex items-center gap-3">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-16 w-16 rounded-lg object-cover" />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-navy/5 text-xs text-navy/40">
            None
          </div>
        )}
        <label className="cursor-pointer rounded-lg border border-navy/15 px-3.5 py-2 text-sm text-navy hover:border-orange">
          {uploading ? "Uploading..." : "Upload image"}
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
        </label>
        {value && (
          <button type="button" onClick={() => onChange("")} className="text-xs text-red-600 hover:underline">
            Remove
          </button>
        )}
      </div>
    </Field>
  );
}
