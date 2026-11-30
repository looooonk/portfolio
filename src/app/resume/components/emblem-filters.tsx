export default function EmblemFilters() {
    return (
        <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
            <defs>
                {/* Use the white-on-black mark as an opacity mask for black ink. */}
                <filter id="asteromorph-cutout" colorInterpolationFilters="sRGB">
                    <feColorMatrix values="
                        0 0 0 0 0
                        0 0 0 0 0
                        0 0 0 0 0
                        1 0 0 0 0
                    " />
                </filter>
                {/* Both emblems use warm accent colors. Low red values isolate the dark ink. */}
                <filter id="emblem-white-ink" colorInterpolationFilters="sRGB">
                    <feColorMatrix values="
                         0 0 0 0 1
                         0 0 0 0 1
                         0 0 0 0 1
                        -4 0 0 0 2
                    " />
                    <feComposite in2="SourceGraphic" operator="atop" />
                </filter>
            </defs>
        </svg>
    );
}
