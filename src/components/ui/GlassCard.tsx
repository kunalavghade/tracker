import React from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import { cn } from '../../lib/utils';

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    interactive?: boolean;
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
    ({ className, children, interactive = true, ...props }, ref) => {
        return (
            <motion.div
                ref={ref}
                className={cn(
                    "glass-panel rounded-2xl p-6",
                    interactive && "hover:bg-white/[0.04] transition-colors",
                    className
                )}
                whileHover={interactive ? { y: -2, scale: 1.01 } : undefined}
                whileTap={interactive ? { scale: 0.98 } : undefined}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                {...props}
            >
                {children}
            </motion.div>
        );
    }
);

GlassCard.displayName = "GlassCard";
