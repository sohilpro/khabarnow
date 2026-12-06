import { MessageSquare } from "lucide-react";
import { CommentForm } from "@/components/news/comment-form";
import { getApprovedComments } from "@/db/queries";
import { formatPersianDate, toPersianDigits } from "@/lib/persian";

export async function CommentsSection({ articleId }: { articleId: number }) {
  const list = await getApprovedComments(articleId);

  return (
    <section aria-labelledby="comments" className="reader-hide mt-12">
      <h2 id="comments" className="mb-6 flex items-center gap-2 text-xl font-black">
        <MessageSquare className="size-5 text-primary" aria-hidden />
        نظرات ({toPersianDigits(list.length)})
      </h2>

      {list.length > 0 && (
        <ul className="mb-8 space-y-4">
          {list.map((c) => (
            <li key={c.id} className="rounded-2xl border p-5">
              <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                <span className="font-bold">{c.name}</span>
                <time className="text-xs text-muted-foreground">
                  {formatPersianDate(c.createdAt)}
                </time>
              </div>
              <p className="whitespace-pre-wrap text-sm leading-8 text-foreground/85">{c.body}</p>
            </li>
          ))}
        </ul>
      )}

      <CommentForm articleId={articleId} />
    </section>
  );
}