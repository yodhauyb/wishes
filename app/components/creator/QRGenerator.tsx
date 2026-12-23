'use client';

import { covers, giftPath } from '../../lib/covers';
import React, { useRef, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Copy, Download, ExternalLink, Sparkles, Check, Send } from 'lucide-react';
import { triggerConfetti } from '../birthday/Confetti';

interface QRGeneratorProps {
  slug: string;
  locked?: boolean;
}

export const QRGenerator: React.FC<QRGeneratorProps> = ({ slug, locked }) => {
  const [cover, setCover] = useState(covers[0]);
  const [copied, setCopied] = useState(false);
  const [shareFeedback, setShareFeedback] = useState('');
  const canvasRef = useRef<HTMLDivElement | null>(null);

  const getFullUrl = () => {
    if (typeof window === 'undefined') return '';
    return window.location.origin + giftPath(slug, cover.id);
  };

  const copyUrl = async () => {
    const url = getFullUrl();
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setShareFeedback('Link copied. Ready to send!');
      triggerConfetti('burst');
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setShareFeedback('Could not copy automatically. Select the link above to copy it.');
    }
  };

  const shareUrl = async () => {
    const url = getFullUrl();
    if (!url) return;
    if (!navigator.share) {
      await copyUrl();
      return;
    }
    try {
      await navigator.share({ title: cover.title, text: cover.caption, url });
      setShareFeedback('Share menu completed.');
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      await copyUrl();
    }
  };

  const downloadQR = () => {
    const canvas = canvasRef.current?.querySelector('canvas');
    if (!canvas) return;

    const pngUrl = canvas.toDataURL('image/png').replace('image/png', 'image/octet-stream');
    const downloadLink = document.createElement('a');
    downloadLink.href = pngUrl;
    downloadLink.download = `wishmaker-qr-${slug}.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  const downloadGiftCard = () => {
    const qr = canvasRef.current?.querySelector('canvas');
    if (!qr) return;
    const card = document.createElement('canvas');
    card.width = 1080;
    card.height = 1350;
    const ctx = card.getContext('2d');
    if (!ctx) {
      setShareFeedback('Could not create the gift card. Try downloading the QR instead.');
      return;
    }
    const gradient = ctx.createLinearGradient(0, 0, 1080, 1350);
    gradient.addColorStop(0, '#fff1f2');
    gradient.addColorStop(0.6, '#fff7ed');
    gradient.addColorStop(1, '#fdf4ff');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, card.width, card.height);
    ctx.strokeStyle = '#c96b83';
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, 1008, 1278);
    ctx.strokeStyle = '#ecc3cc';
    ctx.lineWidth = 2;
    ctx.strokeRect(52, 52, 976, 1246);
    ctx.fillStyle = '#bc5d76';
    ctx.textAlign = 'center';
    ctx.font = 'bold 33px sans-serif';
    ctx.fillText('W I S H M A K E R', 540, 155);
    ctx.fillStyle = '#4d2230';
    ctx.font = 'bold 82px Georgia, serif';
    ctx.fillText(cover.title, 540, 315, 940);
    ctx.font = 'italic 72px Georgia, serif';
    ctx.fillText(cover.caption, 540, 405, 940);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(252, 480, 576, 576);
    ctx.imageSmoothingEnabled = false;
    // QR canvas includes its own four-module quiet zone.
    ctx.drawImage(qr, 270, 498, 540, 540);
    ctx.fillStyle = '#4d2230';
    ctx.font = 'bold 40px sans-serif';
    ctx.fillText('Scan to open your surprise', 540, 1135);
    ctx.fillStyle = '#8c4c60';
    ctx.font = '29px sans-serif';
    ctx.fillText('Made with love · Keep this card', 540, 1195);
    const link = document.createElement('a');
    link.href = card.toDataURL('image/png');
    link.download = `wishmaker-gift-card-${slug}.png`;
    link.click();
    setShareFeedback('Gift card prepared for download.');
  };

  const fullUrl = getFullUrl();

  return (
    <div className="bg-gradient-to-tr from-zinc-900 to-zinc-950 p-6 md:p-8 rounded-3xl border border-yellow-500/20 text-white shadow-2xl space-y-6">
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1 bg-yellow-400/10 text-yellow-300 text-xs font-bold px-3 py-1 rounded-full border border-yellow-400/20">
          <Sparkles size={12} className="animate-pulse" />
          <span>Surprise Page Live!</span>
        </span>
        <h3 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-amber-200 to-white">
          Your Surprise is Ready 🎉
        </h3>
        <p className="text-zinc-400 text-xs md:text-sm max-w-sm mx-auto">
          Present this QR code to someone special, print it on a gift card, or share the direct link to make their day unforgettable.
        </p>
      </div>

      <section className="space-y-3 text-center">
        <h4 className="font-bold">Pick a link cover</h4>
        <div className="flex justify-center gap-2">
          {covers.map(c=><button key={c.id} type="button" aria-pressed={cover.id===c.id}
            onClick={()=>{setCover(c);setCopied(false);setShareFeedback('');}}
            className="rounded-full border px-3 py-2 text-xs aria-pressed:ring-2 ring-pink-400"
            style={{background:c.bg,color:c.ink}}>{c.name}</button>)}
        </div>
        <div className="rounded-xl p-6" style={{background:cover.bg,color:cover.ink}}>
          <strong className="text-2xl">{cover.title}</strong><p>{cover.caption}</p>
        </div>
        <p className="text-xs text-zinc-400">This updates the link and QR. Messaging apps may cache or hide previews.</p>
      </section>

      {/* QR Code Canvas container */}
      <div className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl max-w-[220px] mx-auto shadow-inner border border-zinc-150">
        <div ref={canvasRef}>
          <QRCodeCanvas
            value={fullUrl}
            size={256}
            level="H"
            marginSize={4}
            style={{ width: '100%', maxWidth: 180, height: 'auto' }}
          />
        </div>
        <span className="text-[10px] text-zinc-400 font-bold tracking-wider mt-3 select-none uppercase">
          Scan to open surprise
        </span>
      </div>

      {/* Share / Copy options */}
      <div className="space-y-3 pt-2">
        {/* URL Input Copy Group */}
        <div className="flex items-center bg-zinc-800/80 rounded-xl border border-zinc-700/80 overflow-hidden p-1">
          <input
            type="text"
            readOnly
            value={fullUrl}
            className="bg-transparent flex-grow px-3 py-2 text-xs font-semibold text-zinc-300 focus:outline-none min-w-0"
          />
          <button
            type="button"
            onClick={copyUrl}
            className="p-2 bg-zinc-700 hover:bg-zinc-600 rounded-lg text-zinc-200 hover:text-white transition-colors cursor-pointer"
            title="Copy URL"
          >
            {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
          </button>
        </div>

        {shareFeedback && <p className="text-xs text-amber-200" role="status">{shareFeedback}</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <a href={`https://wa.me/?text=${encodeURIComponent(cover.caption + ' ✨ ' + fullUrl)}`} target="_blank" rel="noopener noreferrer" className="flex justify-center items-center rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-3 font-bold text-xs">
            Share on WhatsApp
          </a>
          <button type="button" onClick={shareUrl} className="flex justify-center items-center rounded-xl bg-zinc-700 hover:bg-zinc-600 px-4 py-3 font-bold text-xs">
            Share to another app
          </button>
        </div>
        <button type="button" onClick={downloadGiftCard} className="w-full flex flex-col items-center justify-center gap-1 rounded-2xl bg-gradient-to-r from-rose-100 to-amber-100 px-4 py-4 text-rose-950 font-bold">
          <span>Download printable gift card ✨</span>
          <span className="text-[11px] font-medium">A ready-to-print card with your QR inside</span>
        </button>
        <p className="text-[11px] text-zinc-400 text-center">{locked?'Send the gift password separately. Anyone with the link can see the hint.':'Anyone with this link can open the surprise when it is ready. Share it only with people you trust.'}</p>

        {/* Buttons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {/* Download QR Button */}
          <button
            type="button"
            onClick={downloadQR}
            className="flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs shadow-lg shadow-pink-500/10 cursor-pointer transition-all active:scale-95"
          >
            <Download size={14} />
            <span>Download QR</span>
          </button>

          {/* Test/Open Link Button */}
          <a
            href={fullUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700 font-bold text-xs cursor-pointer transition-all active:scale-95"
          >
            <ExternalLink size={14} />
            <span>Open Surprise</span>
          </a>

          {/* Copy Direct Link Button */}
          <button
            type="button"
            onClick={copyUrl}
            className="flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-yellow-400 hover:bg-yellow-500 text-zinc-950 font-bold text-xs cursor-pointer transition-all active:scale-95"
          >
            <Send size={14} />
            <span>{copied ? 'Copied! ✅' : 'Copy URL'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
