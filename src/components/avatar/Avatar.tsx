import * as React from 'react';
import { cn } from '../../utils/cn';
import { avatarVariants, type AvatarVariants } from './Avatar.variants';

export interface AvatarProps extends React.ComponentPropsWithoutRef<'span'>, AvatarVariants {
  /** Image URL for the avatar. */
  src?: string;
  /** Accessible alternative text and fallback source for initials. */
  alt?: string;
  /** Explicit fallback initials or node shown when image is absent or fails to load. */
  fallback?: React.ReactNode;
}

function getInitials(name?: string): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
  ({ className, size, src, alt, fallback, ...props }, ref) => {
    const [hasError, setHasError] = React.useState(false);

    React.useEffect(() => {
      setHasError(false);
    }, [src]);

    const showImage = Boolean(src) && !hasError;

    return (
      <span
        ref={ref}
        className={cn(avatarVariants({ size }), className)}
        role={!showImage && alt ? 'img' : undefined}
        aria-label={!showImage && alt ? alt : undefined}
        {...props}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt ?? ''}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-hidden="true">{fallback ?? getInitials(alt)}</span>
        )}
      </span>
    );
  }
);

Avatar.displayName = 'Avatar';
