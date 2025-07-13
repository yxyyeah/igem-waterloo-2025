export default function BladderWithEffect() {
  return (
    <>
      {/* Define the shape for clipping */}
      <defs>
        <clipPath id="bladder-clip">
          <path
            d="M297 669L354.5 678L385.5 669L437 674.5L479 709.5L486 748.5L460 816L424.5 857L369.5 881L362 934H350.5L342.5 881L292.5 861.5L253 820.5L227.5 744.5L240.5 699L297 669Z"
          />
        </clipPath>
      </defs>

      {/* Original bladder shape (for outline) */}
      <path
        id="bladder"
        d="M297 669L354.5 678L385.5 669L437 674.5L479 709.5L486 748.5L460 816L424.5 857L369.5 881L362 934H350.5L342.5 881L292.5 861.5L253 820.5L227.5 744.5L240.5 699L297 669Z"
        fill="#82ADBD"
      />

      {/* Animated water inside the bladder shape */}
        <g clipPath="url(#bladder-clip)">
        {/* Outer group to scroll horizontally */}
        <g>
            <animateTransform
                attributeName="transform"
                type="translate"
                from="0,0"
                to="-200,0"
                dur="4s"
                repeatCount="indefinite"
            />
            {/* Inner path control vertical rising */}
            <path
            d="
            M200 750
            Q225 730 250 750
            T300 750
            T350 750
            T400 750
            T450 750
            T500 750
            T550 750
            T600 750
            T650 750
            T700 750
            V950
            H200
            Z
            "
            fill="#f4d03f"
            opacity="0.8"
            >
            <animateTransform
            attributeName="transform"
            type="translate"
            from="0,190"       // start below
            to="0,0"            // rise to normal level
            dur="5s"
            begin="bladder.mouseenter"
            fill="freeze"
            />
            </path>
        </g>
        </g>

    </>
  );
}
