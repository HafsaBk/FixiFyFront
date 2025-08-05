import svgPaths from "../../pages/public/import/svg-1i6d22x9sj";
import imgImg from "../../../public/images/logo_fixify.png";
import imgImage28 from "../../../public/images/logo_fixify.png";

function Div() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[52px] left-[158px] top-0 w-[315.469px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Bold',_sans-serif] h-[33px] leading-[0] left-0 not-italic text-[24px] text-gray-800 text-left top-0 w-[316px]">
        <p className="block leading-[32px]">Bienvenue, Ahmed Benali</p>
      </div>
      <div className="absolute font-['Poppins:Regular',_sans-serif] h-5 leading-[0] left-0 not-italic text-[14px] text-gray-500 text-left top-8 w-[261px]">
        <p className="block leading-[20px]">
          Bon retour sur votre tableau de bord
        </p>
      </div>
    </div>
  );
}

function Div1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[52px] left-6 top-4 w-[331.469px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div />
    </div>
  );
}

function Frame() {
  return (
    <div className="h-[18px] relative shrink-0 w-[15.75px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 18"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1000)">
            <path
              d={svgPaths.p1541a3f1}
              fill="var(--fill-0, #4B5563)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1000">
            <path d="M0 0H15.75V18H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-[18px] items-center justify-center left-2 overflow-clip p-0 top-[12.25px] w-[15.75px]"
      data-name="Frame"
    >
      <Frame />
    </div>
  );
}

function Span() {
  return (
    <div
      className="absolute bg-red-500 left-[19.75px] rounded-[9999px] size-4 top-[-4px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <div className="absolute font-['Poppins:Regular',_sans-serif] h-[17px] leading-[0] left-[10.92px] not-italic text-[#ffffff] text-[12px] text-center top-[-1px] translate-x-[-50%] w-[13px]">
        <p className="block leading-[normal]">3</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-11 left-0 top-0 w-[31.75px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame1 />
      <Span />
    </div>
  );
}

function Div2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-11 left-0 top-0 w-[31.75px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Button />
    </div>
  );
}

function Img() {
  return (
    <div
      className="absolute bg-center bg-cover bg-no-repeat left-0 rounded-[9999px] size-10 top-0"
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

function Div3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-9 left-[52px] top-0.5 w-[98.594px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-5 leading-[0] left-0 not-italic text-[14px] text-gray-800 text-left top-0 w-[99px]">
        <p className="block leading-[20px]">Ahmed Benali</p>
      </div>
      <div className="absolute font-['Poppins:Regular',_sans-serif] h-[17px] leading-[0] left-0 not-italic text-[12px] text-gray-500 text-left top-5 w-[45px]">
        <p className="block leading-[16px]">Livreur</p>
      </div>
    </div>
  );
}

function Div4() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-10 left-[47.75px] top-0.5 w-[150.594px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Img />
      <Div3 />
    </div>
  );
}

function Div5() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-11 left-[961.66px] top-5 w-[198.344px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div2 />
      <Div4 />
    </div>
  );
}

function Div6() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-16 left-[-40px] top-1 w-[185px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0px_0px_1px] border-gray-200 border-solid inset-0 pointer-events-none"
      />
    </div>
  );
}

function Div7() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[84px] left-0 top-0 w-[1184px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div1 />
      <Div5 />
      <Div6 />
    </div>
  );
}

function Header() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[85px] left-[-229px] top-0 w-[1184px]"
      data-name="header"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0px_0px_1px] border-gray-200 border-solid inset-0 pointer-events-none shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div7 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-3 relative shrink-0 w-[9px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 9 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_994)">
            <path
              d={svgPaths.p25e0b80}
              fill="var(--fill-0, #16A34A)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_994">
            <path d="M0 0H9V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-0 overflow-clip p-0 top-[71.5px] w-[9px]"
      data-name="Frame"
    >
      <Frame2 />
    </div>
  );
}

function Div8() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[88px] left-0 top-0 w-[135.109px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-5 leading-[0] left-0 not-italic text-[14px] text-gray-600 text-left top-0 w-[136px]">
        <p className="block leading-[20px]">Total des livraisons</p>
      </div>
      <div className="absolute font-['Poppins:Bold',_sans-serif] h-[43px] leading-[0] left-0 not-italic text-[30px] text-gray-800 text-left top-6 w-[50px]">
        <p className="block leading-[36px]">127</p>
      </div>
      <div className="absolute font-['Poppins:Regular',_sans-serif] h-9 leading-[0] left-[13px] not-italic text-[14px] text-green-600 text-left top-[68px] w-[99px]">
        <p className="block leading-[20px]">+12% ce mois</p>
      </div>
      <Frame3 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="h-5 relative shrink-0 w-[25px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 25 20"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_997)">
            <path
              d={svgPaths.p8784000}
              fill="var(--fill-0, #3B82F6)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_997">
            <path d="M0 0H25V20H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-5 items-center justify-center left-0 p-0 top-[3.5px] w-[25px]"
      data-name="svg"
    >
      <Frame4 />
    </div>
  );
}

function I() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-7 left-[11.5px] top-2.5 w-[25px]"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg />
    </div>
  );
}

function Div9() {
  return (
    <div
      className="absolute bg-blue-100 left-[264.66px] rounded-lg size-12 top-5"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <I />
    </div>
  );
}

function Div10() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[88px] left-[25px] top-[25px] w-[312.656px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div8 />
      <Div9 />
    </div>
  );
}

function Div11() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[138px] left-[-229px] rounded-xl top-0 w-[362.656px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div10 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="relative shrink-0 size-3" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_985)">
            <path
              d={svgPaths.p1b4d6df0}
              fill="var(--fill-0, #EA580C)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_985">
            <path d="M0 0H12V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 overflow-clip p-0 size-3 top-[71.5px]"
      data-name="Frame"
    >
      <Frame5 />
    </div>
  );
}

function Div12() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[88px] left-0 top-0 w-[133.797px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-5 leading-[0] left-0 not-italic text-[14px] text-gray-600 text-left top-0 w-[134px]">
        <p className="block leading-[20px]">Livraisons en cours</p>
      </div>
      <div className="absolute font-['Poppins:Bold',_sans-serif] h-[43px] leading-[0] left-0 not-italic text-[30px] text-gray-800 text-left top-6 w-[25px]">
        <p className="block leading-[36px]">8</p>
      </div>
      <div className="absolute font-['Poppins:Regular',_sans-serif] h-9 leading-[0] left-4 not-italic text-[14px] text-left text-orange-600 top-[68px] w-[77px]">
        <p className="block leading-[20px]">En attente</p>
      </div>
      <Frame6 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="h-5 relative shrink-0 w-[17.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 20"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_991)">
            <path
              d={svgPaths.pbe31700}
              fill="var(--fill-0, #F97316)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_991">
            <path d="M0 0H17.5V20H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg1() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-5 items-center justify-center left-0 p-0 top-[3.5px] w-[17.5px]"
      data-name="svg"
    >
      <Frame7 />
    </div>
  );
}

function I1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-7 left-[15.25px] top-2.5 w-[17.5px]"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg1 />
    </div>
  );
}

function Div13() {
  return (
    <div
      className="absolute bg-orange-100 left-[264.67px] rounded-lg size-12 top-5"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <I1 />
    </div>
  );
}

function Div14() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[88px] left-[25px] top-[25px] w-[312.672px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div12 />
      <Div13 />
    </div>
  );
}

function Div15() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[138px] left-[157.66px] rounded-xl top-0 w-[362.672px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div14 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="h-3 relative shrink-0 w-[10.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 11 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_988)">
            <path
              d={svgPaths.p9ef4800}
              fill="var(--fill-0, #16A34A)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_988">
            <path d="M0 0H10.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-0 overflow-clip p-0 top-[71.5px] w-[10.5px]"
      data-name="Frame"
    >
      <Frame8 />
    </div>
  );
}

function Div16() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[88px] left-0 top-0 w-[144.453px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-5 leading-[0] left-0 not-italic text-[14px] text-gray-600 text-left top-0 w-[145px]">
        <p className="block leading-[20px]">Livraisons terminées</p>
      </div>
      <div className="absolute font-['Poppins:Bold',_sans-serif] h-[43px] leading-[0] left-0 not-italic text-[30px] text-gray-800 text-left top-6 w-[47px]">
        <p className="block leading-[36px]">119</p>
      </div>
      <div className="absolute font-['Poppins:Regular',_sans-serif] h-9 leading-[0] left-[14.5px] not-italic text-[14px] text-green-600 text-left top-[68px] w-[101px]">
        <p className="block leading-[20px]">{`Aujourd'hui: 5`}</p>
      </div>
      <Frame9 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="relative shrink-0 size-5" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_979)">
            <path
              d={svgPaths.p124e9100}
              fill="var(--fill-0, #22C55E)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_979">
            <path d="M0 0H20V20H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg2() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 p-0 size-5 top-[3.5px]"
      data-name="svg"
    >
      <Frame10 />
    </div>
  );
}

function I2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-7 left-3.5 top-2.5 w-5"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg2 />
    </div>
  );
}

function Div17() {
  return (
    <div
      className="absolute bg-green-100 left-[264.66px] rounded-lg size-12 top-5"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <I2 />
    </div>
  );
}

function Div18() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[88px] left-[25px] top-[25px] w-[312.656px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div16 />
      <Div17 />
    </div>
  );
}

function Div19() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[138px] left-[544.33px] rounded-xl top-0 w-[362.656px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div18 />
    </div>
  );
}

function Div20() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[138px] left-6 top-6 w-[1136px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div11 />
      <Div15 />
      <Div19 />
    </div>
  );
}

function Div21() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-7 left-[25px] top-[25px] w-[506px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:SemiBold',_sans-serif] h-7 leading-[0] left-0 not-italic text-[18px] text-gray-800 text-left top-0 w-44">
        <p className="block leading-[28px]">Livraisons récentes</p>
      </div>
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-5 leading-[0] left-[446.2px] not-italic text-[14px] text-blue-500 text-left top-1 w-[60px]">
        <p className="block leading-[20px]">Voir tout</p>
      </div>
    </div>
  );
}

function Div22() {
  return (
    <div
      className="absolute bg-green-500 left-3 rounded-[9999px] size-2 top-[30px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
    </div>
  );
}

function Div23() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-11 left-9 top-3 w-[375.484px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-6 leading-[0] left-0 not-italic text-[16px] text-gray-800 text-left top-0 w-[126px]">
        <p className="block leading-[24px]">#LIV-2024-001</p>
      </div>
      <div
        className="absolute font-['Poppins:Regular',_'Noto_Sans:Regular',_sans-serif] h-5 leading-[0] left-0 text-[14px] text-gray-600 text-left top-6 w-[156px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 400" }}
      >
        <p className="block leading-[20px]">Casablanca → Rabat</p>
      </div>
    </div>
  );
}

function Span1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-[427.48px] top-6 w-[66.516px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-5 leading-[0] left-0 not-italic text-[14px] text-green-600 text-left top-0 w-[67px]">
        <p className="block leading-[normal]">Terminée</p>
      </div>
    </div>
  );
}

function Div24() {
  return (
    <div
      className="absolute bg-gray-50 h-[68px] left-0 rounded-lg top-0 w-[506px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <Div22 />
      <Div23 />
      <Span1 />
    </div>
  );
}

function Div25() {
  return (
    <div
      className="absolute bg-orange-500 left-3 rounded-[9999px] size-2 top-[30px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
    </div>
  );
}

function Div26() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-11 left-9 top-3 w-[382.656px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-6 leading-[0] left-0 not-italic text-[16px] text-gray-800 text-left top-0 w-[129px]">
        <p className="block leading-[24px]">#LIV-2024-002</p>
      </div>
      <div
        className="absolute font-['Poppins:Regular',_'Noto_Sans:Regular',_sans-serif] h-5 leading-[0] left-0 text-[14px] text-gray-600 text-left top-6 w-[100px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 400" }}
      >
        <p className="block leading-[20px]">Rabat → Salé</p>
      </div>
    </div>
  );
}

function Span2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-[434.66px] top-6 w-[59.344px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-5 leading-[0] left-0 not-italic text-[14px] text-left text-orange-600 top-0 w-[60px]">
        <p className="block leading-[normal]">En cours</p>
      </div>
    </div>
  );
}

function Div27() {
  return (
    <div
      className="absolute bg-gray-50 h-[68px] left-0 rounded-lg top-[84px] w-[506px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <Div25 />
      <Div26 />
      <Span2 />
    </div>
  );
}

function Div28() {
  return (
    <div
      className="absolute bg-blue-500 left-3 rounded-[9999px] size-2 top-[30px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
    </div>
  );
}

function Div29() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-11 left-9 top-3 w-[377.734px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-6 leading-[0] left-0 not-italic text-[16px] text-gray-800 text-left top-0 w-[130px]">
        <p className="block leading-[24px]">#LIV-2024-003</p>
      </div>
      <div
        className="absolute font-['Poppins:Regular',_'Noto_Sans:Regular',_sans-serif] h-5 leading-[0] left-0 text-[14px] text-gray-600 text-left top-6 w-[104px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 400" }}
      >
        <p className="block leading-[20px]">Fès → Meknès</p>
      </div>
    </div>
  );
}

function Span3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-[429.73px] top-6 w-[64.266px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-5 leading-[0] left-0 not-italic text-[14px] text-blue-600 text-left top-0 w-[65px]">
        <p className="block leading-[normal]">Assignée</p>
      </div>
    </div>
  );
}

function Div30() {
  return (
    <div
      className="absolute bg-gray-50 h-[68px] left-0 rounded-lg top-[168px] w-[506px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <Div28 />
      <Div29 />
      <Span3 />
    </div>
  );
}

function Div31() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[236px] left-[25px] top-[77px] w-[506px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div24 />
      <Div27 />
      <Div30 />
    </div>
  );
}

function Div32() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[338px] left-0 rounded-xl top-0 w-[556px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div21 />
      <Div31 />
    </div>
  );
}

function H3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-7 left-[25px] top-[25px] w-[506px]"
      data-name="h3"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:SemiBold',_sans-serif] h-7 leading-[0] left-0 not-italic text-[18px] text-gray-800 text-left top-px w-[148px]">
        <p className="block leading-[normal]">Actions rapides</p>
      </div>
    </div>
  );
}

function Span4() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-[60.5px] top-[52px] w-[124px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-5 leading-[0] left-[62px] not-italic text-[14px] text-center text-gray-800 top-0 translate-x-[-50%] w-[124px]">
        <p className="block leading-[normal]">Historique</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div
      className="absolute bg-blue-50 h-[88px] left-0 rounded-lg top-0 w-[245px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <Span4 />
      <div
        className="absolute bg-center bg-cover bg-no-repeat left-[111px] size-6 top-5"
        data-name="image 28"
        style={{ backgroundImage: `url('${imgImage28}')` }}
      />
    </div>
  );
}

function Frame11() {
  return (
    <div className="relative shrink-0 size-5" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_976)">
            <path
              d={svgPaths.p131a8480}
              fill="var(--fill-0, #16A34A)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_976">
            <path d="M0 0H20V20H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg3() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 p-0 size-5 top-[3.5px]"
      data-name="svg"
    >
      <Frame11 />
    </div>
  );
}

function I3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-7 left-[112.5px] top-4 w-5"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg3 />
    </div>
  );
}

function Span5() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-[67.5px] top-[52px] w-[109.984px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-5 leading-[0] left-[55px] not-italic text-[14px] text-center text-gray-800 top-0 translate-x-[-50%] w-[110px]">
        <p className="block leading-[normal]">Optimiser route</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div
      className="absolute bg-green-50 h-[88px] left-[261px] rounded-lg top-0 w-[245px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <I3 />
      <Span5 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="relative shrink-0 size-5" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="Frame">
          <path d="M20 20H0V0H20V20Z" stroke="var(--stroke-0, #E5E7EB)" />
          <path
            d={svgPaths.p287b4980}
            fill="var(--fill-0, #EA580C)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Svg4() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 p-0 size-5 top-[3.5px]"
      data-name="svg"
    >
      <Frame12 />
    </div>
  );
}

function I4() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-7 left-[112.5px] top-4 w-5"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg4 />
    </div>
  );
}

function Span6() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-[75.31px] top-[52px] w-[94.375px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-5 leading-[0] left-[47.5px] not-italic text-[14px] text-center text-gray-800 top-0 translate-x-[-50%] w-[95px]">
        <p className="block leading-[normal]">Scanner colis</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div
      className="absolute bg-orange-50 h-[88px] left-0 rounded-lg top-[104px] w-[245px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <I4 />
      <Span6 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="relative shrink-0 size-5" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_973)">
            <path
              d={svgPaths.p35b0fe80}
              fill="var(--fill-0, #9333EA)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_973">
            <path d="M0 0H20V20H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg5() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 p-0 size-5 top-[3.5px]"
      data-name="svg"
    >
      <Frame13 />
    </div>
  );
}

function I5() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-7 left-[112.5px] top-4 w-5"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg5 />
    </div>
  );
}

function Span7() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-[94.47px] top-[52px] w-[56.047px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Poppins:Medium',_sans-serif] h-5 leading-[0] left-[28.5px] not-italic text-[14px] text-center text-gray-800 top-0 translate-x-[-50%] w-[57px]">
        <p className="block leading-[normal]">Support</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div
      className="absolute bg-purple-50 h-[88px] left-[261px] rounded-lg top-[104px] w-[245px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-lg"
      />
      <I5 />
      <Span7 />
    </div>
  );
}

function Div33() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-48 left-[25px] top-[77px] w-[506px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Button1 />
      <Button2 />
      <Button3 />
      <Button4 />
    </div>
  );
}

function Div34() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[338px] left-[580px] rounded-xl top-0 w-[556px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <H3 />
      <Div33 />
    </div>
  );
}

function Div35() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[338px] left-[-205px] top-[194px] w-[1136px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div32 />
      <Div34 />
    </div>
  );
}

function Main() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[556px] left-0 top-[85px] w-[1184px]"
      data-name="main"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div20 />
      <Div35 />
    </div>
  );
}

function Div36() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[641px] left-64 top-0 w-[1184px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Header />
      <Main />
    </div>
  );
}

function Body() {
  return (
    <div
      className="bg-gray-50 h-[641px] relative shrink-0 w-[1311px]"
      data-name="body"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div36 />
    </div>
  );
}

export default function Dashboard() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-lg size-full"
      data-name="dashboard"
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