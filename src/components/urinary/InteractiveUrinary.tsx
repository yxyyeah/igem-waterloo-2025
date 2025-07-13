import UreterRight from "./parts/UreterRight";
import UreterLeft from "./parts/UreterLeft";
import KidneyLeft from "./parts/KidneyLeft";
import KidneyRight from "./parts/KidneyRight";
import Bones from "./parts/Bones";
import Bladder from "./parts/Bladder";

import SvgPart from "./SvgPart";
import BladderWithEffect from "./parts/BladderWithEffect";

export default function InteractiveUrinary() {
  return (
    <svg
      viewBox="-71 -95 859 1148"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <SvgPart id="ureter_right">
        <UreterRight />
      </SvgPart>
      <SvgPart id="ureter_left">
        <UreterLeft />
      </SvgPart>
      <SvgPart id="kidney_left">
        <KidneyLeft />
      </SvgPart>
      <SvgPart id="kidney_right">
        <KidneyRight />
      </SvgPart>
      <SvgPart id="bones">
        <Bones />
      </SvgPart>
      <SvgPart
        id="bladder"
        complexEffect
        replacementContent={<BladderWithEffect />}
      >
        <Bladder />
      </SvgPart>
    </svg>
  );
}
