'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';

export interface BlazeInputProps
  extends React.ComponentPropsWithoutRef<'textarea'> {}

const BlazeInput = React.forwardRef<HTMLTextAreaElement, BlazeInputProps>(
  ({ className, ...props }, ref) => {
    return (
      <div className="blaze-container">
        <div className="blaze-textarea-wrapper">
          <Textarea
            ref={ref}
            className={cn(
              'w-full border-0 bg-transparent px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 resize-none',
              className
            )}
            rows={4}
            {...props}
          />
        </div>
      </div>
    );
  }
);

BlazeInput.displayName = 'BlazeInput';

export { BlazeInput };
