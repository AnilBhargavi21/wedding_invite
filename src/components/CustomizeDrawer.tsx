import {useState} from 'react';
import {
  Check,
  Copy,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  DEFAULT_WEDDING_CONFIG,
  GENERATED_ASSETS,
  type WeddingConfig,
  type WeddingEvent,
} from '../types/wedding';
import {copyTextToClipboard} from '../utils/calendar';

interface CustomizeDrawerProps {
  isOpen: boolean;
  config: WeddingConfig;
  onChange: (next: WeddingConfig) => void;
  onClose: () => void;
}

type EditorTab = 'couple' | 'events' | 'photos' | 'share';

const ARTWORK_OPTIONS = [
  {label: 'Couple Portrait', url: GENERATED_ASSETS.couplePortrait},
  {label: 'Wedding Mandap', url: GENERATED_ASSETS.mandapWedding},
  {label: 'Marigold Haldi', url: GENERATED_ASSETS.marigoldEvent},
  {label: 'Evening Reception', url: GENERATED_ASSETS.receptionEvening},
];

function readFileAsResizedDataUrl(file: File, maxDimension = 960): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Could not decode image file.'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.readAsDataURL(file);
  });
}

const inputCls =
  'w-full rounded-lg border border-[#c39236]/40 bg-[#fffaf0] px-3 py-2 text-[15px] text-[#4a2316] placeholder:text-[#7a4a32]/50 focus:border-[#5a0b18] focus:outline-none';
const labelCls = 'block font-display text-[10px] tracking-[0.16em] uppercase text-[#8a6020] mb-1';

export function CustomizeDrawer({isOpen, config, onChange, onClose}: CustomizeDrawerProps) {
  const [tab, setTab] = useState<EditorTab>('couple');
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  if (!isOpen) return null;

  const showNotice = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(''), 2600);
  };

  const updateField = <K extends keyof WeddingConfig>(key: K, value: WeddingConfig[K]) => {
    onChange({...config, [key]: value});
  };

  const updateEvent = (id: string, patch: Partial<WeddingEvent>) => {
    onChange({
      ...config,
      events: config.events.map((ev) => (ev.id === id ? {...ev, ...patch} : ev)),
    });
  };

  const addEvent = () => {
    const newId = `event-${Date.now()}`;
    onChange({
      ...config,
      events: [
        ...config.events,
        {
          id: newId,
          title: 'Sangeet Evening',
          dateLabel: 'Saturday, 13 February 2027',
          timeLabel: '6:30 PM onwards',
          venueName: 'Venue Name',
          venueAddress: 'City, State',
          mapsUrl: 'https://maps.google.com',
          startIso: '2027-02-13T18:30:00+05:30',
          imageUrl: GENERATED_ASSETS.receptionEvening,
          description: 'An evening of music, dance, and celebration.',
        },
      ],
    });
    showNotice('Added new ceremony');
  };

  const removeEvent = (id: string) => {
    if (config.events.length <= 1) {
      showNotice('Keep at least one ceremony');
      return;
    }
    onChange({...config, events: config.events.filter((e) => e.id !== id)});
  };

  const handleUploadPortrait = async (file: File | null) => {
    if (!file) return;
    try {
      const dataUrl = await readFileAsResizedDataUrl(file);
      updateField('couplePortraitUrl', dataUrl);
      showNotice('Couple portrait updated');
    } catch {
      showNotice('Could not load that image');
    }
  };

  const handleUploadGalleryPhoto = async (file: File | null, photoId?: string) => {
    if (!file) return;
    try {
      const dataUrl = await readFileAsResizedDataUrl(file);
      if (photoId) {
        onChange({
          ...config,
          photos: config.photos.map((p) => (p.id === photoId ? {...p, imageUrl: dataUrl} : p)),
        });
        showNotice('Photo replaced');
      } else {
        onChange({
          ...config,
          photos: [
            ...config.photos,
            {
              id: `photo-${Date.now()}`,
              imageUrl: dataUrl,
              caption: 'Our special memory',
              dateNote: 'Photo',
            },
          ],
        });
        showNotice('Added photo to album');
      }
    } catch {
      showNotice('Could not load that image');
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wedding-invite-details.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showNotice('Exported JSON backup');
  };

  const handleImportJson = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<WeddingConfig>;
        if (!parsed.groomName || !parsed.brideName || !Array.isArray(parsed.events)) {
          showNotice('Invalid invite file format');
          return;
        }
        onChange({...DEFAULT_WEDDING_CONFIG, ...parsed});
        showNotice('Imported invitation details');
      } catch {
        showNotice('Could not parse JSON file');
      }
    };
    reader.readAsText(file);
  };

  const handleCopyInviteMessage = async () => {
    const lines = [
      `${config.tagline}`,
      `${config.groomName} & ${config.brideName}`,
      `${config.heroDateFull}`,
      '',
      ...config.events.map(
        (e) =>
          `${e.title}: ${e.dateLabel}${e.timeLabel ? ` · ${e.timeLabel}` : ''}${e.muhurtam ? ` (Muhurtam: ${e.muhurtam})` : ''} — ${e.venueName}, ${e.venueAddress}`,
      ),
      '',
      config.footerSignOff,
    ];
    const ok = await copyTextToClipboard(lines.join('\n'));
    if (ok) {
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#180306]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Customize wedding invitation details"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#fff4de] text-[#4a2316] shadow-2xl border-l border-[#c39236]/40"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#c39236]/25 px-5 py-4 bg-[#fbf1da]">
          <div>
            <h2 className="font-display text-[17px] tracking-[0.08em] uppercase text-[#5a0b18]">
              Customize Invite
            </h2>
            <p className="text-[14px] text-[#7a4a32]">
              Changes save automatically in your browser
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c39236]/40 text-[#5a0b18] hover:bg-[#5a0b18] hover:text-[#f0c865] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-4 border-b border-[#c39236]/25 bg-[#fbf1da]/70 px-3 pt-2 gap-1">
          {(
            [
              {id: 'couple', label: 'Couple'},
              {id: 'events', label: 'Events'},
              {id: 'photos', label: 'Photos'},
              {id: 'share', label: 'Backup'},
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`min-h-[40px] rounded-t-lg font-display text-[11px] tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                tab === item.id
                  ? 'bg-[#fff4de] text-[#5a0b18] border border-b-0 border-[#c39236]/35'
                  : 'text-[#7a4a32] hover:text-[#5a0b18]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Notice bar */}
        {statusMessage && (
          <div className="bg-[#5a0b18] px-5 py-2 text-center font-display text-[11px] tracking-[0.12em] uppercase text-[#f0c865]">
            {statusMessage}
          </div>
        )}

        {/* Scrollable editor body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {tab === 'couple' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls} htmlFor="groomName">
                    Groom Name
                  </label>
                  <input
                    id="groomName"
                    type="text"
                    className={inputCls}
                    value={config.groomName}
                    onChange={(e) => updateField('groomName', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls} htmlFor="brideName">
                    Bride Name
                  </label>
                  <input
                    id="brideName"
                    type="text"
                    className={inputCls}
                    value={config.brideName}
                    onChange={(e) => updateField('brideName', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls} htmlFor="tagline">
                  Opening Tagline
                </label>
                <input
                  id="tagline"
                  type="text"
                  className={inputCls}
                  value={config.tagline}
                  onChange={(e) => updateField('tagline', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls} htmlFor="coverDateShort">
                    Door Date
                  </label>
                  <input
                    id="coverDateShort"
                    type="text"
                    className={inputCls}
                    value={config.coverDateShort}
                    onChange={(e) => updateField('coverDateShort', e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelCls} htmlFor="heroDateFull">
                    Hero Full Date
                  </label>
                  <input
                    id="heroDateFull"
                    type="text"
                    className={inputCls}
                    value={config.heroDateFull}
                    onChange={(e) => updateField('heroDateFull', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className={labelCls} htmlFor="countdownTargetIso">
                  Countdown Target (ISO)
                </label>
                <input
                  id="countdownTargetIso"
                  type="text"
                  className={`${inputCls} font-mono text-[13px]`}
                  value={config.countdownTargetIso}
                  onChange={(e) => updateField('countdownTargetIso', e.target.value)}
                  placeholder="2027-02-14T21:15:00+05:30"
                />
              </div>

              <div>
                <label className={labelCls} htmlFor="countdownLabel">
                  Countdown Subtitle
                </label>
                <input
                  id="countdownLabel"
                  type="text"
                  className={inputCls}
                  value={config.countdownLabel}
                  onChange={(e) => updateField('countdownLabel', e.target.value)}
                />
              </div>

              <div>
                <label className={labelCls} htmlFor="blessingLine">
                  Family Blessing Line
                </label>
                <input
                  id="blessingLine"
                  type="text"
                  className={inputCls}
                  value={config.blessingLine}
                  onChange={(e) => updateField('blessingLine', e.target.value)}
                />
              </div>

              <div>
                <label className={labelCls} htmlFor="familyNote">
                  Welcome Message
                </label>
                <textarea
                  id="familyNote"
                  rows={3}
                  className={inputCls}
                  value={config.familyNote}
                  onChange={(e) => updateField('familyNote', e.target.value)}
                />
              </div>

              <div>
                <label className={labelCls} htmlFor="footerSignOff">
                  Footer Sign-Off
                </label>
                <input
                  id="footerSignOff"
                  type="text"
                  className={inputCls}
                  value={config.footerSignOff}
                  onChange={(e) => updateField('footerSignOff', e.target.value)}
                />
              </div>
            </>
          )}

          {tab === 'events' && (
            <>
              <div className="space-y-5">
                {config.events.map((ev, index) => (
                  <div
                    key={ev.id}
                    className="rounded-xl border border-[#c39236]/30 bg-[#fbf1da]/80 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-[11px] tracking-[0.16em] uppercase text-[#5a0b18]">
                        Ceremony {index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeEvent(ev.id)}
                        aria-label={`Remove ${ev.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#7a4a32] hover:bg-[#5a0b18]/10 hover:text-[#5a0b18] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div>
                      <label className={labelCls}>Title</label>
                      <input
                        type="text"
                        className={inputCls}
                        value={ev.title}
                        onChange={(e) => updateEvent(ev.id, {title: e.target.value})}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className={labelCls}>Date Label</label>
                        <input
                          type="text"
                          className={inputCls}
                          value={ev.dateLabel}
                          onChange={(e) => updateEvent(ev.id, {dateLabel: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Time Label</label>
                        <input
                          type="text"
                          className={inputCls}
                          value={ev.timeLabel}
                          onChange={(e) => updateEvent(ev.id, {timeLabel: e.target.value})}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className={labelCls}>Muhurtam (optional)</label>
                        <input
                          type="text"
                          className={inputCls}
                          value={ev.muhurtam || ''}
                          onChange={(e) => updateEvent(ev.id, {muhurtam: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Artwork</label>
                        <select
                          className={inputCls}
                          value={
                            ARTWORK_OPTIONS.some((o) => o.url === ev.imageUrl)
                              ? ev.imageUrl
                              : ARTWORK_OPTIONS[0].url
                          }
                          onChange={(e) => updateEvent(ev.id, {imageUrl: e.target.value})}
                        >
                          {ARTWORK_OPTIONS.map((opt) => (
                            <option key={opt.url} value={opt.url}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className={labelCls}>Venue Name</label>
                      <input
                        type="text"
                        className={inputCls}
                        value={ev.venueName}
                        onChange={(e) => updateEvent(ev.id, {venueName: e.target.value})}
                      />
                    </div>

                    <div>
                      <label className={labelCls}>Venue Address</label>
                      <input
                        type="text"
                        className={inputCls}
                        value={ev.venueAddress}
                        onChange={(e) => updateEvent(ev.id, {venueAddress: e.target.value})}
                      />
                    </div>

                    <div>
                      <label className={labelCls}>Google Maps URL</label>
                      <input
                        type="url"
                        className={inputCls}
                        value={ev.mapsUrl}
                        onChange={(e) => updateEvent(ev.id, {mapsUrl: e.target.value})}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addEvent}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#5a0b18]/40 bg-[#fbf1da] px-4 py-2.5 font-display text-[11px] tracking-[0.14em] uppercase text-[#5a0b18] hover:bg-[#5a0b18] hover:text-[#f0c865] transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add Ceremony
              </button>
            </>
          )}

          {tab === 'photos' && (
            <>
              <div className="rounded-xl border border-[#c39236]/30 bg-[#fbf1da]/80 p-4 space-y-3">
                <p className="font-display text-[11px] tracking-[0.16em] uppercase text-[#5a0b18]">
                  Main Couple Portrait
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={config.couplePortraitUrl}
                    alt="Current couple portrait"
                    className="h-20 w-16 rounded-lg object-cover border border-[#c39236]/35"
                  />
                  <label className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#5a0b18] px-4 py-2 font-display text-[10px] tracking-[0.14em] uppercase text-[#f0c865] cursor-pointer hover:bg-[#7a1527]">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    Replace Portrait
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleUploadPortrait(e.target.files?.[0] || null)}
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-3">
                <p className="font-display text-[11px] tracking-[0.16em] uppercase text-[#5a0b18]">
                  Album Photos
                </p>
                {config.photos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className="flex items-start gap-3 rounded-xl border border-[#c39236]/30 bg-[#fbf1da]/70 p-3"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.caption}
                      className="h-16 w-14 shrink-0 rounded-md object-cover border border-[#c39236]/25"
                    />
                    <div className="flex-1 min-w-0 space-y-2">
                      <input
                        type="text"
                        className={`${inputCls} py-1.5 text-[14px]`}
                        value={photo.caption}
                        onChange={(e) =>
                          onChange({
                            ...config,
                            photos: config.photos.map((p) =>
                              p.id === photo.id ? {...p, caption: e.target.value} : p,
                            ),
                          })
                        }
                        aria-label={`Caption for photo ${idx + 1}`}
                      />
                      <div className="flex items-center gap-3">
                        <label className="font-display text-[10px] tracking-[0.14em] uppercase text-[#5a0b18] underline cursor-pointer">
                          Swap image
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleUploadGalleryPhoto(e.target.files?.[0] || null, photo.id)
                            }
                          />
                        </label>
                        {config.photos.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              onChange({
                                ...config,
                                photos: config.photos.filter((p) => p.id !== photo.id),
                              })
                            }
                            className="font-display text-[10px] tracking-[0.14em] uppercase text-[#7a4a32] hover:text-[#5a0b18] cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                <label className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#5a0b18]/40 bg-[#fbf1da] px-4 py-2.5 font-display text-[11px] tracking-[0.14em] uppercase text-[#5a0b18] hover:bg-[#5a0b18] hover:text-[#f0c865] transition-colors cursor-pointer">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add Photo to Album
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleUploadGalleryPhoto(e.target.files?.[0] || null)}
                  />
                </label>
              </div>
            </>
          )}

          {tab === 'share' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#c39236]/30 bg-[#fbf1da]/80 p-4 space-y-3">
                <p className="font-display text-[11px] tracking-[0.16em] uppercase text-[#5a0b18]">
                  Share Text Summary
                </p>
                <p className="text-[15px] text-[#7a4a32]">
                  Copy a clean text invitation ready to paste into WhatsApp or email.
                </p>
                <button
                  type="button"
                  onClick={handleCopyInviteMessage}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#5a0b18] px-5 py-2 font-display text-[11px] tracking-[0.14em] uppercase text-[#f0c865] hover:bg-[#7a1527] cursor-pointer"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied Message
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Invite Text
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl border border-[#c39236]/30 bg-[#fbf1da]/80 p-4 space-y-3">
                <p className="font-display text-[11px] tracking-[0.16em] uppercase text-[#5a0b18]">
                  Backup &amp; Restore
                </p>
                <p className="text-[15px] text-[#7a4a32]">
                  Download your customized details as JSON so you can update them later or commit
                  them straight to your GitHub Pages repo.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#5a0b18]/45 px-4 py-2 font-display text-[10px] tracking-[0.14em] uppercase text-[#5a0b18] hover:bg-[#5a0b18] hover:text-[#f0c865] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Export JSON
                  </button>
                  <label className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#5a0b18]/45 px-4 py-2 font-display text-[10px] tracking-[0.14em] uppercase text-[#5a0b18] hover:bg-[#5a0b18] hover:text-[#f0c865] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    Import JSON
                    <input
                      type="file"
                      accept="application/json"
                      className="hidden"
                      onChange={(e) => handleImportJson(e.target.files?.[0] || null)}
                    />
                  </label>
                </div>
              </div>

              <div className="rounded-xl border border-[#c39236]/30 bg-[#fbf1da]/60 p-4 space-y-3">
                <p className="font-display text-[11px] tracking-[0.16em] uppercase text-[#5a0b18]">
                  Reset Template
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onChange(DEFAULT_WEDDING_CONFIG);
                    showNotice('Restored default template');
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#7a4a32]/40 px-4 py-2 font-display text-[10px] tracking-[0.14em] uppercase text-[#7a4a32] hover:text-[#5a0b18] hover:border-[#5a0b18] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Restore Sample Details
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
