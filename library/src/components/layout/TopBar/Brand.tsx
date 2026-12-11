import { Box, Divider } from '@mui/material';
import { ReactNode, useLayoutEffect, useRef, useState } from 'react';

interface BrandProps {
  logo: string;
  alt: string;
  subtitle?: ReactNode;
}

export default function Brand(props: BrandProps): JSX.Element {
  const { logo, alt, subtitle } = props;

  const blockRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [stacked, setStacked] = useState(false);
  const hasSubtitle = !!subtitle;

  useLayoutEffect(() => {
    const block = blockRef.current;
    const image = logoRef.current;
    const text = textRef.current;
    if (!hasSubtitle || !block || !image || !text) {
      setStacked(false);
      return;
    }

    const measure = () => {
      const isStacked = block.classList.contains('stacked');
      block.classList.remove('stacked');
      const gap = parseFloat(getComputedStyle(block).columnGap) || 0;
      const required = image.offsetWidth + gap * 2 + 1 + text.scrollWidth;
      const fits = required <= block.clientWidth;
      block.classList.toggle('stacked', isStacked);
      setStacked(!fits);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(block);
    observer.observe(image);
    observer.observe(text);

    return () => observer.disconnect();
  }, [hasSubtitle]);

  return (
    <Box ref={blockRef} className={`brand-block${stacked ? ' stacked' : ''}`}>
      <img ref={logoRef} className='brand' src={logo} alt={alt} />
      {subtitle && (
        <>
          <Divider className='subtitle-divider' orientation='vertical' />
          <span ref={textRef} className='subtitle'>
            {subtitle}
          </span>
        </>
      )}
    </Box>
  );
}
