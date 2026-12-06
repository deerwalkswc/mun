import type { SVGProps } from "react";

export default function InstaIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            width="16"
            height="16"
            viewBox="0 0 15 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            <rect
                x="1.5"
                y="1"
                width="12"
                height="12"
                rx="3.5"
                stroke="white"
                strokeWidth="1.5"
            />
            <circle
                cx="7.5"
                cy="7"
                r="2.75"
                stroke="white"
                strokeWidth="1.5"
            />
            <circle cx="11.2" cy="3.8" r="0.85" fill="white" />
        </svg>
    );
}
