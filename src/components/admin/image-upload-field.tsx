"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { uploadImage } from "@/lib/upload-client";

export function ImageUploadField({
  value,
  alt,
  onChange,
  onAltChange,
  error,
}: {
  value: string;
  alt: string;
  onChange: (url: string) => void;
  onAltChange: (alt: string) => void;
  error?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [uploadError, setUploadError] = useState("");

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setUploadError("");
    try {
      onChange(await uploadImage(file));
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "آپلود ناموفق بود.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3">
      {value ? (
        <div className="aspect-video overflow-hidden rounded-xl border bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="" className="size-full object-cover" />
        </div>
      ) : (
        <div className="grid aspect-video place-items-center rounded-xl border border-dashed text-sm text-muted-foreground">
          تصویری انتخاب نشده
        </div>
      )}

      <div className="flex gap-2">
        <Button type="button" variant="outline" size="sm" disabled={busy} onClick={() => inputRef.current?.click()}>
          {busy ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
          {value ? "تغییر تصویر" : "آپلود تصویر"}
        </Button>
        {value && (
          <Button type="button" variant="ghost" size="sm" onClick={() => onChange("")}>
            <X className="size-4" /> حذف
          </Button>
        )}
      </div>

      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="hidden" onChange={onFile} />
      <input type="hidden" name="coverImage" value={value} />
      <Input name="coverAlt" value={alt} onChange={(e) => onAltChange(e.target.value)} placeholder="متن جایگزین تصویر (Alt)" />

      {(uploadError || error) && <p className="text-sm text-destructive">{uploadError || error}</p>}
    </div>
  );
}