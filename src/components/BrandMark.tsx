import conqdevLogo from '../../assets/conqdev_logo.png';

interface BrandMarkProps {
  tone: 'ink' | 'light';
  className?: string;
  decorative?: boolean;
}

export function BrandMark({
  tone,
  className = 'h-5',
  decorative = true,
}: BrandMarkProps) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden select-none ${className}`}
      style={{ aspectRatio: '493 / 382' }}
      aria-hidden={decorative ? true : undefined}
    >
      <img
        src={conqdevLogo}
        alt={decorative ? '' : 'ConqDev logo'}
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none max-w-none"
        style={{
          position: 'absolute',
          width: '207.71%',
          height: '268.06%',
          left: '-54.16%',
          top: '-77.23%',
          filter:
            tone === 'ink' ? 'url(#conq-mark-ink)' : 'url(#conq-mark-light)',
        }}
      />
    </span>
  );
}
