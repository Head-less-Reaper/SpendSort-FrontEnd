import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils.js';

// Adapted from the 21st.dev "Interactive Hover Button" by @dillionverma. The styles are the
// .ihb rules in index.css, because the landing page resets Tailwind utilities.
// `as` renders a link instead (as={Link} or as="a"); `icon` replaces the arrow shown on hover.
export const InteractiveHoverButton = ({ as: Tag = 'button', text, tone, size, icon: Icon = ArrowRight, className, ...props }) => (
  <Tag className={cn('ihb', tone && `ihb-${tone}`, size && `ihb-${size}`, className)} {...props}>
    <span className="ihb-label">{text}</span>
    <span className="ihb-dot" aria-hidden="true" />
    <span className="ihb-hover" aria-hidden="true">
      <span className="ihb-text">{text}</span>
      <Icon size={16} />
    </span>
  </Tag>
);
