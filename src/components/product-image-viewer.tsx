"use client";

import Image from "next/image";
import { Minus, PackageOpen, Plus, X, ZoomIn } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

const control =
  "flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/15 disabled:opacity-40";

export function ProductImageViewer({ name, src }: { name: string; src: string | null }) {
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const fallback = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [ratio, setRatio] = useState(0);
  const [zoom, setZoom] = useState(0);
  const center = useRef({ x: 0.5, y: 0.5 });

  function changeZoom(next: number) {
    const area = viewport.current;
    if (!area) return;
    center.current = {
      x: (area.scrollLeft + area.clientWidth / 2) / area.scrollWidth,
      y: (area.scrollTop + area.clientHeight / 2) / area.scrollHeight
    };
    setZoom(next);
  }

  useLayoutEffect(() => {
    // Only a failed modal removes the button that would regain focus on close.
    if (failed && zoom > 0) fallback.current?.focus();
  }, [failed, zoom]);

  useLayoutEffect(() => {
    const area = viewport.current;
    if (!zoom || !area) return;
    area.scrollLeft = center.current.x * area.scrollWidth - area.clientWidth / 2;
    area.scrollTop = center.current.y * area.scrollHeight - area.clientHeight / 2;
  }, [zoom]);

  if (!src?.trim() || failed) {
    return (
      <div
        className="flex h-full flex-col items-center justify-center gap-3 bg-neutral-100 text-sm text-neutral-600"
        ref={fallback}
        role="status"
        tabIndex={-1}
      >
        <PackageOpen aria-hidden="true" className="h-12 w-12" />
        {failed ? "상품 이미지를 불러올 수 없습니다." : "등록된 상품 이미지가 없습니다."}
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-neutral-100">
      <Image
        fill
        priority
        sizes="(max-width: 820px) 100vw, 58vw"
        alt={name}
        className="h-full w-full object-cover"
        onError={() => setFailed(true)}
        onLoad={({ currentTarget }) =>
          setRatio(currentTarget.naturalWidth / currentTarget.naturalHeight)
        }
        src={src}
      />
      {ratio > 0 && (
        <button
          aria-haspopup="dialog"
          aria-label="상품 이미지 확대 보기"
          className="absolute inset-0 flex cursor-zoom-in items-end justify-end px-4 pb-14 focus-visible:outline-offset-[-3px]"
          onClick={() => {
            dialog.current?.showModal();
            setZoom(1);
          }}
          ref={trigger}
          type="button"
        >
          <span className="flex items-center gap-1.5 rounded-full bg-black/75 px-4 py-3 text-sm font-semibold text-white">
            <ZoomIn aria-hidden="true" className="h-5 w-5" />
            확대 보기
          </span>
        </button>
      )}
      <dialog
        aria-label="상품 이미지 확대"
        className="product-zoom fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-neutral-950 p-0 text-white backdrop:bg-black"
        onClose={(event) => {
          // A previous close event can arrive after the dialog has reopened.
          if (event.currentTarget.open) return;
          setZoom(0);
          trigger.current?.focus();
        }}
        ref={dialog}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 px-3 py-2">
            <span className="truncate pl-2 text-sm font-semibold">{name}</span>
            <button
              aria-label="확대 보기 닫기"
              className={control + " shrink-0"}
              onClick={() => dialog.current?.close()}
              type="button"
            >
              <X aria-hidden="true" />
            </button>
          </div>
          <div
            aria-label="상품 이미지 이동"
            className="flex min-h-0 flex-1 overflow-auto overscroll-contain [container-type:size] focus-visible:outline-offset-[-3px]"
            ref={viewport}
            role="region"
            tabIndex={0}
          >
            {zoom > 0 && (
              <Image
                unoptimized
                width={1000}
                height={Math.round(1000 / ratio)}
                alt={name}
                className="m-auto h-auto max-w-none shrink-0"
                onError={() => {
                  dialog.current?.close();
                  setFailed(true);
                }}
                src={src}
                style={{
                  width: `min(${100 * zoom}cqw, ${100 * zoom * ratio}cqh)`,
                  aspectRatio: ratio
                }}
              />
            )}
          </div>
          <div className="flex items-center justify-center gap-2 px-2 py-3">
            <button
              aria-label="축소"
              className={control}
              disabled={zoom <= 1}
              onClick={() => changeZoom(zoom - 1)}
              type="button"
            >
              <Minus aria-hidden="true" />
            </button>
            <output aria-label="확대 배율" className="w-14 text-center text-sm tabular-nums">
              {zoom}배
            </output>
            <button
              aria-label="확대"
              className={control}
              disabled={zoom >= 4}
              onClick={() => changeZoom(zoom + 1)}
              type="button"
            >
              <Plus aria-hidden="true" />
            </button>
            <button
              className="ml-2 min-h-11 rounded-full border border-neutral-500 px-4 text-sm hover:bg-white/15"
              onClick={() => changeZoom(1)}
              type="button"
            >
              전체 보기
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
