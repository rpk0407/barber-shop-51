"use strict";

export const HexPattern = ({ opacity = 0.05, color = "#00d4ff" }) => (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="xMidYMid slice">
        <defs>
            <pattern id="hexPattern" width="60" height="104" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
                <path
                    d="M30 0L60 17.32V52L30 69.28L0 52V17.32L30 0Z"
                    fill="none"
                    stroke={color}
                    strokeWidth="0.5"
                    opacity={opacity}
                />
                <path
                    d="M30 34.64L60 52V86.6L30 104L0 86.6V52L30 34.64Z"
                    fill="none"
                    stroke={color}
                    strokeWidth="0.5"
                    opacity={opacity}
                />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hexPattern)" />
    </svg>
);
