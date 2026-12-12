import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function pixelIcon(path: string) {
  return function PixelIcon({ size = 16, ...props }: IconProps) {
    return (
      <svg viewBox="0 0 16 16" width={size} height={size} fill="currentColor" shapeRendering="crispEdges" {...props}>
        <path d={path} />
      </svg>
    );
  };
}

export const ArrowDown = pixelIcon("M7 1h2v10h2V9h2V7h2v2h-2v2h-2v2H9v2H7v-2H5v-2H3V9H1V7h2v2h2v2h2z");
export const ArrowUpRight = pixelIcon("M4 2h10v10h-2V6h-2V4H4zM10 6h2v2h-2zM8 8h2v2H8zM6 10h2v2H6zM4 12h2v2H4zM2 14h2v2H2zM10 4h2v2h-2zM8 6h2v2H8zM6 8h2v2H6zM4 10h2v2H4zM2 12h2v2H2z");
export const Download = pixelIcon("M7 1h2v6h2V5h2v2h-2v2H9v2H7V9H5V7H3V5h2v2h2zM1 11h2v2h10v-2h2v4H1z");
export const Menu = pixelIcon("M1 2h14v2H1zM1 7h14v2H1zM1 12h14v2H1z");
export const X = pixelIcon("M2 2h2v2H2zM4 4h2v2H4zM6 6h4v4H6zM10 10h2v2h-2zM12 12h2v2h-2zM12 2h2v2h-2zM10 4h2v2h-2zM4 10h2v2H4zM2 12h2v2H2z");
export const ChevronDown = pixelIcon("M2 5h2v2H2zM4 7h2v2H4zM6 9h4v2H6zM10 7h2v2h-2zM12 5h2v2h-2z");
export const ChevronLeft = pixelIcon("M9 2h2v2H9zM7 4h2v2H7zM5 6h2v4H5zM7 10h2v2H7zM9 12h2v2H9z");
export const ChevronRight = pixelIcon("M5 2h2v2H5zM7 4h2v2H7zM9 6h2v4H9zM7 10h2v2H7zM5 12h2v2H5z");
export const Maximize2 = pixelIcon("M8 1h7v7h-2V3H8zM1 8h2v5h5v2H1zM9 5h2v2H9zM5 9h2v2H5z");
