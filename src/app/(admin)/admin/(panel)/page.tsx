import Link from "next/link";
import { Eye, FileText, Mail, PenLine } from "lucide-react";
import { ColumnChart, HBarChart } from "@/components/admin/charts";
import { StatCard } from "@/components/admin/stat-card";
import { Badge } from "@/components/ui/badge";
import { getDashboardData } from "@/db/admin-queries";
import { formatPersianDate, formatPersianNumber } from "@/lib/persian";

export const metadata = { title: "داشبورد" };

export default async function DashboardPage() {
  const data = await getDashboardData();

  const days = data.perDay.map((d) => ({
    label: new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      day: "numeric",
      month: "numeric",
      timeZone: "Asia/Tehran",
    }).format(new Date(`${d.day}T12:00:00+03:30`)),
    value: d.value,
  }));

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-black">داشبورد</h1>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="اخبار منتشرشده" value={formatPersianNumber(data.totals.published)} icon={FileText} />
        <StatCard title="پیش‌نویس‌ها" value={formatPersianNumber(data.totals.drafts)} icon={PenLine} />
        <StatCard title="مجموع بازدید" value={formatPersianNumber(data.totals.views)} icon={Eye} />
        <StatCard title="مشترکین خبرنامه" value={formatPersianNumber(data.subscribers)} icon={Mail} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="mb-5 font-black">بازدید به تفکیک دسته‌بندی</h2>
          <HBarChart items={data.byCategory.map((c) => ({ label: c.title, value: c.views }))} />
        </section>
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="mb-5 font-black">اخبار منتشرشده در دو هفته اخیر</h2>
          {days.length > 0 ? (
            <ColumnChart items={days} />
          ) : (
            <p className="text-sm text-muted-foreground">در این بازه خبری منتشر نشده است.</p>
          )}
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border bg-card p-6">
          <h2 className="mb-4 font-black">پربازدیدترین اخبار</h2>
          <ol className="divide-y">
            {data.topViewed.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-4 py-3 text-sm">
                <Link href={`/admin/articles/${a.id}`} className="line-clamp-1 hover:text-primary">
                  {a.title}
                </Link>
                <span className="shrink-0 text-muted-foreground">{formatPersianNumber(a.views)}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-2xl border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-black">آخرین اخبار ثبت‌شده</h2>
            <Link href="/admin/articles" className="text-sm text-primary hover:underline">
              همه اخبار
            </Link>
          </div>
          <ul className="divide-y">
            {data.recent.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-4 py-3 text-sm">
                <div className="min-w-0">
                  <Link href={`/admin/articles/${a.id}`} className="line-clamp-1 hover:text-primary">
                    {a.title}
                  </Link>
                  <span className="text-xs text-muted-foreground">
                    {a.category} · {formatPersianDate(a.createdAt)}
                  </span>
                </div>
                <Badge variant={a.status === "published" ? "default" : "secondary"}>
                  {a.status === "published" ? "منتشر شده" : "پیش‌نویس"}
                </Badge>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}