'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';

export interface BlazeInputProps
  extends React.ComponentPropsWithoutRef<'textarea'> {}

const BlazeInput = React.forwardRef<HTMLTextAreaElement, BlazeInputProps>(
  ({ className, ...props }, ref) => {
    const id = React.useId();
    return (
      <>
        <style>
          {`
          .blaze-container-${id} {
            position: relative;
            padding: 1px;
            border-radius: var(--radius);
          }
          
          .blaze-container-${id}::after {
            content: '';
            position: absolute;
            top: -1px;
            right: -1px;
            bottom: -1px;
            left: -1px;
            border-radius: inherit;
            background: linear-gradient(-45deg, #ffd700 0%, #ff9100 8%, #ff4500 17%, #e62c6d 25%, #b25aff 33%, hsl(var(--foreground)) 34%, hsl(var(--foreground)) 40%, hsl(var(--border)) 45%, hsl(var(--border)) 100%);
            z-index: 0;
            background-position: 0 0;
            background-size: 400% 200%;
            transition: background-position 1s 0.1s;
            animation-fill-mode: backwards;
          }
          
          .blaze-container-${id}:focus-within::after {
            transition-delay: 0s;
            background-position: 100% 100%;
          }

          .blaze-textarea-wrapper-${id} {
            position: relative;
            z-index: 10;
            background-color: hsl(var(--background));
            width: 100%;
            height: 100%;
            border-radius: calc(var(--radius) - 1px);
          }
        `}
        </style>
        <div className={`blaze-container-${id}`}>
          <div className={`blaze-textarea-wrapper-${id}`}>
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
      </>
    );
  }
);

BlazeInput.displayName = 'BlazeInput';

export { BlazeInput };
