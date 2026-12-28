"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import Button from "@/components/ui/Button";
import { company, serviceOptions, whatsappLink } from "@/data/site";

const fieldClass =
  "mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-navy transition placeholder:text-slate-500 hover:border-slate-400 focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none sm:text-sm";

function Field({ label, id, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-slate-800">
        {label} *
      </label>
      {children}
    </div>
  );
}

function buildMessage(data) {
  return [
    `Halo ${company.name}, saya ingin berkonsultasi.`,
    "",
    `Nama Lengkap: ${data.get("nama").trim()}`,
    `Perusahaan / Instansi: ${data.get("perusahaan").trim()}`,
    `Telepon / WhatsApp: ${data.get("telepon").trim()}`,
    `Layanan yang Diminati: ${data.get("layanan")}`,
    `Detail Kebutuhan: ${data.get("pesan").trim()}`,
  ].join("\n");
}

export default function ContactForm() {
  const [link, setLink] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const url = whatsappLink(buildMessage(new FormData(event.currentTarget)));
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nama Lengkap" id="nama">
          <input
            id="nama"
            name="nama"
            required
            pattern=".*\S.*"
            autoComplete="name"
            placeholder="Contoh: Budi Santoso"
            className={fieldClass}
          />
        </Field>
        <Field label="Nama Perusahaan / Instansi" id="perusahaan">
          <input
            id="perusahaan"
            name="perusahaan"
            required
            pattern=".*\S.*"
            autoComplete="organization"
            placeholder="Contoh: PT Maju Bersama"
            className={fieldClass}
          />
        </Field>
        <Field label="Nomor Telepon / WhatsApp" id="telepon">
          <input
            id="telepon"
            name="telepon"
            type="tel"
            required
            pattern="[+0-9][0-9 .\-]{7,18}"
            title="Masukkan nomor telepon yang valid, contoh: 0812-3456-7890"
            autoComplete="tel"
            placeholder="Contoh: 0812-3456-7890"
            className={fieldClass}
          />
        </Field>
        <Field label="Layanan yang Diminati" id="layanan-diminati">
          <select id="layanan-diminati" name="layanan" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Pilih Layanan Enterprise...
            </option>
            {serviceOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Detail Kebutuhan / Pesan" id="pesan">
        <textarea
          id="pesan"
          name="pesan"
          rows={4}
          required
          maxLength={1000}
          placeholder="Ceritakan kebutuhan bandwidth, jumlah titik cabang, atau spesifikasi solusi yang dibutuhkan..."
          className={fieldClass}
        />
      </Field>
      <Button type="submit" className="w-full">
        <Send className="size-4" aria-hidden="true" />
        Kirim Permintaan Konsultasi
      </Button>
      <p role="status" className="text-center text-sm empty:hidden">
        {link && (
          <>
            Pesan Anda sudah disiapkan. Kirim lewat WhatsApp untuk menyelesaikan permintaan.{" "}
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-brand underline"
            >
              Buka WhatsApp
            </a>
          </>
        )}
      </p>
    </form>
  );
}
