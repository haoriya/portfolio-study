import { Work } from "@/types/work";
import Image from "next/image";
import Link from "next/link";

type PosterCardProps = {
  work: Work;
};

export default function PosterCard({ work }: PosterCardProps) {
  return (
    <Link href={`/works/${work.slug}`} className="group block">
      <div className="relative aspect-238/343 overflow-hidden rounded-sm bg-meta-foreground">
        <Image
          src={work.poster.src}
          alt={work.poster.alt}
          fill
          sizes="(width >= 1024px) 17vw, (width >= 768px) 25vw, (width <= 640px) 33vw, 50vw"
          className="object-cover"
        />
        <div className="absolute top-2 left-2 flex gap-1">
          {work.isNew && (
            <span className="rounded-sm bg-accent px-1.5 py-0.5 text-xs leading-none font-bold text-primary-foreground">
              NEW
            </span>
          )}
          {work.featured && (
            <span className="rounded-sm bg-foreground px-1.5 py-0.5 text-xs leading-none font-bold text-accent">
              대표
            </span>
          )}
        </div>
        {/* 포스터 카드 아랫쪽 배지 작업종류, 영상길이 */}
        {work.kind && (
          <span className="absolute bottom-2 left-2 rounded-sm bg-background/75 px-1.5 py-0.5 text-xs leading-none font-bold inset-ring inset-ring-foreground/30">
            {work.kind}
          </span>
        )}
        {work.duration && (
          <span className="absolute right-2 bottom-2 rounded-sm bg-background/70 px-1.5 py-0.5 text-xs leading-none font-semibold tabular-nums">
            {work.duration}
          </span>
        )}
      </div>
      <p className="mt-2 truncate font-semibold text-meta-foreground group-hover:text-card">
        {work.title}
      </p>
    </Link>
  );
}
