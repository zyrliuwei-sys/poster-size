import { useEffect, useState } from 'react';
import { useForm, useStore } from '@tanstack/react-form';
import { ArrowDownToLine, Check, Upload } from 'lucide-react';
import { z } from 'zod';

import {
  analyze24x36Image,
  create24x36GuideSvg,
  get24x36Setup,
  type PrintOrientation,
} from '@/lib/print-size-24x36';
import { TextField } from '@/components/form-field';

const pixelValue = z
  .string()
  .refine(
    (value) =>
      Number.isInteger(Number(value)) &&
      Number(value) > 0 &&
      Number(value) <= 100_000
  );
const settingsSchema = z.object({
  imageWidth: pixelValue,
  imageHeight: pixelValue,
  orientation: z.enum(['portrait', 'landscape']),
  ppi: z.enum(['150', '200', '300']),
  bleed: z.enum(['0', '0.125', '0.25']),
});

export interface PrintSizeToolCopy {
  title: string;
  description: string;
  imageWidth: string;
  imageHeight: string;
  upload: string;
  uploadNote: string;
  uploadError: string;
  remove: string;
  orientation: string;
  portrait: string;
  landscape: string;
  resolution: string;
  bleed: string;
  noBleed: string;
  perEdge: string;
  document: string;
  pixels: string;
  trim: string;
  effective: string;
  meets: string;
  below: string;
  invalid: string;
  crop: (percent: string) => string;
  estimateNote: string;
  download: string;
  guideNote: string;
  preview: string;
  example: string;
  exampleAlt: string;
  uploadAlt: string;
  targetNote: string;
  downloadError: string;
}

export function PrintSize24x36Tools({ copy }: { copy: PrintSizeToolCopy }) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [uploadError, setUploadError] = useState(false);
  const [downloadError, setDownloadError] = useState(false);
  const form = useForm({
    defaultValues: {
      imageWidth: '7200',
      imageHeight: '10800',
      orientation: 'portrait' as PrintOrientation,
      ppi: '300' as '150' | '200' | '300',
      bleed: '0' as '0' | '0.125' | '0.25',
    },
    validators: { onChange: settingsSchema },
  });
  const values = useStore(form.store, (state) => state.values);
  const setup = get24x36Setup(
    values.orientation,
    Number(values.ppi),
    Number(values.bleed)
  );
  const analysis = analyze24x36Image(
    Number(values.imageWidth),
    Number(values.imageHeight),
    values.orientation
  );

  useEffect(() => {
    setPreview('');
    if (!file) return;
    const url = URL.createObjectURL(file);
    let canceled = false;
    const image = new Image();
    image.onload = () => {
      if (canceled) return;
      if (image.naturalWidth > 100_000 || image.naturalHeight > 100_000) {
        setUploadError(true);
        return;
      }
      form.setFieldValue('imageWidth', String(image.naturalWidth));
      form.setFieldValue('imageHeight', String(image.naturalHeight));
      setPreview(url);
      setUploadError(false);
    };
    image.onerror = () => {
      if (!canceled) setUploadError(true);
    };
    image.src = url;
    return () => {
      canceled = true;
      URL.revokeObjectURL(url);
    };
  }, [file, form]);

  function downloadGuide() {
    try {
      const svg = create24x36GuideSvg(values.orientation, Number(values.bleed));
      const url = URL.createObjectURL(
        new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
      );
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `24x36-print-size-${values.orientation}-guide.svg`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30_000);
      setDownloadError(false);
    } catch {
      setDownloadError(true);
    }
  }

  return (
    <section
      className="p24-tool-section"
      id="print-checker"
      aria-labelledby="print-checker-title"
    >
      <div className="p24-section-heading">
        <h2 id="print-checker-title">{copy.title}</h2>
        <p>{copy.description}</p>
      </div>
      <div className="p24-tool-grid">
        <form
          className="p24-tool-controls"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="p24-upload">
            <label htmlFor="print24-image">
              <Upload size={17} aria-hidden="true" />
              <span>{copy.upload}</span>
              <input
                id="print24-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => {
                  const selected = event.target.files?.[0];
                  event.target.value = '';
                  if (!selected) return;
                  if (
                    !['image/jpeg', 'image/png', 'image/webp'].includes(
                      selected.type
                    ) ||
                    selected.size > 30 * 1024 * 1024
                  ) {
                    setUploadError(true);
                    return;
                  }
                  setUploadError(false);
                  setFile(selected);
                }}
              />
            </label>
            <p>{copy.uploadNote}</p>
            {file && (
              <button
                type="button"
                className="p24-reset-file"
                onClick={() => {
                  setFile(null);
                  setUploadError(false);
                }}
              >
                {copy.remove}
              </button>
            )}
            {uploadError && (
              <p role="alert" className="p24-error">
                {copy.uploadError}
              </p>
            )}
          </div>
          <div className="p24-pixel-fields">
            <form.Field name="imageWidth">
              {(field) => (
                <TextField
                  field={field}
                  label={copy.imageWidth}
                  type="number"
                />
              )}
            </form.Field>
            <form.Field name="imageHeight">
              {(field) => (
                <TextField
                  field={field}
                  label={copy.imageHeight}
                  type="number"
                />
              )}
            </form.Field>
          </div>
          <form.Field name="orientation">
            {(field) => (
              <fieldset className="p24-control">
                <legend>{copy.orientation}</legend>
                <div className="p24-segmented">
                  {(['portrait', 'landscape'] as const).map((orientation) => (
                    <button
                      type="button"
                      key={orientation}
                      aria-pressed={field.state.value === orientation}
                      onClick={() => field.handleChange(orientation)}
                    >
                      {copy[orientation]}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}
          </form.Field>
          <form.Field name="ppi">
            {(field) => (
              <fieldset className="p24-control">
                <legend>{copy.resolution}</legend>
                <div className="p24-segmented">
                  {(['150', '200', '300'] as const).map((ppi) => (
                    <button
                      type="button"
                      key={ppi}
                      aria-pressed={field.state.value === ppi}
                      onClick={() => field.handleChange(ppi)}
                    >
                      {ppi} PPI
                    </button>
                  ))}
                </div>
                <p>{copy.targetNote}</p>
              </fieldset>
            )}
          </form.Field>
          <form.Field name="bleed">
            {(field) => (
              <label className="p24-control" htmlFor="print24-bleed">
                <span>{copy.bleed}</span>
                <select
                  id="print24-bleed"
                  value={field.state.value}
                  onChange={(event) =>
                    field.handleChange(
                      event.target.value as '0' | '0.125' | '0.25'
                    )
                  }
                >
                  <option value="0">{copy.noBleed}</option>
                  <option value="0.125">0.125 in / {copy.perEdge}</option>
                  <option value="0.25">0.25 in / {copy.perEdge}</option>
                </select>
              </label>
            )}
          </form.Field>
          <button
            type="button"
            className="p24-download"
            onClick={downloadGuide}
          >
            <ArrowDownToLine size={17} aria-hidden="true" />
            {copy.download}
          </button>
          <p className="p24-guide-note">{copy.guideNote}</p>
          {downloadError && (
            <p role="alert" className="p24-error">
              {copy.downloadError}
            </p>
          )}
        </form>
        <div className="p24-tool-result">
          <div className="p24-crop-preview">
            <div
              className="p24-crop-image"
              style={{ aspectRatio: `${setup.width} / ${setup.height}` }}
            >
              <img
                src={preview || '/imgs/poster-examples/art.webp'}
                alt={preview ? copy.uploadAlt : copy.exampleAlt}
                width={640}
                height={960}
              />
            </div>
            <p>
              {preview ? file?.name : copy.example} <span>{copy.preview}</span>
            </p>
          </div>
          <div className="p24-output" aria-live="polite">
            <dl>
              <div>
                <dt>{copy.trim}</dt>
                <dd>
                  {setup.width} × {setup.height} in
                </dd>
              </div>
              <div>
                <dt>{copy.document}</dt>
                <dd>
                  {setup.documentWidth} × {setup.documentHeight} in
                </dd>
              </div>
              <div>
                <dt>{copy.pixels}</dt>
                <dd>
                  {setup.pixelWidth.toLocaleString('en-US')} ×{' '}
                  {setup.pixelHeight.toLocaleString('en-US')} px
                </dd>
              </div>
            </dl>
            {analysis ? (
              <div className="p24-quality">
                <div>
                  <span>{copy.effective}</span>
                  <strong>
                    {Math.round(analysis.effectivePpi * 10) / 10}
                    <small> PPI</small>
                  </strong>
                </div>
                <p
                  className={
                    analysis.effectivePpi >= Number(values.ppi)
                      ? 'p24-meets'
                      : 'p24-below'
                  }
                >
                  {analysis.effectivePpi >= Number(values.ppi) && (
                    <Check size={15} aria-hidden="true" />
                  )}
                  {analysis.effectivePpi >= Number(values.ppi)
                    ? copy.meets
                    : copy.below}
                </p>
                <p>{copy.crop(analysis.retainedPercent.toFixed(1))}</p>
              </div>
            ) : (
              <p role="status" className="p24-error">
                {copy.invalid}
              </p>
            )}
            <p className="p24-estimate-note">{copy.estimateNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
