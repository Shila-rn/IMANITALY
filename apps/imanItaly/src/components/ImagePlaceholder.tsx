
interface ImagePlaceholderProps {
  src: string;
  alt: string;
  className?: string;
  onError?: () => void;
}

const ImagePlaceholder = ({ src, alt, className = '', onError }: ImagePlaceholderProps) => {
  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    // اگر تصویر لود نشد، placeholder نمایش داده می‌شود
    target.src = '/placeholder.svg';
    if (onError) onError();
  };

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
    />
  );
};

export default ImagePlaceholder;

