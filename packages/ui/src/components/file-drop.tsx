'use client';

import { Upload } from 'lucide-react';
import { useCallback, type ChangeEvent } from 'react';

export type FileDropProps = {
  label: string;
  onFiles: (files: FileList) => void;
};

export function FileDrop({ label, onFiles }: FileDropProps) {
  const onChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      if (event.target.files) {
        onFiles(event.target.files);
      }
    },
    [onFiles]
  );

  return (
    <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-700 bg-slate-950/40 p-6 text-center text-sm text-slate-300">
      <Upload className="h-6 w-6" />
      <span>{label}</span>
      <input type="file" className="hidden" multiple onChange={onChange} />
    </label>
  );
}
