"use client";
import { useEffect, useState } from "react";
import { useSetDefaultScale } from "components/Resume/hooks";
import {
  MagnifyingGlassIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";
import { usePDF } from "@react-pdf/renderer";
import dynamic from "next/dynamic";
import { useAppDispatch, useAppSelector } from "lib/redux/hooks";
import { selectResume, setResume } from "lib/redux/resumeSlice";
import { createResume, getLatestResume } from "lib/api/resumes";

const ResumeControlBar = ({
  scale,
  setScale,
  documentSize,
  document,
  fileName,
}: {
  scale: number;
  setScale: (scale: number) => void;
  documentSize: string;
  document: JSX.Element;
  fileName: string;
}) => {
  const { scaleOnResize, setScaleOnResize } = useSetDefaultScale({
    setScale,
    documentSize,
  });

  const [instance, update] = usePDF({ document });
  const dispatch = useAppDispatch();
  const resume = useAppSelector(selectResume);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(false);

  // Hook to update pdf when document changes
  useEffect(() => {
    update();
  }, [update, document]);

  async function onSave() {
    try {
      setSaving(true);
      await createResume({ title: resume.profile.name || "", data: resume });
      console.log("Saved resume to backend");
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  }

  async function onLoadLatest() {
    try {
      setLoading(true);
      const latest = await getLatestResume();
      if (latest?.data) {
        dispatch(setResume(latest.data));
        console.log("Loaded latest resume from backend");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="sticky bottom-0 left-0 right-0 flex h-[var(--resume-control-bar-height)] items-center justify-center px-[var(--resume-padding)] text-gray-600 lg:justify-between">
      <div className="glass w-full rounded-xl border px-4 py-2 lg:w-auto lg:rounded-full lg:px-6 lg:py-2">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <MagnifyingGlassIcon className="h-5 w-5" aria-hidden="true" />
            <input
              type="range"
              min={0.5}
              max={1.5}
              step={0.01}
              value={scale}
              onChange={(e) => {
                setScaleOnResize(false);
                setScale(Number(e.target.value));
              }}
            />
            <div className="w-10">{`${Math.round(scale * 100)}%`}</div>
            <label className="hidden items-center gap-1 lg:flex">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4"
                checked={scaleOnResize}
                onChange={() => setScaleOnResize((prev) => !prev)}
              />
              <span className="select-none">Autoscale</span>
            </label>
          </div>
          <div className="flex items-center gap-2">
            <a
              className="ml-1 flex items-center gap-1 rounded-md border border-gray-300 bg-white/70 px-3 py-0.5 backdrop-blur-md hover:bg-white"
              href={instance.url!}
              download={fileName}
            >
              <ArrowDownTrayIcon className="h-4 w-4" />
              <span className="whitespace-nowrap">Download Resume</span>
            </a>
            <button
              className="ml-1 flex items-center gap-1 rounded-md border border-gray-300 bg-white/70 px-3 py-0.5 backdrop-blur-md hover:bg-white"
              onClick={onSave}
              disabled={saving}
            >
              <span className="whitespace-nowrap">{saving ? "Saving..." : "Save"}</span>
            </button>
            <button
              className="ml-1 flex items-center gap-1 rounded-md border border-gray-300 bg-white/70 px-3 py-0.5 backdrop-blur-md hover:bg-white"
              onClick={onLoadLatest}
              disabled={loading}
            >
              <span className="whitespace-nowrap">{loading ? "Loading..." : "Load Latest"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Load ResumeControlBar client side since it uses usePDF, which is a web specific API
 */
export const ResumeControlBarCSR = dynamic(
  () => Promise.resolve(ResumeControlBar),
  {
    ssr: false,
  }
);

export const ResumeControlBarBorder = () => (
  <div className="absolute bottom-[var(--resume-control-bar-height)] w-full border-t-2 bg-gray-50" />
);
