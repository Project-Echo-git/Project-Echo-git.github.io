import useBaseUrl from '@docusaurus/useBaseUrl';
import React, {type CSSProperties, type ReactNode} from 'react';
import images from '../generated/images.json';

type Entry = {width: number; height: number; widths: number[]};
const manifest = images as Record<string, Entry>;

export function pictureRatio(name: string): number {
  const {width, height} = manifest[name];
  return width / height;
}

type Props = {
  /** Path inside media/, for example "robots/echo-1.jpg" */
  name: string;
  alt: string;
  /** How wide the picture is shown, so the browser can pick the smallest file that fits */
  sizes: string;
  className?: string;
  style?: CSSProperties;
  /** Load at once instead of when scrolled near. Only for the picture at the top of the page. */
  eager?: boolean;
  /** Another picture to use on phones */
  phoneName?: string;
};

export default function Picture({name, alt, sizes, className, style, eager, phoneName}: Props): ReactNode {
  const base = useBaseUrl('/img/gen/');
  const srcSet = (key: string) =>
    manifest[key].widths.map((w) => `${base}${key}-${w}.webp ${w}w`).join(', ');
  const {width, height, widths} = manifest[name];

  const image = (
    <img
      src={`${base}${name}-${widths[widths.length - 1]}.webp`}
      srcSet={srcSet(name)}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      className={className}
      style={style}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding={eager ? 'sync' : 'async'}
    />
  );
  if (!phoneName) return image;
  return (
    <picture>
      <source
        media="(max-width: 599px)"
        srcSet={srcSet(phoneName)}
        sizes="100vw"
        width={manifest[phoneName].width}
        height={manifest[phoneName].height}
      />
      {image}
    </picture>
  );
}
