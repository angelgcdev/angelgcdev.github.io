export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface ProjectImagePreviewProps extends ProjectScreenshot {
  active?: boolean;
  screenshots?: readonly ProjectScreenshot[];
  index?: number;
}

export interface ProjectGalleryControlsProps {
  current: number;
  total: number;
  previous: () => void;
  next: () => void;
  disabled?: boolean;
}

export interface Project {
  title: string;
  description: string;
  technologies: readonly string[];
  company?: string;
  link?: string;
  linkLabel?: string;
  image?: string;
  screenshots?: readonly ProjectScreenshot[];
  notes?: readonly string[];
  contribution?: {
    challenge: string;
    work: string;
    outcome: string;
  };
}
