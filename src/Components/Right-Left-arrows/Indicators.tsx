import React from "react";

interface IndicatorProps {
  className?: string;
}

export const LeftIndicator: React.FC<IndicatorProps> = ({ className }) => {
  return (
    <svg
      width="144"
      height="109"
      viewBox="0 0 144 109"
      fill="none"
      className={className}
    >
      <path
        d="M118.888 107.201L97.2637 78.7446"
        stroke="url(#paint0_linear_245_3115)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M22.9722 4.14373C22.9722 4.14373 79.2394 11.9508 99.7757 37.3888C117.679 59.5658 118.716 107.889 118.716 107.889"
        stroke="url(#paint1_linear_245_3115)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="paint0_linear_245_3115"
          x1="109.522"
          y1="91.5906"
          x2="106.627"
          y2="94.353"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#16D945" stopOpacity="0" />
          <stop offset="1" stopColor="#15BDD3" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_245_3115"
          x1="83.126"
          y1="21.5447"
          x2="59.8173"
          y2="86.8754"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#16D945" stopOpacity="0" />
          <stop offset="1" stopColor="#15BDD3" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const RightIndicator: React.FC<IndicatorProps> = ({ className }) => {
  return (
    <svg
      width="106"
      height="143"
      viewBox="0 0 106 143"
      fill="none"
      className={className}
    >
      <path
        d="M65.7468 140.205L56.5391 105.664"
        stroke="url(#paint0_linear_245_3116)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M43.1937 1.19405C43.1937 1.19405 14.8598 50.4623 22.3515 82.2932C28.8828 110.044 66.3972 140.49 66.3972 140.49"
        stroke="url(#paint1_linear_245_3116)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="paint0_linear_245_3116"
          x1="59.1649"
          y1="123.231"
          x2="63.1211"
          y2="122.639"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#16D945" stopOpacity="0" />
          <stop offset="1" stopColor="#15BDD3" />
        </linearGradient>
        <linearGradient
          id="paint1_linear_245_3116"
          x1="20.051"
          y1="59.4169"
          x2="85.9174"
          y2="81.0463"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#16D945" stopOpacity="0" />
          <stop offset="1" stopColor="#15BDD3" />
        </linearGradient>
      </defs>
    </svg>
  );
};
