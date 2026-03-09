import React from "react";
import svgPaths from "./svg-ydoddkjcqm";
import { imgTexture, imgBackgroundImage } from "../assets/placeholders";

function TextGroup() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start not-italic relative shrink-0 w-[568px] whitespace-pre-wrap" data-name="Text Group">
      <p className="font-['Poppins:Medium','Noto_Sans:Medium',sans-serif] leading-[0] relative shrink-0 text-[#393939] text-[67px] tracking-[-1.34px] w-[606px]">
        <span className="leading-[1.02]">{`Automatically Transform `}</span>
        <span className="leading-[1.02] text-[#169152]">Broken Code</span>
        <span className="leading-[1.02]">{` Into Production‑Ready Software`}</span>
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[31.5px] min-w-full relative shrink-0 text-[#64748b] text-[18px] w-[min-content]">Selfix scans, repairs, secures, and restructures entire codebases in minutes using multi-layer AI.</p>
    </div>
  );
}

function GrainDarkTexture() {
  return <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[564px] left-[calc(50%+0.5px)] mix-blend-soft-light opacity-80 top-1/2 w-[616px]" data-name="Grain-Dark-Texture" />;
}

function HireButtonContainer() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[12px] shrink-0" data-name="Hire Button Container" style={{ backgroundImage: "linear-gradient(87.3814deg, rgb(18, 147, 77) 44.659%, rgb(32, 110, 239) 99.195%)" }}>
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[20px] text-center text-white">Upload File</p>
      <GrainDarkTexture />
    </div>
  );
}

function HireButtonContainer1() {
  return (
    <div className="content-stretch flex h-[54px] items-center justify-center overflow-clip px-[20px] py-[8px] relative rounded-[12px] shrink-0" data-name="Hire Button Container" style={{ backgroundImage: "linear-gradient(110.788deg, rgba(36, 95, 193, 0.2) 11.86%, rgba(36, 95, 193, 0.12) 98.483%)" }}>
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#245fc1] text-[20px] text-center">Watch demo</p>
    </div>
  );
}

function ButtonGroup() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0" data-name="Button Group">
      <HireButtonContainer />
      <HireButtonContainer1 />
    </div>
  );
}

function TextContainer() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-between relative shrink-0 w-[568px]" data-name="Text Container">
      <TextGroup />
      <ButtonGroup />
    </div>
  );
}

function Giant() {
  return (
    <div className="absolute h-[551px] left-0 overflow-clip rounded-[20px] top-[-3px] w-[616px]" data-name="giant">
      <div className="absolute left-[-528px] size-[1367px] top-[-605px]" data-name="Sun">
        <div className="absolute inset-[-5.73%_-7.12%_-10.1%_-8.71%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1583.43 1583.43">
            <g filter="url(#filter0_ddgf_1_2836)" id="Sun">
              <circle cx="802.536" cy="761.862" fill="url(#paint0_radial_1_2836)" r="683.5" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1583.43" id="filter0_ddgf_1_2836" width="1583.43" x="9.53674e-07" y="-4.76837e-06">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="dilate" radius="14.9262" result="effect1_dropShadow_1_2836" />
                <feOffset dx="-10.8215" dy="29.8523" />
                <feGaussianBlur stdDeviation="46.6443" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.626667 0 0 0 0 0.619608 0 0 0 0 0.690196 0 0 0 0.5 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_2836" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="dilate" radius="3.73154" result="effect2_dropShadow_1_2836" />
                <feOffset dy="4.85101" />
                <feGaussianBlur stdDeviation="37.3154" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.380392 0 0 0 0 0.996078 0 0 0 1 0" />
                <feBlend in2="effect1_dropShadow_1_2836" mode="normal" result="effect2_dropShadow_1_2836" />
                <feBlend in="SourceGraphic" in2="effect2_dropShadow_1_2836" mode="normal" result="shape" />
                <feTurbulence baseFrequency="0.048780485987663269 0.048780485987663269" numOctaves="3" seed="2334" type="fractalNoise" />
                <feDisplacementMap height="100%" in="shape" result="displacedImage" scale="16" width="100%" xChannelSelector="R" yChannelSelector="G" />
                <feMerge result="effect3_texture_1_2836">
                  <feMergeNode in="displacedImage" />
                </feMerge>
                <feGaussianBlur result="effect4_foregroundBlur_1_2836" stdDeviation="2" />
              </filter>
              <radialGradient cx="0" cy="0" gradientTransform="translate(665.836 300.5) rotate(51.6927) scale(1294.09)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_2836" r="1">
                <stop offset="0.261559" stopColor="#0F7C41" />
                <stop offset="0.662768" stopColor="#0F7C41" />
                <stop offset="0.854167" stopColor="#0061FE" />
                <stop offset="1" stopColor="#0061FE" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-[2220px] left-0 mix-blend-overlay top-[-125px] w-[1490px]" data-name="Texture">
        <div aria-hidden="true" className="absolute bg-size-[235px_235px] bg-top-left inset-0 opacity-10 pointer-events-none"  />
      </div>
    </div>
  );
}

function GrainDarkTexture1() {
  return (
    <div className="absolute h-[551px] left-0 mix-blend-soft-light opacity-80 overflow-clip rounded-[20px] top-[-3px] w-[616px]" data-name="Grain-Dark-Texture">
    </div>
  );
}

function Connector() {
  return (
    <div className="h-[80.835px] relative w-[13.597px]" data-name="Connector">
      <div className="absolute inset-[0_-1.94%_-0.63%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.8604 81.3439">
          <g id="Connector">
            <path d={svgPaths.p14e28c00} fill="var(--stroke-0, white)" id="Devaider" />
            <path d={svgPaths.p29e96e00} data-figma-bg-blur-radius="8" fill="var(--fill-0, #D9D9D9)" fillOpacity="0.1" id="Ellipse" stroke="var(--stroke-0, white)" />
          </g>
          <defs>
            <clipPath id="bgblur_0_1_3362_clip_path" transform="translate(6.35341 7.17888)">
              <path d={svgPaths.p29e96e00} />
            </clipPath>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function IconContainer() {
  return (
    <div className="relative shrink-0 size-[27.41px]" data-name="Icon Container">
      {/* Human brain logo for clearer meaning */}
      <svg
        className="absolute block size-full text-[#6366f1]"
        viewBox="0 0 24 24"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M7 8a3 3 0 0 1 3-3 2 2 0 0 0-2-2 2.5 2.5 0 0 0-2.5 2.5v.5A3 3 0 0 0 3 9a3 3 0 0 0 3 3v4a3 3 0 0 0 3 3"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 8a3 3 0 0 0-3-3 2 2 0 0 1 2-2 2.5 2.5 0 0 1 2.5 2.5v.5A3 3 0 0 1 21 9a3 3 0 0 1-3 3v4a3 3 0 0 1-3 3"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 5v14"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 10h1.5M9 13h1.5M9 16h1.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 10H16M14.5 13H16M14.5 16H16"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[#f2fffb] content-stretch flex items-center justify-center relative rounded-[13.705px] shrink-0 size-[54.82px]" data-name="Container">
      <IconContainer />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[17.131px] items-center relative shrink-0" data-name="Container">
      <Container2 />
      <div className="flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[14px] tracking-[-0.084px] whitespace-nowrap">
        <p className="leading-[34.263px]">AI Agent</p>
      </div>
    </div>
  );
}

function IconContainer1() {
  return (
    <div className="content-stretch flex items-center justify-center p-[13.705px] relative rounded-[10.279px] shrink-0 size-[47.968px]" data-name="Icon Container">
      <div className="overflow-clip relative shrink-0 size-[27.41px]" data-name="dot horizontal, menu, grab">
        <div className="absolute inset-[41.67%_8.33%]" data-name="Icon (Stroke)">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.8419 4.56837">
            <path clipRule="evenodd" d={svgPaths.p35d68100} fill="var(--fill-0, #6F6F6F)" fillRule="evenodd" id="Icon (Stroke)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <IconContainer1 />
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_1_3307)" id="Icon">
          <path d={svgPaths.p23551518} id="Vector" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.5 5.5L6 7L11 2" id="Vector_2" stroke="var(--stroke-0, #00BC7D)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_1_3307">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[16.8px] relative shrink-0 w-[56.288px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.8px] left-0 not-italic text-[#096] text-[11.2px] top-[0.6px]">All passed</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute bg-white content-stretch flex gap-[8px] h-[26.4px] items-center left-[155.91px] pl-[12.8px] pr-[0.8px] py-[0.8px] rounded-[26843500px] top-[-12px] w-[101.888px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#d0fae5] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
      <Icon />
      <Text />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[173.424px] relative w-[399.104px]" data-name="Container">
      <Container4 />
    </div>
  );
}

function Block1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[20.558px] h-[301.512px] items-start pl-[20.558px] pr-[30.836px] py-[20.558px] relative rounded-[34.263px] w-[486.531px]" data-name="Block 2">
      <div aria-hidden="true" className="absolute border-[1.713px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[34.263px] shadow-[0px_4px_0px_0px_rgba(246,246,246,0.25),0px_8px_0px_0px_#f6f6f6,0px_12px_0px_0px_#f6f6f6,0px_16px_0px_0px_#f6f6f6,0px_20px_0px_0px_#f6f6f6,0px_21px_0px_0px_#12462c]" />
      <Container />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-1.71px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 435.137 1.71314">
            <line id="Line 3" stroke="var(--stroke-0, #EDEDED)" strokeWidth="1.71314" x2="435.137" y1="0.856569" y2="0.856569" />
          </svg>
        </div>
      </div>
      <div className="flex h-[179.806px] items-center justify-center relative shrink-0 w-[442.174px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none rotate-[-0.17deg] scale-y-103 skew-x-[13.47deg]">
          <Container3 />
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[6.772px] items-center justify-center pb-[3.386px] pt-[6.772px] px-[20.316px] relative shrink-0" data-name="Container">
      <div className="bg-[#0f7c41] overflow-clip relative rounded-[18.014px] shrink-0 size-[20.316px]" data-name="zap, lightning, flash">
        <div className="absolute inset-[4.6%_12.3%_4.6%_12.29%]" data-name="Icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.3216 18.4481">
            <path d={svgPaths.p135692f0} fill="var(--fill-0, white)" id="Icon" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        <p className="leading-[30.474px]">Trigger</p>
      </div>
    </div>
  );
}

function IconContainer2() {
  return (
    <div className="bg-[#f2fff5] content-stretch flex items-center justify-center relative rounded-[13.544px] shrink-0 size-[54.176px]" data-name="Icon Container">
      <div className="overflow-clip relative shrink-0 size-[27.088px]" data-name="clock circle, time">
        <div className="absolute inset-[8.33%]" data-name="Icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5734 22.5734">
            <path clipRule="evenodd" d={svgPaths.p3b396400} fill="var(--fill-0, #0F7C41)" fillRule="evenodd" id="Icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex gap-[16.93px] items-center relative shrink-0" data-name="Container">
      <IconContainer2 />
      <div className="flex flex-col font-['Poppins:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[14px] tracking-[-0.084px] whitespace-nowrap">
        <p className="leading-[33.86px]">Start Auto-coding</p>
      </div>
    </div>
  );
}

function IconContainer3() {
  return (
    <div className="content-stretch flex items-center justify-center p-[13.544px] relative rounded-[10.158px] shrink-0 size-[47.404px]" data-name="Icon Container">
      <div className="overflow-clip relative shrink-0 size-[27.088px]" data-name="dot horizontal, menu, grab">
        <div className="absolute inset-[41.67%_8.33%]" data-name="Icon (Stroke)">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5734 4.51468">
            <path clipRule="evenodd" d={svgPaths.p3e900d00} fill="var(--fill-0, #6F6F6F)" fillRule="evenodd" id="Icon (Stroke)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between pl-[20.316px] pr-[30.474px] py-[20.316px] relative rounded-[33.86px] shrink-0 w-[456.65px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[1.693px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[33.86px] shadow-[0px_3.386px_1.693px_0px_rgba(0,0,0,0),0px_1.693px_1.693px_0px_rgba(0,0,0,0.01),0px_1.693px_1.693px_0px_rgba(0,0,0,0.03),0px_0px_1.693px_0px_rgba(0,0,0,0.04)]" />
      <Container8 />
      <IconContainer3 />
    </div>
  );
}

function Container5() {
  return (
    <div className="bg-[rgba(237,237,237,0.1)] content-stretch flex flex-col h-[135.845px] items-start justify-center pb-[6.772px] px-[6.772px] relative rounded-bl-[40.632px] rounded-br-[40.632px] rounded-tl-[27.088px] rounded-tr-[27.088px] shadow-[0px_20px_0px_0px_#f6f6f6,-2px_2px_4px_0px_rgba(206,206,206,0.25),0px_16px_0px_0px_#f6f6f6,0px_8px_0px_0px_#f6f6f6,0px_4px_0px_0px_rgba(246,246,246,0.25),0px_8px_0px_0px_#f6f6f6,0px_21px_0px_0px_#12462c] w-[467.5px]" data-name="Container">
      <Container6 />
      <Container7 />
    </div>
  );
}

function Block() {
  return (
    <div className="absolute contents h-[150.221px] left-[103px] top-[21.01px] w-[575.398px]" data-name="Block 1">
      <div className="absolute flex h-[150.13px] items-center justify-center left-[103.68px] top-[21.06px] w-[574.032px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "108" } as React.CSSProperties}>
        <div className="flex-none rotate-[-3.85deg] scale-x-106 scale-y-82 skew-x-[-38.19deg]">
          <Container5 />
        </div>
      </div>
    </div>
  );
}

function Agent() {
  return (
    <div className="-translate-x-1/2 absolute contents h-[652.917px] left-[calc(50%-0.49px)] top-[-66.15px] w-[741.772px]" data-name="agent">
      <div className="absolute flex h-[76.248px] items-center justify-center left-[305.4px] top-[182.35px] w-[46.217px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[10.08deg] scale-y-97 skew-x-[-13.88deg]">
          <Connector />
        </div>
      </div>
      <div className="absolute flex h-[360.685px] items-center justify-center left-[-63.37px] top-[224.07px] w-[601.476px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "130" } as React.CSSProperties}>
        <div className="flex-none rotate-[10.08deg] scale-y-97 skew-x-[-13.88deg]">
          <Block1 />
        </div>
      </div>
      <Block />
    </div>
  );
}

function Container11() {
  return <div className="absolute bg-[rgba(16,185,129,0.8)] left-0 rounded-[26843500px] size-[10px] top-[3.15px]" data-name="Container" />;
}

function Container12() {
  return <div className="absolute bg-[rgba(16,185,129,0.8)] left-[16px] rounded-[26843500px] size-[10px] top-[3.15px]" data-name="Container" />;
}

function Container13() {
  return <div className="absolute bg-[rgba(16,185,129,0.8)] left-[32px] rounded-[26843500px] size-[10px] top-[3.15px]" data-name="Container" />;
}

function Text1() {
  return (
    <div className="absolute h-[16.313px] left-[56px] top-0 w-[93.175px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.32px] left-0 not-italic text-[#94a3b8] text-[10.88px] top-[-0.4px]">production-ready/</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[29.113px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.04)] border-b-[0.8px] border-solid inset-0 pointer-events-none" />
      <Container11 />
      <Container12 />
      <Container13 />
      <Text1 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p132e0540} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p22e8db80} id="Vector_2" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p39167e00} id="Vector_3" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.pb303c0} id="Vector_4" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[17.513px] relative shrink-0 w-[21.65px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[17.52px] left-0 not-italic text-[#2563eb] text-[11.68px] top-[-1.2px]">src/</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex gap-[8px] h-[17.513px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon1 />
      <Text2 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p132e0540} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p22e8db80} id="Vector_2" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p39167e00} id="Vector_3" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.pb303c0} id="Vector_4" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[17.513px] relative shrink-0 w-[73.838px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[17.52px] left-0 not-italic text-[#2563eb] text-[11.68px] top-[-1.2px]">components/</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[17.513px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[14px] relative size-full">
          <Icon2 />
          <Text3 />
        </div>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p132e0540} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p22e8db80} id="Vector_2" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p39167e00} id="Vector_3" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.pb303c0} id="Vector_4" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[17.513px] relative shrink-0 w-[38.275px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[17.52px] left-0 not-italic text-[#2563eb] text-[11.68px] top-[-1.2px]">hooks/</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[17.513px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[14px] relative size-full">
          <Icon3 />
          <Text4 />
        </div>
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p132e0540} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p22e8db80} id="Vector_2" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p39167e00} id="Vector_3" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.pb303c0} id="Vector_4" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[17.513px] relative shrink-0 w-[27.5px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[17.52px] left-[-0.2px] not-italic text-[#2563eb] text-[11.68px] top-[-0.74px]">utils/</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[17.513px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[14px] relative size-full">
          <Icon4 />
          <Text5 />
        </div>
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p132e0540} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p22e8db80} id="Vector_2" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p39167e00} id="Vector_3" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.pb303c0} id="Vector_4" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[17.513px] relative shrink-0 w-[51.725px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[17.52px] left-0 not-italic text-[#2563eb] text-[11.68px] top-[-1.2px]">services/</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[17.513px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pl-[14px] relative size-full">
          <Icon5 />
          <Text6 />
        </div>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] h-[109.99px] items-start relative shrink-0 w-full" data-name="Container">
      <Container15 />
      <Container16 />
      <Container17 />
      <Container18 />
      <Container19 />
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[rgba(255,255,255,0.6)] content-stretch flex flex-col gap-[12px] h-[170.722px] items-start pb-[0.8px] pt-[20.8px] px-[20.8px] relative rounded-[16px] w-[419.595px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(208,250,229,0.6)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.02)]" />
      <Container10 />
      <Container14 />
    </div>
  );
}

function ImageContainer() {
  return (
    <div className="absolute h-[548px] left-0 rounded-[20px] top-0 w-[616px]" data-name="Image Container">
      <Giant />
      <GrainDarkTexture1 />
      <Agent />
      <div className="absolute h-[275.762px] left-[-52.55px] top-[325px] w-[580.267px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 580.267 275.762">
          <g filter="url(#filter0_n_1_3005)" id="Vector 6">
            <path d={svgPaths.p1ebabd00} fill="url(#paint0_linear_1_3005)" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="275.762" id="filter0_n_1_3005" width="580.267" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feTurbulence baseFrequency="2 2" numOctaves="3" result="noise" seed="9468" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0" type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="shape" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(255, 238, 238, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect1_noise_1_3005">
                <feMergeNode in="shape" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_3005" x1="101.054" x2="495.054" y1="192.5" y2="292.5">
              <stop stopColor="#D9D9D9" />
              <stop offset="1" stopColor="#0571D6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute h-[155.509px] left-[121.5px] top-[33.5px] w-[545.204px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 545.204 155.509">
          <g filter="url(#filter0_n_1_2832)" id="Vector 7">
            <path d={svgPaths.p12e4cc80} fill="url(#paint0_linear_1_2832)" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="155.509" id="filter0_n_1_2832" width="545.204" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feTurbulence baseFrequency="2 2" numOctaves="3" result="noise" seed="9468" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0" type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="shape" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(255, 238, 238, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect1_noise_1_2832">
                <feMergeNode in="shape" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2832" x1="94.9478" x2="429.211" y1="108.554" y2="249.908">
              <stop stopColor="#D9D9D9" />
              <stop offset="1" stopColor="#0F7C41" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute flex h-[255.983px] items-center justify-center left-[-13px] top-[319px] w-[446.29px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "238" } as React.CSSProperties}>
        <div className="flex-none rotate-[12.27deg]">
          <Container9 />
        </div>
      </div>
    </div>
  );
}

function Animation() {
  return (
    <div className="bg-white h-[548px] relative rounded-[20px] shrink-0 w-[616px]" data-name="Animation">
      <ImageContainer />
    </div>
  );
}

function MainContent() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Main Content">
      <div className="flex flex-row items-center self-stretch">
        <TextContainer />
      </div>
      <Animation />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_1_3214)" id="Icon">
          <path d={svgPaths.pc012c00} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p21d23a70} id="Vector_2" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d="M1.16667 7H12.8333" id="Vector_3" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
        <defs>
          <clipPath id="clip0_1_3214">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="flex-[1_0_0] h-[35.025px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[17.52px] left-0 not-italic text-[#64748b] text-[11.68px] top-[-1.2px] w-[56px] whitespace-pre-wrap">Multi-Language</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.5)] content-stretch flex gap-[8px] h-[56.625px] items-center left-0 px-[12.8px] py-[0.8px] rounded-[16px] top-0 w-[118.9px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Icon6 />
      <Text7 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g clipPath="url(#clip0_1_3226)" id="Icon">
          <path d={svgPaths.p24618370} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p23b41d00} id="Vector_2" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p135f6300} id="Vector_3" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p14a79a00} id="Vector_4" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p2b7f500} id="Vector_5" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p1cc8e380} id="Vector_6" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p21c95a8} id="Vector_7" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.p3a62ef00} id="Vector_8" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
          <path d={svgPaths.pba2de80} id="Vector_9" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
        <defs>
          <clipPath id="clip0_1_3226">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[17.513px] relative shrink-0 w-[56.987px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[17.52px] left-0 not-italic text-[#64748b] text-[11.68px] top-[-1.2px]">Multi-LLM</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.5)] content-stretch flex gap-[8px] h-[56.625px] items-center left-[379.9px] pl-[12.8px] pr-[0.8px] py-[0.8px] rounded-[16px] top-0 w-[118.9px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Icon7 />
      <Text8 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.pe2fc600} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[35.025px] relative shrink-0 w-[71.3px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[17.52px] left-0 not-italic text-[#64748b] text-[11.68px] top-[-1.2px] w-[64px] whitespace-pre-wrap">AWS Compatible</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.5)] content-stretch flex gap-[8px] h-[56.625px] items-center left-[759.8px] pl-[12.8px] pr-[0.8px] py-[0.8px] rounded-[16px] top-0 w-[118.9px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Icon8 />
      <Text9 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="Icon">
          <path d={svgPaths.p13db7b00} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16667" />
        </g>
      </svg>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[35.025px] relative shrink-0 w-[71.3px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[17.52px] left-0 not-italic text-[#64748b] text-[11.68px] top-[-1.2px] w-[58px] whitespace-pre-wrap">100+ Auto Fixes</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.5)] content-stretch flex gap-[8px] h-[56.625px] items-center left-[1139.7px] pl-[12.8px] pr-[0.8px] py-[0.8px] rounded-[16px] top-0 w-[118.9px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.8px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Icon9 />
      <Text10 />
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[57px] relative shrink-0 w-full" data-name="Container">
      <Container21 />
      <Container22 />
      <Container23 />
      <Container24 />
    </div>
  );
}

function BackgroundVector() {
  return (
    <div className="absolute h-[186.2px] left-[887.1px] top-[407px] w-[531.126px]" data-name="Background Vector">
      <div className="absolute inset-[0_-0.53%_-0.21%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 533.967 186.585">
          <g id="Background Vector">
            <g id="Dot" opacity="0">
              <circle cx="4.62905" cy="4.62908" fill="var(--fill-0, #EDEDED)" id="Ellipse 1" r="5.40059" stroke="var(--stroke-0, #F9F9FB)" strokeWidth="1.54303" />
              <circle cx="4.62905" cy="4.62908" fill="var(--fill-0, #EDEDED)" id="Ellipse 2" r="4.24332" stroke="var(--stroke-0, #0F7C41)" strokeWidth="0.771513" />
            </g>
            <path d={svgPaths.p13c44500} fill="var(--stroke-0, #8F8F8F)" id="Vector 5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#f5f6ff] items-start justify-between overflow-clip px-[48px] py-[68px] relative rounded-[24px] size-full to-[rgba(245,246,255,0)]" data-name="Hero">
      <MainContent />
      <BackgroundVector />
    </div>
  );
}