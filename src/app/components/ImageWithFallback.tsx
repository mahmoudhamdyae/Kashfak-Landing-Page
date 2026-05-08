import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

export function ImageWithFallback({ src, alt, className = '', ...props }: ImageWithFallbackProps) {
  const [error, setError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-[#008080]/20 to-[#10B981]/20 ${className}`}>
        <div className="text-center p-8">
          <ImageIcon className="w-16 h-16 mx-auto mb-4 text-[#008080]/50" />
          <p className="text-sm text-muted-foreground">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {!loaded && (
        <div className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#008080]/10 to-[#10B981]/10 ${className}`}>
          <div className="animate-pulse">
            <ImageIcon className="w-12 h-12 text-[#008080]/30" />
          </div>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        onError={() => setError(true)}
        onLoad={() => setLoaded(true)}
        className={`${className} ${!loaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        {...props}
      />
    </div>
  );
}
