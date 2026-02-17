"use client";

import Script from "next/script";

interface TallyEmbedProps {
  formId: string; // The ID from your Tally URL (e.g., "w7Xk1j")
}

export function TallyEmbed({ formId }: TallyEmbedProps) {
  return (
    <div className="w-full">
      {/* Tally Embed Container */}
      <iframe
        data-tally-src={`https://tally.so/embed/KY6pkV?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`}
        loading="lazy"
        width="100%"
        height="200"
        frameBorder="0"
        marginHeight={0}
        marginWidth={0}
        title="Structura System Form"
        className="w-full" // Tailwind class to ensure full width
      ></iframe>

      {/* Tally Resize Script (Required for dynamic height) */}
      <Script
        id="tally-js"
        src="https://tally.so/widgets/embed.js"
        onLoad={() => {
          // @ts-ignore
          if (typeof Tally !== "undefined") {
            // @ts-ignore
            Tally.loadEmbeds();
          }
        }}
      />
    </div>
  );
}