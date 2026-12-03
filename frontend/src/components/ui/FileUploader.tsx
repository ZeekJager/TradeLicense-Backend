import { FileCheck2, UploadCloud } from 'lucide-react';

type FileUploaderProps = {
  label: string;
  accept?: string;
  file?: File | null;
  onChange: (file: File | null) => void;
};

export function FileUploader({ label, accept, file, onChange }: FileUploaderProps) {
  return (
    <div className={`file-uploader ${file ? 'has-file' : ''}`}>
      <label>
        <span>{label}</span>
        <div className="dropzone">
          {file ? <FileCheck2 size={22} aria-hidden /> : <UploadCloud size={22} aria-hidden />}
          <div>
            <strong>{file ? file.name : 'Choose a file'}</strong>
            <small>{file ? `${Math.ceil(file.size / 1024)} KB · click to replace` : 'PDF or image, up to 2 MB'}</small>
          </div>
          <input
            type="file"
            accept={accept}
            onChange={(event) => onChange(event.target.files?.[0] ?? null)}
          />
        </div>
      </label>
    </div>
  );
}
