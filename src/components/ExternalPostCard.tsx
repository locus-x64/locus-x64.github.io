import { ArrowUpRight } from 'lucide-react'
import { formatPostDate } from '@/components/PostListItem'
import type { ExternalPost } from '@/lib/externalPosts'

/**
 * ExternalPostCard — bordered card linking to a post published off-site
 * (e.g. the BlueRock blog). The whole card is one anchor that opens in a
 * new tab: site label + ArrowUpRight up top, title, 4-line excerpt, mono
 * date/reading-time meta pinned to the bottom. Hover: border strengthens,
 * bg tint, title and arrow turn accent. Tags render as plain mono labels
 * (not TagChip links) to avoid nested anchors.
 */

export interface ExternalPostCardProps {
  post: ExternalPost
}

export default function ExternalPostCard({ post }: ExternalPostCardProps) {
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col rounded-lg border border-border p-5 transition-colors duration-150 hover:border-border-strong hover:bg-bg-subtle"
    >
      <div className="flex items-center justify-between font-mono text-[12px] text-ink-muted">
        <span>{post.site}</span>
        <ArrowUpRight
          size={14}
          aria-hidden="true"
          className="transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </div>
      <h3 className="mt-3 font-display text-[17px] font-semibold leading-[1.35] text-ink transition-colors duration-150 group-hover:text-accent">
        {post.title}
      </h3>
      <p className="mt-2 line-clamp-4 text-[14px] leading-[1.6] text-ink-secondary">
        {post.excerpt}
      </p>
      {post.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1 font-mono text-[12px] text-ink-muted">
          {post.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      )}
      <div className="mt-auto flex items-center gap-2 pt-4 font-mono text-[12px] text-ink-muted">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        {post.readingTime !== undefined && (
          <>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime} min read</span>
          </>
        )}
      </div>
    </a>
  )
}
