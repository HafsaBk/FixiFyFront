import svgPaths from "./../../pages/public/import/svg-m1vgmag712";
import imgImg from "../../../public/images/logo_fixify.png";

function Div() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-8 left-0 top-[3px] w-[63.063px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Bold',_sans-serif] font-bold h-8 leading-[0] left-0 text-[24px] text-blue-500 text-left top-0 w-16"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[32px]">FixiFy</p>
      </div>
    </div>
  );
}

function Span() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[38px] left-[123.75px] top-0 w-[88.891px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0px_0px_2px] border-blue-500 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-3 text-[14px] text-blue-500 text-left top-2.5 w-[70px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Historique</p>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[38px] left-[95.06px] top-0 w-[302.047px]"
      data-name="nav"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-[38px] leading-[0] left-3 text-[14px] text-gray-500 text-left top-0 w-[73px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Dashboard</p>
      </div>
      <Span />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-[38px] leading-[0] left-[256.64px] text-[14px] text-gray-500 text-left top-0 w-[39px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Profil</p>
      </div>
    </div>
  );
}

function Div1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[38px] left-0 top-[13px] w-[397.109px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div />
      <Nav />
    </div>
  );
}

function Frame() {
  return (
    <div className="h-5 relative shrink-0 w-[17.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 20"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1578)">
            <path
              d={svgPaths.p9ed0800}
              fill="var(--fill-0, #9CA3AF)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1578">
            <path d="M0 0H17.5V20H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-5 items-center justify-center left-0 overflow-clip p-0 top-[3.5px] w-[17.5px]"
      data-name="Frame"
    >
      <Frame />
    </div>
  );
}

function Button() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-7 left-0 top-0.5 w-[17.5px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame1 />
    </div>
  );
}

function Img() {
  return (
    <div
      className="absolute bg-center bg-cover bg-no-repeat left-[33.5px] rounded-[9999px] size-8 top-0"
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

function Div2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-8 left-[1150.5px] top-4 w-[65.5px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Button />
      <Img />
    </div>
  );
}

function Div3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-16 left-8 top-0 w-[1216px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div1 />
      <Div2 />
    </div>
  );
}

function Div4() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-16 left-20 top-0 w-[1280px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div3 />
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
      <Div4 />
    </div>
  );
}

function Div5() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[68px] left-0 top-0 w-[333.625px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Bold',_sans-serif] font-bold h-9 leading-[0] left-0 text-[30px] text-gray-900 text-left top-0 w-[334px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[36px]">Historique des livraisons</p>
      </div>
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-6 leading-[0] left-0 text-[16px] text-gray-600 text-left top-11 w-[332px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[24px]">
          Consultez vos livraisons passées et leur statut
        </p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-3.5 relative shrink-0 w-[12.25px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 13 14"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1572)">
            <path
              d={svgPaths.p2612a900}
              fill="var(--fill-0, white)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1572">
            <path d="M0 0H12.25V14H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3.5 items-center justify-center left-0 p-0 top-[2.75px] w-[12.25px]"
      data-name="svg"
    >
      <Frame2 />
    </div>
  );
}

function I() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-3 top-1 w-[12.25px]"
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

function Span1() {
  return (
    <div
      className="absolute bg-emerald-500 h-7 left-0 rounded-[9999px] top-0 w-[198px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <I />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[32.25px] text-[#ffffff] text-[14px] text-left top-1.5 w-[159px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">142 livraisons terminées</p>
      </div>
    </div>
  );
}

function Div6() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-7 left-[1018px] top-5 w-[198px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Span1 />
    </div>
  );
}

function Div7() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[68px] left-0 top-0 w-[1216px]"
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

function Section() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[68px] left-8 top-8 w-[1216px]"
      data-name="section"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div7 />
    </div>
  );
}

function Label() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-0 top-0 w-[378px]"
      data-name="label"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-0 text-[14px] text-gray-700 text-left top-0.5 w-[92px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Date de début</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 size-6" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="Frame">
          <path
            d={svgPaths.p347fa80}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </g>
      </svg>
    </div>
  );
}

function Svg1() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-[305px] p-0 size-6 top-2.5"
      data-name="svg"
    >
      <Frame3 />
    </div>
  );
}

function Input() {
  return (
    <div
      className="absolute bg-[#ffffff] h-11 left-0 rounded-md top-7 w-[378px]"
      data-name="input"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-300 border-solid inset-0 pointer-events-none rounded-md"
      />
      <div className="absolute font-['Inter:Regular',_sans-serif] font-normal h-6 leading-[0] left-[22px] not-italic text-[#000000] text-[18px] text-left top-3 w-[378px]">
        <p className="block leading-[24px]">mm/dd/yyyy</p>
      </div>
      <Svg1 />
    </div>
  );
}

function Div8() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[72px] left-0 top-0 w-[378px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Label />
      <Input />
    </div>
  );
}

function Label1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-0 top-0 w-[378px]"
      data-name="label"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-0 text-[14px] text-gray-700 text-left top-0.5 w-[73px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Date de fin</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 size-6" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="Frame">
          <path
            d={svgPaths.p347fa80}
            id="Vector"
            stroke="var(--stroke-0, black)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
          />
        </g>
      </svg>
    </div>
  );
}

function Svg2() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-[305px] p-0 size-6 top-2.5"
      data-name="svg"
    >
      <Frame4 />
    </div>
  );
}

function Input1() {
  return (
    <div
      className="absolute bg-[#ffffff] h-11 left-0 rounded-md top-7 w-[378px]"
      data-name="input"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-300 border-solid inset-0 pointer-events-none rounded-md"
      />
      <div className="absolute font-['Inter:Regular',_sans-serif] font-normal h-6 leading-[0] left-[22px] not-italic text-[#000000] text-[18px] text-left top-3 w-[378px]">
        <p className="block leading-[24px]">mm/dd/yyyy</p>
      </div>
      <Svg2 />
    </div>
  );
}

function Div9() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[72px] left-[394px] top-0 w-[378px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Label1 />
      <Input1 />
    </div>
  );
}

function Label2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-0 top-0 w-[378px]"
      data-name="label"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-0 text-[14px] text-gray-700 text-left top-0.5 w-[43px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Statut</p>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute left-[347px] size-[23px] top-2" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 23 23"
      >
        <g id="Frame">
          <path
            clipRule="evenodd"
            d={svgPaths.p8988c0}
            fill="var(--fill-0, black)"
            fillRule="evenodd"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Select() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[39px] left-0 rounded-md top-7 w-[378px]"
      data-name="select"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-300 border-solid inset-0 pointer-events-none rounded-md"
      />
      <div
        className="absolute flex flex-col font-['Roboto:Regular',_sans-serif] font-normal h-[39px] justify-center leading-[0] left-3 overflow-ellipsis overflow-hidden text-[#000000] text-[16px] text-left text-nowrap top-[19.5px] translate-y-[-50%] w-[114px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="[text-overflow:inherit] [text-wrap-mode:inherit]\' [white-space-collapse:inherit] block leading-[normal] overflow-inherit">
          Tous les statuts
        </p>
      </div>
      <Frame5 />
    </div>
  );
}

function Div10() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[72px] left-[788px] top-0 w-[378px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Label2 />
      <Select />
    </div>
  );
}

function Div11() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[72px] left-[25px] top-[25px] w-[1166px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div8 />
      <Div9 />
      <Div10 />
    </div>
  );
}

function Button1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[42px] left-[864.94px] rounded-md top-0 w-[118.359px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-300 border-solid inset-0 pointer-events-none rounded-md"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-6 leading-[0] left-[62px] text-[16px] text-center text-gray-700 top-[11px] translate-x-[-50%] w-[90px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Réinitialiser</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div
      className="absolute bg-blue-500 h-[42px] left-[995.3px] rounded-md top-0 w-[170.703px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-md"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-6 leading-[0] left-[88px] text-[#ffffff] text-[16px] text-center top-[11px] translate-x-[-50%] w-36"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Appliquer les filtres</p>
      </div>
    </div>
  );
}

function Div12() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[42px] left-[25px] top-[113px] w-[1166px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Button1 />
      <Button2 />
    </div>
  );
}

function Section1() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[180px] left-8 rounded-lg top-[132px] w-[1216px]"
      data-name="section"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div11 />
      <Div12 />
    </div>
  );
}

function Div13() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[61px] left-px top-px w-[1214px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-[0px_0px_1px] border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:SemiBold',_sans-serif] font-semibold h-7 leading-[0] left-6 text-[18px] text-gray-900 text-left top-4 w-[163px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[28px]">Livraisons récentes</p>
      </div>
    </div>
  );
}

function Th() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[40.5px] left-0 top-0 w-[158.266px]"
      data-name="th"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-6 text-[12px] text-gray-500 text-left top-[13px] tracking-[0.6px] w-[59px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[normal]">Numéro</p>
      </div>
    </div>
  );
}

function Th1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[40.5px] left-[158.27px] top-0 w-[136.953px]"
      data-name="th"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-6 text-[12px] text-gray-500 text-left top-[13px] tracking-[0.6px] w-[37px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[normal]">Date</p>
      </div>
    </div>
  );
}

function Th2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[40.5px] left-[295.22px] top-0 w-[171.047px]"
      data-name="th"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-6 text-[12px] text-gray-500 text-left top-[13px] tracking-[0.6px] w-[49px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[normal]">Client</p>
      </div>
    </div>
  );
}

function Th3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[40.5px] left-[466.27px] top-0 w-[350.078px]"
      data-name="th"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-6 text-[12px] text-gray-500 text-left top-[13px] tracking-[0.6px] w-[61px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[normal]">Adresse</p>
      </div>
    </div>
  );
}

function Th4() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[40.5px] left-[816.34px] top-0 w-[145.906px]"
      data-name="th"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-6 text-[12px] text-gray-500 text-left top-[13px] tracking-[0.6px] w-[53px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[normal]">Statut</p>
      </div>
    </div>
  );
}

function Th5() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[40.5px] left-[962.25px] top-0 w-[251.75px]"
      data-name="th"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-6 text-[12px] text-gray-500 text-left top-[13px] tracking-[0.6px] w-[69px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[normal]">Feedback</p>
      </div>
    </div>
  );
}

function Tr() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[40.5px] left-0 top-0 w-[1214px]"
      data-name="tr"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Th />
      <Th1 />
      <Th2 />
      <Th3 />
      <Th4 />
      <Th5 />
    </div>
  );
}

function Thead() {
  return (
    <div
      className="absolute bg-gray-50 h-[40.5px] left-0 top-0 w-[1214px]"
      data-name="thead"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Tr />
    </div>
  );
}

function Td() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-0 top-0 w-[158.266px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-6 text-[14px] text-gray-900 text-left top-[20.5px] w-[99px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">#LIV-2024-001</p>
      </div>
    </div>
  );
}

function Td1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[158.27px] top-0 w-[136.953px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-500 text-left top-[20.5px] w-20"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">15/01/2024</p>
      </div>
    </div>
  );
}

function Td2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[295.22px] top-0 w-[171.047px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-900 text-left top-[20.5px] w-[88px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Marie Dubois</p>
      </div>
    </div>
  );
}

function Td3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[466.27px] top-0 w-[350.078px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-500 text-left top-[20.5px] w-[203px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">
          123 Rue de la Paix, Paris 75001
        </p>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="h-3 relative shrink-0 w-[10.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 11 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1566)">
            <path
              d={svgPaths.p9ef4800}
              fill="var(--fill-0, white)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1566">
            <path d="M0 0H10.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg3() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-0 p-0 top-[1.5px] w-[10.5px]"
      data-name="svg"
    >
      <Frame6 />
    </div>
  );
}

function I1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-4 left-2.5 top-0.5 w-[10.5px]"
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

function Span2() {
  return (
    <div
      className="absolute bg-emerald-500 h-5 left-6 rounded-[9999px] top-[19.5px] w-[66.984px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <I1 />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-[24.5px] text-[#ffffff] text-[12px] text-left top-[3px] w-[38px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Livrée</p>
      </div>
    </div>
  );
}

function Td4() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[816.34px] top-0 w-[145.906px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Span2 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1551)">
            <path
              d={svgPaths.pbb95ef2}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1551">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame8() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-0 overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame7 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1551)">
            <path
              d={svgPaths.pbb95ef2}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1551">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-[13.5px] overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame9 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1551)">
            <path
              d={svgPaths.pbb95ef2}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1551">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame12() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-[27px] overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame11 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1551)">
            <path
              d={svgPaths.pbb95ef2}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1551">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame14() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-[40.5px] overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame13 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1551)">
            <path
              d={svgPaths.pbb95ef2}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1551">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame16() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-[54px] overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame15 />
    </div>
  );
}

function Div14() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-4 left-0 top-0 w-[67.5px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame8 />
      <Frame10 />
      <Frame12 />
      <Frame14 />
      <Frame16 />
    </div>
  );
}

function Div15() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-4 left-6 top-[20.5px] w-[203.75px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div14 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-4 leading-[0] left-[75.5px] text-[12px] text-gray-500 text-left top-0 w-[94px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[16px]">Excellent service!</p>
      </div>
    </div>
  );
}

function Td5() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[962.25px] top-0 w-[251.75px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div15 />
    </div>
  );
}

function Tr1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-0 top-0 w-[1214px]"
      data-name="tr"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Td />
      <Td1 />
      <Td2 />
      <Td3 />
      <Td4 />
      <Td5 />
    </div>
  );
}

function Td6() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-0 top-0 w-[158.266px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-6 text-[14px] text-gray-900 text-left top-[20.5px] w-[99px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">#LIV-2024-002</p>
      </div>
    </div>
  );
}

function Td7() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[158.27px] top-0 w-[136.953px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-500 text-left top-[20.5px] w-20"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">14/01/2024</p>
      </div>
    </div>
  );
}

function Td8() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[295.22px] top-0 w-[171.047px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-900 text-left top-[20.5px] w-[81px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Jean Martin</p>
      </div>
    </div>
  );
}

function Td9() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[466.27px] top-0 w-[350.078px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-500 text-left top-[20.5px] w-60"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">
          456 Avenue des Champs, Lyon 69000
        </p>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="relative shrink-0 size-3" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1545)">
            <path
              d={svgPaths.p1b4d6df0}
              fill="var(--fill-0, white)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1545">
            <path d="M0 0H12V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg4() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 p-0 size-3 top-[1.5px]"
      data-name="svg"
    >
      <Frame17 />
    </div>
  );
}

function I2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-4 left-2.5 top-0.5 w-3"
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

function Span3() {
  return (
    <div
      className="absolute bg-amber-500 h-5 left-6 rounded-[9999px] top-[19.5px] w-[82.609px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <I2 />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-[26px] text-[#ffffff] text-[12px] text-left top-[3px] w-[52px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">En cours</p>
      </div>
    </div>
  );
}

function Td10() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[816.34px] top-0 w-[145.906px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Span3 />
    </div>
  );
}

function Td11() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[962.25px] top-0 w-[251.75px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-400 text-left top-[20.5px] w-[69px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">En attente</p>
      </div>
    </div>
  );
}

function Tr2() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-0 top-[57px] w-[1214px]"
      data-name="tr"
    >
      <div
        aria-hidden="true"
        className="absolute border-[1px_0px_0px] border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Td6 />
      <Td7 />
      <Td8 />
      <Td9 />
      <Td10 />
      <Td11 />
    </div>
  );
}

function Td12() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-0 top-0 w-[158.266px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-6 text-[14px] text-gray-900 text-left top-[20.5px] w-[99px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">#LIV-2024-003</p>
      </div>
    </div>
  );
}

function Td13() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[158.27px] top-0 w-[136.953px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-500 text-left top-[20.5px] w-20"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">13/01/2024</p>
      </div>
    </div>
  );
}

function Td14() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[295.22px] top-0 w-[171.047px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-900 text-left top-[20.5px] w-[100px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Sophie Laurent</p>
      </div>
    </div>
  );
}

function Td15() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[466.27px] top-0 w-[350.078px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-500 text-left top-[20.5px] w-[271px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">
          789 Boulevard Saint-Germain, Paris 75006
        </p>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="h-3 relative shrink-0 w-[10.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 11 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1566)">
            <path
              d={svgPaths.p9ef4800}
              fill="var(--fill-0, white)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1566">
            <path d="M0 0H10.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg5() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-0 p-0 top-[1.5px] w-[10.5px]"
      data-name="svg"
    >
      <Frame18 />
    </div>
  );
}

function I3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-4 left-2.5 top-0.5 w-[10.5px]"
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

function Span4() {
  return (
    <div
      className="absolute bg-emerald-500 h-5 left-6 rounded-[9999px] top-[19.5px] w-[66.984px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <I3 />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-[24.5px] text-[#ffffff] text-[12px] text-left top-[3px] w-[38px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Livrée</p>
      </div>
    </div>
  );
}

function Td16() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[816.34px] top-0 w-[145.906px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Span4 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1551)">
            <path
              d={svgPaths.pbb95ef2}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1551">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-0 overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame19 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1551)">
            <path
              d={svgPaths.pbb95ef2}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1551">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame22() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-[13.5px] overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame21 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1551)">
            <path
              d={svgPaths.pbb95ef2}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1551">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame24() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-[27px] overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame23 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1551)">
            <path
              d={svgPaths.pbb95ef2}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1551">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame26() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-[40.5px] overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame25 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1548)">
            <path
              d={svgPaths.p3f0fe080}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1548">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame28() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-[54px] overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame27 />
    </div>
  );
}

function Div16() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-4 left-0 top-0 w-[67.5px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame20 />
      <Frame22 />
      <Frame24 />
      <Frame26 />
      <Frame28 />
    </div>
  );
}

function Div17() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-4 left-6 top-[20.5px] w-[203.75px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div16 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-4 leading-[0] left-[75.5px] text-[12px] text-gray-500 text-left top-0 w-[50px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[16px]">Très bien</p>
      </div>
    </div>
  );
}

function Td17() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[962.25px] top-0 w-[251.75px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div17 />
    </div>
  );
}

function Tr3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-0 top-[114px] w-[1214px]"
      data-name="tr"
    >
      <div
        aria-hidden="true"
        className="absolute border-[1px_0px_0px] border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Td12 />
      <Td13 />
      <Td14 />
      <Td15 />
      <Td16 />
      <Td17 />
    </div>
  );
}

function Td18() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-0 top-0 w-[158.266px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-6 text-[14px] text-gray-900 text-left top-[20.5px] w-[99px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">#LIV-2024-004</p>
      </div>
    </div>
  );
}

function Td19() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[158.27px] top-0 w-[136.953px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-500 text-left top-[20.5px] w-20"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">12/01/2024</p>
      </div>
    </div>
  );
}

function Td20() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[295.22px] top-0 w-[171.047px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-900 text-left top-[20.5px] w-[94px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Pierre Moreau</p>
      </div>
    </div>
  );
}

function Td21() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[466.27px] top-0 w-[350.078px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-500 text-left top-[20.5px] w-[196px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">321 Rue de Rivoli, Paris 75004</p>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="h-3 relative shrink-0 w-[9px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 9 12"
      >
        <g id="Frame">
          <path d="M9 12H0V0H9V12Z" stroke="var(--stroke-0, #E5E7EB)" />
          <path
            d={svgPaths.p2178b900}
            fill="var(--fill-0, white)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Svg6() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-0 p-0 top-[1.5px] w-[9px]"
      data-name="svg"
    >
      <Frame29 />
    </div>
  );
}

function I4() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-4 left-2.5 top-0.5 w-[9px]"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg6 />
    </div>
  );
}

function Span5() {
  return (
    <div
      className="absolute bg-red-500 h-5 left-6 rounded-[9999px] top-[19.5px] w-[76.813px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <I4 />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-[23px] text-[#ffffff] text-[12px] text-left top-[3px] w-[49px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Annulée</p>
      </div>
    </div>
  );
}

function Td22() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[816.34px] top-0 w-[145.906px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Span5 />
    </div>
  );
}

function Td23() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-[962.25px] top-0 w-[251.75px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-400 text-left top-[20.5px] w-[30px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">N/A</p>
      </div>
    </div>
  );
}

function Tr4() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[57px] left-0 top-[171px] w-[1214px]"
      data-name="tr"
    >
      <div
        aria-hidden="true"
        className="absolute border-[1px_0px_0px] border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Td18 />
      <Td19 />
      <Td20 />
      <Td21 />
      <Td22 />
      <Td23 />
    </div>
  );
}

function Td24() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[56.5px] left-0 top-0 w-[158.266px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-6 text-[14px] text-gray-900 text-left top-[20.5px] w-[99px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">#LIV-2024-005</p>
      </div>
    </div>
  );
}

function Td25() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[56.5px] left-[158.27px] top-0 w-[136.953px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-500 text-left top-[20.5px] w-20"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">11/01/2024</p>
      </div>
    </div>
  );
}

function Td26() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[56.5px] left-[295.22px] top-0 w-[171.047px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-900 text-left top-[20.5px] w-[111px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Emma Rousseau</p>
      </div>
    </div>
  );
}

function Td27() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[56.5px] left-[466.27px] top-0 w-[350.078px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-5 leading-[0] left-6 text-[14px] text-gray-500 text-left top-[20.5px] w-[232px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">
          654 Avenue Montaigne, Paris 75008
        </p>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="relative shrink-0 size-3" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1557)">
            <path
              d={svgPaths.p200ef9d0}
              fill="var(--fill-0, white)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1557">
            <path d="M0 0H12V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg7() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 p-0 size-3 top-[1.5px]"
      data-name="svg"
    >
      <Frame30 />
    </div>
  );
}

function I5() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-4 left-2.5 top-0.5 w-3"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg7 />
    </div>
  );
}

function Span6() {
  return (
    <div
      className="absolute bg-gray-500 h-5 left-6 rounded-[9999px] top-[19.5px] w-[71.563px]"
      data-name="span"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <I5 />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-4 leading-[0] left-[26px] text-[#ffffff] text-[12px] text-left top-[3px] w-[41px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">Retour</p>
      </div>
    </div>
  );
}

function Td28() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[56.5px] left-[816.34px] top-0 w-[145.906px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Span6 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1551)">
            <path
              d={svgPaths.pbb95ef2}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1551">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame32() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-0 overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame31 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1551)">
            <path
              d={svgPaths.pbb95ef2}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1551">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame34() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-[13.5px] overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame33 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1548)">
            <path
              d={svgPaths.p3f0fe080}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1548">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame36() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-[27px] overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame35 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1548)">
            <path
              d={svgPaths.p3f0fe080}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1548">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame38() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-[40.5px] overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame37 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="h-3 relative shrink-0 w-[13.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 12"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1548)">
            <path
              d={svgPaths.p3f0fe080}
              fill="var(--fill-0, #FACC15)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1548">
            <path d="M0 0H13.5V12H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame40() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3 items-center justify-center left-[54px] overflow-clip p-0 top-[1.5px] w-[13.5px]"
      data-name="Frame"
    >
      <Frame39 />
    </div>
  );
}

function Div18() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-4 left-0 top-0 w-[67.5px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Frame32 />
      <Frame34 />
      <Frame36 />
      <Frame38 />
      <Frame40 />
    </div>
  );
}

function Div19() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-4 left-6 top-[20.5px] w-[203.75px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div18 />
      <div
        className="absolute font-['Roboto:Regular',_sans-serif] font-normal h-4 leading-[0] left-[75.5px] text-[12px] text-gray-500 text-left top-0 w-[102px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[16px]">Produit défectueux</p>
      </div>
    </div>
  );
}

function Td29() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[56.5px] left-[962.25px] top-0 w-[251.75px]"
      data-name="td"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div19 />
    </div>
  );
}

function Tr5() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[56.5px] left-0 top-[228px] w-[1214px]"
      data-name="tr"
    >
      <div
        aria-hidden="true"
        className="absolute border-[1px_0px_0px] border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Td24 />
      <Td25 />
      <Td26 />
      <Td27 />
      <Td28 />
      <Td29 />
    </div>
  );
}

function Tbody() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[284.5px] left-0 top-[40.5px] w-[1214px]"
      data-name="tbody"
    >
      <div
        aria-hidden="true"
        className="absolute border-[1px_0px_0px] border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Tr1 />
      <Tr2 />
      <Tr3 />
      <Tr4 />
      <Tr5 />
    </div>
  );
}

function Table() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[325px] left-0 top-0 w-[1214px]"
      data-name="table"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Thead />
      <Tbody />
    </div>
  );
}

function Div20() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[325px] left-px top-[62px] w-[1214px]"
      data-name="div"
    >
      <div className="h-[325px] overflow-clip relative w-[1214px]">
        <Table />
      </div>
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
    </div>
  );
}

function Div21() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-0 top-[9px] w-[221.906px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div className="absolute font-['Inter:Regular',_sans-serif] font-normal h-5 leading-[0] left-0 not-italic text-[#000000] text-[0px] text-left top-0 w-[230px]">
        <p className="leading-[20px] text-[14px] text-gray-700">
          <span
            className="font-['Roboto:Regular',_sans-serif] font-normal"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            Affichage de
          </span>
          <span
            className="font-['Roboto:Medium',_sans-serif] font-medium"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >{` 1`}</span>
          <span
            className="font-['Roboto:Regular',_sans-serif] font-normal"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >{` à`}</span>
          <span
            className="font-['Roboto:Medium',_sans-serif] font-medium"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >{` 5`}</span>
          <span
            className="font-['Roboto:Regular',_sans-serif] font-normal"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >{` sur`}</span>
          <span
            className="font-['Roboto:Medium',_sans-serif] font-medium"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >{` 142`}</span>
          <span
            className="font-['Roboto:Regular',_sans-serif] font-normal"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >{` résultats`}</span>
        </p>
      </div>
    </div>
  );
}

function Frame41() {
  return (
    <div className="h-3.5 relative shrink-0 w-[8.75px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 9 14"
      >
        <g id="Frame">
          <path d="M8.75 14H0V0H8.75V14Z" stroke="var(--stroke-0, #E5E7EB)" />
          <path
            d={svgPaths.p35051800}
            fill="var(--fill-0, #6B7280)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Svg8() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3.5 items-center justify-center left-0 p-0 top-[2.75px] w-[8.75px]"
      data-name="svg"
    >
      <Frame41 />
    </div>
  );
}

function I6() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-[9px] top-[9px] w-[8.75px]"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg8 />
    </div>
  );
}

function Button3() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[38px] left-0 rounded-bl-[6px] rounded-tl-[6px] top-0 w-[26.75px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-300 border-solid inset-0 pointer-events-none rounded-bl-[6px] rounded-tl-[6px]"
      />
      <I6 />
    </div>
  );
}

function Button4() {
  return (
    <div
      className="absolute bg-blue-500 h-[38px] left-[25.75px] top-0 w-[41.969px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-300 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[23.5px] text-[#ffffff] text-[14px] text-center top-[11px] translate-x-[-50%] w-[13px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">1</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[38px] left-[66.72px] top-0 w-[41.969px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-300 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[23.5px] text-[14px] text-center text-gray-700 top-[11px] translate-x-[-50%] w-[13px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">2</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[38px] left-[107.69px] top-0 w-[41.969px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-300 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-[23.5px] text-[14px] text-center text-gray-700 top-[11px] translate-x-[-50%] w-[13px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[normal]">3</p>
      </div>
    </div>
  );
}

function Frame42() {
  return (
    <div className="h-3.5 relative shrink-0 w-[8.75px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 9 14"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1536)">
            <path
              d={svgPaths.p167dbc00}
              fill="var(--fill-0, #6B7280)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1536">
            <path d="M0 0H8.75V14H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg9() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-3.5 items-center justify-center left-0 p-0 top-[2.75px] w-[8.75px]"
      data-name="svg"
    >
      <Frame42 />
    </div>
  );
}

function I7() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-5 left-[9px] top-[9px] w-[8.75px]"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg9 />
    </div>
  );
}

function Button7() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[38px] left-[148.66px] rounded-br-[6px] rounded-tr-[6px] top-0 w-[26.75px]"
      data-name="button"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-300 border-solid inset-0 pointer-events-none rounded-br-[6px] rounded-tr-[6px]"
      />
      <I7 />
    </div>
  );
}

function Nav1() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[38px] left-0 rounded-md top-0 w-[175.406px]"
      data-name="nav"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-md shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Button3 />
      <Button4 />
      <Button5 />
      <Button6 />
      <Button7 />
    </div>
  );
}

function Div22() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[38px] left-[990.59px] top-0 w-[175.406px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Nav1 />
    </div>
  );
}

function Div23() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[38px] left-6 top-[13px] w-[1166px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div21 />
      <Div22 />
    </div>
  );
}

function Div24() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[63px] left-px top-[387px] w-[1214px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-[1px_0px_0px] border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div23 />
    </div>
  );
}

function Section2() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[451px] left-8 rounded-lg top-[336px] w-[1216px]"
      data-name="section"
    >
      <div className="h-[451px] overflow-clip relative w-[1216px]">
        <Div13 />
        <Div20 />
        <Div24 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
    </div>
  );
}

function Frame43() {
  return (
    <div className="h-5 relative shrink-0 w-[17.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 20"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1569)">
            <path
              d={svgPaths.pd369e00}
              fill="var(--fill-0, #10B981)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1569">
            <path d="M0 0H17.5V20H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg10() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-5 items-center justify-center left-0 p-0 top-[1.5px] w-[17.5px]"
      data-name="svg"
    >
      <Frame43 />
    </div>
  );
}

function I8() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-3 top-3.5 w-[17.5px]"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg10 />
    </div>
  );
}

function Div25() {
  return (
    <div
      className="absolute bg-[rgba(16,185,129,0.1)] h-[52px] left-0 rounded-[9999px] top-0 w-[41.5px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <I8 />
    </div>
  );
}

function Div26() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[52px] left-[57.5px] top-0 w-[120.312px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-0 text-[14px] text-gray-600 text-left top-0 w-[121px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Livraisons réussies</p>
      </div>
      <div
        className="absolute font-['Roboto:Bold',_sans-serif] font-bold h-8 leading-[0] left-0 text-[24px] text-gray-900 text-left top-5 w-[47px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[32px]">128</p>
      </div>
    </div>
  );
}

function Div27() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[52px] left-[25px] top-[25px] w-[236px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div25 />
      <Div26 />
    </div>
  );
}

function Div28() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[102px] left-0 rounded-lg top-0 w-[286px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div27 />
    </div>
  );
}

function Frame44() {
  return (
    <div className="relative shrink-0 size-5" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1554)">
            <path
              d={svgPaths.p271d8e00}
              fill="var(--fill-0, #F59E0B)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1554">
            <path d="M0 0H20V20H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg11() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row items-center justify-center left-0 p-0 size-5 top-[1.5px]"
      data-name="svg"
    >
      <Frame44 />
    </div>
  );
}

function I9() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-3 top-3.5 w-5"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg11 />
    </div>
  );
}

function Div29() {
  return (
    <div
      className="absolute bg-[rgba(245,158,11,0.1)] h-[52px] left-0 rounded-[9999px] top-0 w-11"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <I9 />
    </div>
  );
}

function Div30() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[52px] left-[60px] top-0 w-[54.375px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-0 text-[14px] text-gray-600 text-left top-0 w-[55px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">En cours</p>
      </div>
      <div
        className="absolute font-['Roboto:Bold',_sans-serif] font-bold h-8 leading-[0] left-0 text-[24px] text-gray-900 text-left top-5 w-[19px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[32px]">8</p>
      </div>
    </div>
  );
}

function Div31() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[52px] left-[25px] top-[25px] w-[236px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div29 />
      <Div30 />
    </div>
  );
}

function Div32() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[102px] left-[310px] rounded-lg top-0 w-[286px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div31 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="h-5 relative shrink-0 w-[15px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 15 20"
      >
        <g id="Frame">
          <path d="M15 20H0V0H15V20Z" stroke="var(--stroke-0, #E5E7EB)" />
          <path
            d={svgPaths.p36f06cb0}
            fill="var(--fill-0, #EF4444)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Svg12() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-5 items-center justify-center left-0 p-0 top-[1.5px] w-[15px]"
      data-name="svg"
    >
      <Frame45 />
    </div>
  );
}

function I10() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-3 top-3.5 w-[15px]"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg12 />
    </div>
  );
}

function Div33() {
  return (
    <div
      className="absolute bg-[rgba(239,68,68,0.1)] h-[52px] left-0 rounded-[9999px] top-0 w-[39px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <I10 />
    </div>
  );
}

function Div34() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[52px] left-[55px] top-0 w-[58.313px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-0 text-[14px] text-gray-600 text-left top-0 w-[59px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Annulées</p>
      </div>
      <div
        className="absolute font-['Roboto:Bold',_sans-serif] font-bold h-8 leading-[0] left-0 text-[24px] text-gray-900 text-left top-5 w-[19px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[32px]">4</p>
      </div>
    </div>
  );
}

function Div35() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[52px] left-[25px] top-[25px] w-[236px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div33 />
      <Div34 />
    </div>
  );
}

function Div36() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[102px] left-[620px] rounded-lg top-0 w-[286px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div35 />
    </div>
  );
}

function Frame46() {
  return (
    <div className="h-5 relative shrink-0 w-[22.5px]" data-name="Frame">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 23 20"
      >
        <g id="Frame">
          <g clipPath="url(#clip0_1_1533)">
            <path
              d={svgPaths.p3fc3fe80}
              fill="var(--fill-0, #EAB308)"
              id="Vector"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_1533">
            <path d="M0 0H22.5V20H0V0Z" fill="white" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Svg13() {
  return (
    <div
      className="absolute box-border content-stretch flex flex-row h-5 items-center justify-center left-0 p-0 top-[1.5px] w-[22.5px]"
      data-name="svg"
    >
      <Frame46 />
    </div>
  );
}

function I11() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-6 left-3 top-3.5 w-[22.5px]"
      data-name="i"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Svg13 />
    </div>
  );
}

function Div37() {
  return (
    <div
      className="absolute bg-[rgba(234,179,8,0.1)] h-[52px] left-0 rounded-[9999px] top-0 w-[46.5px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none rounded-[9999px]"
      />
      <I11 />
    </div>
  );
}

function Div38() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[52px] left-[62.5px] top-0 w-[90.906px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <div
        className="absolute font-['Roboto:Medium',_sans-serif] font-medium h-5 leading-[0] left-0 text-[14px] text-gray-600 text-left top-0 w-[91px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[20px]">Note moyenne</p>
      </div>
      <div
        className="absolute font-['Roboto:Bold',_sans-serif] font-bold h-8 leading-[0] left-0 text-[24px] text-gray-900 text-left top-5 w-10"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[32px]">4.6</p>
      </div>
    </div>
  );
}

function Div39() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[52px] left-[25px] top-[25px] w-[236px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div37 />
      <Div38 />
    </div>
  );
}

function Div40() {
  return (
    <div
      className="absolute bg-[#ffffff] h-[102px] left-[930px] rounded-lg top-0 w-[286px]"
      data-name="div"
    >
      <div
        aria-hidden="true"
        className="absolute border border-gray-200 border-solid inset-0 pointer-events-none rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]"
      />
      <Div39 />
    </div>
  );
}

function Section3() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[102px] left-8 top-[819px] w-[1216px]"
      data-name="section"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Div28 />
      <Div32 />
      <Div36 />
      <Div40 />
    </div>
  );
}

function Main() {
  return (
    <div
      className="absolute bg-[rgba(0,0,0,0)] h-[953px] left-20 top-[65px] w-[1280px]"
      data-name="main"
    >
      <div
        aria-hidden="true"
        className="absolute border-0 border-gray-200 border-solid inset-0 pointer-events-none"
      />
      <Section />
      <Section1 />
      <Section2 />
      <Section3 />
    </div>
  );
}

function Body() {
  return (
    <div
      className="bg-gray-50 h-[1018px] relative shrink-0 w-[1440px]"
      data-name="body"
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

export default function HistoriqueLivraison() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-lg size-full"
      data-name="Historique Livraison"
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