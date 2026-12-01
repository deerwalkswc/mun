//used SVG template for icon 

import type { SVGProps } from "react";

export default function CommitteeIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 64 64" fill="currentColor" {...props}>
            <ellipse cx="32" cy="22" rx="18" ry="7" />
            <path d="M14 28v8c0 4 8 7 18 7s18-3 18-7v-8c0 4-8 7-18 7s-18-3-18-7Z" />
            <path d="M14 42v8c0 4 8 7 18 7s18-3 18-7v-8c0 4-8 7-18 7s-18-3-18-7Z" />
        </svg>
    );
}