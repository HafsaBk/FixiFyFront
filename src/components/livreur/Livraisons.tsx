import svgPaths from "./../../pages/public/import/svg-0eoghma0pk";
import imgImg from "./../../../public/images/logo_fixify.png";

function Div() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-14 left-0 top-0 w-[173.516px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Bold',_sans-serif] font-bold h-8 leading-[0] left-0 text-[24px] text-gray-900 text-left top-0 w-[169px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[32px]">Mes Livraisons</p>
      </div>
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-0 text-[14px] text-gray-500 text-left top-9 w-[174px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Gérez vos livraisons actives</p>
      </div>
    </div>
  );
}

function Div1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-9 left-[913.19px] top-2.5 w-[302.812px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-0 text-[14px] text-gray-500 text-left top-2 w-32"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">12 livraisons actives</p>
      </div>
    </div>
  );
}

function Div2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-14 left-0 top-0 w-[1216px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div />
      <Div1 />
    </div>
  );
}

function Div3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-14 left-8 top-8 w-[1216px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div2 />
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 size-4" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1236)">
            <path
              d={svgPaths.p1d73a600}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1236">
            <path d="M0 0H16V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-3 overflow-clip p-0 size-4 top-4"
      data-name="Frame"
    >
      <Frame />
    </div>
  );
}

function Input() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[50px] left-0 rounded-lg top-0 w-[819.188px]"
      data-name="input"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-300 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div
        className="absolute flex flex-col font-['Roboto:Regular',_sans-serif] font-normal h-[50px] justify-center leading-[0] left-10 text-[#adaebc] text-[16px] text-left top-[25px] translate-y-[-50%] w-[820px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[24px]">
          Rechercher par numéro de commande ou nom du client...
        </p>
      </div>
    </div>
  );
}

function Div4() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[50px] left-0 top-0 w-[819.188px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame1 />
      <Input />
    </div>
  );
}

function Div5() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[50px] left-0 top-0 w-[819.188px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div4 />
    </div>
  );
}

function Button() {
  return (
    <div
      className="absolute bg-blue-500 h-9 left-0 rounded-lg top-0 w-[62.516px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[34px] text-[#ffffff] text-[14px] text-center top-2.5 translate-x-[-50%] w-9"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Tous</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div
      className="absolute bg-gray-100 h-9 left-[70.52px] rounded-lg top-0 w-[95.516px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[50.5px] text-[14px] text-center text-gray-700 top-2.5 translate-x-[-50%] w-[69px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">En attente</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div
      className="absolute bg-gray-100 h-9 left-[174.03px] rounded-lg top-0 w-[86.375px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[46px] text-[14px] text-center text-gray-700 top-2.5 translate-x-[-50%] w-[60px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">En cours</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div
      className="absolute bg-gray-100 h-9 left-[268.41px] rounded-lg top-0 w-[62.406px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[34px] text-[14px] text-center text-gray-700 top-2.5 translate-x-[-50%] w-9"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Livré</p>
      </div>
    </div>
  );
}

function Div6() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-9 left-[835.19px] top-[7px] w-[330.812px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
    </div>
  );
}

function Div7() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[50px] left-[25px] top-[25px] w-[1166px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div5 />
      <Div6 />
    </div>
  );
}

function Div8() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[100px] left-0 rounded-lg top-0 w-[1216px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div7 />
    </div>
  );
}

function Div9() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[100px] left-8 top-[120px] w-[1216px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div8 />
    </div>
  );
}

function Div10() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-12 left-0 top-0 w-[135.188px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:SemiBold',_sans-serif] font-semibold h-7 leading-[0] left-0 text-[18px] text-gray-900 text-left top-0 w-[136px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[28px]">#CMD-2024-001</p>
      </div>
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-0 text-[14px] text-gray-500 text-left top-7 w-[129px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Commande urgente</p>
      </div>
    </div>
  );
}

function Span() {
  return (
    <div
      className="absolute bg-yellow-100 h-6 left-[260.89px] rounded-[9999px] top-0 w-[78.438px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-3 text-[12px] text-left text-yellow-800 top-[5px] w-[60px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">En attente</p>
      </div>
    </div>
  );
}

function Div11() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-12 left-[25px] top-[25px] w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div10 />
      <Span />
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-4 relative shrink-0 w-3.5" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1224)">
            <path
              d={svgPaths.p2def7700}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1224">
            <path d="M0 0H14V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[3px] w-3.5"
      data-name="Frame"
    >
      <Frame2 />
    </div>
  );
}

function Div12() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-0 top-0 w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame3 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0.5 w-[88px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Sophie Martin</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="h-4 relative shrink-0 w-3" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1230)">
            <path
              d={svgPaths.p30aca800}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1230">
            <path d="M0 0H12V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[5px] w-3"
      data-name="Frame"
    >
      <Frame4 />
    </div>
  );
}

function Div13() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-10 left-0 top-9 w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame5 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-10 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0 w-[108px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">15 Rue de la Paix 75001 Paris</p>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="relative shrink-0 size-4" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1233)">
            <path
              d={svgPaths.p803d900}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1233">
            <path d="M0 0H16V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame7() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 overflow-clip p-0 size-4 top-[3px]"
      data-name="Frame"
    >
      <Frame6 />
    </div>
  );
}

function Div14() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-0 top-[88px] w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame7 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0.5 w-[81px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Créé il y a 2h</p>
      </div>
    </div>
  );
}

function Div15() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-28 left-[25px] top-[89px] w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div12 />
      <Div13 />
      <Div14 />
    </div>
  );
}

function Button4() {
  return (
    <div
      className="absolute bg-blue-500 h-9 left-[25px] rounded-lg top-[217px] w-[339.328px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[172.34px] text-[#ffffff] text-[14px] text-center top-2.5 translate-x-[-50%] w-[140px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Mettre à jour le statut</p>
      </div>
    </div>
  );
}

function Div16() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[278px] left-0 rounded-lg top-0 w-[389.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div11 />
      <Div15 />
      <Button4 />
    </div>
  );
}

function Div17() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-12 left-0 top-0 w-[135.188px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:SemiBold',_sans-serif] font-semibold h-7 leading-[0] left-0 text-[18px] text-gray-900 text-left top-0 w-[136px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[28px]">#CMD-2024-002</p>
      </div>
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-0 text-[14px] text-gray-500 text-left top-7 w-[121px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Livraison standard</p>
      </div>
    </div>
  );
}

function Span1() {
  return (
    <div
      className="absolute bg-blue-100 h-6 left-[268.72px] rounded-[9999px] top-0 w-[70.609px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-3 text-[12px] text-blue-800 text-left top-[5px] w-[52px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">En cours</p>
      </div>
    </div>
  );
}

function Div18() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-12 left-[25px] top-[25px] w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div17 />
      <Span1 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="h-4 relative shrink-0 w-3.5" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1224)">
            <path
              d={svgPaths.p2def7700}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1224">
            <path d="M0 0H14V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[3px] w-3.5"
      data-name="Frame"
    >
      <Frame8 />
    </div>
  );
}

function Div19() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-0 top-0 w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame9 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0.5 w-20"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Jean Dupont</p>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="h-4 relative shrink-0 w-3" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1230)">
            <path
              d={svgPaths.p30aca800}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1230">
            <path d="M0 0H12V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame11() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[5px] w-3"
      data-name="Frame"
    >
      <Frame10 />
    </div>
  );
}

function Div20() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-10 left-0 top-9 w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame11 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-10 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0 w-[200px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">
          42 Avenue des Champs-Élysées 75008 Paris
        </p>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="relative shrink-0 size-4" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1233)">
            <path
              d={svgPaths.p803d900}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1233">
            <path d="M0 0H16V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame13() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 overflow-clip p-0 size-4 top-[3px]"
      data-name="Frame"
    >
      <Frame12 />
    </div>
  );
}

function Div21() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-0 top-[88px] w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame13 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0.5 w-[143px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">En cours depuis 45min</p>
      </div>
    </div>
  );
}

function Div22() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-28 left-[25px] top-[89px] w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div19 />
      <Div20 />
      <Div21 />
    </div>
  );
}

function Button5() {
  return (
    <div
      className="absolute bg-blue-500 h-9 left-[25px] rounded-lg top-[217px] w-[339.328px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[172.34px] text-[#ffffff] text-[14px] text-center top-2.5 translate-x-[-50%] w-[140px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Mettre à jour le statut</p>
      </div>
    </div>
  );
}

function Div23() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[278px] left-[413.33px] rounded-lg top-0 w-[389.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div18 />
      <Div22 />
      <Button5 />
    </div>
  );
}

function Div24() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-12 left-0 top-0 w-[135.188px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:SemiBold',_sans-serif] font-semibold h-7 leading-[0] left-0 text-[18px] text-gray-900 text-left top-0 w-[136px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[28px]">#CMD-2024-003</p>
      </div>
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-0 text-[14px] text-gray-500 text-left top-7 w-[115px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Livraison express</p>
      </div>
    </div>
  );
}

function Span2() {
  return (
    <div
      className="absolute bg-green-100 h-6 left-[289.28px] rounded-[9999px] top-0 w-[50.063px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-3 text-[12px] text-green-800 text-left top-[5px] w-8"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Livré</p>
      </div>
    </div>
  );
}

function Div25() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-12 left-[25px] top-[25px] w-[339.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div24 />
      <Span2 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="h-4 relative shrink-0 w-3.5" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1224)">
            <path
              d={svgPaths.p2def7700}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1224">
            <path d="M0 0H14V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame15() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[3px] w-3.5"
      data-name="Frame"
    >
      <Frame14 />
    </div>
  );
}

function Div26() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-0 top-0 w-[339.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame15 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0.5 w-[83px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Marie Dubois</p>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="h-4 relative shrink-0 w-3" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1230)">
            <path
              d={svgPaths.p30aca800}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1230">
            <path d="M0 0H12V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame17() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[5px] w-3"
      data-name="Frame"
    >
      <Frame16 />
    </div>
  );
}

function Div27() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-10 left-0 top-9 w-[339.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame17 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-10 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0 w-[110px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">8 Place Vendôme 75001 Paris</p>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="h-4 relative shrink-0 w-3.5" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1227)">
            <path
              d={svgPaths.p921bd00}
              fill="var(--fill-0, #22C55E)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1227">
            <path d="M0 0H14V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame19() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[3px] w-3.5"
      data-name="Frame"
    >
      <Frame18 />
    </div>
  );
}

function Div28() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-0 top-[88px] w-[339.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame19 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0.5 w-[106px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Livré il y a 30min</p>
      </div>
    </div>
  );
}

function Div29() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-28 left-[25px] top-[89px] w-[339.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div26 />
      <Div27 />
      <Div28 />
    </div>
  );
}

function Button6() {
  return (
    <div
      className="absolute bg-gray-100 h-9 left-[25px] rounded-lg top-[217px] w-[339.344px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[172.17px] text-[14px] text-center text-gray-600 top-2.5 translate-x-[-50%] w-[121px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Livraison terminée</p>
      </div>
    </div>
  );
}

function Div30() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[278px] left-[826.66px] rounded-lg top-0 w-[389.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div25 />
      <Div29 />
      <Button6 />
    </div>
  );
}

function Div31() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-12 left-0 top-0 w-[135.188px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:SemiBold',_sans-serif] font-semibold h-7 leading-[0] left-0 text-[18px] text-gray-900 text-left top-0 w-[136px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[28px]">#CMD-2024-004</p>
      </div>
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-0 text-[14px] text-gray-500 text-left top-7 w-[106px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Livraison fragile</p>
      </div>
    </div>
  );
}

function Span3() {
  return (
    <div
      className="absolute bg-yellow-100 h-6 left-[260.89px] rounded-[9999px] top-0 w-[78.438px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-3 text-[12px] text-left text-yellow-800 top-[5px] w-[60px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">En attente</p>
      </div>
    </div>
  );
}

function Div32() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-12 left-[25px] top-[25px] w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div31 />
      <Span3 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="h-4 relative shrink-0 w-3.5" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1224)">
            <path
              d={svgPaths.p2def7700}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1224">
            <path d="M0 0H14V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame21() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[3px] w-3.5"
      data-name="Frame"
    >
      <Frame20 />
    </div>
  );
}

function Div33() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-0 top-0 w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame21 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0.5 w-[89px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Pierre Moreau</p>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="h-4 relative shrink-0 w-3" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1230)">
            <path
              d={svgPaths.p30aca800}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1230">
            <path d="M0 0H12V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame23() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[5px] w-3"
      data-name="Frame"
    >
      <Frame22 />
    </div>
  );
}

function Div34() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-10 left-0 top-9 w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame23 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-10 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0 w-[212px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">
          25 Rue du Faubourg Saint-Honoré 75008 Paris
        </p>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="relative shrink-0 size-4" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1233)">
            <path
              d={svgPaths.p803d900}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1233">
            <path d="M0 0H16V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame25() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 overflow-clip p-0 size-4 top-[3px]"
      data-name="Frame"
    >
      <Frame24 />
    </div>
  );
}

function Div35() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-0 top-[88px] w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame25 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0.5 w-[81px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Créé il y a 1h</p>
      </div>
    </div>
  );
}

function Div36() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-28 left-[25px] top-[89px] w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div33 />
      <Div34 />
      <Div35 />
    </div>
  );
}

function Button7() {
  return (
    <div
      className="absolute bg-blue-500 h-9 left-[25px] rounded-lg top-[217px] w-[339.328px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[172.34px] text-[#ffffff] text-[14px] text-center top-2.5 translate-x-[-50%] w-[140px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Mettre à jour le statut</p>
      </div>
    </div>
  );
}

function Div37() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[278px] left-0 rounded-lg top-[302px] w-[389.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div32 />
      <Div36 />
      <Button7 />
    </div>
  );
}

function Div38() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-12 left-0 top-0 w-[135.188px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:SemiBold',_sans-serif] font-semibold h-7 leading-[0] left-0 text-[18px] text-gray-900 text-left top-0 w-[136px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[28px]">#CMD-2024-005</p>
      </div>
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-0 text-[14px] text-gray-500 text-left top-7 w-[121px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Livraison standard</p>
      </div>
    </div>
  );
}

function Span4() {
  return (
    <div
      className="absolute bg-blue-100 h-6 left-[268.72px] rounded-[9999px] top-0 w-[70.609px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-3 text-[12px] text-blue-800 text-left top-[5px] w-[52px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">En cours</p>
      </div>
    </div>
  );
}

function Div39() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-12 left-[25px] top-[25px] w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div38 />
      <Span4 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="h-4 relative shrink-0 w-3.5" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1224)">
            <path
              d={svgPaths.p2def7700}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1224">
            <path d="M0 0H14V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame27() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[3px] w-3.5"
      data-name="Frame"
    >
      <Frame26 />
    </div>
  );
}

function Div40() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-0 top-0 w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame27 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0.5 w-[102px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Claire Rousseau</p>
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="h-4 relative shrink-0 w-3" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1230)">
            <path
              d={svgPaths.p30aca800}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1230">
            <path d="M0 0H12V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame29() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[5px] w-3"
      data-name="Frame"
    >
      <Frame28 />
    </div>
  );
}

function Div41() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-10 left-0 top-9 w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame29 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-10 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0 w-44"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">
          10 Boulevard Saint-Germain 75005 Paris
        </p>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="relative shrink-0 size-4" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1233)">
            <path
              d={svgPaths.p803d900}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1233">
            <path d="M0 0H16V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame31() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 overflow-clip p-0 size-4 top-[3px]"
      data-name="Frame"
    >
      <Frame30 />
    </div>
  );
}

function Div42() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-0 top-[88px] w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame31 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0.5 w-[143px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">En cours depuis 20min</p>
      </div>
    </div>
  );
}

function Div43() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-28 left-[25px] top-[89px] w-[339.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div40 />
      <Div41 />
      <Div42 />
    </div>
  );
}

function Button8() {
  return (
    <div
      className="absolute bg-blue-500 h-9 left-[25px] rounded-lg top-[217px] w-[339.328px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[172.34px] text-[#ffffff] text-[14px] text-center top-2.5 translate-x-[-50%] w-[140px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Mettre à jour le statut</p>
      </div>
    </div>
  );
}

function Div44() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[278px] left-[413.33px] rounded-lg top-[302px] w-[389.328px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div39 />
      <Div43 />
      <Button8 />
    </div>
  );
}

function Div45() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-12 left-0 top-0 w-[135.188px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:SemiBold',_sans-serif] font-semibold h-7 leading-[0] left-0 text-[18px] text-gray-900 text-left top-0 w-[136px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[28px]">#CMD-2024-006</p>
      </div>
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-0 text-[14px] text-gray-500 text-left top-7 w-[114px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Livraison urgente</p>
      </div>
    </div>
  );
}

function Span5() {
  return (
    <div
      className="absolute bg-yellow-100 h-6 left-[260.91px] rounded-[9999px] top-0 w-[78.438px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-3 text-[12px] text-left text-yellow-800 top-[5px] w-[60px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">En attente</p>
      </div>
    </div>
  );
}

function Div46() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-12 left-[25px] top-[25px] w-[339.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div45 />
      <Span5 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="h-4 relative shrink-0 w-3.5" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1224)">
            <path
              d={svgPaths.p2def7700}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1224">
            <path d="M0 0H14V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame33() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[3px] w-3.5"
      data-name="Frame"
    >
      <Frame32 />
    </div>
  );
}

function Div47() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-0 top-0 w-[339.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame33 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0.5 w-[105px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Thomas Bernard</p>
      </div>
    </div>
  );
}

function Frame34() {
  return (
    <div className="h-4 relative shrink-0 w-3" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1230)">
            <path
              d={svgPaths.p30aca800}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1230">
            <path d="M0 0H12V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame35() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-4 items-center justify-center left-0 overflow-clip p-0 top-[5px] w-3"
      data-name="Frame"
    >
      <Frame34 />
    </div>
  );
}

function Div48() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-10 left-0 top-9 w-[339.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame35 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-10 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0 w-[101px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">33 Rue de Rivoli 75004 Paris</p>
      </div>
    </div>
  );
}

function Frame36() {
  return (
    <div className="relative shrink-0 size-4" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1233)">
            <path
              d={svgPaths.p803d900}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1233">
            <path d="M0 0H16V16H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame37() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 overflow-clip p-0 size-4 top-[3px]"
      data-name="Frame"
    >
      <Frame36 />
    </div>
  );
}

function Div49() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-0 top-[88px] w-[339.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame37 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-8 text-[14px] text-gray-700 text-left top-0.5 w-[81px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Créé il y a 3h</p>
      </div>
    </div>
  );
}

function Div50() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-28 left-[25px] top-[89px] w-[339.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div47 />
      <Div48 />
      <Div49 />
    </div>
  );
}

function Button9() {
  return (
    <div
      className="absolute bg-blue-500 h-9 left-[25px] rounded-lg top-[217px] w-[339.344px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[172.34px] text-[#ffffff] text-[14px] text-center top-2.5 translate-x-[-50%] w-[140px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Mettre à jour le statut</p>
      </div>
    </div>
  );
}

function Div51() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[278px] left-[826.66px] rounded-lg top-[302px] w-[389.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div46 />
      <Div50 />
      <Button9 />
    </div>
  );
}

function Div52() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[580px] left-8 top-[244px] w-[1216px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div16 />
      <Div23 />
      <Div30 />
      <Div37 />
      <Div44 />
      <Div51 />
    </div>
  );
}

function Button10() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[50px] left-[490.44px] rounded-lg top-0 w-[235.109px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-300 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-6 leading-[0] left-[120.5px] text-[16px] text-center text-gray-700 top-[15px] translate-x-[-50%] w-[191px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Charger plus de livraisons</p>
      </div>
    </div>
  );
}

function Div53() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[50px] left-8 top-[856px] w-[1216px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Button10 />
    </div>
  );
}

function Main() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[938px] left-20 top-[65px] w-[1280px]"
      data-name="main"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div3 />
      <Div9 />
      <Div52 />
      <Div53 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="h-6 relative shrink-0 w-[30px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 30 24"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1221)">
            <path
              d={svgPaths.p3d856570}
              fill="var(--fill-0, #3B82F6)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1221">
            <path d="M0 0H30V24H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame39() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-6 items-center justify-center left-0 overflow-clip p-0 top-[3px] w-[30px]"
      data-name="Frame"
    >
      <Frame38 />
    </div>
  );
}

function Div54() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-8 left-0 top-0 w-[30px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame39 />
    </div>
  );
}

function Div55() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-7 left-[46px] top-0.5 w-[103.219px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:SemiBold',_sans-serif] font-semibold h-7 leading-[0] left-0 text-[20px] text-gray-900 text-left top-0 w-[104px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[28px]">DeliveryPro</p>
      </div>
    </div>
  );
}

function Div56() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-8 left-0 top-4 w-[149.219px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div54 />
      <Div55 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="h-[18px] relative shrink-0 w-[15.75px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 18"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1218)">
            <path
              d={svgPaths.p1541a3f1}
              fill="var(--fill-0, #6B7280)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1218">
            <path d="M0 0H15.75V18H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame41() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-[18px] items-center justify-center left-2 overflow-clip p-0 top-[12.25px] w-[15.75px]"
      data-name="Frame"
    >
      <Frame40 />
    </div>
  );
}

function Button11() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-11 left-0 top-0 w-[31.75px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame41 />
    </div>
  );
}

function Img() {
  return (
    <div
      className="absolute bg-center bg-cover bg-no-repeat left-0 rounded-[9999px] size-8 top-0"
      data-name="img"
      style={{ backgroundImage: `url('${imgImg}')` }}
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
    </div>
  );
}

function Div57() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-8 left-[47.75px] top-1.5 w-[122.922px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Img />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-11 text-[14px] text-gray-700 text-left top-1.5 w-[79px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Marc Dubois</p>
      </div>
    </div>
  );
}

function Div58() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-11 left-[1045.33px] top-2.5 w-[170.672px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Button11 />
      <Div57 />
    </div>
  );
}

function Div59() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-16 left-8 top-0 w-[1216px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div56 />
      <Div58 />
    </div>
  );
}

function Div60() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-16 left-20 top-0 w-[1280px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div59 />
    </div>
  );
}

function Header() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[65px] left-0 top-0 w-[1440px]"
      data-name="header"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0px_0px_1px] border-gray-200 border-solid inset-0 pointer-events-none shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div60 />
    </div>
  );
}

function Body() {
  return (
    <div
      className="bg-gray-50 h-[1003px] relative shrink-0 w-[1440px]"
      data-name="body"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Main />
      <Header />
    </div>
  );
}

export default function Livraisons() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-lg size-full"
      data-name="Livraisons"
    >
      <div className="box-border content-stretch flex flex-col items-start justify-start overflow-clip p-0 relative size-full">
        <Body />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-2 border-[#ced4da] border-solid inset-0 pointer-events-none rounded-lg"
      />
    </div>
  );
}