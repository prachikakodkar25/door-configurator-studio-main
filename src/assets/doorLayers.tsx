import React from 'react';

interface LayerProps {
    selections: Record<string, string>;
    className?: string;
}

export const LayerRenderer: React.FC<LayerProps> = ({ selections, className }) => {
    const doorType = selections['base-door'];
    const material = selections['material'];
    const knob = selections['knob'];
    const handle = selections['handle'];
    const fireRating = selections['fire-rating'];
    const accessories = selections['accessories'];
    const handing = selections['handing'];

    const isRightHand = handing === 'handing-right';

    // Colors based on material
    const getMaterialColor = () => {
        switch (material) {
            case 'mat-wood-walnut': return '#5d4037';
            case 'mat-wood-oak': return '#a1887f';
            case 'mat-metal-white': return '#f5f5f5';
            case 'mat-metal-black': return '#212121';
            case 'mat-composite-gray': return '#9e9e9e';
            default: return '#e0e0e0';
        }
    };

    const doorColor = getMaterialColor();
    const hardwareColor = material === 'mat-metal-black' ? '#e0e0e0' : '#424242';

    return (
        <svg
            viewBox="0 0 400 800"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '100%', height: '100%', filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.15))' }}
        >
            {/* 1. Frame */}
            <rect x="40" y="40" width="320" height="720" fill="none" stroke="#333" strokeWidth="8" />

            {/* 2. Door Slab Base */}
          

            <rect
                x="50"
                y="50"
                width="300"
                height="700"
                fill={doorColor}
                stroke="#000"
                strokeWidth="1"
                rx="2"
            />
              <image
                x="0"
                y="0"
                href="/images/door-and-frame.png"
                width="300"
                height="700"
                opacity="0.8"/>

            {/* 3. Glass Insert */}
            {doorType === 'door-glass' && (
                <rect x="100" y="100" width="200" height="400" fill="#e3f2fd" stroke="#90caf9" strokeWidth="2" rx="4" opacity="0.8" />
            )}

            {/* 4. Panels */}
            {doorType === 'door-paneled' && (
                <g stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none">
                    <rect x="80" y="80" width="100" height="200" rx="2" />
                    <rect x="220" y="80" width="100" height="200" rx="2" />
                    <rect x="80" y="320" width="100" height="200" rx="2" />
                    <rect x="220" y="320" width="100" height="200" rx="2" />
                    <rect x="80" y="560" width="240" height="150" rx="2" />
                </g>
            )}

            {/* 5. Hinges */}
            <g fill={hardwareColor}>
                {/* Hinge placement based on handing */}
                <rect x={isRightHand ? 345 : 45} y="100" width="10" height="40" rx="2" />
                <rect x={isRightHand ? 345 : 45} y="380" width="10" height="40" rx="2" />
                <rect x={isRightHand ? 345 : 45} y="660" width="10" height="40" rx="2" />
            </g>

            {/* 6. Handle / Pull */}
            {handle === 'handle-bar-silver' && (
                <rect
                    x={isRightHand ? 80 : 310}
                    y="300"
                    width="10"
                    height="200"
                    fill="#silver"
                    stroke="#999"
                    rx="5"
                />
            )}
            {handle === 'handle-offset-black' && (
                <path
                    d={isRightHand ? "M 80 300 L 80 500 M 80 350 L 60 350 L 60 450 L 80 450" : "M 320 300 L 320 500 M 320 350 L 340 350 L 340 450 L 320 450"}
                    stroke="#000"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                />
            )}

            {/* 7. Knob / Lever */}
            {knob === 'knob-round-chrome' && (
                <circle cx={isRightHand ? 80 : 320} cy="400" r="15" fill="#e0e0e0" stroke="#999" />
            )}
            {knob === 'knob-lever-black' && (
                <g transform={`translate(${isRightHand ? 80 : 320}, 400)`}>
                    <circle cx="0" cy="0" r="8" fill="#212121" />
                    <rect x={isRightHand ? "0" : "-40"} y="-4" width="40" height="8" rx="4" fill="#212121" />
                </g>
            )}
            {knob === 'knob-smart' && (
                <rect x={isRightHand ? 65 : 305} y="370" width="30" height="60" rx="4" fill="#212121" />
            )}

            {/* 10. Kickplate */}
            {(accessories === 'acc-kickplate-brass' || accessories === 'acc-kickplate-steel') && (
                <rect
                    x="50"
                    y="680"
                    width="300"
                    height="60"
                    fill={accessories === 'acc-kickplate-brass' ? '#ffd54f' : '#b0bec5'}
                    opacity="0.9"
                />
            )}

            {/* 11. Peephole */}
            {accessories === 'acc-peephole' && (
                <circle cx="200" cy="300" r="5" fill={hardwareColor} />
            )}

            {/* 12. Labels */}
            {fireRating !== 'fire-none' && (
                <g transform="translate(280, 70)">
                    <rect width="40" height="20" fill="#d32f2f" rx="2" />
                    <text x="20" y="14" fontSize="8" fill="white" textAnchor="middle" fontWeight="bold">FIRE</text>
                </g>
            )}

            {/* Closer */}
            {accessories === 'acc-closer' && (
                <g transform="translate(100, 55)">
                    <rect width="200" height="15" fill="#424242" rx="2" />
                    <path d="M 100 7.5 L 50 20" stroke="#424242" strokeWidth="4" />
                </g>
            )}
        </svg>
    );
};
