"use client";

import { useState } from "react";
import { Check, Link2, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* مرورگر اجازه نداد */
    }
  }

  const telegram = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${title}\n${url}`)}`;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="me-1 text-sm font-bold">اشتراک‌گذاری:</span>
      <Button asChild variant="outline" size="sm" className="rounded-full">
        <a href={telegram} target="_blank" rel="noopener noreferrer">
          <Send className="size-4 -scale-x-100" /> تلگرام
        </a>
      </Button>
      <Button asChild variant="outline" size="sm" className="rounded-full">
        <a href={whatsapp} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="size-4" /> واتساپ
        </a>
      </Button>
      <Button variant="outline" size="sm" className="rounded-full" onClick={copy}>
        {copied ? <Check className="size-4 text-emerald-500" /> : <Link2 className="size-4" />}
        {copied ? "کپی شد" : "کپی لینک"}
      </Button>
    </div>
  );
}