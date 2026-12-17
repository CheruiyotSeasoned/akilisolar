"use client";

import { useRef, useState, useTransition } from "react";
import { uploadImage } from "@/lib/admin/actions";
import type { UploadFolder } from "@/lib/admin/resources";
import Icon from "./Icon";
import { buttonStyles } from "./ui";

/**
 * The picture on a record.
 *
 * A path is what actually gets stored, and there are two ways to set one:
 * upload a file, which goes to the CMS now rather than on save, or type a path
 * the site already serves out of its own /public/images folder. The second is
 * how the existing photography is referenced without copying it anywhere.
 */
export default function ImageField({
  name,
  label = "Picture",
  folder,
  defaultPath,
  defaultUrl,
}: {
  name: "image" | "photo";
  label?: string;
  folder: UploadFolder;
  defaultPath?: string | null;
  defaultUrl?: string | null;
}) {
  const [path, setPath] = useState(defaultPath ?? "");
  const [preview, setPreview] = useState(defaultUrl ?? "");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const fileInput = useRef<HTMLInputElement>(null);

  function choose(file: File) {
    setError(null);

    const body = new FormData();
    body.set("file", file);

    startTransition(async () => {
      const result = await uploadImage(folder, body);

      if (!result.ok) {
        setError(result.message);

        return;
      }

      setPath(result.path);
      setPreview(result.url);
    });
  }

  function clear() {
    setPath("");
    setPreview("");
    setError(null);

    if (fileInput.current) {
      fileInput.current.value = "";
    }
  }

  function retype(value: string) {
    setPath(value);
    setError(null);
    // Only paths the site itself serves can be previewed from here; an upload
    // lives on the CMS, and its URL arrives with the upload response.
    setPreview(value.startsWith("/images/") ? value : "");
  }

  return (
    <div>
      <p className="mb-1.5 text-[0.8125rem] font-semibold text-ink">{label}</p>

      <div className="rounded-2xl border border-forest-900/10 bg-mint-50/50 p-4">
        <div className="flex flex-wrap items-start gap-4">
          {preview ? (
            // Uploads are served by the CMS on another origin, so next/image
            // would need that host configured; a plain img is the honest tool.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={preview}
              alt=""
              className="size-24 shrink-0 rounded-xl border border-forest-900/8 bg-white object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex size-24 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-mint-200 to-brand-500 text-white/80"
            >
              <Icon name="box" className="size-7" />
            </span>
          )}

          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={pending}
                onClick={() => fileInput.current?.click()}
                className={buttonStyles.secondary}
              >
                {pending ? "Uploading…" : "Upload a picture"}
              </button>
              {path ? (
                <button
                  type="button"
                  onClick={clear}
                  className={buttonStyles.quiet}
                >
                  Remove
                </button>
              ) : null}
            </div>

            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];

                if (file) {
                  choose(file);
                }
              }}
            />

            <input
              type="text"
              value={path}
              onChange={(event) => retype(event.target.value)}
              placeholder="/images/hero-solar-farm.jpg"
              aria-label={`${label} path`}
              className="w-full rounded-xl border border-forest-900/12 bg-white px-3.5 py-2.5 font-mono text-xs text-ink placeholder:text-forest-900/30 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />

            <p className="text-xs leading-relaxed text-forest-900/45">
              Upload a file, or type a path the site already serves, such as{" "}
              <code className="rounded bg-white px-1 py-0.5 font-mono text-[0.6875rem]">
                /images/hero-solar-farm.jpg
              </code>
              .
            </p>

            {error ? (
              <p className="text-xs font-medium text-red-700">{error}</p>
            ) : null}
          </div>
        </div>
      </div>

      {/* What actually gets saved. */}
      <input type="hidden" name={name} value={path} />
    </div>
  );
}
