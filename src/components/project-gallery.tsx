"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type GalleryImage = string | { src: string; caption?: string };

/** Thời gian mỗi ảnh khi tự chuyển (ảnh thu nhỏ lúc rê chuột và khi xem lớn). */
const AUTOPLAY_MS = 2000;

// Ảnh giao diện dự án:
// - Ảnh thu nhỏ trong khung trình duyệt giả; rê chuột hiện biểu tượng con mắt.
// - Bấm vào: mở ảnh lớn trong một "cửa sổ trình duyệt" — chú thích từng ảnh trên
//   thanh tiêu đề, chuyển ảnh bằng ‹ ›, phím ←/→ hoặc vuốt; đóng bằng Esc, ✕ hoặc bấm ra ngoài.
export function ProjectGallery({
  images,
  title,
  address,
  priority = false,
}: {
  images: GalleryImage[];
  title: string;
  address?: string;
  /** Tải ưu tiên ảnh thu nhỏ (dùng cho ảnh lớn nhất trên trang). */
  priority?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const items = images.map((img) =>
    typeof img === "string" ? { src: img, caption: undefined } : img
  );
  const count = items.length;

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count]
  );

  // Rê chuột: tự chuyển ảnh mỗi 2 giây (dừng khi rời chuột, khi đang xem lớn,
  // hoặc khi người xem bật giảm chuyển động).
  useEffect(() => {
    if (!hovering || open || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [hovering, open, count]);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  if (count === 0) return null;

  return (
    <>
      <div
        className="gallery group"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <div className="flex items-center gap-2 border-b border-edge px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          <span className="h-2.5 w-2.5 rounded-full bg-edge-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-edge-strong" />
          <span className="ml-2 truncate text-[11.5px] text-ink-subtle">
            {address ?? title}
          </span>
          {count > 1 && (
            <span className="ml-auto shrink-0 text-[11px] text-ink-faint tabular-nums">
              {index + 1}/{count}
            </span>
          )}
        </div>

        <div className="relative aspect-[16/10] overflow-hidden">
          {/* Bấm vào ảnh: mở xem lớn đúng ảnh đang hiện */}
          <button
            ref={triggerRef}
            type="button"
            className="absolute inset-0 block h-full w-full cursor-zoom-in"
            onClick={() => setOpen(true)}
            aria-label={`Enlarge ${title} screenshot: ${
              items[index].caption ?? `image ${index + 1}`
            } (${index + 1}/${count})`}
          >
            <span
              className="gallery-track flex h-full"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {items.map((img, i) => (
                <span key={img.src} className="relative block h-full w-full shrink-0">
                  <Image
                    src={img.src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    quality={90}
                    priority={priority && i === 0}
                    loading={i === 0 ? undefined : "eager"}
                    className="object-cover object-top"
                  />
                </span>
              ))}
            </span>
            <span className="gallery-overlay">
              <span className="gallery-eye">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
            </span>
          </button>

          {/* Tự bấm chuyển ảnh */}
          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                className="thumb-arrow left-2.5"
                onClick={() => go(index - 1)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next image"
                className="thumb-arrow right-2.5"
                onClick={() => go(index + 1)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-3 border-t border-edge py-2.5 text-[12px] text-ink-subtle transition-colors hover:text-accent"
          onClick={() => setOpen(true)}
        >
          {count > 1 && (
            <span className="flex gap-1.5" aria-hidden="true">
              {items.map((img, i) => (
                <span
                  key={img.src}
                  className={`thumb-dot ${i === index ? "is-active" : ""}`}
                />
              ))}
            </span>
          )}
          <span>{items[index].caption ?? (count > 1 ? `+${count - 1} more` : "Enlarge image")}</span>
        </button>
      </div>

      {open && (
        <Lightbox
          items={items}
          title={title}
          startIndex={index}
          onClose={(last) => {
            setIndex(last);
            close();
          }}
        />
      )}
    </>
  );
}

function Lightbox({
  items,
  title,
  startIndex,
  onClose,
}: {
  items: { src: string; caption?: string }[];
  title: string;
  startIndex: number;
  /** Trả về ảnh đang xem để ảnh thu nhỏ dừng đúng chỗ đó. */
  onClose: (lastIndex: number) => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const count = items.length;
  // Tự chuyển ảnh khi đang xem lớn; tắt sẵn nếu người xem bật giảm chuyển động.
  const [playing, setPlaying] = useState(
    () =>
      count > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count]
  );

  // Mỗi lần đổi ảnh (tự động hay bấm tay) đếm lại 2 giây rồi mới chuyển tiếp.
  useEffect(() => {
    if (!playing || count < 2) return;
    const id = window.setTimeout(
      () => setIndex((i) => (i + 1) % count),
      AUTOPLAY_MS
    );
    return () => window.clearTimeout(id);
  }, [index, playing, count]);

  // Phím tắt khi đang mở.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose(index);
      else if (e.key === "ArrowRight") go(index + 1);
      else if (e.key === "ArrowLeft") go(index - 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, index, onClose]);

  // Khóa cuộn trang nền và đưa focus vào nút đóng.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const caption = items[index].caption ?? title;

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshots`}
      onClick={() => onClose(index)}
    >
      <div className="lightbox-window" onClick={(e) => e.stopPropagation()}>
        {/* Thanh tiêu đề kiểu trình duyệt: chú thích ảnh + số thứ tự */}
        <div className="lightbox-bar">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-edge-strong" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-edge-strong" />
          <span className="ml-2 truncate text-[12px] text-ink-muted" aria-live="polite">
            {caption}
          </span>
          <span className="ml-auto shrink-0 text-[12px] text-ink-subtle tabular-nums">
            {index + 1} / {count}
          </span>
          {count > 1 && (
            <button
              type="button"
              className="lightbox-play mr-12"
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              aria-pressed={playing}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12-7.5a1 1 0 0 0 0-1.72l-12-7.5A1 1 0 0 0 7 4.5Z" />
                </svg>
              )}
            </button>
          )}
        </div>

        {/* Vạch sáng báo thời gian tới ảnh tiếp theo (chạy lại mỗi lần đổi ảnh) */}
        {playing && count > 1 && (
          <span
            key={index}
            className="lightbox-progress"
            style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
            aria-hidden="true"
          />
        )}

        <button
          ref={closeRef}
          type="button"
          className="lightbox-close"
          aria-label="Close gallery"
          onClick={() => onClose(index)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

        {/* Ảnh lớn trượt ngang */}
        <div
          className="lightbox-stage"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
            touchX.current = null;
          }}
        >
          <div
            className="gallery-track flex h-full"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {items.map((img, i) => (
              <div key={img.src} className="relative h-full w-full shrink-0">
                <Image
                  src={img.src}
                  alt={`${title} — ${img.caption ?? `image ${i + 1}`}`}
                  fill
                  sizes="(max-width: 1200px) 92vw, 1100px"
                  quality={90}
                  className="object-contain"
                  loading="eager"
                />
              </div>
            ))}
          </div>

          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                className="lightbox-arrow left-3"
                onClick={() => go(index - 1)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next image"
                className="lightbox-arrow right-3"
                onClick={() => go(index + 1)}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
