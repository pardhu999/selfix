import React from "react";
import svgPaths from "./svg-r28k6l8ul4";
import {
  imgTexture,
  imgBackgroundImage,
  img202512031400381,
  img202512031358421,
  imgFaviconReplaceMe,
  imgImage,
  imgImageModernOfficeWorkspace,
  imgUnsplash2EdIxO2LkI,
  imgUnsplash2EdIxO2LkI1,
  imgUnsplash2EdIxO2LkI2,
  imgProfileImage,
} from "../assets/placeholders";
import { imgTitle, imgTitle1, imgGroup } from "./svg-dxi2j";

function Logo() {
  return (
    <div className="content-stretch flex gap-[4px] items-center leading-[1.02] not-italic relative shrink-0 text-[24px] tracking-[-0.48px] w-[146px]" data-name="Logo">
      <p className="font-['Poppins:Bold',sans-serif] relative shrink-0 text-[#0f7c41]">Self</p>
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[#393939]">fix</p>
    </div>
  );
}

function ArrowCaretDownSm() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Arrow / Caret_Down_SM">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Arrow / Caret_Down_SM">
          <path d="M15 11L12 14L9 11" id="Vector" stroke="var(--stroke-0, #393939)" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function MenuItem() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Menu item">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#393939] text-[20px] text-center tracking-[-1px]">Use cases</p>
      <ArrowCaretDownSm />
    </div>
  );
}

function Menu() {
  return (
    <div className="content-stretch flex gap-[32px] items-center relative shrink-0" data-name="menu">
      <MenuItem />
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#393939] text-[20px] text-center tracking-[-1px]">Pricing</p>
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#393939] text-[20px] text-center tracking-[-1px]">Docs</p>
    </div>
  );
}

function SignInButton() {
  return (
    <div className="bg-[rgba(52,162,100,0.1)] content-stretch flex items-center justify-center px-[12px] py-[8px] relative rounded-[12px] shrink-0" data-name="Sign in button">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#0f7c41] text-[20px] text-center">Log In</p>
    </div>
  );
}

function UserBlock() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="User block">
      <SignInButton />
    </div>
  );
}

function Header() {
  return (
    <div className="bg-[rgba(255,255,255,0.5)] relative shrink-0 w-full" data-name="header">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[8px] pt-[24px] px-[48px] relative w-full">
          <Logo />
          <Menu />
          <UserBlock />
        </div>
      </div>
    </div>
  );
}

function TextGroup() {
  return (
    <div className="content-stretch flex flex-col gap-[22px] items-start not-italic relative shrink-0 w-[568px] whitespace-pre-wrap" data-name="Text Group">
      <p className="font-['Poppins:Medium','Noto_Sans:Medium',sans-serif] leading-[0] relative shrink-0 text-[#393939] text-[67px] tracking-[-1.34px] w-[606px]">
        <span className="leading-[1.02]">{`Automatically Transform `}</span>
        <span className="leading-[1.02] text-[#169152]">Broken Code</span>
        <span className="leading-[1.02]">{` Into Production‑Ready Software`}</span>
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[31.5px] min-w-full relative shrink-0 text-[#64748b] text-[18px] w-[min-content]">Selffix scans, repairs, secures, and restructures entire codebases in minutes using multi-layer AI.</p>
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
        <div aria-hidden="true" className="absolute bg-size-[235px_235px] bg-top-left inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url('${imgTexture}')` }} />
      </div>
    </div>
  );
}

function GrainDarkTexture1() {
  return (
    <div className="absolute h-[551px] left-0 mix-blend-soft-light opacity-80 overflow-clip rounded-[20px] top-[-3px] w-[616px]" data-name="Grain-Dark-Texture">
      <div className="absolute inset-[-0.91%_0_-0.55%_0]" data-name="Background Image">
        <img alt="" className="absolute inset-0 max-w-none mix-blend-color-burn object-cover opacity-80 pointer-events-none size-full" src={imgBackgroundImage} />
      </div>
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
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.4102 27.4102">
        <g id="Icon Container">
          <path clipRule="evenodd" d={svgPaths.p20e0e780} fill="var(--fill-0, #0F7C41)" fillRule="evenodd" id="Vector" />
        </g>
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
      <div className="flex h-[179.806px] items-center justify-center relative shrink-0 w-[442.174px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "43" } as React.CSSProperties}>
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
      <div className="absolute flex h-[150.13px] items-center justify-center left-[103.68px] top-[21.06px] w-[574.032px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "108" } as React.CSSProperties}>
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
      <div className="absolute flex h-[76.248px] items-center justify-center left-[305.4px] top-[182.35px] w-[46.217px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[10.08deg] scale-y-97 skew-x-[-13.88deg]">
          <Connector />
        </div>
      </div>
      <div className="absolute flex h-[360.685px] items-center justify-center left-[-63.37px] top-[224.07px] w-[601.476px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "130" } as React.CSSProperties}>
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
      <div className="absolute flex h-[255.983px] items-center justify-center left-[-13px] top-[319px] w-[446.29px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "238" } as React.CSSProperties}>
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

function Hero() {
  return (
    <div className="bg-gradient-to-b content-stretch flex flex-col from-[#f5f6ff] h-[786px] items-start justify-between overflow-clip px-[48px] py-[68px] relative rounded-[24px] shrink-0 to-[rgba(245,246,255,0)] w-[1360px]" data-name="Hero">
      <MainContent />
      <Container20 />
      <BackgroundVector />
    </div>
  );
}

function HeaderContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center justify-center not-italic relative shrink-0 text-[#393939] text-center w-[687px] whitespace-pre-wrap" data-name="Header Container">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] min-w-full relative shrink-0 text-[24px] tracking-[-0.48px] w-[min-content]">Technology</p>
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.4] relative shrink-0 text-[36px] tracking-[-0.72px] w-[732px]">Technical Debt Slows Innovation</p>
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] min-w-full relative shrink-0 text-[24px] tracking-[-0.48px] w-[min-content]">Every engineering team faces the same challenge. Legacy code accumulates faster than teams can address it.</p>
    </div>
  );
}

function TagContainer() {
  return (
    <div className="bg-white content-stretch flex h-[38px] items-center justify-center px-[8px] relative rounded-[8px] shrink-0" data-name="Tag Container">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[27px] not-italic relative shrink-0 text-[#0f1629] text-[18px] text-center">Unstructured Projects</p>
    </div>
  );
}

function StatisticContainer() {
  return (
    <div className="content-stretch flex gap-[12px] items-center leading-[1.4] not-italic relative shrink-0 text-[#393939] w-[326px]" data-name="Statistic Container">
      <p className="font-['Times_New_Roman:Regular',sans-serif] relative shrink-0 text-[80px] tracking-[-1.6px]">1%</p>
      <p className="font-['Poppins:Medium',sans-serif] opacity-80 relative shrink-0 text-[16px] tracking-[-0.32px] w-[160px] whitespace-pre-wrap">bypassing website blocks</p>
    </div>
  );
}

function HeaderContainer1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[24px] top-[32px]" data-name="Header Container">
      <TagContainer />
      <StatisticContainer />
    </div>
  );
}

function ProgressBarContainer() {
  return (
    <div className="absolute contents left-[32px] top-[207px]" data-name="Progress Bar Container">
      <div className="absolute bg-[#c3dcd5] h-[8px] left-[32px] rounded-[24px] top-[207px] w-[247px]" data-name="Progress Bar" />
      <div className="absolute bg-[#0f7c41] h-[8px] left-[32px] rounded-[24px] top-[207px] w-[15px]" data-name="Progress Indicator" />
    </div>
  );
}

function Image() {
  return (
    <div className="bg-[#f3f3f3] flex-[1_0_0] min-h-px min-w-px overflow-clip relative rounded-[12px] w-full" data-name="image">
      <HeaderContainer1 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[25.2px] left-[24px] not-italic opacity-80 text-[#64748b] text-[14.4px] top-[398px] w-[307px] whitespace-pre-wrap">Hard to navigate legacy systems with scattered files, inconsistent naming, and no clear architecture.</p>
      <ProgressBarContainer />
    </div>
  );
}

function Container25() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start p-[8px] relative rounded-[12px] self-stretch shrink-0 w-[434px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#e2e0eb] border-solid inset-[-2px] pointer-events-none rounded-[14px]" />
      <Image />
    </div>
  );
}

function Heat() {
  return (
    <div className="-translate-y-1/2 absolute h-[2220px] left-[-83px] overflow-clip top-1/2 w-[1490px]" data-name="heat">
      <div className="absolute left-[609px] size-[940px] top-[634px]" data-name="Sun">
        <div className="absolute inset-[-21.6%_-27.02%_-38.62%_-33.19%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1506 1506">
            <g filter="url(#filter0_df_1_2767)" id="Sun">
              <circle cx="782" cy="673" fill="url(#paint0_radial_1_2767)" r="470" shapeRendering="crispEdges" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="1506" id="filter0_df_1_2767" width="1506" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="dilate" radius="50" result="effect1_dropShadow_1_2767" />
                <feOffset dx="-29" dy="80" />
                <feGaussianBlur stdDeviation="116.5" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.188583 0 0 0 0 0.660419 0 0 0 0 0.405022 0 0 0 0.48 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_2767" />
                <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_2767" mode="normal" result="shape" />
                <feGaussianBlur result="effect2_foregroundBlur_1_2767" stdDeviation="2.5" />
              </filter>
              <radialGradient cx="0" cy="0" gradientTransform="translate(688 355.75) rotate(40.8919) scale(746.085)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_2767" r="1">
                <stop stopColor="#0F7C41" />
                <stop offset="0.530494" stopColor="#1B9352" />
                <stop offset="0.854167" stopColor="#259A5A" stopOpacity="0.6" />
                <stop offset="1" stopColor="#299B5D" stopOpacity="0.1" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-[2220px] left-0 mix-blend-overlay top-0 w-[1490px]" data-name="Texture">
        <div aria-hidden="true" className="absolute bg-size-[235px_235px] bg-top-left inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url('${imgTexture}')` }} />
      </div>
    </div>
  );
}

function LogoBlock() {
  return (
    <div className="h-[28px] overflow-clip relative shrink-0 w-[158px]" data-name="LOGO BLOCK">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[27px] left-0 not-italic text-[#0f1629] text-[18px] top-px">Security Exposure</p>
    </div>
  );
}

function LogoContainer() {
  return (
    <div className="bg-[#f3f3f3] content-stretch flex items-center justify-center pb-[6px] pl-[9px] pr-[8px] pt-[4px] relative rounded-[8px] shrink-0" data-name="Logo Container">
      <LogoBlock />
    </div>
  );
}

function StatsContainer() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[326px]" data-name="Stats Container">
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#393939] text-[80px] tracking-[-1.6px]">99%</p>
    </div>
  );
}

function InfoContainer() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[24px] top-[32px]" data-name="Info Container">
      <LogoContainer />
      <StatsContainer />
    </div>
  );
}

function Rectangle() {
  return <div className="absolute bg-[rgba(255,255,255,0.34)] inset-[67.36%_0_0_67.36%] rounded-[3.387px]" data-name="Rectangle" />;
}

function Rectangle1() {
  return <div className="absolute bg-[rgba(255,255,255,0.34)] inset-[67.36%_33.68%_0_33.68%] rounded-[3.387px]" data-name="Rectangle" />;
}

function Rectangle2() {
  return <div className="absolute bg-[rgba(255,255,255,0.34)] inset-[67.36%_67.36%_0_0] rounded-[3.387px]" data-name="Rectangle" />;
}

function Rectangle3() {
  return <div className="absolute bg-[rgba(255,255,255,0.34)] inset-[30.49%_0_36.86%_67.36%] rounded-[3.387px]" data-name="Rectangle" />;
}

function Frame2() {
  return (
    <div className="absolute left-0 size-[19.904px] top-0" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9044 19.9044">
        <g id="Frame">
          <rect fill="var(--fill-0, #468EE5)" height="19.9044" rx="9.9522" width="19.9044" />
          <path d={svgPaths.p11527f80} id="Vector" stroke="var(--stroke-0, white)" strokeWidth="1.53111" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[34.733px] left-[calc(50%+1.4px)] top-[calc(50%-0.42px)] w-[22.553px]" data-name="Group">
      <div className="absolute inset-[-4.55%_-15.77%_-15.93%_-15.77%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.6659 41.8456">
          <g filter="url(#filter0_d_1_2882)" id="Group">
            <path d={svgPaths.p153c07f0} fill="var(--fill-0, white)" id="arrow border" />
            <path clipRule="evenodd" d={svgPaths.p2ab2e400} fill="var(--fill-0, #393939)" fillRule="evenodd" id="arrow" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="41.8456" id="filter0_d_1_2882" width="29.6659" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="1.97586" />
              <feGaussianBlur stdDeviation="1.77827" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.65 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_2882" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_2882" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Rectangle4() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.34)] h-[119px] left-[100px] overflow-clip rounded-[3.387px] top-[111px] w-[96px]" data-name="Rectangle">
      <div className="absolute bg-[#cef9e9] inset-[9.52%] rounded-[6.774px]" data-name="Rectangle" />
      <div className="absolute left-[30.45px] overflow-clip size-[35.565px] top-[30.49px]" data-name="Lock Icon">
        <div className="absolute inset-[12.5%_16.67%]" data-name="Vector">
          <div className="absolute inset-[-5.56%_-6.25%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.6741 29.6379">
              <path d={svgPaths.p28b2e400} id="Vector" stroke="var(--stroke-0, #0F7C41)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.96379" />
            </svg>
          </div>
        </div>
      </div>
      <Frame2 />
      <div className="absolute flex items-center justify-center left-[-3.42px] size-[47.421px] top-[51.66px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="overflow-clip relative size-[47.421px]" data-name="Cursor">
            <Group />
          </div>
        </div>
      </div>
    </div>
  );
}

function Rectangle5() {
  return <div className="absolute bg-[rgba(255,255,255,0.34)] inset-[30.49%_67.36%_36.86%_0] rounded-[3.387px]" data-name="Rectangle" />;
}

function Rectangle6() {
  return <div className="absolute bg-[rgba(255,255,255,0.34)] left-[199.04px] rounded-[3.387px] size-[96.46px] top-0" data-name="Rectangle" />;
}

function Rectangle7() {
  return <div className="absolute bg-[rgba(255,255,255,0.34)] left-[99.52px] rounded-[3.387px] size-[96.46px] top-0" data-name="Rectangle" />;
}

function Rectangle8() {
  return <div className="absolute bg-[rgba(255,255,255,0.34)] left-0 rounded-[3.387px] size-[96.46px] top-0" data-name="Rectangle" />;
}

function Frame1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[364px] left-1/2 top-[calc(50%-25px)] w-[296px]" data-name="Frame">
      <Rectangle />
      <Rectangle1 />
      <Rectangle2 />
      <Rectangle3 />
      <Rectangle4 />
      <Rectangle5 />
      <Rectangle6 />
      <Rectangle7 />
      <Rectangle8 />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0)] h-[442px] left-[509px] rounded-[1.531px] top-[24px] w-[306px]" data-name="Frame">
      <div aria-hidden="true" className="absolute border-[#d6d6d6] border-[0.766px] border-solid inset-[-0.766px] pointer-events-none rounded-[2.2969999999999997px]" />
      <div className="-translate-y-1/2 absolute flex h-[19.904px] items-center justify-center left-[-10.72px] top-[calc(50%-14.85px)] w-[10.718px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[10.718px] relative w-[19.904px]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
              <g id="Vector" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute bg-[#dfdfdf] bottom-[46px] h-[0.766px] left-0 right-[-0.22px]" data-name="Rectangle" />
      <Frame1 />
    </div>
  );
}

function ProgressBarContainer1() {
  return (
    <div className="absolute contents left-[32px] top-[207px]" data-name="Progress Bar Container">
      <div className="absolute bg-[#d9d9d9] h-[8px] left-[32px] rounded-[24px] top-[207px] w-[247px]" data-name="Progress Bar" />
      <div className="absolute bg-[#0f7c41] h-[8px] left-[32px] rounded-[24px] top-[207px] w-[244px]" data-name="Progress Bar Background" />
    </div>
  );
}

function Image1() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px overflow-clip relative rounded-[12px] w-full" data-name="image">
      <Heat />
      <InfoContainer />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[25.2px] left-[24px] not-italic opacity-80 text-[#64748b] text-[14.4px] top-[398px] w-[388px] whitespace-pre-wrap">Unsafe patterns in production code including hardcoded credentials, injection vulnerabilities, and outdated dependencies.</p>
      <Frame />
      <ProgressBarContainer1 />
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-white flex-[1_0_0] h-[490px] min-h-px min-w-px relative rounded-[12px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#e2e0eb] border-solid inset-[-2px] pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col items-start p-[8px] relative size-full">
        <Image1 />
      </div>
    </div>
  );
}

function ContentRow() {
  return (
    <div className="content-stretch flex gap-[12px] items-start justify-center relative shrink-0 w-full" data-name="Content Row">
      <Container25 />
      <Container26 />
    </div>
  );
}

function ContentContainer() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Content Container">
      <ContentRow />
    </div>
  );
}

function Block2() {
  return (
    <div className="content-stretch flex flex-col gap-[136px] items-center relative shrink-0 w-full" data-name="Block 2">
      <HeaderContainer />
      <ContentContainer />
    </div>
  );
}

function Container27() {
  return <div className="absolute bg-gradient-to-b from-white h-[1386.569px] left-0 to-white top-0 via-1/2 via-[#f8fafc] w-[1348.784px]" data-name="Container" />;
}

function Container28() {
  return <div className="absolute blur-[140.596px] h-[468.653px] left-[205.74px] opacity-25 rounded-[31450728px] top-0 w-[937.306px]" data-name="Container" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 937.31 468.65\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(0 -52.397 -52.397 0 468.65 234.33)\\'><stop stop-color=\\'rgba(219,234,254,1)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(164,176,191,0.75)\\' offset=\\'0.175\\'/><stop stop-color=\\'rgba(110,117,127,0.5)\\' offset=\\'0.35\\'/><stop stop-color=\\'rgba(55,59,64,0.25)\\' offset=\\'0.525\\'/><stop stop-color=\\'rgba(0,0,0,0)\\' offset=\\'0.7\\'/></radialGradient></defs></svg>')" }} />;
}

function Container32() {
  return <div className="absolute bg-[#2563eb] left-[18.75px] rounded-[31450728px] size-[7.03px] top-[17.11px]" data-name="Container" />;
}

function Text11() {
  return (
    <div className="absolute h-[22.495px] left-[35.15px] top-[9.37px] w-[90.684px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22.495px] left-[46px] not-italic text-[#2563eb] text-[14.997px] text-center top-[-0.47px]">The Solution</p>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute bg-[rgba(37,99,235,0.04)] border-[0.937px] border-[rgba(37,99,235,0.1)] border-solid h-[43.116px] left-[573.05px] rounded-[31450728px] top-0 w-[146.454px]" data-name="Container">
      <Container32 />
      <Text11 />
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[47.129px] left-0 top-[71.24px] w-[1292.546px]" data-name="Heading 2">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[47.147px] left-[646.27px] not-italic text-[#0f1629] text-[40.998px] text-center top-[-0.7px] tracking-[-1.2299px]">Autonomous Code Repair Engine</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[68.892px] left-[252.6px] top-[141.8px] w-[787.337px]" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[34.446px] left-[393.86px] not-italic text-[#64748b] text-[19.683px] text-center top-[-1.17px] w-[698.293px] whitespace-pre-wrap">Not a chatbot. Not a linter. A full project transformation engine that fixes and restructures your entire codebase.</p>
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[210.689px] relative shrink-0 w-full" data-name="Container">
      <Container31 />
      <Heading />
      <Paragraph />
    </div>
  );
}

function Container35() {
  return <div className="absolute bg-[rgba(37,99,235,0.02)] blur-[70.298px] left-[255.42px] rounded-[31450728px] size-[374.923px] top-0" data-name="Container" />;
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[23.433px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.4327 23.4327">
        <g id="Icon">
          <path d={svgPaths.p23fba180} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.95272" />
        </g>
      </svg>
    </div>
  );
}

function Container38() {
  return (
    <div className="bg-[#eff6ff] relative rounded-[18.746px] shrink-0 size-[56.238px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon10 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[35.149px] relative shrink-0 w-[174.676px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[35.149px] left-0 not-italic text-[#0f1629] text-[23.433px] top-[-0.7px]">Auto-Fix Issues</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex gap-[14.06px] h-[56.238px] items-center relative shrink-0 w-full" data-name="Container">
      <Container38 />
      <Heading1 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[60.368px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[30.181px] left-0 not-italic text-[#64748b] text-[17.246px] top-0 w-[515.518px] whitespace-pre-wrap">Detects syntax errors, vulnerabilities, and quality issues using a hybrid architecture.</p>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[18.746px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7461 18.7461">
        <g id="Icon">
          <path d={svgPaths.p386ba240} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p2221640} id="Vector_2" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
        </g>
      </svg>
    </div>
  );
}

function Container41() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex items-center justify-center left-[17.34px] rounded-[18.746px] size-[37.492px] top-[19.68px]" data-name="Container">
      <Icon11 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[23.901px] left-0 top-0 w-[201.609px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[23.901px] left-0 not-italic text-[#0f1629] text-[15.934px] top-[-0.47px]">Pattern-based fixes</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute h-[21.924px] left-0 top-[23.9px] w-[201.609px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21.933px] left-0 not-italic text-[#94a3b8] text-[14.622px] top-[-0.47px]">{`Instant regex & rule matching`}</p>
    </div>
  );
}

function Container42() {
  return (
    <div className="absolute h-[45.825px] left-[71.24px] top-[17.34px] w-[201.609px]" data-name="Container">
      <Paragraph2 />
      <Paragraph3 />
    </div>
  );
}

function Container40() {
  return (
    <div className="bg-[rgba(248,250,252,0.8)] h-[80.506px] relative rounded-[18.746px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.937px] border-[rgba(0,0,0,0.03)] border-solid inset-0 pointer-events-none rounded-[18.746px]" />
      <Container41 />
      <Container42 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[18.746px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7461 18.7461">
        <g id="Icon">
          <path d={svgPaths.p2de1e740} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p3edeaa30} id="Vector_2" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
        </g>
      </svg>
    </div>
  );
}

function Container44() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex items-center justify-center left-[17.34px] rounded-[18.746px] size-[37.492px] top-[19.68px]" data-name="Container">
      <Icon12 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[23.901px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[23.901px] left-0 not-italic text-[#0f1629] text-[15.934px] top-[-0.47px]">AST analysis</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[21.924px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21.933px] left-0 not-italic text-[#94a3b8] text-[14.622px] top-[-0.47px]">Deep structural understanding</p>
    </div>
  );
}

function Container45() {
  return (
    <div className="absolute content-stretch flex flex-col h-[45.825px] items-start left-[71.24px] top-[17.34px] w-[210.264px]" data-name="Container">
      <Paragraph4 />
      <Paragraph5 />
    </div>
  );
}

function Container43() {
  return (
    <div className="bg-[rgba(248,250,252,0.8)] h-[80.506px] relative rounded-[18.746px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.937px] border-[rgba(0,0,0,0.03)] border-solid inset-0 pointer-events-none rounded-[18.746px]" />
      <Container44 />
      <Container45 />
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[18.746px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7461 18.7461">
        <g id="Icon">
          <path d={svgPaths.p2cd1db00} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p378dbc00} id="Vector_2" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p26d15880} id="Vector_3" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p201fe200} id="Vector_4" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p18f95e40} id="Vector_5" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p12332100} id="Vector_6" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p1e058400} id="Vector_7" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p373ff240} id="Vector_8" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p2907f228} id="Vector_9" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
        </g>
      </svg>
    </div>
  );
}

function Container47() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex items-center justify-center left-[17.34px] rounded-[18.746px] size-[37.492px] top-[19.68px]" data-name="Container">
      <Icon13 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[23.901px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[23.901px] left-0 not-italic text-[#0f1629] text-[15.934px] top-[-0.47px]">AI reasoning</p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[21.924px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21.933px] left-0 not-italic text-[#94a3b8] text-[14.622px] top-[-0.47px]">Complex contextual problem solving</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="absolute content-stretch flex flex-col h-[45.825px] items-start left-[71.24px] top-[17.34px] w-[251.594px]" data-name="Container">
      <Paragraph6 />
      <Paragraph7 />
    </div>
  );
}

function Container46() {
  return (
    <div className="bg-[rgba(248,250,252,0.8)] h-[80.506px] relative rounded-[18.746px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.937px] border-[rgba(0,0,0,0.03)] border-solid inset-0 pointer-events-none rounded-[18.746px]" />
      <Container47 />
      <Container48 />
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col gap-[14.06px] h-[269.637px] items-start relative shrink-0 w-full" data-name="Container">
      <Container40 />
      <Container43 />
      <Container46 />
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32.806px] h-[451.855px] items-start left-[37.49px] top-[37.49px] w-[555.354px]" data-name="Container">
      <Container37 />
      <Paragraph1 />
      <Container39 />
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] border-[0.937px] border-[rgba(37,99,235,0.08)] border-solid h-[528.714px] left-0 overflow-clip rounded-[28.119px] shadow-[0px_1.172px_3.515px_0px_rgba(0,0,0,0.02)] top-0 w-[632.213px]" data-name="Container">
      <Container35 />
      <Container36 />
    </div>
  );
}

function Container50() {
  return <div className="absolute bg-[rgba(16,185,129,0.02)] blur-[70.298px] left-[255.42px] rounded-[31450728px] size-[374.923px] top-0" data-name="Container" />;
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[23.433px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.4327 23.4327">
        <g id="Icon">
          <path d={svgPaths.p2a27600} id="Vector" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.95272" />
          <path d={svgPaths.p11b39900} id="Vector_2" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.95272" />
          <path d={svgPaths.p397afe80} id="Vector_3" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.95272" />
          <path d={svgPaths.p2474d3c0} id="Vector_4" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.95272" />
        </g>
      </svg>
    </div>
  );
}

function Container53() {
  return (
    <div className="bg-[#f0fdf4] relative rounded-[18.746px] shrink-0 size-[56.238px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon14 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[35.149px] relative shrink-0 w-[211.494px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[35.149px] left-0 not-italic text-[#0f1629] text-[23.433px] top-[-0.7px]">Organize Structure</p>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex gap-[14.06px] h-[56.238px] items-center relative shrink-0 w-full" data-name="Container">
      <Container53 />
      <Heading2 />
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[60.368px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[30.181px] left-0 not-italic text-[#64748b] text-[17.246px] top-0 w-[466.31px] whitespace-pre-wrap">Creates industry-standard folder architecture. Moves and categorizes files intelligently.</p>
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[18.746px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7461 18.7461">
        <g id="Icon">
          <path d={svgPaths.p3ca88700} id="Vector" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p13e5fd00} id="Vector_2" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p2f4e3400} id="Vector_3" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.pe2e2080} id="Vector_4" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
        </g>
      </svg>
    </div>
  );
}

function Container56() {
  return (
    <div className="absolute bg-[#f0fdf4] content-stretch flex items-center justify-center left-[17.34px] rounded-[18.746px] size-[37.492px] top-[19.68px]" data-name="Container">
      <Icon15 />
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="absolute h-[23.901px] left-0 top-0 w-[210.44px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[23.901px] left-0 not-italic text-[#0f1629] text-[15.934px] top-[-0.47px]">Smart file organization</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="absolute h-[21.924px] left-0 top-[23.9px] w-[210.44px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21.933px] left-0 not-italic text-[#94a3b8] text-[14.622px] top-[-0.47px]">Industry-standard architecture</p>
    </div>
  );
}

function Container57() {
  return (
    <div className="absolute h-[45.825px] left-[71.24px] top-[17.34px] w-[210.44px]" data-name="Container">
      <Paragraph9 />
      <Paragraph10 />
    </div>
  );
}

function Container55() {
  return (
    <div className="bg-[rgba(248,250,252,0.8)] h-[80.506px] relative rounded-[18.746px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.937px] border-[rgba(0,0,0,0.03)] border-solid inset-0 pointer-events-none rounded-[18.746px]" />
      <Container56 />
      <Container57 />
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[18.746px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7461 18.7461">
        <g id="Icon">
          <path d={svgPaths.p1f72bc00} id="Vector" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p7ebd980} id="Vector_2" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d="M1.56215 11.7164H9.37303" id="Vector_3" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.pd2e2d80} id="Vector_4" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
        </g>
      </svg>
    </div>
  );
}

function Container59() {
  return (
    <div className="absolute bg-[#f0fdf4] content-stretch flex items-center justify-center left-[17.34px] rounded-[18.746px] size-[37.492px] top-[19.68px]" data-name="Container">
      <Icon16 />
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[23.901px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[23.901px] left-0 not-italic text-[#0f1629] text-[15.934px] top-[-0.47px]">Broken import repair</p>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="h-[21.924px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21.933px] left-0 not-italic text-[#94a3b8] text-[14.622px] top-[-0.47px]">Auto-updates all references</p>
    </div>
  );
}

function Container60() {
  return (
    <div className="absolute content-stretch flex flex-col h-[45.825px] items-start left-[71.24px] top-[17.34px] w-[192.353px]" data-name="Container">
      <Paragraph11 />
      <Paragraph12 />
    </div>
  );
}

function Container58() {
  return (
    <div className="bg-[rgba(248,250,252,0.8)] h-[80.506px] relative rounded-[18.746px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.937px] border-[rgba(0,0,0,0.03)] border-solid inset-0 pointer-events-none rounded-[18.746px]" />
      <Container59 />
      <Container60 />
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[18.746px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.7461 18.7461">
        <g id="Icon">
          <path d={svgPaths.p301b570} id="Vector" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
          <path d={svgPaths.p50a8e80} id="Vector_2" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56218" />
        </g>
      </svg>
    </div>
  );
}

function Container62() {
  return (
    <div className="absolute bg-[#f0fdf4] content-stretch flex items-center justify-center left-[17.34px] rounded-[18.746px] size-[37.492px] top-[19.68px]" data-name="Container">
      <Icon17 />
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[23.901px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[23.901px] left-0 not-italic text-[#0f1629] text-[15.934px] top-[-0.47px]">Config file updates</p>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="h-[21.924px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21.933px] left-0 not-italic text-[#94a3b8] text-[14.622px] top-[-0.47px]">Keeps everything in sync</p>
    </div>
  );
}

function Container63() {
  return (
    <div className="absolute content-stretch flex flex-col h-[45.825px] items-start left-[71.24px] top-[17.34px] w-[173.856px]" data-name="Container">
      <Paragraph13 />
      <Paragraph14 />
    </div>
  );
}

function Container61() {
  return (
    <div className="bg-[rgba(248,250,252,0.8)] h-[80.506px] relative rounded-[18.746px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.937px] border-[rgba(0,0,0,0.03)] border-solid inset-0 pointer-events-none rounded-[18.746px]" />
      <Container62 />
      <Container63 />
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col gap-[14.06px] h-[269.637px] items-start relative shrink-0 w-full" data-name="Container">
      <Container55 />
      <Container58 />
      <Container61 />
    </div>
  );
}

function Container51() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[32.806px] h-[451.855px] items-start left-[37.49px] top-[37.49px] w-[555.354px]" data-name="Container">
      <Container52 />
      <Paragraph8 />
      <Container54 />
    </div>
  );
}

function Container49() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] border-[0.937px] border-[rgba(16,185,129,0.08)] border-solid h-[528.714px] left-[660.33px] overflow-clip rounded-[28.119px] shadow-[0px_1.172px_3.515px_0px_rgba(0,0,0,0.02)] top-0 w-[632.213px]" data-name="Container">
      <Container50 />
      <Container51 />
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[528.714px] relative shrink-0 w-full" data-name="Container">
      <Container34 />
      <Container49 />
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[93.731px] h-[1086.631px] items-start left-0 px-[28.119px] top-[149.97px] w-[1348.784px]" data-name="Container">
      <Container30 />
      <Container33 />
    </div>
  );
}

function Section() {
  return (
    <div className="h-[983px] overflow-clip relative shrink-0 w-[1348.549px]" data-name="Section">
      <Container27 />
      <Container28 />
      <Container29 />
    </div>
  );
}

function Container68() {
  return <div className="bg-[#ff6467] rounded-[32702742px] shrink-0 size-[9.746px]" data-name="Container" />;
}

function Text12() {
  return (
    <div className="h-[22.797px] relative shrink-0 w-[48.518px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22.806px] left-0 not-italic text-[#fb2c36] text-[15.204px] top-[-0.49px]">Before</p>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex gap-[9.746px] h-[22.797px] items-center relative shrink-0 w-full" data-name="Container">
      <Container68 />
      <Text12 />
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="h-[21.335px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Consolas:Regular',sans-serif] leading-[0] left-0 not-italic text-[#94a3b8] text-[14.229px] top-[-0.49px]">
        <span className="leading-[21.344px]">{`src/app.js `}</span>
        <span className="leading-[21.344px] text-[#ff6467]">{`// 847 lines`}</span>
      </p>
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="h-[21.335px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Consolas:Regular',sans-serif] leading-[0] left-0 not-italic text-[#94a3b8] text-[14.229px] top-[-0.49px]">
        <span className="leading-[21.344px]">{`utils.js `}</span>
        <span className="leading-[21.344px] text-[#ffb900]">{`// no types`}</span>
      </p>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="h-[21.335px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Consolas:Regular',sans-serif] leading-[0] left-0 not-italic text-[#94a3b8] text-[14.229px] top-[-0.49px]">
        <span className="leading-[21.344px]">{`helper.js `}</span>
        <span className="leading-[21.344px] text-[#ff6467]">{`// dead code`}</span>
      </p>
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="h-[21.335px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Consolas:Regular',sans-serif] leading-[0] left-0 not-italic text-[#94a3b8] text-[14.229px] top-[-0.49px]">
        <span className="leading-[21.344px]">{`config.json `}</span>
        <span className="leading-[21.344px] text-[#ffb900]">{`// hardcoded`}</span>
      </p>
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex flex-col gap-[7.31px] h-[107.269px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph15 />
      <Paragraph16 />
      <Paragraph17 />
      <Paragraph18 />
    </div>
  );
}

function Container66() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14.619px] h-[144.685px] items-start left-0 top-0 w-[395.36px]" data-name="Container">
      <Container67 />
      <Container69 />
    </div>
  );
}

function Container72() {
  return <div className="bg-gradient-to-r from-[rgba(0,0,0,0)] h-[1.218px] shrink-0 to-[rgba(37,99,235,0.3)] w-[77.97px]" data-name="Container" />;
}

function Icon18() {
  return (
    <div className="relative shrink-0 size-[19.492px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.4924 19.4924">
        <g id="Icon">
          <path d="M4.06094 9.74615H15.4315" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.62437" />
          <path d={svgPaths.p4f304c0} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.62437" />
        </g>
      </svg>
    </div>
  );
}

function Container73() {
  return (
    <div className="bg-gradient-to-b from-[#2563eb] relative rounded-[19.492px] shadow-[0px_4.873px_19.492px_0px_rgba(37,99,235,0.25)] shrink-0 size-[48.731px] to-[#1d4ed8]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon18 />
      </div>
    </div>
  );
}

function Container74() {
  return <div className="bg-gradient-to-l from-[rgba(0,0,0,0)] h-[1.218px] shrink-0 to-[rgba(16,185,129,0.3)] w-[77.97px]" data-name="Container" />;
}

function Container71() {
  return (
    <div className="h-[48.731px] relative shrink-0 w-[233.909px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[14.619px] items-center relative size-full">
        <Container72 />
        <Container73 />
        <Container74 />
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="absolute content-stretch flex h-[48.731px] items-start justify-center left-[434.35px] pr-[0.015px] top-[47.97px] w-[395.376px]" data-name="Container">
      <Container71 />
    </div>
  );
}

function Container77() {
  return <div className="bg-[#00d492] rounded-[32702742px] shrink-0 size-[9.746px]" data-name="Container" />;
}

function Text13() {
  return (
    <div className="h-[22.797px] relative shrink-0 w-[36.563px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-full absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22.806px] left-[38px] not-italic text-[#00bc7d] text-[15.204px] text-right top-[-0.49px]">After</p>
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex gap-[9.746px] h-[22.797px] items-center justify-end relative shrink-0 w-full" data-name="Container">
      <Container77 />
      <Text13 />
    </div>
  );
}

function Icon19() {
  return (
    <div className="absolute left-[380.74px] size-[14.619px] top-[3.82px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6193 14.6193">
        <g clipPath="url(#clip0_1_3352)" id="Icon">
          <path d={svgPaths.p3423700} id="Vector" stroke="var(--stroke-0, #00D492)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.21827" />
          <path d={svgPaths.p1d3fad80} id="Vector_2" stroke="var(--stroke-0, #00D492)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.21827" />
        </g>
        <defs>
          <clipPath id="clip0_1_3352">
            <rect fill="white" height="14.6193" width="14.6193" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Paragraph19() {
  return (
    <div className="h-[21.335px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-full absolute font-['Consolas:Regular',sans-serif] leading-[21.344px] left-[380.87px] not-italic text-[#94a3b8] text-[14.229px] text-right top-[-0.49px]">{`src/components/ `}</p>
      <Icon19 />
    </div>
  );
}

function Icon20() {
  return (
    <div className="absolute left-[380.74px] size-[14.619px] top-[3.82px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6193 14.6193">
        <g clipPath="url(#clip0_1_2718)" id="Icon">
          <path d={svgPaths.p1d400300} id="Vector" stroke="var(--stroke-0, #00D492)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.21827" />
          <path d={svgPaths.p13da6400} id="Vector_2" stroke="var(--stroke-0, #00D492)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.21827" />
        </g>
        <defs>
          <clipPath id="clip0_1_2718">
            <rect fill="white" height="14.6193" width="14.6193" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Paragraph20() {
  return (
    <div className="h-[21.335px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-full absolute font-['Consolas:Regular',sans-serif] leading-[21.344px] left-[380.98px] not-italic text-[#94a3b8] text-[14.229px] text-right top-[-0.49px]">{`src/utils/ `}</p>
      <Icon20 />
    </div>
  );
}

function Icon21() {
  return (
    <div className="absolute left-[380.74px] size-[14.619px] top-[3.82px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6193 14.6193">
        <g clipPath="url(#clip0_1_3278)" id="Icon">
          <path d={svgPaths.p1dde0900} id="Vector" stroke="var(--stroke-0, #00D492)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.21827" />
          <path d={svgPaths.p39e5cb80} id="Vector_2" stroke="var(--stroke-0, #00D492)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.21827" />
        </g>
        <defs>
          <clipPath id="clip0_1_3278">
            <rect fill="white" height="14.6193" width="14.6193" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Paragraph21() {
  return (
    <div className="h-[21.335px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-full absolute font-['Consolas:Regular',sans-serif] leading-[21.344px] left-[380.51px] not-italic text-[#94a3b8] text-[14.229px] text-right top-[-0.49px]">{`src/services/ `}</p>
      <Icon21 />
    </div>
  );
}

function Icon22() {
  return (
    <div className="absolute left-[380.74px] size-[14.619px] top-[3.82px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6193 14.6193">
        <g clipPath="url(#clip0_1_3339)" id="Icon">
          <path d={svgPaths.p1002d400} id="Vector" stroke="var(--stroke-0, #00D492)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.21827" />
          <path d={svgPaths.p20ba2fc0} id="Vector_2" stroke="var(--stroke-0, #00D492)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.21827" />
        </g>
        <defs>
          <clipPath id="clip0_1_3339">
            <rect fill="white" height="14.6193" width="14.6193" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Paragraph22() {
  return (
    <div className="h-[21.335px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-full absolute font-['Consolas:Regular',sans-serif] leading-[21.344px] left-[380.98px] not-italic text-[#94a3b8] text-[14.229px] text-right top-[-0.49px]">{`src/types/ `}</p>
      <Icon22 />
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col gap-[7.31px] h-[107.269px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph19 />
      <Paragraph20 />
      <Paragraph21 />
      <Paragraph22 />
    </div>
  );
}

function Container75() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[14.619px] h-[144.685px] items-start left-[868.71px] top-0 w-[395.36px]" data-name="Container">
      <Container76 />
      <Container78 />
    </div>
  );
}

function Container65() {
  return (
    <div className="h-[144.685px] relative shrink-0 w-full" data-name="Container">
      <Container66 />
      <Container70 />
      <Container75 />
    </div>
  );
}

function Container64() {
  return (
    <div className="bg-[rgba(255,255,255,0.6)] content-stretch flex flex-col h-[224.604px] items-start pb-[0.975px] pl-[39.959px] pr-[39.96px] pt-[39.959px] relative rounded-[29.239px] shrink-0 w-[1344px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.975px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[29.239px] shadow-[0px_1.218px_3.655px_0px_rgba(0,0,0,0.02)]" />
      <Container65 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[687px]">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#393939] text-[24px] text-center tracking-[-0.48px] w-full whitespace-pre-wrap">Your multifunctional tool</p>
    </div>
  );
}

function TextContainer1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" data-name="Text container">
      <Frame6 />
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.02] not-italic relative shrink-0 text-[#393939] text-[56px] tracking-[-1.12px]">No AI magic. Just high-performance tech.</p>
    </div>
  );
}

function Giant1() {
  return (
    <div className="h-[986.71px] overflow-clip relative rounded-[35.815px] w-[1103.11px]" data-name="giant">
      <div className="absolute left-[-738.58px] size-[1695.949px] top-[-912.99px]" data-name="Sun">
        <div className="absolute inset-[-23.45%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2491.33 2491.33">
            <g filter="url(#filter0_ddgf_1_2973)" id="Sun">
              <circle cx="1245.66" cy="1245.66" fill="url(#paint0_radial_1_2973)" r="847.974" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="2491.33" id="filter0_ddgf_1_2973" width="2491.33" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="dilate" radius="18.5179" result="effect1_dropShadow_1_2973" />
                <feOffset dx="-13.4255" dy="37.0359" />
                <feGaussianBlur stdDeviation="57.8686" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.626667 0 0 0 0 0.619608 0 0 0 0 0.690196 0 0 0 0.5 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_2973" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="dilate" radius="4.62948" result="effect2_dropShadow_1_2973" />
                <feOffset dy="6.01833" />
                <feGaussianBlur stdDeviation="46.2949" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.380392 0 0 0 0 0.996078 0 0 0 1 0" />
                <feBlend in2="effect1_dropShadow_1_2973" mode="normal" result="effect2_dropShadow_1_2973" />
                <feBlend in="SourceGraphic" in2="effect2_dropShadow_1_2973" mode="normal" result="shape" />
                <feTurbulence baseFrequency="0.039318952709436417 0.039318952709436417" numOctaves="3" seed="2334" type="fractalNoise" />
                <feDisplacementMap height="100%" in="shape" result="displacedImage" scale="19.850168228149414" width="100%" xChannelSelector="R" yChannelSelector="G" />
                <feMerge result="effect3_texture_1_2973">
                  <feMergeNode in="displacedImage" />
                </feMerge>
                <feGaussianBlur result="effect4_foregroundBlur_1_2973" stdDeviation="198.845" />
              </filter>
              <radialGradient cx="0" cy="0" gradientTransform="translate(1076.07 673.281) rotate(51.6927) scale(1605.49)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_2973" r="1">
                <stop offset="0.261559" stopColor="#0F7C41" />
                <stop offset="0.808142" stopColor="#0F7C41" />
                <stop offset="0.854167" stopColor="#0061FE" />
                <stop offset="1" stopColor="#0061FE" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-[2381.492px] left-0 mix-blend-overlay top-[-134.09px] w-[1598.389px]" data-name="Texture">
        <div aria-hidden="true" className="absolute bg-size-[252.09487080574036px_252.09487080574036px] bg-top-left inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url('${imgTexture}')` }} />
      </div>
    </div>
  );
}

function GrainDarkTexture2() {
  return (
    <div className="absolute h-[1059.958px] left-[-141.57px] mix-blend-soft-light opacity-80 overflow-clip rounded-[38.474px] top-[-94.33px] w-[1184.999px]" data-name="Grain-Dark-Texture">
      <div className="absolute inset-[-0.91%_0_-0.55%_0]" data-name="Background Image">
        <img alt="" className="absolute inset-0 max-w-none mix-blend-color-burn object-cover opacity-80 pointer-events-none size-full" src={imgBackgroundImage} />
      </div>
    </div>
  );
}

function ImageContainer1() {
  return (
    <div className="h-[914.792px] relative rounded-[33.387px] w-[1028.307px]" data-name="Image Container">
      <div className="absolute flex h-[1461.169px] items-center justify-center left-[-247.43px] top-[-475.32px] w-[1478.277px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[39.03deg]">
          <Giant1 />
        </div>
      </div>
      <GrainDarkTexture2 />
    </div>
  );
}

function Dot() {
  return (
    <div className="absolute left-[240.66px] size-[6.547px] top-[321.31px]" data-name="Dot">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Dot" opacity="0">
          <circle cx="3.27348" cy="3.27348" fill="var(--fill-0, #EDEDED)" id="Ellipse 1" r="3.81905" stroke="var(--stroke-0, #F9F9FB)" strokeWidth="1.09116" />
          <circle cx="3.27348" cy="3.27348" fill="var(--fill-0, #EDEDED)" id="Ellipse 2" r="3.00069" stroke="var(--stroke-0, #0F7C41)" strokeWidth="0.545579" />
        </g>
      </svg>
    </div>
  );
}

function UseBrowserIcon() {
  return (
    <div className="bg-[#f2fffb] content-stretch flex items-center justify-center relative rounded-[4.365px] shrink-0 size-[17.459px]" data-name="Use Browser Icon">
      <div className="overflow-clip relative shrink-0 size-[8.729px]" data-name="visit page, open app">
        <div className="absolute inset-[16.67%_8.33%_8.33%_8.33%]" data-name="Icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.27441 6.54697">
            <g id="Icon">
              <path d={svgPaths.p1b122d00} fill="var(--fill-0, #0F7C41)" />
              <path d={svgPaths.p24274a00} fill="var(--fill-0, #0F7C41)" />
              <path d={svgPaths.p343170c0} fill="var(--fill-0, #0F7C41)" />
              <path d={svgPaths.p39b60cc0} fill="var(--fill-0, #0F7C41)" />
              <path d={svgPaths.p3276be80} fill="var(--fill-0, #0F7C41)" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function UseBrowserIconContainer() {
  return (
    <div className="content-stretch flex gap-[5.456px] items-center relative shrink-0" data-name="Use Browser Icon Container">
      <UseBrowserIcon />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-[10.912px]">Use browser</p>
      </div>
    </div>
  );
}

function IconContainer4() {
  return (
    <div className="content-stretch flex items-center justify-center p-[4.365px] relative rounded-[3.273px] shrink-0 size-[15.276px]" data-name="Icon Container">
      <div className="overflow-clip relative shrink-0 size-[8.729px]" data-name="dot horizontal, menu, grab">
        <div className="absolute inset-[41.67%_8.33%]" data-name="Icon (Stroke)">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.27439 1.45488">
            <path clipRule="evenodd" d={svgPaths.p772d600} fill="var(--fill-0, #6F6F6F)" fillRule="evenodd" id="Icon (Stroke)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function UseBrowserWrapper() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Use Browser Wrapper">
      <UseBrowserIconContainer />
      <IconContainer4 />
    </div>
  );
}

function IconContainer5() {
  return (
    <div className="relative shrink-0 size-[8.729px]" data-name="Icon Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.72927 8.72927">
        <g id="Icon Container">
          <path clipRule="evenodd" d={svgPaths.p1c926bf0} fill="var(--fill-0, #0F7C41)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function FindAnotherCompaniesContainer() {
  return (
    <div className="content-stretch flex gap-[4.365px] items-center relative shrink-0" data-name="Find Another Companies Container">
      <IconContainer5 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6f6f6f] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-[10.912px]">Find another 10 new companies</p>
      </div>
    </div>
  );
}

function UseBrowserContainer() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[6.547px] h-[54.558px] items-start left-[351.64px] pl-[6.547px] pr-[9.82px] py-[6.547px] rounded-[10.912px] top-[219.01px] w-[154.945px]" data-name="Use Browser Container">
      <div aria-hidden="true" className="absolute border-[0.546px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[10.912px] shadow-[0px_1.091px_0.546px_0px_rgba(0,0,0,0),0px_0.546px_0.546px_0px_rgba(0,0,0,0.01),0px_0.546px_0.546px_0px_rgba(0,0,0,0.03),0px_0px_0.546px_0px_rgba(0,0,0,0.04)]" />
      <UseBrowserWrapper />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.55px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 138.577 0.545579">
            <line id="Line 3" stroke="var(--stroke-0, #EDEDED)" strokeWidth="0.545579" x2="138.577" y1="0.27279" y2="0.27279" />
          </svg>
        </div>
      </div>
      <FindAnotherCompaniesContainer />
    </div>
  );
}

function GoogleSheets2020Logo() {
  return (
    <div className="absolute inset-[12.5%_22.95%_12.5%_22.5%]" data-name="Google_Sheets_2020_Logo 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.9357 10.9116">
        <g clipPath="url(#clip0_1_3083)" id="Google_Sheets_2020_Logo 1">
          <path d={svgPaths.pc918200} fill="var(--fill-0, #188038)" id="Vector" />
          <path d={svgPaths.p2876bd00} fill="var(--fill-0, #34A853)" id="Vector_2" />
          <path d={svgPaths.pa8d0000} fill="var(--fill-0, white)" id="Vector_3" />
        </g>
        <defs>
          <clipPath id="clip0_1_3083">
            <rect fill="white" height="10.9116" width="7.9357" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function GoogleSheetsIconContainer() {
  return (
    <div className="bg-white relative rounded-[4.365px] shrink-0 size-[17.459px]" data-name="Google Sheets Icon Container">
      <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <div className="bg-white overflow-clip relative shrink-0 size-[14.549px]" data-name="Google Sheets Icon">
          <GoogleSheets2020Logo />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[0.364px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[4.365px]" />
    </div>
  );
}

function GoogleSheetsWrapper() {
  return (
    <div className="content-stretch flex gap-[5.456px] items-center relative shrink-0" data-name="Google Sheets Wrapper">
      <GoogleSheetsIconContainer />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-[10.912px]">Google Sheets</p>
      </div>
    </div>
  );
}

function IconContainer6() {
  return (
    <div className="content-stretch flex items-center justify-center p-[4.365px] relative rounded-[3.273px] shrink-0 size-[15.276px]" data-name="Icon Container">
      <div className="overflow-clip relative shrink-0 size-[8.729px]" data-name="dot horizontal, menu, grab">
        <div className="absolute inset-[41.67%_8.33%]" data-name="Icon (Stroke)">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.27439 1.45488">
            <path clipRule="evenodd" d={svgPaths.p772d600} fill="var(--fill-0, #6F6F6F)" fillRule="evenodd" id="Icon (Stroke)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function GoogleSheetsContainer() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Google Sheets Container">
      <GoogleSheetsWrapper />
      <IconContainer6 />
    </div>
  );
}

function AppendRowTextContainer() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-name="Append Row Text Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6f6f6f] text-[6.547px] whitespace-nowrap">
        <p className="leading-[9.82px]">Append row</p>
      </div>
    </div>
  );
}

function AppendRowWrapper() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start px-[4.365px] py-[2.182px] relative rounded-[54.558px] shrink-0" data-name="Append Row Wrapper">
      <div aria-hidden="true" className="absolute border-[0.273px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[54.558px]" />
      <AppendRowTextContainer />
    </div>
  );
}

function FindRowTextContainer() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-name="Find Row Text Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6f6f6f] text-[6.547px] whitespace-nowrap">
        <p className="leading-[9.82px]">Find row</p>
      </div>
    </div>
  );
}

function FindRowContainer() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start px-[4.365px] py-[2.182px] relative rounded-[54.558px] shrink-0" data-name="Find Row Container">
      <div aria-hidden="true" className="absolute border-[0.273px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[54.558px]" />
      <FindRowTextContainer />
    </div>
  );
}

function GetCellTextContainer() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0" data-name="Get Cell Text Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6f6f6f] text-[6.547px] whitespace-nowrap">
        <p className="leading-[9.82px]">Get cell</p>
      </div>
    </div>
  );
}

function GetCellContainer() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start px-[4.365px] py-[2.182px] relative rounded-[54.558px] shrink-0" data-name="Get Cell Container">
      <div aria-hidden="true" className="absolute border-[0.273px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[54.558px]" />
      <GetCellTextContainer />
    </div>
  );
}

function AppendRowContainer() {
  return (
    <div className="content-stretch flex gap-[4.365px] items-start relative shrink-0" data-name="Append Row Container">
      <AppendRowWrapper />
      <FindRowContainer />
      <GetCellContainer />
    </div>
  );
}

function VerticalContainer() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[6.547px] h-[57.831px] items-start left-[351.64px] pl-[6.547px] pr-[9.82px] py-[6.547px] rounded-[10.912px] top-[323.22px] w-[154.945px]" data-name="Vertical Container">
      <div aria-hidden="true" className="absolute border-[0.546px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[10.912px] shadow-[0px_8.813px_7.05px_0px_rgba(0,0,0,0.04),0px_4.68px_3.744px_0px_rgba(0,0,0,0.03),0px_1.948px_1.558px_0px_rgba(0,0,0,0.02)]" />
      <GoogleSheetsContainer />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.55px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 138.577 0.545579">
            <line id="Line 3" stroke="var(--stroke-0, #EDEDED)" strokeWidth="0.545579" x2="138.577" y1="0.27279" y2="0.27279" />
          </svg>
        </div>
      </div>
      <AppendRowContainer />
    </div>
  );
}

function NoNewCompaniesFoundContainer() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#f2fffb] content-stretch flex gap-[4.365px] h-[14.185px] items-center justify-center left-[calc(50%+88.84px)] px-[4.365px] py-[2.182px] rounded-[2.182px] top-[calc(50%-52.36px)] w-[104.206px]" data-name="No New Companies Found Container">
      <div aria-hidden="true" className="absolute border-[#0f7c41] border-[0.273px] border-solid inset-0 pointer-events-none rounded-[2.182px] shadow-[0px_0.546px_1.091px_0px_rgba(14,23,39,0.07)]" />
      <div className="overflow-clip relative shrink-0 size-[6.547px]" data-name="logout, leave, door">
        <div className="absolute inset-[16.67%]" data-name="Icon">
          <div className="absolute inset-[-6.25%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.91021 4.91021">
              <path d={svgPaths.p25179080} id="Icon" stroke="var(--stroke-0, #0F7C41)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.545579" />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0f7c41] text-[6.547px] whitespace-nowrap">
        <p className="leading-[9.82px]">If no new companies found</p>
      </div>
    </div>
  );
}

function FoundNewCompaniesContainer() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#f2fffb] content-stretch flex gap-[4.365px] h-[14.185px] items-center justify-center left-[calc(50%+95.11px)] px-[4.365px] py-[2.182px] rounded-[2.182px] top-[calc(50%+55.66px)] w-[99.295px]" data-name="Found New Companies Container">
      <div aria-hidden="true" className="absolute border-[#0f7c41] border-[0.273px] border-solid inset-0 pointer-events-none rounded-[2.182px] shadow-[0px_0.546px_1.091px_0px_rgba(14,23,39,0.07)]" />
      <div className="overflow-clip relative shrink-0 size-[6.547px]" data-name="logout, leave, door">
        <div className="absolute inset-[16.67%]" data-name="Icon">
          <div className="absolute inset-[-6.25%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.91021 4.91021">
              <path d={svgPaths.p25179080} id="Icon" stroke="var(--stroke-0, #0F7C41)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.545579" />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0f7c41] text-[6.547px] whitespace-nowrap">
        <p className="leading-[9.82px]">Found 10 new companies</p>
      </div>
    </div>
  );
}

function EllipseContainer() {
  return (
    <div className="absolute left-[238.7px] size-[6.547px] top-[285.77px]" data-name="Ellipse Container">
      <div className="absolute inset-[-16.67%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.72927 8.72927">
          <g id="Ellipse Container">
            <circle cx="4.36463" cy="4.36463" fill="var(--fill-0, #EDEDED)" id="Ellipse 1" r="3.81905" stroke="var(--stroke-0, #F9F9FB)" strokeWidth="1.09116" />
            <circle cx="4.36463" cy="4.36463" fill="var(--fill-0, #EDEDED)" id="Ellipse 2" r="3.00069" stroke="var(--stroke-0, #8F8F8F)" strokeWidth="0.545579" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function TriggerHeader() {
  return (
    <div className="content-stretch flex gap-[2.182px] items-center justify-center pb-[1.091px] pt-[2.182px] px-[6.547px] relative shrink-0" data-name="Trigger Header">
      <div className="overflow-clip relative shrink-0 size-[6.547px]" data-name="zap, lightning, flash">
        <div className="absolute inset-[4.6%_12.3%_4.6%_12.29%]" data-name="Icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.93747 5.94499">
            <path d={svgPaths.p1c94000} fill="var(--fill-0, #414141)" id="Icon" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#414141] text-[6.547px] whitespace-nowrap">
        <p className="leading-[9.82px]">Trigger</p>
      </div>
    </div>
  );
}

function IconContainer7() {
  return (
    <div className="bg-[#f2fff5] content-stretch flex items-center justify-center relative rounded-[4.365px] shrink-0 size-[17.459px]" data-name="Icon Container">
      <div className="overflow-clip relative shrink-0 size-[8.729px]" data-name="clock circle, time">
        <div className="absolute inset-[8.33%]" data-name="Icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.27439 7.27439">
            <path clipRule="evenodd" d={svgPaths.p14dbe000} fill="var(--fill-0, #0F7C41)" fillRule="evenodd" id="Icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function StartOnScheduleWrapper() {
  return (
    <div className="content-stretch flex gap-[5.456px] items-center relative shrink-0" data-name="Start on Schedule Wrapper">
      <IconContainer7 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-[10.912px]">Start on schedule</p>
      </div>
    </div>
  );
}

function IconContainer8() {
  return (
    <div className="content-stretch flex items-center justify-center p-[4.365px] relative rounded-[3.273px] shrink-0 size-[15.276px]" data-name="Icon Container">
      <div className="overflow-clip relative shrink-0 size-[8.729px]" data-name="dot horizontal, menu, grab">
        <div className="absolute inset-[41.67%_8.33%]" data-name="Icon (Stroke)">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.27439 1.45488">
            <path clipRule="evenodd" d={svgPaths.p772d600} fill="var(--fill-0, #6F6F6F)" fillRule="evenodd" id="Icon (Stroke)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function StartOnScheduleContainer() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between pl-[6.547px] pr-[9.82px] py-[6.547px] relative rounded-[10.912px] shrink-0 w-[154.945px]" data-name="Start on Schedule Container">
      <div aria-hidden="true" className="absolute border-[0.546px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[10.912px] shadow-[0px_1.091px_0.546px_0px_rgba(0,0,0,0),0px_0.546px_0.546px_0px_rgba(0,0,0,0.01),0px_0.546px_0.546px_0px_rgba(0,0,0,0.03),0px_0px_0.546px_0px_rgba(0,0,0,0.04)]" />
      <StartOnScheduleWrapper />
      <IconContainer8 />
    </div>
  );
}

function VerticalContainer1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start justify-center left-0 pb-[2.182px] px-[2.182px] rounded-bl-[13.094px] rounded-br-[13.094px] rounded-tl-[8.729px] rounded-tr-[8.729px] top-0" data-name="Vertical Container">
      <TriggerHeader />
      <StartOnScheduleContainer />
    </div>
  );
}

function TriggerContainer() {
  return (
    <div className="absolute contents left-0 top-0" data-name="Trigger Container">
      <VerticalContainer1 />
      <div className="absolute left-[76.38px] size-[6.547px] top-[40.37px]">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.72927 8.72927">
            <circle cx="4.36463" cy="4.36463" fill="var(--fill-0, white)" id="Ellipse 1" r="3.81905" stroke="var(--stroke-0, #F9F9FB)" strokeWidth="1.09116" />
          </svg>
        </div>
      </div>
      <div className="absolute left-[76.38px] size-[6.547px] top-[40.37px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.54695 6.54695">
          <circle cx="3.27348" cy="3.27348" fill="var(--fill-0, white)" id="Ellipse 2" r="3.00069" stroke="var(--stroke-0, #8F8F8F)" strokeWidth="0.545579" />
        </svg>
      </div>
    </div>
  );
}

function IconWrapper1() {
  return (
    <div className="relative shrink-0 size-[8.729px]" data-name="Icon Wrapper">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.72927 8.72927">
        <g id="Icon Wrapper">
          <path clipRule="evenodd" d={svgPaths.p55c4900} fill="var(--fill-0, #0F7C41)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconWrapper() {
  return (
    <div className="bg-[#f2fffb] content-stretch flex items-center justify-center relative rounded-[4.365px] shrink-0 size-[17.459px]" data-name="Icon Wrapper">
      <IconWrapper1 />
    </div>
  );
}

function IconContainer9() {
  return (
    <div className="content-stretch flex gap-[5.456px] items-center relative shrink-0" data-name="Icon Container">
      <IconWrapper />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-[10.912px]">AI Agent</p>
      </div>
    </div>
  );
}

function IconContainer10() {
  return (
    <div className="content-stretch flex items-center justify-center p-[4.365px] relative rounded-[3.273px] shrink-0 size-[15.276px]" data-name="Icon Container">
      <div className="overflow-clip relative shrink-0 size-[8.729px]" data-name="dot horizontal, menu, grab">
        <div className="absolute inset-[41.67%_8.33%]" data-name="Icon (Stroke)">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.27439 1.45488">
            <path clipRule="evenodd" d={svgPaths.p772d600} fill="var(--fill-0, #6F6F6F)" fillRule="evenodd" id="Icon (Stroke)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function AiAgentContainer() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="AI Agent Container">
      <IconContainer9 />
      <IconContainer10 />
    </div>
  );
}

function IconContainer11() {
  return (
    <div className="bg-[#f2fffb] content-stretch flex items-center justify-center relative rounded-[3.273px] shrink-0 size-[13.094px]" data-name="Icon Container">
      <div className="overflow-clip relative shrink-0 size-[8.729px]" data-name="visit page, open app">
        <div className="absolute inset-[16.67%_8.33%_8.33%_8.33%]" data-name="Icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.27441 6.54697">
            <g id="Icon">
              <path d={svgPaths.p1b122d00} fill="var(--fill-0, #0F7C41)" />
              <path d={svgPaths.p24274a00} fill="var(--fill-0, #0F7C41)" />
              <path d={svgPaths.p343170c0} fill="var(--fill-0, #0F7C41)" />
              <path d={svgPaths.p39b60cc0} fill="var(--fill-0, #0F7C41)" />
              <path d={svgPaths.p3276be80} fill="var(--fill-0, #0F7C41)" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function UseBrowserTextContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative" data-name="Use Browser Text Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-[10.912px]">Use browser</p>
      </div>
    </div>
  );
}

function UseBrowserCountContainer() {
  return (
    <div className="bg-[#f3f3f3] content-stretch flex flex-col items-center justify-center px-[2.182px] py-[1.091px] relative rounded-[2.182px] shrink-0" data-name="Use Browser Count Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6f6f6f] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-none">1</p>
      </div>
    </div>
  );
}

function UseBrowserContainer1() {
  return (
    <div className="content-stretch flex gap-[4.365px] items-center relative shrink-0 w-full" data-name="Use Browser Container">
      <IconContainer11 />
      <UseBrowserTextContainer />
      <UseBrowserCountContainer />
    </div>
  );
}

function TavilyColor() {
  return (
    <div className="relative shrink-0 size-[6.547px]" data-name="tavily-color 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.54695 6.54695">
        <g clipPath="url(#clip0_1_3182)" id="tavily-color 1">
          <path d={svgPaths.p18b29f00} fill="var(--fill-0, #8FBCFA)" id="Vector" />
          <path d={svgPaths.p18b183f0} fill="var(--fill-0, #468BFF)" id="Vector_2" />
          <path d={svgPaths.p5125300} fill="var(--fill-0, #FDBB11)" id="Vector_3" />
          <path d={svgPaths.p1d1a85f0} fill="var(--fill-0, #F6D785)" id="Vector_4" />
          <path d={svgPaths.p3d5f0700} fill="var(--fill-0, #FF9A9D)" id="Vector_5" />
          <path d={svgPaths.pe10000} fill="var(--fill-0, #FE363B)" id="Vector_6" />
        </g>
        <defs>
          <clipPath id="clip0_1_3182">
            <rect fill="white" height="6.54695" width="6.54695" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconContainer12() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center relative rounded-[3.273px] shrink-0 size-[13.094px]" data-name="Icon Container">
      <div aria-hidden="true" className="absolute border-[0.273px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[3.273px]" />
      <TavilyColor />
    </div>
  );
}

function TavilyTextContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative" data-name="Tavily Text Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-[10.912px]">Tavily</p>
      </div>
    </div>
  );
}

function TavilyCountContainer() {
  return (
    <div className="bg-[#f3f3f3] content-stretch flex flex-col items-center justify-center px-[2.182px] py-[1.091px] relative rounded-[2.182px] shrink-0" data-name="Tavily Count Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6f6f6f] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-none">4</p>
      </div>
    </div>
  );
}

function TavilyContainer() {
  return (
    <div className="content-stretch flex gap-[4.365px] items-center relative shrink-0 w-full" data-name="Tavily Container">
      <IconContainer12 />
      <TavilyTextContainer />
      <TavilyCountContainer />
    </div>
  );
}

function GoogleSheets2020Logo1() {
  return (
    <div className="absolute inset-[12.5%_22.95%_12.5%_22.5%]" data-name="Google_Sheets_2020_Logo 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.95177 8.18369">
        <g clipPath="url(#clip0_1_3135)" id="Google_Sheets_2020_Logo 1">
          <path d={svgPaths.p348c35c0} fill="var(--fill-0, #188038)" id="Vector" />
          <path d={svgPaths.p2535c200} fill="var(--fill-0, #34A853)" id="Vector_2" />
          <path d={svgPaths.p47a6400} fill="var(--fill-0, white)" id="Vector_3" />
        </g>
        <defs>
          <clipPath id="clip0_1_3135">
            <rect fill="white" height="8.18369" width="5.95177" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconContainer13() {
  return (
    <div className="bg-white relative rounded-[3.273px] shrink-0 size-[13.094px]" data-name="Icon Container">
      <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <div className="bg-white overflow-clip relative shrink-0 size-[10.912px]" data-name="Google Sheets Icon">
          <GoogleSheets2020Logo1 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[0.273px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[3.273px]" />
    </div>
  );
}

function GoogleSheetsTextContainer() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-center min-h-px min-w-px relative" data-name="Google Sheets Text Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-[10.912px]">Google Sheets</p>
      </div>
    </div>
  );
}

function GoogleSheetsCountContainer() {
  return (
    <div className="bg-[#f3f3f3] content-stretch flex flex-col items-center justify-center px-[2.182px] py-[1.091px] relative rounded-[2.182px] shrink-0" data-name="Google Sheets Count Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#6f6f6f] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-none">12</p>
      </div>
    </div>
  );
}

function GoogleSheetsContainer1() {
  return (
    <div className="content-stretch flex gap-[4.365px] items-center relative shrink-0 w-full" data-name="Google Sheets Container">
      <IconContainer13 />
      <GoogleSheetsTextContainer />
      <GoogleSheetsCountContainer />
    </div>
  );
}

function VerticalContainer2() {
  return (
    <div className="absolute backdrop-blur-[1.611px] bg-white content-stretch flex flex-col gap-[6.547px] items-start left-[2.18px] pl-[6.547px] pr-[9.82px] py-[6.547px] rounded-[10.912px] top-[81.84px] w-[154.945px]" data-name="Vertical Container">
      <div aria-hidden="true" className="absolute border-[0.546px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[10.912px] shadow-[0px_15.72px_12.576px_0px_rgba(0,0,0,0.04),0px_8.813px_7.05px_0px_rgba(0,0,0,0.04),0px_4.68px_3.744px_0px_rgba(0,0,0,0.03),0px_1.948px_1.558px_0px_rgba(0,0,0,0.02),0px_1.091px_0.546px_0px_rgba(0,0,0,0),0px_0.546px_0.546px_0px_rgba(0,0,0,0.01),0px_0.546px_0.546px_0px_rgba(0,0,0,0.03),0px_0px_0.546px_0px_rgba(0,0,0,0.04)]" />
      <AiAgentContainer />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.55px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 138.577 0.545579">
            <line id="Line 3" stroke="var(--stroke-0, #EDEDED)" strokeWidth="0.545579" x2="138.577" y1="0.27279" y2="0.27279" />
          </svg>
        </div>
      </div>
      <UseBrowserContainer1 />
      <TavilyContainer />
      <GoogleSheetsContainer1 />
    </div>
  );
}

function WhenNewCompaniesFoundContainer() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#f2fffb] content-stretch flex gap-[4.365px] items-center justify-center left-[6.17px] px-[4.365px] py-[2.182px] rounded-[2.182px] top-[97.5px]" data-name="When New Companies Found Container">
      <div aria-hidden="true" className="absolute border-[#0f7c41] border-[0.273px] border-solid inset-0 pointer-events-none rounded-[2.182px] shadow-[0px_0.546px_1.091px_0px_rgba(14,23,39,0.07)]" />
      <div className="overflow-clip relative shrink-0 size-[6.547px]" data-name="logout, leave, door">
        <div className="absolute inset-[16.67%]" data-name="Icon">
          <div className="absolute inset-[-6.25%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.91021 4.91021">
              <path d={svgPaths.p25179080} id="Icon" stroke="var(--stroke-0, #0F7C41)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.545579" />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0f7c41] text-[6.547px] whitespace-nowrap">
        <p className="leading-[9.82px]">When 10 new companies are found...</p>
      </div>
    </div>
  );
}

function HorizontalLineContainer() {
  return (
    <div className="h-[207.866px] relative w-[198.045px]" data-name="Horizontal Line Container">
      <div className="absolute inset-[0_-0.28%_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 198.591 207.866">
          <g id="Horizontal Line Container" opacity="0.2">
            <line id="Line 4" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="0.272806" x2="0.272797" y1="2.11024e-05" y2="207.866" />
            <line id="Line 20" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="6.46164" x2="6.46162" y1="8.63267e-05" y2="207.866" />
            <line id="Line 21" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="12.6506" x2="12.6506" y1="0.00015537" y2="207.866" />
            <line id="Line 22" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="18.8395" x2="18.8395" y1="0.000207152" y2="207.866" />
            <line id="Line 23" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="25.0285" x2="25.0285" y1="2.29944e-08" y2="207.866" />
            <line id="Line 24" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="31.2173" x2="31.2173" y1="0.000189891" y2="207.866" />
            <line id="Line 25" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="37.4061" x2="37.4061" y1="0.000103587" y2="207.866" />
            <line id="Line 26" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="43.5954" x2="43.5953" y1="0.00017263" y2="207.866" />
            <line id="Line 27" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="49.7842" x2="49.7842" y1="8.63267e-05" y2="207.866" />
            <line id="Line 28" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="55.9731" x2="55.9731" y1="0.00015537" y2="207.866" />
            <line id="Line 29" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="62.1619" x2="62.1619" y1="6.9066e-05" y2="207.866" />
            <line id="Line 30" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="68.3509" x2="68.3509" y1="0.000120848" y2="207.866" />
            <line id="Line 31" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="74.5398" x2="74.5398" y1="0.000189891" y2="207.866" />
            <line id="Line 32" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="80.7287" x2="80.7287" y1="0.000103587" y2="207.866" />
            <line id="Line 33" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="86.9176" x2="86.9176" y1="0.00015537" y2="207.866" />
            <line id="Line 34" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="93.1066" x2="93.1066" y1="0.000207152" y2="207.866" />
            <line id="Line 35" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="99.2955" x2="99.2955" y1="1.72837e-05" y2="207.866" />
            <line id="Line 36" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="105.484" x2="105.484" y1="0.000189891" y2="207.866" />
            <line id="Line 5" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="111.673" x2="111.673" y1="0.000120848" y2="207.866" />
            <line id="Line 6" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="117.862" x2="117.862" y1="0.00017263" y2="207.866" />
            <line id="Line 7" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="124.051" x2="124.051" y1="8.63267e-05" y2="207.866" />
            <line id="Line 8" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="130.24" x2="130.24" y1="0.000146739" y2="207.866" />
            <line id="Line 9" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="136.429" x2="136.429" y1="7.76964e-05" y2="207.866" />
            <line id="Line 10" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="142.618" x2="142.618" y1="0.000129479" y2="207.866" />
            <line id="Line 11" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="148.807" x2="148.807" y1="0.000189891" y2="207.866" />
            <line id="Line 15" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="154.996" x2="154.996" y1="0.000112218" y2="207.866" />
            <line id="Line 16" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="161.185" x2="161.185" y1="0.000164" y2="207.866" />
            <line id="Line 17" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="167.373" x2="167.373" y1="0.000207152" y2="207.866" />
            <line id="Line 18" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="173.562" x2="173.562" y1="2.29944e-08" y2="207.866" />
            <line id="Line 19" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="179.751" x2="179.751" y1="6.04356e-05" y2="207.866" />
            <line id="Line 12" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="185.94" x2="185.94" y1="0.000112218" y2="207.866" />
            <line id="Line 13" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="192.129" x2="192.129" y1="0.00017263" y2="207.866" />
            <line id="Line 14" stroke="var(--stroke-0, #D8F0E9)" strokeWidth="0.545579" x1="198.318" x2="198.318" y1="8.63267e-05" y2="207.866" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function IconWrapper2() {
  return (
    <div className="relative shrink-0 size-[8.729px]" data-name="Icon Wrapper">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.72927 8.72927">
        <g id="Icon Wrapper">
          <path clipRule="evenodd" d={svgPaths.p3650e00} fill="var(--fill-0, #0F7C41)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function IconContainer14() {
  return (
    <div className="bg-[#f2fffb] content-stretch flex items-center justify-center relative rounded-[4.365px] shrink-0 size-[17.459px]" data-name="Icon Container">
      <IconWrapper2 />
    </div>
  );
}

function AiAgentContainer1() {
  return (
    <div className="content-stretch flex gap-[5.456px] items-center relative shrink-0" data-name="AI Agent Container">
      <IconContainer14 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-[10.912px]">AI Agent</p>
      </div>
    </div>
  );
}

function IconContainer15() {
  return (
    <div className="content-stretch flex items-center justify-center p-[4.365px] relative rounded-[3.273px] shrink-0 size-[15.276px]" data-name="Icon Container">
      <div className="overflow-clip relative shrink-0 size-[8.729px]" data-name="dot horizontal, menu, grab">
        <div className="absolute inset-[41.67%_8.33%]" data-name="Icon (Stroke)">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.27439 1.45488">
            <path clipRule="evenodd" d={svgPaths.p772d600} fill="var(--fill-0, #6F6F6F)" fillRule="evenodd" id="Icon (Stroke)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function HorizontalContainer() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between pl-[6.547px] pr-[9.82px] py-[6.547px] relative rounded-[10.912px] shrink-0 w-[154.945px]" data-name="Horizontal Container">
      <div aria-hidden="true" className="absolute border-[#0f7c41] border-[0.546px] border-solid inset-0 pointer-events-none rounded-[10.912px] shadow-[0px_1.091px_0.546px_0px_rgba(0,0,0,0),0px_0.546px_0.546px_0px_rgba(0,0,0,0.01),0px_0.546px_0.546px_0px_rgba(0,0,0,0.03),0px_0px_0.546px_0px_rgba(0,0,0,0.04)]" />
      <AiAgentContainer1 />
      <IconContainer15 />
    </div>
  );
}

function AddToLoopWrapper() {
  return (
    <div className="bg-white content-stretch flex gap-[2.182px] h-[13.094px] items-center px-[3.273px] relative rounded-[2.182px] shrink-0" data-name="Add to Loop Wrapper">
      <div aria-hidden="true" className="absolute border-[0.273px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[2.182px] shadow-[0px_0.546px_1.091px_0px_rgba(14,23,39,0.07)]" />
      <div className="overflow-clip relative shrink-0 size-[8.729px]" data-name="plus-circle, add">
        <div className="absolute inset-[8.33%]" data-name="Icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.27439 7.27439">
            <path clipRule="evenodd" d={svgPaths.p308fab80} fill="var(--fill-0, #0F7C41)" fillRule="evenodd" id="Icon" />
          </svg>
        </div>
      </div>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#0f7c41] text-[6.547px] whitespace-nowrap">
        <p className="leading-[9.82px]">Add to loop</p>
      </div>
    </div>
  );
}

function AddToLoopContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[1.637px] items-center relative shrink-0 w-[10.912px]" data-name="Add to Loop Container">
      <div className="h-[10.912px] relative shrink-0 w-0">
        <div className="absolute inset-[0_-2.01px_-2.5%_-2.01px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.01762 11.1844">
            <path d={svgPaths.pf0a9300} fill="var(--stroke-0, #8F8F8F)" id="Vector 1" />
          </svg>
        </div>
      </div>
      <AddToLoopWrapper />
    </div>
  );
}

function EllipseContainer1() {
  return (
    <div className="absolute left-[76.38px] size-[6.547px] top-[28.92px]" data-name="Ellipse Container">
      <div className="absolute inset-[-16.67%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.72927 8.72927">
          <g id="Ellipse Container">
            <circle cx="4.36463" cy="4.36463" fill="var(--fill-0, #EDEDED)" id="Ellipse 1" r="3.81905" stroke="var(--stroke-0, #F9F9FB)" strokeWidth="1.09116" />
            <circle cx="4.36463" cy="4.36463" fill="var(--fill-0, #EDEDED)" id="Ellipse 2" r="3.00069" stroke="var(--stroke-0, #0F7C41)" strokeWidth="0.545579" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function VerticalContainer3() {
  return (
    <div className="absolute backdrop-blur-[1.611px] bg-white left-0 rounded-[13.094px] top-[7.09px]" data-name="Vertical Container">
      <div className="content-stretch flex flex-col gap-[3.273px] items-center overflow-clip pb-[6.547px] pt-[2.182px] px-[2.182px] relative rounded-[inherit]">
        <div className="absolute flex items-center justify-center left-[-60.08px] size-[287.022px] top-[-111.05px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
          <div className="flex-none rotate-45">
            <HorizontalLineContainer />
          </div>
        </div>
        <HorizontalContainer />
        <AddToLoopContainer />
        <EllipseContainer1 />
      </div>
      <div aria-hidden="true" className="absolute border-[#d7cff9] border-[0.273px] border-solid inset-0 pointer-events-none rounded-[13.094px]" />
    </div>
  );
}

function RepeatRetweet() {
  return (
    <div className="relative shrink-0 size-[7.779px]" data-name="repeat, retweet">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.77871 7.77871">
        <g id="repeat, retweet">
          <rect fill="var(--fill-0, #474747)" height="7.77871" rx="3.88935" width="7.77871" />
          <g id="Icon">
            <path d={svgPaths.pd6af500} fill="var(--fill-0, white)" />
            <path d={svgPaths.p375a3d00} fill="var(--fill-0, white)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function LoopContainer() {
  return (
    <div className="-translate-x-1/2 absolute bg-white content-stretch flex gap-[2.182px] items-center justify-center left-[30.04px] px-[6.547px] py-[2.182px] rounded-[10.912px] top-0" data-name="Loop Container">
      <div aria-hidden="true" className="absolute border-[0.273px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[10.912px]" />
      <RepeatRetweet />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#474747] text-[6.547px] whitespace-nowrap">
        <p className="leading-[9.82px]">Loop</p>
      </div>
    </div>
  );
}

function BottomPanel() {
  return (
    <div className="absolute contents left-0 top-[225.32px]" data-name="Bottom Panel">
      <VerticalContainer3 />
      <LoopContainer />
    </div>
  );
}

function IconContainer16() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[74.43px] top-[301.71px] w-[10.912px]" data-name="Icon Container">
      <div className="h-[10.912px] relative shrink-0 w-0">
        <div className="absolute inset-[0_-2.01px_-2.5%_-2.01px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.01762 11.1844">
            <path d={svgPaths.pf0a9300} fill="var(--stroke-0, #8F8F8F)" id="Vector 1" />
          </svg>
        </div>
      </div>
      <div className="overflow-clip relative shrink-0 size-[10.912px]" data-name="plus-circle, add">
        <div className="absolute inset-[8.33%]" data-name="Icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.09299 9.09299">
            <path clipRule="evenodd" d={svgPaths.p163787f0} fill="var(--fill-0, #0F7C41)" fillRule="evenodd" id="Icon" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function LeftPanel() {
  return (
    <div className="absolute contents left-[162.09px] top-[112px]" data-name="Left Panel">
      <TriggerContainer />
      <div className="absolute h-[32.735px] left-[79.65px] top-[48.01px] w-0">
        <div className="absolute inset-[0_-2.01px_-0.83%_-2.01px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.01762 33.0075">
            <path d={svgPaths.p3fc13e70} fill="var(--stroke-0, #8F8F8F)" id="Vector 1" />
          </svg>
        </div>
      </div>
      <VerticalContainer2 />
      <div className="absolute h-[43.646px] left-[79.65px] top-[181.13px] w-0">
        <div className="absolute inset-[0_-2.01px_-0.62%_-2.01px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.01762 43.9191">
            <path d={svgPaths.p2be4d2b0} fill="var(--stroke-0, #8F8F8F)" id="Vector 4" />
          </svg>
        </div>
      </div>
      <WhenNewCompaniesFoundContainer />
      <BottomPanel />
      <IconContainer16 />
    </div>
  );
}

function EllipseContainer2() {
  return (
    <div className="absolute left-[425.84px] size-[6.547px] top-[270.3px]" data-name="Ellipse Container">
      <div className="absolute inset-[-16.67%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.72927 8.72927">
          <g id="Ellipse Container">
            <circle cx="4.36463" cy="4.36463" fill="var(--fill-0, #EDEDED)" id="Ellipse 1" r="3.81905" stroke="var(--stroke-0, #F9F9FB)" strokeWidth="1.09116" />
            <circle cx="4.36463" cy="4.36463" fill="var(--fill-0, #EDEDED)" id="Ellipse 2" r="3.00069" stroke="var(--stroke-0, #8F8F8F)" strokeWidth="0.545579" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="-translate-x-1/2 absolute contents left-[calc(50%+0.34px)] top-[112px]" data-name="Container">
      <Dot />
      <UseBrowserContainer />
      <VerticalContainer />
      <div className="absolute h-[43.646px] left-[429.11px] top-[277.94px] w-0">
        <div className="absolute inset-[0_-2.01px_-0.62%_-2.01px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.01762 43.9191">
            <path d={svgPaths.p2be4d2b0} fill="var(--stroke-0, #8F8F8F)" id="Vector 4" />
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[46.102px] items-center justify-center left-[241.98px] top-[171.82px] w-[186.861px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[186.861px] relative w-[46.102px]">
            <div className="absolute inset-[0_-0.59%_-1.08%_-0.59%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 46.6472 188.87">
                <path d={svgPaths.p2348800} fill="var(--stroke-0, #8F8F8F)" id="Vector 2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <NoNewCompaniesFoundContainer />
      <FoundNewCompaniesContainer />
      <EllipseContainer />
      <LeftPanel />
      <EllipseContainer2 />
    </div>
  );
}

function UseCasesContainer() {
  return (
    <div className="backdrop-blur-[2px] bg-[#f3f3f3] content-stretch flex flex-col gap-[124px] h-[485px] items-start overflow-clip px-[32px] py-[40px] relative rounded-[12px] shrink-0 w-[668px]" data-name="Use Cases Container">
      <div className="absolute flex h-[1284.582px] items-center justify-center left-[-338.74px] top-[-379.62px] w-[1333.374px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="-scale-y-100 flex-none rotate-[-27.31deg]">
          <ImageContainer1 />
        </div>
      </div>
      <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[33.6px] relative shrink-0 text-[#393939] text-[28px] text-center tracking-[-0.5px] w-[604px] whitespace-pre-wrap">Visual Workflow Builder</p>
      <Container80 />
    </div>
  );
}

function Giant2() {
  return (
    <div className="h-[919.8px] overflow-clip relative rounded-[33.387px] w-[1028.307px]" data-name="giant">
      <div className="absolute left-[-725.84px] size-[1580.944px] top-[-845.6px]" data-name="Sun">
        <div className="absolute inset-[-23.45%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2322.39 2322.39">
            <g filter="url(#filter0_ddgf_1_3109)" id="Sun">
              <circle cx="1161.19" cy="1161.19" fill="url(#paint0_radial_1_3109)" r="790.472" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="2322.39" id="filter0_ddgf_1_3109" width="2322.39" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="dilate" radius="17.2622" result="effect1_dropShadow_1_3109" />
                <feOffset dx="-12.5151" dy="34.5244" />
                <feGaussianBlur stdDeviation="53.9444" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.626667 0 0 0 0 0.619608 0 0 0 0 0.690196 0 0 0 0.5 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_3109" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="dilate" radius="4.31555" result="effect2_dropShadow_1_3109" />
                <feOffset dy="5.61022" />
                <feGaussianBlur stdDeviation="43.1555" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.380392 0 0 0 0 0.996078 0 0 0 1 0" />
                <feBlend in2="effect1_dropShadow_1_3109" mode="normal" result="effect2_dropShadow_1_3109" />
                <feBlend in="SourceGraphic" in2="effect2_dropShadow_1_3109" mode="normal" result="shape" />
                <feTurbulence baseFrequency="0.042179174721240997 0.042179174721240997" numOctaves="3" seed="2334" type="fractalNoise" />
                <feDisplacementMap height="100%" in="shape" result="displacedImage" scale="18.50410270690918" width="100%" xChannelSelector="R" yChannelSelector="G" />
                <feMerge result="effect3_texture_1_3109">
                  <feMergeNode in="displacedImage" />
                </feMerge>
                <feGaussianBlur result="effect4_foregroundBlur_1_3109" stdDeviation="185.361" />
              </filter>
              <radialGradient cx="0" cy="0" gradientTransform="translate(1003.1 627.625) rotate(51.6927) scale(1496.62)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_3109" r="1">
                <stop offset="0.261559" stopColor="#0F7C41" />
                <stop offset="0.808142" stopColor="#0F7C41" />
                <stop offset="0.854167" stopColor="#0061FE" />
                <stop offset="1" stopColor="#0061FE" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-[2220px] left-0 mix-blend-overlay top-[-125px] w-[1490px]" data-name="Texture">
        <div aria-hidden="true" className="absolute bg-size-[235px_235px] bg-top-left inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url('${imgTexture}')` }} />
      </div>
    </div>
  );
}

function GrainDarkTexture3() {
  return (
    <div className="absolute h-[1059.958px] left-[-176.43px] mix-blend-soft-light opacity-80 overflow-clip rounded-[38.474px] top-[-161.87px] w-[1184.999px]" data-name="Grain-Dark-Texture">
      <div className="absolute inset-[-0.91%_0_-0.55%_0]" data-name="Background Image">
        <img alt="" className="absolute inset-0 max-w-none mix-blend-color-burn object-cover opacity-80 pointer-events-none size-full" src={imgBackgroundImage} />
      </div>
    </div>
  );
}

function ImageContainer2() {
  return (
    <div className="h-[914.792px] relative rounded-[33.387px] w-[1028.307px]" data-name="Image Container">
      <div className="absolute flex h-[1362.085px] items-center justify-center left-[-242.76px] top-[-357.66px] w-[1378.033px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[39.03deg]">
          <Giant2 />
        </div>
      </div>
      <GrainDarkTexture3 />
    </div>
  );
}

function BrowserDescription() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center not-italic relative shrink-0 text-[#393939] text-center whitespace-pre-wrap" data-name="Browser Description">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] relative shrink-0 text-[24px] tracking-[-0.48px] w-[604px]">{`Your browser behaves like a real user `}</p>
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] opacity-80 relative shrink-0 text-[16px] tracking-[-0.32px] w-[468px]">With no flags or suspicion — and none of the API limits, platform restrictions, or action caps that other tools quickly hit.</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-[25.47%_9.37%_25.47%_9.38%]" data-name="Group">
      <div className="absolute inset-[25.47%_9.37%_25.47%_9.38%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.92877 6.92877">
          <path d={svgPaths.p1e016240} fill="var(--fill-0, #0F1419)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function ImgX() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[158.88px] left-[calc(50%+1.02px)] top-[7px] w-[8.528px]" data-name="Img - X">
      <Group2 />
    </div>
  );
}

function Svg() {
  return (
    <div className="absolute left-[24.97px] size-[6.4px] top-[3.56px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.40035 6.40037">
        <g id="Group">
          <path d={svgPaths.p1c32600} fill="var(--fill-0, #EA4335)" id="Vector" />
          <path d={svgPaths.p14628a00} fill="var(--fill-0, #4285F4)" id="Vector_2" />
          <path d={svgPaths.p1a1e9080} fill="var(--fill-0, #FBBC05)" id="Vector_3" />
          <path d={svgPaths.p16fc61f0} fill="var(--fill-0, #34A853)" id="Vector_4" />
          <g id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Container83() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[6.4px] left-[calc(50%+4.62px)] overflow-clip top-1/2 w-[46.765px]" data-name="Container">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[6.4px] justify-center leading-[0] left-[calc(50%+0.04px)] text-[#3c4043] text-[4.978px] text-center top-[3.2px] tracking-[0.0889px] w-[46.836px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal] whitespace-pre-wrap">Sign in with Google</p>
      </div>
    </div>
  );
}

function HtmlBodyButton() {
  return (
    <div className="absolute bg-white border-[#dadce0] border-[0.356px] border-solid h-[14.223px] left-[3.56px] overflow-x-clip overflow-y-auto rounded-[7.111px] top-[0.71px] w-[106.671px]" data-name="Html → Body → Button">
      <Svg />
      <Container83 />
    </div>
  );
}

function Iframe() {
  return (
    <div className="absolute h-[15.645px] left-[7.82px] overflow-clip top-[30.58px] w-[113.782px]" data-name="Iframe">
      <HtmlBodyButton />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[4.17%_12.79%_4.16%_12.21%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33355 6.51878">
        <g id="Group">
          <path d={svgPaths.p3776a600} fill="var(--fill-0, #0F1419)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%-21.77px)] size-[7.111px] top-1/2" data-name="SVG">
      <Group3 />
    </div>
  );
}

function Container84() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[7.111px] left-[calc(50%+4.26px)] overflow-clip top-[calc(50%+0.5px)] w-[42.107px]" data-name="Container">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[6.045px] justify-center leading-[0] left-[calc(50%+0.04px)] text-[#3c4043] text-[4.978px] text-center top-[3.38px] tracking-[0.0889px] w-[42.178px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal] whitespace-pre-wrap">Sign in with Apple</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="-translate-x-1/2 absolute bg-white border-[#cfd9de] border-[0.356px] border-solid h-[14.223px] left-1/2 rounded-[3555.343px] top-[54.05px] w-[106.671px]" data-name="Button">
      <Svg1 />
      <Container84 />
    </div>
  );
}

function Label() {
  return (
    <div className="absolute border-[#cfd9de] border-[0.356px] border-solid h-[20.623px] left-[11.38px] right-[11.38px] rounded-[41.42px] top-[83.91px]" data-name="Label">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[6.756px] justify-center leading-[0] left-[calc(50%-36.29px)] text-[#536471] text-[6.045px] top-[10.78px] w-[72.646px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[8.534px] whitespace-pre-wrap">Phone, email, or username</p>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[7.111px] left-1/2 overflow-clip top-1/2 w-[11.563px]" data-name="Container">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Roboto:Bold',sans-serif] font-bold h-[6.045px] justify-center leading-[0] left-[calc(50%+0.04px)] text-[5.334px] text-center text-white top-[3.38px] w-[11.634px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[7.111px] whitespace-pre-wrap">Next</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[#0f1419] border-[0.356px] border-[rgba(0,0,0,0)] border-solid h-[12.801px] left-[11.38px] right-[11.38px] rounded-[3555.343px] top-[114.49px]" data-name="Button">
      <Container85 />
    </div>
  );
}

function Container86() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[7.111px] left-1/2 overflow-clip top-1/2 w-[46.523px]" data-name="Container">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Roboto:Bold',sans-serif] font-bold h-[6.045px] justify-center leading-[0] left-[calc(50%+0.04px)] text-[#0f1419] text-[5.334px] text-center top-[3.38px] w-[46.594px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[7.111px] whitespace-pre-wrap">Forgot password?</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="h-[12.801px] relative rounded-[3555.343px] shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#cfd9de] border-[0.356px] border-solid inset-0 pointer-events-none rounded-[3555.343px]" />
      <Container86 />
    </div>
  );
}

function Form() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] items-center left-[11.38px] top-[135.83px] w-[106.671px]" data-name="Form">
      <Button2 />
      <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[6.045px] justify-center leading-[0] relative shrink-0 text-[#536471] text-[5.334px] text-center w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="whitespace-pre-wrap">
          <span className="leading-[7.111px]">{`Don't have an account? `}</span>
          <span className="leading-[7.111px] text-[#1d9bf0]">Sign up</span>
        </p>
      </div>
    </div>
  );
}

function Pointing() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[9.059px] left-[calc(50%+0.33px)] top-[calc(50%+0.02px)] w-[8.519px]" data-name="pointing">
      <div className="absolute inset-[-2.45%_-8.16%_-14.21%_-8.16%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.90991 10.5684">
          <g filter="url(#filter0_d_1_3049)" id="pointing">
            <path d={svgPaths.p27d3cb00} fill="var(--fill-0, white)" id="Shape" />
            <path clipRule="evenodd" d={svgPaths.p27d3cb00} fillRule="evenodd" id="Shape_2" stroke="var(--stroke-0, #393939)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.44383" />
            <path d={svgPaths.p75cfc00} fill="var(--fill-0, #393939)" id="Shape_3" />
            <path d={svgPaths.p17368e80} fill="var(--fill-0, #393939)" id="Shape_4" />
            <path d={svgPaths.p2a061d00} fill="var(--fill-0, #393939)" id="Shape_5" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="10.5684" id="filter0_d_1_3049" width="9.90991" x="-1.49012e-08" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.591773" />
              <feGaussianBlur stdDeviation="0.236709" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_3049" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_3049" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="-translate-y-1/2 absolute h-[191.297px] left-[15.23px] right-[15.23px] top-[calc(50%-7.86px)]" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Roboto:Bold',sans-serif] font-bold h-[12.445px] justify-center leading-[0] left-[11.38px] text-[#0f1419] text-[11.023px] top-[13.33px] w-[60.696px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[12.801px] whitespace-pre-wrap">Sign in to X</p>
      </div>
      <Iframe />
      <Button />
      <div className="-translate-y-1/2 absolute bg-[#cfd9de] h-[0.356px] left-[11.38px] right-[71.67px] top-[calc(50%-19.56px)]" data-name="Horizontal Divider" />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[6.756px] justify-center leading-[0] left-[60.6px] text-[#0f1419] text-[5.938px] top-[75.91px] w-[5.451px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[7.111px] whitespace-pre-wrap">or</p>
      </div>
      <div className="-translate-y-1/2 absolute bg-[#cfd9de] h-[0.356px] left-[68.82px] right-[14.22px] top-[calc(50%-19.56px)]" data-name="Horizontal Divider" />
      <Label />
      <div className="absolute inset-[104.54px_14.22px_85.34px_14.22px]" data-name="Rectangle" />
      <Button1 />
      <Form />
      <div className="absolute flex items-center justify-center left-[-0.49px] size-[20.033px] top-[94.92px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[40.87deg]">
          <div className="overflow-clip relative size-[14.203px]" data-name="Pointer">
            <Pointing />
          </div>
        </div>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="absolute inset-[21.12px_-15.23px_-0.22px_-13.66px] overflow-auto" data-name="Container">
      <Container82 />
    </div>
  );
}

function Group1() {
  return (
    <div className="-translate-x-1/2 absolute bg-white bottom-[107px] left-[calc(50%-134.38px)] rounded-[8px] top-[73px] w-[131px]" data-name="Group">
      <ImgX />
      <div className="absolute inset-[7px_-10.98px_158.88px_70.33px]" data-name="Rectangle" />
      <Container81 />
    </div>
  );
}

function Group4() {
  return (
    <div className="relative shrink-0 size-[6.929px]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.92877 6.92877">
        <g id="Group">
          <path d={svgPaths.p1e016240} fill="var(--fill-0, #0F1419)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Title() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[11.12px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2.189px_-1px] mask-size-[82px_8px] pt-[0.5px] top-px" data-name="Title" style={{ maskImage: `url('${imgTitle}')` }}>
      <div className="flex flex-col font-['SF_Pro_Text:Regular',sans-serif] h-[6px] justify-center leading-[0] not-italic relative shrink-0 text-[#3d4043] text-[5.51px] w-[10px]">
        <p className="leading-[normal] whitespace-pre-wrap">X</p>
      </div>
    </div>
  );
}

function Tab1() {
  return (
    <div className="absolute content-stretch flex gap-[2px] items-center left-[40.87px] top-[6.89px]" data-name="Tab">
      <Group4 />
      <Title />
    </div>
  );
}

function Tab() {
  return (
    <div className="absolute contents left-[32.14px] top-[3.67px]" data-name="tab">
      <div className="absolute h-[15.612px] left-[32.14px] top-[3.67px] w-[117.551px]" data-name="tab">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 117.551 15.6123">
          <path d={svgPaths.p3fda0600} fill="var(--fill-0, white)" id="tab" />
        </svg>
      </div>
      <div className="absolute left-[136.87px] size-[3.641px] top-[9.69px]" data-name="tab-close-icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.64125 3.64125">
          <path d={svgPaths.p2eb19480} fill="var(--fill-0, #5E6063)" id="tab-close-icon" />
        </svg>
      </div>
      <Tab1 />
    </div>
  );
}

function TabsBar() {
  return (
    <div className="absolute contents inset-[0_0_46.83%_0]" data-name="tabs-bar">
      <div className="absolute bg-[#dfe1e5] inset-[0_0_46.84%_0]" data-name="background" />
      <div className="absolute left-[153.37px] size-[5.51px] top-[8.72px]" data-name="new-tab-icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5102 5.5102">
          <path d={svgPaths.p15f41780} fill="var(--fill-0, #606367)" id="new-tab-icon" />
        </svg>
      </div>
      <div className="absolute h-[5.51px] left-[5.97px] top-[7.35px] w-[23.878px]" data-name="Traffic Lights">
        <div className="absolute inset-[0_76.92%_0_0]" data-name="close">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5102 5.5102">
            <g>
              <g filter="url(#filter0_i_1_3358)">
                <path clipRule="evenodd" d={svgPaths.p138e0000} fill="var(--fill-0, #ED6A5E)" fillRule="evenodd" />
              </g>
              <path d={svgPaths.p12433600} stroke="var(--stroke-0, #CE5347)" strokeWidth="0.229592" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="5.5102" id="filter0_i_1_3358" width="5.5102" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset />
                <feGaussianBlur stdDeviation="1.37755" />
                <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.92549 0 0 0 0 0.427451 0 0 0 0 0.384314 0 0 0 1 0" />
                <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_3358" />
              </filter>
            </defs>
          </svg>
        </div>
        <div className="absolute inset-[0_38.46%]" data-name="minimize">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5102 5.5102">
            <g id="minimize">
              <g filter="url(#filter0_i_1_3199)">
                <path clipRule="evenodd" d={svgPaths.p138e0000} fill="var(--fill-0, #F6BE4F)" fillRule="evenodd" />
              </g>
              <path d={svgPaths.p12433600} stroke="var(--stroke-0, #D6A243)" strokeWidth="0.229592" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="5.5102" id="filter0_i_1_3199" width="5.5102" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset />
                <feGaussianBlur stdDeviation="1.37755" />
                <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.960784 0 0 0 0 0.768627 0 0 0 0 0.317647 0 0 0 1 0" />
                <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_3199" />
              </filter>
            </defs>
          </svg>
        </div>
        <div className="absolute inset-[0_0_0_76.92%]" data-name="fullscreen">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5102 5.5102">
            <g>
              <g filter="url(#filter0_i_1_3302)">
                <path clipRule="evenodd" d={svgPaths.p138e0000} fill="var(--fill-0, #62C554)" fillRule="evenodd" />
              </g>
              <path d={svgPaths.p12433600} stroke="var(--stroke-0, #58A942)" strokeWidth="0.229592" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="5.5102" id="filter0_i_1_3302" width="5.5102" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset />
                <feGaussianBlur stdDeviation="1.37755" />
                <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.407843 0 0 0 0 0.8 0 0 0 0 0.345098 0 0 0 1 0" />
                <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_3302" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <Tab />
    </div>
  );
}

function Background() {
  return (
    <div className="absolute contents inset-[53.16%_0_0_0]" data-name="background">
      <div className="absolute bg-white inset-[53.16%_0_0_0]" data-name="background" />
      <div className="absolute bg-[#b6b6b6] inset-[99.37%_0_0_0]" data-name="separator" />
    </div>
  );
}

function Actions() {
  return (
    <div className="absolute contents left-[7.12px] top-[24.57px]" data-name="actions">
      <div className="absolute h-[5.639px] left-[7.12px] top-[24.61px] w-[5.969px]" data-name="back-arrow-icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.96939 5.63935">
          <path clipRule="evenodd" d={svgPaths.pe65a340} fill="var(--fill-0, #606367)" fillRule="evenodd" id="back-arrow-icon" />
        </svg>
      </div>
      <div className="absolute flex h-[5.639px] items-center justify-center left-[21.81px] top-[24.61px] w-[5.969px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[5.639px] relative w-[5.969px]" data-name="forward-arrow-icon">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.96939 5.63935">
              <path clipRule="evenodd" d={svgPaths.pe65a340} fill="var(--fill-0, #BABCBE)" fillRule="evenodd" id="forward-arrow-icon" />
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute h-[5.969px] left-[36.51px] top-[24.57px] w-[6.199px]" data-name="refresh-icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.19898 5.96939">
          <path d={svgPaths.p23399c00} fill="var(--fill-0, #606367)" id="refresh-icon" />
        </svg>
      </div>
    </div>
  );
}

function AddressBar() {
  return (
    <div className="absolute contents left-[8.44%] right-[3.44%] top-[21.12px]" data-name="address-bar">
      <div className="absolute bg-[#f1f3f4] h-[12.857px] left-[49.59px] right-[20.2px] rounded-[6.429px] top-[21.12px]" data-name="address-bar-background" />
      <div className="absolute h-[4.821px] left-[56.02px] top-[25.26px] w-[3.673px]" data-name="secure-icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.67347 4.82143">
          <path clipRule="evenodd" d={svgPaths.pb43ec00} fill="var(--fill-0, #606367)" fillRule="evenodd" id="secure-icon" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['SF_Pro_Text:Regular',sans-serif] h-[12.857px] justify-center leading-[0] left-[65.2px] not-italic right-[50.51px] text-[#202124] text-[0px] top-[27.55px]">
        <p className="text-[6.429px] whitespace-pre-wrap">
          <span className="font-['SF_Pro_Text:Regular',sans-serif] leading-[normal] not-italic text-[#767676]">{`https://`}</span>
          <span className="leading-[normal]">x.com/home</span>
        </p>
      </div>
    </div>
  );
}

function Toolbar() {
  return (
    <div className="absolute contents inset-[53.16%_0_0_0]" data-name="toolbar">
      <Background />
      <Actions />
      <AddressBar />
      <div className="absolute h-[5.969px] right-[9.41px] top-[24.61px] w-[1.378px]" data-name="menu-icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.37755 5.96939">
          <g id="menu-icon">
            <path d={svgPaths.p3281edf0} fill="var(--fill-0, #606367)" />
            <path d={svgPaths.p3a664500} fill="var(--fill-0, #606367)" />
            <path d={svgPaths.p15b09900} fill="var(--fill-0, #606367)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function CoreGoogleChromeToolbarLight() {
  return (
    <div className="absolute h-[36.276px] left-0 right-0 top-0" data-name="Core / Google Chrome / Toolbar / Light">
      <TabsBar />
      <Toolbar />
      <div className="absolute h-[23.878px] left-[33.98px] top-[0.92px] w-[31.224px]" data-name="CleanShot 2020-02-25 at 15.02 1" />
    </div>
  );
}

function BubbleChat() {
  return (
    <div className="bg-[#0061fe] relative rounded-bl-[8.133px] rounded-br-[8.133px] rounded-tl-[1.355px] rounded-tr-[8.133px] shrink-0 w-full" data-name="Bubble Chat">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[6.812px] py-[4.541px] relative w-full">
          <div className="flex flex-[1_0_0] items-center justify-center min-h-px min-w-px relative">
            <div className="-scale-y-100 flex-none rotate-180 w-full">
              <div className="flex flex-col font-['Roboto:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative text-[6.812px] text-white w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
                <p className="leading-[9.082px] whitespace-pre-wrap">You</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0.568px] border-solid inset-[-0.568px] pointer-events-none rounded-bl-[8.700999999999999px] rounded-br-[8.700999999999999px] rounded-tl-[1.923px] rounded-tr-[8.700999999999999px] shadow-[0px_2.271px_4.541px_0px_rgba(224,224,224,0.25)]" />
    </div>
  );
}

function WrapperBubbleChat() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Wrapper Bubble Chat">
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[9.082px] relative w-full">
          <BubbleChat />
        </div>
      </div>
    </div>
  );
}

function FigmaCursorChat() {
  return (
    <div className="content-stretch flex flex-col isolate items-start relative w-[79.471px]" data-name="Figma Cursor Chat">
      <WrapperBubbleChat />
    </div>
  );
}

function BrowserGoogleChromeLight() {
  return (
    <div className="absolute bg-white h-[360px] left-0 overflow-clip rounded-[2.296px] shadow-[0px_0px_0.459px_0px_rgba(0,0,0,0.7),0px_9.184px_13.776px_0px_rgba(0,0,0,0.3),0px_4.592px_22.959px_0px_rgba(0,0,0,0.2)] top-0 w-[587.755px]" data-name="Browser / Google Chrome - Light">
      <div className="absolute bg-white inset-[36.28px_0_0_0]" data-name="Body" />
      <div className="absolute blur-[4px] h-[323px] left-[-1px] top-[38px] w-[593px]" data-name="Снимок экрана 2025-12-03 в 14.00.38 1">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={img202512031400381} />
          <div className="absolute bg-[rgba(0,0,0,0.4)] inset-0" />
        </div>
      </div>
      <Group1 />
      <CoreGoogleChromeToolbarLight />
      <div className="absolute flex items-center justify-center left-[32.58px] top-[180.08px] w-[79.471px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <FigmaCursorChat />
        </div>
      </div>
    </div>
  );
}

function BrowserGoogleChromeDark() {
  return (
    <div className="absolute bg-white h-[360px] left-[40px] overflow-clip top-[193px] w-[293.878px]" data-name="Browser / Google Chrome - Dark">
      <BrowserGoogleChromeLight />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[25.47%_9.37%_25.47%_9.38%]" data-name="Group">
      <div className="absolute inset-[25.47%_9.37%_25.47%_9.38%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.92877 6.92877">
          <path d={svgPaths.p1e016240} fill="var(--fill-0, #0F1419)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function ImgX1() {
  return (
    <div className="-translate-x-1/2 absolute bottom-[158.88px] left-[calc(50%+1.02px)] top-[7px] w-[8.528px]" data-name="Img - X">
      <Group6 />
    </div>
  );
}

function Svg2() {
  return (
    <div className="absolute left-[24.97px] size-[6.4px] top-[3.56px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.40035 6.40037">
        <g id="Group">
          <path d={svgPaths.p1c32600} fill="var(--fill-0, #EA4335)" id="Vector" />
          <path d={svgPaths.p14628a00} fill="var(--fill-0, #4285F4)" id="Vector_2" />
          <path d={svgPaths.p1a1e9080} fill="var(--fill-0, #FBBC05)" id="Vector_3" />
          <path d={svgPaths.p16fc61f0} fill="var(--fill-0, #34A853)" id="Vector_4" />
          <g id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Container89() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[6.4px] left-[calc(50%+4.62px)] overflow-clip top-1/2 w-[46.765px]" data-name="Container">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[6.4px] justify-center leading-[0] left-[calc(50%+0.04px)] text-[#3c4043] text-[4.978px] text-center top-[3.2px] tracking-[0.0889px] w-[46.836px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal] whitespace-pre-wrap">Sign in with Google</p>
      </div>
    </div>
  );
}

function HtmlBodyButton1() {
  return (
    <div className="absolute bg-white border-[#dadce0] border-[0.356px] border-solid h-[14.223px] left-[3.56px] overflow-x-clip overflow-y-auto rounded-[7.111px] top-[0.71px] w-[106.671px]" data-name="Html → Body → Button">
      <Svg2 />
      <Container89 />
    </div>
  );
}

function Iframe1() {
  return (
    <div className="absolute h-[15.645px] left-[7.82px] overflow-clip top-[30.58px] w-[113.782px]" data-name="Iframe">
      <HtmlBodyButton1 />
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute inset-[4.17%_12.79%_4.16%_12.21%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33355 6.51878">
        <g id="Group">
          <path d={svgPaths.p3776a600} fill="var(--fill-0, #0F1419)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Svg3() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%-21.77px)] size-[7.111px] top-1/2" data-name="SVG">
      <Group7 />
    </div>
  );
}

function Container90() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[7.111px] left-[calc(50%+4.26px)] overflow-clip top-[calc(50%+0.5px)] w-[42.107px]" data-name="Container">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[6.045px] justify-center leading-[0] left-[calc(50%+0.04px)] text-[#3c4043] text-[4.978px] text-center top-[3.38px] tracking-[0.0889px] w-[42.178px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[normal] whitespace-pre-wrap">Sign in with Apple</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="-translate-x-1/2 absolute bg-white border-[#cfd9de] border-[0.356px] border-solid h-[14.223px] left-1/2 rounded-[3555.343px] top-[54.05px] w-[106.671px]" data-name="Button">
      <Svg3 />
      <Container90 />
    </div>
  );
}

function Label1() {
  return (
    <div className="absolute border-[#cfd9de] border-[0.356px] border-solid h-[20.623px] left-[11.38px] right-[11.38px] rounded-[41.42px] top-[83.91px]" data-name="Label">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[6.756px] justify-center leading-[0] left-[calc(50%-36.29px)] text-[#536471] text-[6.045px] top-[10.78px] w-[72.646px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[8.534px] whitespace-pre-wrap">Phone, email, or username</p>
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[7.111px] left-1/2 overflow-clip top-1/2 w-[11.563px]" data-name="Container">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Roboto:Bold',sans-serif] font-bold h-[6.045px] justify-center leading-[0] left-[calc(50%+0.04px)] text-[5.334px] text-center text-white top-[3.38px] w-[11.634px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[7.111px] whitespace-pre-wrap">Next</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute bg-[#0f1419] border-[0.356px] border-[rgba(0,0,0,0)] border-solid h-[12.801px] left-[11.38px] right-[11.38px] rounded-[3555.343px] top-[114.49px]" data-name="Button">
      <Container91 />
    </div>
  );
}

function Container92() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[7.111px] left-1/2 overflow-clip top-1/2 w-[46.523px]" data-name="Container">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Roboto:Bold',sans-serif] font-bold h-[6.045px] justify-center leading-[0] left-[calc(50%+0.04px)] text-[#0f1419] text-[5.334px] text-center top-[3.38px] w-[46.594px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[7.111px] whitespace-pre-wrap">Forgot password?</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="h-[12.801px] relative rounded-[3555.343px] shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#cfd9de] border-[0.356px] border-solid inset-0 pointer-events-none rounded-[3555.343px]" />
      <Container92 />
    </div>
  );
}

function Form1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3px] items-center left-[11.38px] top-[135.83px] w-[106.671px]" data-name="Form">
      <Button5 />
      <div className="flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[6.045px] justify-center leading-[0] relative shrink-0 text-[#536471] text-[5.334px] text-center w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="whitespace-pre-wrap">
          <span className="leading-[7.111px]">{`Don't have an account? `}</span>
          <span className="leading-[7.111px] text-[#1d9bf0]">Sign up</span>
        </p>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="-translate-y-1/2 absolute h-[191.297px] left-[15.23px] right-[15.23px] top-[calc(50%-7.86px)]" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Roboto:Bold',sans-serif] font-bold h-[12.445px] justify-center leading-[0] left-[11.38px] text-[#0f1419] text-[11.023px] top-[13.33px] w-[60.696px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[12.801px] whitespace-pre-wrap">Sign in to X</p>
      </div>
      <Iframe1 />
      <Button3 />
      <div className="-translate-y-1/2 absolute bg-[#cfd9de] h-[0.356px] left-[11.38px] right-[71.67px] top-[calc(50%-19.56px)]" data-name="Horizontal Divider" />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Roboto:Regular',sans-serif] font-normal h-[6.756px] justify-center leading-[0] left-[60.6px] text-[#0f1419] text-[5.938px] top-[75.91px] w-[5.451px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[7.111px] whitespace-pre-wrap">or</p>
      </div>
      <div className="-translate-y-1/2 absolute bg-[#cfd9de] h-[0.356px] left-[68.82px] right-[14.22px] top-[calc(50%-19.56px)]" data-name="Horizontal Divider" />
      <Label1 />
      <div className="absolute inset-[104.54px_14.22px_85.34px_14.22px]" data-name="Rectangle" />
      <Button4 />
      <Form1 />
    </div>
  );
}

function Container87() {
  return (
    <div className="absolute inset-[21.12px_-15.23px_-0.22px_-13.66px] overflow-auto" data-name="Container">
      <Container88 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute bg-white bottom-[106.77px] right-[80.53px] rounded-[8px] top-[72.77px] w-[131px]" data-name="Group">
      <ImgX1 />
      <div className="absolute inset-[7px_-10.98px_158.88px_70.33px]" data-name="Rectangle" />
      <Container87 />
    </div>
  );
}

function TabTitle() {
  return (
    <div className="absolute contents left-[52.35px] top-[6.89px]" data-name="tab-title">
      <div className="-translate-y-1/2 absolute flex flex-col font-['SF_Pro_Text:Regular',sans-serif] h-[9.184px] justify-center leading-[0] left-[52.35px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[177px_20px] not-italic text-[5.51px] text-white top-[11.48px] w-[109.745px]" style={{ maskImage: `url('${imgTitle1}')` }}>
        <p className="leading-[normal] whitespace-pre-wrap">Figma</p>
      </div>
    </div>
  );
}

function FaviconReplaceMe() {
  return (
    <div className="absolute h-[7.347px] left-[40.87px] top-[7.81px] w-[8.265px]" data-name="favicon [Replace Me]">
      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgFaviconReplaceMe} />
    </div>
  );
}

function Tab2() {
  return (
    <div className="absolute contents left-[32.14px] top-[3.67px]" data-name="tab">
      <div className="absolute h-[15.612px] left-[32.14px] top-[3.67px] w-[117.551px]" data-name="tab">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 117.551 15.6123">
          <path d={svgPaths.p13800d00} fill="var(--fill-0, #35363A)" id="tab" />
        </svg>
      </div>
      <TabTitle />
      <div className="absolute left-[136.87px] size-[3.641px] top-[9.69px]" data-name="tab-close-icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.64125 3.64125">
          <path d={svgPaths.p15580000} fill="var(--fill-0, white)" id="tab-close-icon" />
        </svg>
      </div>
      <FaviconReplaceMe />
    </div>
  );
}

function TabsBar1() {
  return (
    <div className="absolute contents inset-[0_0_46.84%_0]" data-name="tabs-bar">
      <div className="absolute bg-[#202124] inset-[0_0_46.84%_0]" data-name="background" />
      <div className="absolute left-[153.37px] size-[5.51px] top-[8.72px]" data-name="new-tab-icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5102 5.5102">
          <path d={svgPaths.p15f41780} fill="var(--fill-0, #BEC1C5)" id="new-tab-icon" />
        </svg>
      </div>
      <div className="absolute h-[5.51px] left-[5.97px] top-[7.35px] w-[23.878px]" data-name="Core / Traffic Lights (Catalina)">
        <div className="absolute inset-[0_76.92%_0_0]" data-name="close">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5102 5.5102">
            <g>
              <g filter="url(#filter0_i_1_3358)">
                <path clipRule="evenodd" d={svgPaths.p138e0000} fill="var(--fill-0, #ED6A5E)" fillRule="evenodd" />
              </g>
              <path d={svgPaths.p12433600} stroke="var(--stroke-0, #CE5347)" strokeWidth="0.229592" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="5.5102" id="filter0_i_1_3358" width="5.5102" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset />
                <feGaussianBlur stdDeviation="1.37755" />
                <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.92549 0 0 0 0 0.427451 0 0 0 0 0.384314 0 0 0 1 0" />
                <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_3358" />
              </filter>
            </defs>
          </svg>
        </div>
        <div className="absolute inset-[0_38.46%]" data-name="minimize">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5102 5.5102">
            <g id="minimize">
              <g filter="url(#filter0_i_1_3199)">
                <path clipRule="evenodd" d={svgPaths.p138e0000} fill="var(--fill-0, #F6BE4F)" fillRule="evenodd" />
              </g>
              <path d={svgPaths.p12433600} stroke="var(--stroke-0, #D6A243)" strokeWidth="0.229592" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="5.5102" id="filter0_i_1_3199" width="5.5102" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset />
                <feGaussianBlur stdDeviation="1.37755" />
                <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.960784 0 0 0 0 0.768627 0 0 0 0 0.317647 0 0 0 1 0" />
                <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_3199" />
              </filter>
            </defs>
          </svg>
        </div>
        <div className="absolute inset-[0_0_0_76.92%]" data-name="fullscreen">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.5102 5.5102">
            <g>
              <g filter="url(#filter0_i_1_3302)">
                <path clipRule="evenodd" d={svgPaths.p138e0000} fill="var(--fill-0, #62C554)" fillRule="evenodd" />
              </g>
              <path d={svgPaths.p12433600} stroke="var(--stroke-0, #58A942)" strokeWidth="0.229592" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="5.5102" id="filter0_i_1_3302" width="5.5102" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset />
                <feGaussianBlur stdDeviation="1.37755" />
                <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.407843 0 0 0 0 0.8 0 0 0 0 0.345098 0 0 0 1 0" />
                <feBlend in2="shape" mode="normal" result="effect1_innerShadow_1_3302" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <Tab2 />
    </div>
  );
}

function Background1() {
  return (
    <div className="absolute contents inset-[53.16%_0_0_0]" data-name="background">
      <div className="absolute bg-[#35363a] inset-[53.16%_0_0_0]" data-name="background" />
      <div className="absolute bg-[#282828] inset-[99.37%_0_0_0]" data-name="separator" />
    </div>
  );
}

function Actions1() {
  return (
    <div className="absolute h-[5.969px] left-[7.12px] top-[24.57px] w-[35.587px]" data-name="actions">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 77.5 13">
        <g id="actions">
          <path clipRule="evenodd" d={svgPaths.p2aa8d900} fill="var(--fill-0, #606367)" fillRule="evenodd" id="back-arrow-icon" />
          <path clipRule="evenodd" d={svgPaths.p186fbe00} fill="var(--fill-0, #BABCBE)" fillRule="evenodd" id="forward-arrow-icon" />
          <path d={svgPaths.p29e2a00} fill="var(--fill-0, #606367)" id="refresh-icon" />
        </g>
      </svg>
    </div>
  );
}

function AddressBar1() {
  return (
    <div className="absolute contents left-[8.44%] right-[3.44%] top-[21.12px]" data-name="address-bar">
      <div className="absolute bg-[#202124] h-[12.857px] left-[49.59px] right-[20.2px] rounded-[14px] top-[21.12px]" data-name="address-bar-background" />
      <div className="absolute h-[4.821px] left-[56.02px] top-[25.26px] w-[3.673px]" data-name="secure-icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.67347 4.82143">
          <path clipRule="evenodd" d={svgPaths.pccf7200} fill="var(--fill-0, #EAEAEA)" fillRule="evenodd" id="secure-icon" />
        </svg>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['SF_Pro_Text:Regular',sans-serif] h-[12.857px] justify-center leading-[0] left-[65.2px] not-italic right-[50.51px] text-[0px] text-white top-[27.55px]">
        <p className="whitespace-pre-wrap">
          <span className="leading-[normal] text-[6.429px]">{`https://`}</span>
          <span className="leading-[normal] text-[6.43px]">www.figma.com</span>
        </p>
      </div>
    </div>
  );
}

function Toolbar1() {
  return (
    <div className="absolute contents inset-[53.16%_0_0_0]" data-name="toolbar">
      <Background1 />
      <Actions1 />
      <AddressBar1 />
      <div className="absolute h-[5.969px] right-[9.41px] top-[24.61px] w-[1.378px]" data-name="menu-icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.37755 5.96939">
          <g id="menu-icon">
            <path d={svgPaths.p412f500} fill="var(--fill-0, #F1F3F4)" />
            <path d={svgPaths.p21e0d370} fill="var(--fill-0, #F1F3F4)" />
            <path d={svgPaths.p4ce3e00} fill="var(--fill-0, #F1F3F4)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function CoreGoogleChromeToolbarDark() {
  return (
    <div className="absolute h-[36.276px] left-[-0.23px] right-[-0.23px] top-[-0.23px]" data-name="Core / Google Chrome / Toolbar / Dark">
      <TabsBar1 />
      <Toolbar1 />
      <div className="absolute h-[23.878px] left-[33.98px] top-[0.92px] w-[31.224px]" data-name="CleanShot 2020-02-25 at 15.02 1" />
    </div>
  );
}

function NextBrowserIcon() {
  return (
    <div className="relative size-full" data-name="Next Browser Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.62596 5.72965">
        <g id="Next Browser Icon">
          <g id="Icon">
            <g id="Subtract">
              <path d={svgPaths.p38663c00} fill="var(--fill-0, white)" />
              <path d={svgPaths.p28ca8830} fill="var(--fill-0, white)" />
            </g>
          </g>
          <path d={svgPaths.p2f3efaa0} fill="var(--fill-0, white)" id="Union" />
        </g>
      </svg>
    </div>
  );
}

function BubbleChat1() {
  return (
    <div className="bg-[#0f7c41] relative rounded-bl-[8.133px] rounded-br-[8.133px] rounded-tl-[8.133px] rounded-tr-[1.355px] shrink-0 w-full" data-name="Bubble Chat">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center px-[6.812px] py-[4.541px] relative w-full">
          <div className="-translate-y-1/2 absolute flex items-center justify-center left-[3.17px] top-[8.03px] w-[48px]">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="flex flex-col font-['Roboto:Medium',sans-serif] font-medium justify-center leading-[0] relative text-[6.812px] text-white w-[48px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                <p className="leading-[9.082px] whitespace-pre-wrap">nextbrowser</p>
              </div>
            </div>
          </div>
          <div className="absolute flex inset-[29.81%_13.1%_36.24%_76.07%] items-center justify-center">
            <div className="-scale-y-100 flex-none h-[5.73px] rotate-180 w-[7.626px]">
              <NextBrowserIcon />
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e0e0e0] border-[0.568px] border-solid inset-[-0.568px] pointer-events-none rounded-bl-[8.700999999999999px] rounded-br-[8.700999999999999px] rounded-tl-[8.700999999999999px] rounded-tr-[1.923px] shadow-[0px_2.271px_4.541px_0px_rgba(224,224,224,0.25)]" />
    </div>
  );
}

function WrapperBubbleChat1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-center left-[-12.2px] pl-[9.082px] top-[11.89px] w-[79.471px] z-[2]" data-name="Wrapper Bubble Chat">
      <BubbleChat1 />
    </div>
  );
}

function Pointing1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[9.059px] left-[calc(50%+0.33px)] top-[calc(50%+0.02px)] w-[8.519px]" data-name="pointing">
      <div className="absolute inset-[-2.45%_-8.16%_-14.21%_-8.16%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.90991 10.5684">
          <g filter="url(#filter0_d_1_3014)" id="pointing">
            <path d={svgPaths.p27d3cb00} fill="var(--fill-0, white)" id="Shape" />
            <path clipRule="evenodd" d={svgPaths.p27d3cb00} fillRule="evenodd" id="Shape_2" stroke="var(--stroke-0, #393939)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.44383" />
            <path d={svgPaths.p2a870440} fill="var(--fill-0, #393939)" id="Shape_3" />
            <path d={svgPaths.p17368e80} fill="var(--fill-0, #393939)" id="Shape_4" />
            <path d={svgPaths.p2a061d00} fill="var(--fill-0, #393939)" id="Shape_5" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="10.5684" id="filter0_d_1_3014" width="9.90991" x="-2.98023e-08" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.591773" />
              <feGaussianBlur stdDeviation="0.236709" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_3014" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_3014" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function CursorIcon() {
  return (
    <div className="relative size-[13.624px]" data-name="Cursor Icon">
      <div className="-translate-x-1/2 absolute flex items-center justify-center left-[calc(50%-0.87px)] size-[19.647px] top-[-3.51px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="-scale-y-100 flex-none rotate-123">
          <div className="overflow-clip relative size-[14.203px]" data-name="Pointer">
            <Pointing1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function FigmaCursorChat1() {
  return (
    <div className="content-stretch flex flex-col isolate items-end pb-[2.271px] relative size-full" data-name="Figma Cursor Chat">
      <WrapperBubbleChat1 />
      <div className="flex items-center justify-center mb-[-2.271px] relative shrink-0 size-[14.841px] z-[1]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[84.62deg]">
          <CursorIcon />
        </div>
      </div>
    </div>
  );
}

function BrowserGoogleChromeDark2() {
  return (
    <div className="absolute bg-white border-[#060606] border-[0.23px] border-solid h-[360px] overflow-clip right-0 rounded-[2.296px] shadow-[0px_0px_0.459px_0px_rgba(0,0,0,0.7),0px_9.184px_13.776px_0px_rgba(0,0,0,0.3),0px_4.592px_22.959px_0px_rgba(0,0,0,0.2)] top-0 w-[587.755px]" data-name="Browser / Google Chrome - Dark">
      <div className="absolute bg-[#35363a] inset-[36.05px_calc(0%-0.23px)_-0.23px_calc(0%-0.23px)]" data-name="Body" />
      <div className="absolute blur-[4px] bottom-[-0.23px] h-[322px] left-[-2.23px] w-[591px]" data-name="Снимок экрана 2025-12-03 в 13.58.42 1">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 overflow-hidden">
            <img alt="" className="absolute h-[100.94%] left-[-0.03%] max-w-none top-[-0.94%] w-[100.07%]" src={img202512031358421} />
          </div>
          <div className="absolute bg-[rgba(0,0,0,0.4)] inset-0" />
        </div>
      </div>
      <Group5 />
      <CoreGoogleChromeToolbarDark />
      <div className="absolute flex inset-[calc(40.02%-0.05px)_calc(2.84%-0.22px)_calc(51.67%+0.01px)_calc(83.64%+0.15px)] items-center justify-center">
        <div className="-scale-y-100 flex-none h-[29.923px] rotate-180 w-[79.471px]">
          <FigmaCursorChat1 />
        </div>
      </div>
    </div>
  );
}

function BrowserGoogleChromeDark1() {
  return (
    <div className="absolute bg-white h-[360px] left-[333.88px] overflow-clip shadow-[0px_100px_250px_0px_rgba(0,0,0,0.14),0px_22.336px_95.153px_0px_rgba(0,0,0,0.08),0px_6.65px_28.329px_0px_rgba(0,0,0,0.06)] top-[167px] w-[293.878px]" data-name="Browser / Google Chrome - Dark">
      <BrowserGoogleChromeDark2 />
    </div>
  );
}

function UseCasesContainer1() {
  return (
    <div className="backdrop-blur-[2px] bg-[#f3f3f3] content-stretch flex flex-col gap-[124px] h-[485px] items-start overflow-clip px-[32px] py-[40px] relative rounded-[12px] shrink-0 w-[668px]" data-name="Use Cases Container">
      <div className="absolute flex h-[1284.582px] items-center justify-center left-[-338.74px] top-[-379.62px] w-[1333.374px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none rotate-[-152.69deg]">
          <ImageContainer2 />
        </div>
      </div>
      <BrowserDescription />
      <BrowserGoogleChromeDark />
      <BrowserGoogleChromeDark1 />
    </div>
  );
}

function MainFrame() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Main Frame">
      <UseCasesContainer />
      <UseCasesContainer1 />
    </div>
  );
}

function Giant3() {
  return (
    <div className="h-[990.133px] overflow-clip relative rounded-[35.94px] w-[1106.937px]" data-name="giant">
      <div className="absolute left-[-794.9px] size-[1701.833px] top-[-911.5px]" data-name="Sun">
        <div className="absolute inset-[-23.45%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2499.97 2499.97">
            <g filter="url(#filter0_ddgf_1_3007)" id="Sun">
              <circle cx="1249.99" cy="1249.99" fill="url(#paint0_radial_1_3007)" r="850.916" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="2499.97" id="filter0_ddgf_1_3007" width="2499.97" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="dilate" radius="18.5822" result="effect1_dropShadow_1_3007" />
                <feOffset dx="-13.4721" dy="37.1644" />
                <feGaussianBlur stdDeviation="58.0693" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.626667 0 0 0 0 0.619608 0 0 0 0 0.690196 0 0 0 0.5 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_3007" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="dilate" radius="4.64555" result="effect2_dropShadow_1_3007" />
                <feOffset dy="6.03921" />
                <feGaussianBlur stdDeviation="46.4555" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.380392 0 0 0 0 0.996078 0 0 0 1 0" />
                <feBlend in2="effect1_dropShadow_1_3007" mode="normal" result="effect2_dropShadow_1_3007" />
                <feBlend in="SourceGraphic" in2="effect2_dropShadow_1_3007" mode="normal" result="shape" />
                <feTurbulence baseFrequency="0.039183013141155243 0.039183013141155243" numOctaves="3" seed="2334" type="fractalNoise" />
                <feDisplacementMap height="100%" in="shape" result="displacedImage" scale="19.919034957885742" width="100%" xChannelSelector="R" yChannelSelector="G" />
                <feMerge result="effect3_texture_1_3007">
                  <feMergeNode in="displacedImage" />
                </feMerge>
                <feGaussianBlur result="effect4_foregroundBlur_1_3007" stdDeviation="199.534" />
              </filter>
              <radialGradient cx="0" cy="0" gradientTransform="translate(1079.8 675.617) rotate(51.6927) scale(1611.06)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_3007" r="1">
                <stop offset="0.261559" stopColor="#0F7C41" />
                <stop offset="0.808142" stopColor="#0F7C41" />
                <stop offset="0.854167" stopColor="#0061FE" />
                <stop offset="1" stopColor="#0061FE" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-[2389.754px] left-0 mix-blend-overlay top-[-134.56px] w-[1603.934px]" data-name="Texture">
        <div aria-hidden="true" className="absolute bg-size-[252.96947360038757px_252.96947360038757px] bg-top-left inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url('${imgTexture}')` }} />
      </div>
    </div>
  );
}

function GrainDarkTexture4() {
  return (
    <div className="absolute h-[1059.958px] left-[-176.43px] mix-blend-soft-light opacity-80 overflow-clip rounded-[38.474px] top-[-161.87px] w-[1184.999px]" data-name="Grain-Dark-Texture">
      <div className="absolute inset-[-0.91%_0_-0.55%_0]" data-name="Background Image">
        <img alt="" className="absolute inset-0 max-w-none mix-blend-color-burn object-cover opacity-80 pointer-events-none size-full" src={imgBackgroundImage} />
      </div>
    </div>
  );
}

function ImageContainer3() {
  return (
    <div className="h-[914.792px] relative rounded-[33.387px] w-[1028.307px]" data-name="Image Container">
      <div className="absolute flex h-[1466.238px] items-center justify-center left-[-333.04px] top-[-455.46px] w-[1483.406px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[39.03deg]">
          <Giant3 />
        </div>
      </div>
      <GrainDarkTexture4 />
    </div>
  );
}

function Title1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0 text-[#393939] text-center" data-name="Title">
      <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[33.6px] relative shrink-0 text-[28px] tracking-[-0.5px]">Secure Data Handling</p>
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] not-italic opacity-80 relative shrink-0 text-[16px] tracking-[-0.32px] w-[467px] whitespace-pre-wrap">We store tokens and credentials as irreversible SHA-256 hashes — no one can read them, even if intercepted.</p>
    </div>
  );
}

function LayerX() {
  return (
    <div className="absolute inset-0 opacity-90" data-name="Layer_x0020_1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 63.121 67.8466">
        <g id="Layer_x0020_1">
          <path clipRule="evenodd" d={svgPaths.p3d37380} fill="var(--fill-0, #0061FE)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon23() {
  return (
    <div className="absolute contents inset-[30.55%_45.19%_55.46%_45.36%]" data-name="Icon">
      <LayerX />
    </div>
  );
}

function Logo1() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[113px_0_0_226px] items-center justify-center rounded-[12px]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <div className="relative shrink-0 size-[24px]" data-name="logo / notion">
        <div className="absolute inset-0" data-name="Keylines">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <path d="M24 0V24H0V0H24Z" fill="var(--fill-0, white)" fillOpacity="0.01" id="bg" />
          </svg>
        </div>
        <div className="absolute inset-[10.42%_11.87%_10.57%_12.5%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.1493 18.9623">
            <path d={svgPaths.p1da4a440} fill="var(--fill-0, #393939)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute inset-[1.43%_1.7%]" data-name="Mask group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.4898 19.4279">
        <g id="Mask group">
          <mask height="20" id="mask0_1_2987" maskUnits="userSpaceOnUse" style={{ maskType: "luminance" }} width="15" x="0" y="0">
            <g id="Group">
              <path d={svgPaths.p1b953980} fill="var(--fill-0, white)" id="Vector" />
            </g>
          </mask>
          <g mask="url(#mask0_1_2987)">
            <path d={svgPaths.p19fc2400} fill="var(--fill-0, #0F9D58)" id="Path" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Clipped() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Clipped">
      <MaskGroup />
    </div>
  );
}

function MaskGroup1() {
  return (
    <div className="absolute inset-[1.43%_1.7%]" data-name="Mask group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.4898 19.4279">
        <g id="Mask group">
          <mask height="20" id="mask0_1_2982" maskUnits="userSpaceOnUse" style={{ maskType: "luminance" }} width="15" x="0" y="0">
            <g id="Group">
              <path d={svgPaths.p1b953980} fill="var(--fill-0, white)" id="Vector" />
            </g>
          </mask>
          <g mask="url(#mask0_1_2982)">
            <path d={svgPaths.p114a3cb0} fill="var(--fill-0, #F1F1F1)" id="Shape" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Clipped1() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Clipped">
      <MaskGroup1 />
    </div>
  );
}

function MaskGroup2() {
  return (
    <div className="absolute inset-[1.43%_1.7%]" data-name="Mask group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.4898 19.4279">
        <g id="Mask group">
          <mask height="20" id="mask0_1_2938" maskUnits="userSpaceOnUse" style={{ maskType: "luminance" }} width="15" x="0" y="0">
            <g id="Group">
              <path d={svgPaths.p1b953980} fill="var(--fill-0, white)" id="Vector" />
            </g>
          </mask>
          <g mask="url(#mask0_1_2938)">
            <path d={svgPaths.p11670c00} fill="url(#paint0_linear_1_2938)" id="Path" />
          </g>
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2938" x1="261.297" x2="261.297" y1="47.0684" y2="495.974">
            <stop stopColor="#263238" stopOpacity="0.2" />
            <stop offset="1" stopColor="#263238" stopOpacity="0.02" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Clipped2() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Clipped">
      <MaskGroup2 />
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute inset-[1.43%_1.7%_72.08%_62.07%] mask-intersect mask-luminance mask-no-clip mask-no-repeat mask-position-[-9.056px_0px] mask-size-[14.49px_19.428px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.43367 5.29851">
        <g id="Group">
          <path d={svgPaths.p1d183800} fill="var(--fill-0, #87CEAC)" id="Path" />
        </g>
      </svg>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%_72.08%_62.07%]" data-name="Group">
      <Group10 />
    </div>
  );
}

function MaskGroup3() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Mask group">
      <Group9 />
    </div>
  );
}

function Clipped3() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Clipped">
      <MaskGroup3 />
    </div>
  );
}

function MaskGroup4() {
  return (
    <div className="absolute inset-[1.43%_1.7%]" data-name="Mask group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.4898 19.4279">
        <g id="Mask group">
          <mask height="20" id="mask0_1_2952" maskUnits="userSpaceOnUse" style={{ maskType: "luminance" }} width="15" x="0" y="0">
            <g id="Group">
              <path d={svgPaths.p1b953980} fill="var(--fill-0, white)" id="Vector" />
            </g>
          </mask>
          <g mask="url(#mask0_1_2952)">
            <path d={svgPaths.p78add00} fill="var(--fill-0, white)" fillOpacity="0.2" id="Path" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Clipped4() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Clipped">
      <MaskGroup4 />
    </div>
  );
}

function MaskGroup5() {
  return (
    <div className="absolute inset-[1.43%_1.7%]" data-name="Mask group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.4898 19.4279">
        <g id="Mask group">
          <mask height="20" id="mask0_1_2945" maskUnits="userSpaceOnUse" style={{ maskType: "luminance" }} width="15" x="0" y="0">
            <g id="Group">
              <path d={svgPaths.p1b953980} fill="var(--fill-0, white)" id="Vector" />
            </g>
          </mask>
          <g mask="url(#mask0_1_2945)">
            <path d={svgPaths.p2f124770} fill="var(--fill-0, #263238)" fillOpacity="0.2" id="Path" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Clipped5() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Clipped">
      <MaskGroup5 />
    </div>
  );
}

function MaskGroup6() {
  return (
    <div className="absolute inset-[1.43%_1.7%]" data-name="Mask group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.4898 19.4279">
        <g id="Mask group">
          <mask height="20" id="mask0_1_2933" maskUnits="userSpaceOnUse" style={{ maskType: "luminance" }} width="15" x="0" y="0">
            <g id="Group">
              <path d={svgPaths.p1b953980} fill="var(--fill-0, white)" id="Vector" />
            </g>
          </mask>
          <g mask="url(#mask0_1_2933)">
            <path d={svgPaths.p4d93532} fill="var(--fill-0, #263238)" fillOpacity="0.1" id="Path" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Clipped6() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Clipped">
      <MaskGroup6 />
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Group">
      <Clipped />
      <Clipped1 />
      <Clipped2 />
      <Clipped3 />
      <Clipped4 />
      <Clipped5 />
      <Clipped6 />
    </div>
  );
}

function SheetsIcon() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Sheets-icon">
      <Group8 />
      <div className="absolute inset-[1.43%_1.7%]" data-name="Path">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.4898 19.4279">
          <path d={svgPaths.p1b953980} fill="url(#paint0_radial_1_3246)" id="Path" />
          <defs>
            <radialGradient cx="0" cy="0" gradientTransform="translate(45.9044 38.398) scale(2336.46 2278.34)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_3246" r="1">
              <stop stopColor="white" stopOpacity="0.1" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Personal() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Personal">
      <SheetsIcon />
    </div>
  );
}

function Hero1() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Hero">
      <Personal />
    </div>
  );
}

function ConsumerAppsSheetsLargeVdR() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Consumer-Apps-Sheets-Large-VD-R8-">
      <Hero1 />
    </div>
  );
}

function Page() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Page-1">
      <ConsumerAppsSheetsLargeVdR />
    </div>
  );
}

function GoogleSheetsLogo() {
  return (
    <div className="absolute inset-[10.42%_20%_6.25%_17.5%] overflow-clip" data-name="Google_Sheets_logo_(2014-2020) 1">
      <Page />
    </div>
  );
}

function GoogleSheetsIcon() {
  return (
    <div className="absolute left-[11px] overflow-clip size-[24px] top-[9.5px]" data-name="Google Sheets Icon">
      <GoogleSheetsLogo />
    </div>
  );
}

function Logo2() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[113px_0_0_0] items-center justify-center rounded-[12px]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <GoogleSheetsIcon />
    </div>
  );
}

function GmailIcon() {
  return (
    <div className="h-[14px] relative shrink-0 w-[18px]" data-name="Gmail_icon_(2020) 2">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 14">
        <g clipPath="url(#clip0_1_2926)" id="Gmail_icon_(2020) 2">
          <path d={svgPaths.p31c8da00} fill="var(--fill-0, #4285F4)" id="Vector" />
          <path d={svgPaths.p3097a140} fill="var(--fill-0, #34A853)" id="Vector_2" />
          <path d={svgPaths.p9064600} fill="var(--fill-0, #FBBC04)" id="Vector_3" />
          <path d={svgPaths.p38929d00} fill="var(--fill-0, #EA4335)" id="Vector_4" />
          <path d={svgPaths.p3a491880} fill="var(--fill-0, #C5221F)" id="Vector_5" />
        </g>
        <defs>
          <clipPath id="clip0_1_2926">
            <rect fill="white" height="14" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Logo3() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[0_0_0_113px] items-center justify-center rounded-[12px]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <GmailIcon />
    </div>
  );
}

function IconVectorGroup() {
  return (
    <div className="absolute inset-[20.83%_18.82%_16.67%_18.82%]" data-name="Icon Vector Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9652 15">
        <g id="Icon Vector Group">
          <path d={svgPaths.p7bc3e00} fill="var(--fill-0, #E01E5A)" id="Vector" />
          <path d={svgPaths.p16c63e00} fill="var(--fill-0, #36C5F0)" id="Vector_2" />
          <path d={svgPaths.p3b323680} fill="var(--fill-0, #2EB67D)" id="Vector_3" />
          <path d={svgPaths.p2d240480} fill="var(--fill-0, #ECB22E)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Icon24() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon">
      <IconVectorGroup />
    </div>
  );
}

function Logo4() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[185px_0_0_34px] items-center justify-center rounded-[12px]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <Icon24 />
    </div>
  );
}

function IconVectorGroup1() {
  return (
    <div className="absolute inset-[20.83%_18.82%_16.67%_18.82%]" data-name="Icon Vector Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9652 15">
        <g id="Icon Vector Group">
          <path d={svgPaths.p7bc3e00} fill="var(--fill-0, #E01E5A)" id="Vector" />
          <path d={svgPaths.p16c63e00} fill="var(--fill-0, #36C5F0)" id="Vector_2" />
          <path d={svgPaths.p3b323680} fill="var(--fill-0, #2EB67D)" id="Vector_3" />
          <path d={svgPaths.p2d240480} fill="var(--fill-0, #ECB22E)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Icon25() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon">
      <IconVectorGroup1 />
    </div>
  );
}

function Logo5() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[36px_0_0_34px] items-center justify-center rounded-[12px]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <Icon25 />
    </div>
  );
}

function MicrosoftOfficeOutlook() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Microsoft_Office_Outlook_(2018–2024) 1">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_1_2895)" id="Microsoft_Office_Outlook_(2018â2024) 1">
          <path d={svgPaths.p23f47300} fill="var(--fill-0, #0A2767)" id="Vector" />
          <path d={svgPaths.p3d061380} fill="var(--fill-0, #0364B8)" id="Vector_2" />
          <path d={svgPaths.ped27300} fill="var(--fill-0, #0078D4)" id="Vector_3" />
          <path d={svgPaths.pc49aa80} fill="var(--fill-0, #28A8EA)" id="Vector_4" />
          <path d={svgPaths.p154bf600} fill="var(--fill-0, #0078D4)" id="Vector_5" />
          <path d={svgPaths.p1d0ebc80} fill="var(--fill-0, #0364B8)" id="Vector_6" />
          <path d={svgPaths.p1ac5680} fill="var(--fill-0, #14447D)" id="Vector_7" />
          <path d={svgPaths.p27397d80} fill="var(--fill-0, #0078D4)" id="Vector_8" />
          <path d={svgPaths.p30501800} fill="url(#paint0_linear_1_2895)" id="Vector_9" />
          <path d={svgPaths.p1e258980} fill="var(--fill-0, #0A2767)" id="Vector_10" opacity="0.5" />
          <path d={svgPaths.pb562200} fill="var(--fill-0, #1490DF)" id="Vector_11" />
          <path d={svgPaths.p3e204e00} fill="var(--fill-0, black)" id="Vector_12" opacity="0.1" />
          <path d={svgPaths.p134350c0} fill="var(--fill-0, black)" id="Vector_13" opacity="0.05" />
          <path d={svgPaths.p1fc0bf60} fill="var(--fill-0, #28A8EA)" id="Vector_14" />
          <path d={svgPaths.p16be9e80} fill="var(--fill-0, black)" id="Vector_15" opacity="0.1" />
          <path d={svgPaths.p8c1a700} fill="var(--fill-0, black)" id="Vector_16" opacity="0.2" />
          <path d={svgPaths.p1ccc9700} fill="var(--fill-0, black)" id="Vector_17" opacity="0.2" />
          <path d={svgPaths.p1f50980} fill="var(--fill-0, black)" id="Vector_18" opacity="0.2" />
          <path d={svgPaths.p17cf380} fill="url(#paint1_linear_1_2895)" id="Vector_19" />
          <path d={svgPaths.p4449580} fill="var(--fill-0, white)" id="Vector_20" />
          <path d={svgPaths.p12cd6f00} fill="var(--fill-0, #50D9FF)" id="Vector_21" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_2895" x1="11.093" x2="11.093" y1="9.44999" y2="18">
            <stop stopColor="#35B8F1" />
            <stop offset="1" stopColor="#28A8EA" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_1_2895" x1="1.59984" x2="8.2846" y1="3.40548" y2="14.1755">
            <stop stopColor="#1784D9" />
            <stop offset="0.5" stopColor="#107AD5" />
            <stop offset="1" stopColor="#0A63C9" />
          </linearGradient>
          <clipPath id="clip0_1_2895">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Logo6() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[221px_0_0_113px] items-center justify-center rounded-[12px]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <MicrosoftOfficeOutlook />
    </div>
  );
}

function G() {
  return (
    <div className="absolute inset-[12.5%_16.67%_12.73%_16.67%]" data-name="g6628">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.0002 17.944">
        <g id="g6628">
          <path d={svgPaths.p1a41c980} fill="var(--fill-0, #F8AB00)" id="path3806" />
          <path d={svgPaths.p39eef900} fill="var(--fill-0, #E37300)" id="path3808" />
          <path d={svgPaths.p3b22b880} fill="var(--fill-0, #E37300)" id="path3810" />
        </g>
      </svg>
    </div>
  );
}

function Icon26() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon">
      <G />
    </div>
  );
}

function Logo7() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[185px_0_0_194px] items-center justify-center rounded-[12px]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <Icon26 />
    </div>
  );
}

function G1() {
  return (
    <div className="absolute inset-[12.5%_16.67%_12.73%_16.67%]" data-name="g6628">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.0002 17.944">
        <g id="g6628">
          <path d={svgPaths.p1a41c980} fill="var(--fill-0, #F8AB00)" id="path3806" />
          <path d={svgPaths.p39eef900} fill="var(--fill-0, #E37300)" id="path3808" />
          <path d={svgPaths.p3b22b880} fill="var(--fill-0, #E37300)" id="path3810" />
        </g>
      </svg>
    </div>
  );
}

function Icon27() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon">
      <G1 />
    </div>
  );
}

function Logo8() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[36px_0_0_194px] items-center justify-center rounded-[12px]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <Icon27 />
    </div>
  );
}

function Container94() {
  return (
    <div className="absolute contents inset-[9.9%_29.79%_35.46%_29.79%]" data-name="Container">
      <Logo1 />
      <Logo2 />
      <Logo3 />
      <Logo4 />
      <Logo5 />
      <Logo6 />
      <Logo7 />
      <Logo8 />
    </div>
  );
}

function Container93() {
  return (
    <div className="absolute contents inset-[9.9%_29.79%_35.46%_29.79%]" data-name="Container">
      <Icon23 />
      <Container94 />
    </div>
  );
}

function UseCasesContainer3() {
  return (
    <div className="backdrop-blur-[2px] bg-[#f3f3f3] content-stretch flex flex-col gap-[104px] h-[485px] items-center justify-end overflow-clip px-[32px] py-[40px] relative rounded-[12px] shrink-0 w-[668px]" data-name="Use Cases Container">
      <div className="absolute flex h-[1284.582px] items-center justify-center left-[-338.74px] top-[-379.62px] w-[1333.374px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none rotate-[27.31deg]">
          <ImageContainer3 />
        </div>
      </div>
      <Title1 />
      <Container93 />
    </div>
  );
}

function Giant4() {
  return (
    <div className="h-[1010.822px] overflow-clip relative rounded-[33.387px] w-[1130.066px]" data-name="giant">
      <div className="absolute left-[-752.45px] size-[1580.944px] top-[-864.03px]" data-name="Sun">
        <div className="absolute inset-[-23.45%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2322.39 2322.39">
            <g filter="url(#filter0_ddgf_1_3109)" id="Sun">
              <circle cx="1161.19" cy="1161.19" fill="url(#paint0_radial_1_3109)" r="790.472" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="2322.39" id="filter0_ddgf_1_3109" width="2322.39" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="dilate" radius="17.2622" result="effect1_dropShadow_1_3109" />
                <feOffset dx="-12.5151" dy="34.5244" />
                <feGaussianBlur stdDeviation="53.9444" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0.626667 0 0 0 0 0.619608 0 0 0 0 0.690196 0 0 0 0.5 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_3109" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feMorphology in="SourceAlpha" operator="dilate" radius="4.31555" result="effect2_dropShadow_1_3109" />
                <feOffset dy="5.61022" />
                <feGaussianBlur stdDeviation="43.1555" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0.380392 0 0 0 0 0.996078 0 0 0 1 0" />
                <feBlend in2="effect1_dropShadow_1_3109" mode="normal" result="effect2_dropShadow_1_3109" />
                <feBlend in="SourceGraphic" in2="effect2_dropShadow_1_3109" mode="normal" result="shape" />
                <feTurbulence baseFrequency="0.042179174721240997 0.042179174721240997" numOctaves="3" seed="2334" type="fractalNoise" />
                <feDisplacementMap height="100%" in="shape" result="displacedImage" scale="18.50410270690918" width="100%" xChannelSelector="R" yChannelSelector="G" />
                <feMerge result="effect3_texture_1_3109">
                  <feMergeNode in="displacedImage" />
                </feMerge>
                <feGaussianBlur result="effect4_foregroundBlur_1_3109" stdDeviation="185.361" />
              </filter>
              <radialGradient cx="0" cy="0" gradientTransform="translate(1003.1 627.625) rotate(51.6927) scale(1496.62)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_3109" r="1">
                <stop offset="0.261559" stopColor="#0F7C41" />
                <stop offset="0.808142" stopColor="#0F7C41" />
                <stop offset="0.854167" stopColor="#0061FE" />
                <stop offset="1" stopColor="#0061FE" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-[2220px] left-0 mix-blend-overlay top-[-125px] w-[1490px]" data-name="Texture">
        <div aria-hidden="true" className="absolute bg-size-[235px_235px] bg-top-left inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url('${imgTexture}')` }} />
      </div>
    </div>
  );
}

function GrainDarkTexture5() {
  return (
    <div className="absolute h-[1059.958px] left-[-176.43px] mix-blend-soft-light opacity-80 overflow-clip rounded-[38.474px] top-[-161.87px] w-[1184.999px]" data-name="Grain-Dark-Texture">
      <div className="absolute inset-[-0.91%_0_-0.55%_0]" data-name="Background Image">
        <img alt="" className="absolute inset-0 max-w-none mix-blend-color-burn object-cover opacity-80 pointer-events-none size-full" src={imgBackgroundImage} />
      </div>
    </div>
  );
}

function ImageContainer4() {
  return (
    <div className="h-[914.792px] relative rounded-[33.387px] w-[1028.307px]" data-name="Image Container">
      <div className="absolute flex h-[1496.875px] items-center justify-center left-[-334.49px] top-[-418.61px] w-[1514.402px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[39.03deg]">
          <Giant4 />
        </div>
      </div>
      <GrainDarkTexture5 />
    </div>
  );
}

function Container95() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center not-italic relative shrink-0 text-[#393939] text-center whitespace-pre-wrap" data-name="Container">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] relative shrink-0 text-[24px] tracking-[-0.48px] w-[604px]">Built-in Proxy Support</p>
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] opacity-80 relative shrink-0 text-[16px] tracking-[-0.32px] w-[468px]">Private proxies protect you from detection and keep your automation safe and reliable.</p>
    </div>
  );
}

function Container99() {
  return (
    <div className="absolute contents left-[-1px] top-[-179px]" data-name="Container">
      <div className="absolute h-[509px] left-[-1px] mix-blend-plus-lighter opacity-60 top-[-179px] w-[506px]" data-name="Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
      </div>
      <div className="absolute h-[509px] left-[-1px] mix-blend-plus-lighter opacity-60 top-[-179px] w-[506px]" data-name="Image">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
      </div>
    </div>
  );
}

function Container98() {
  return (
    <div className="absolute contents left-[-1px] top-[-179px]" data-name="Container">
      <Container99 />
    </div>
  );
}

function Russia({ className }: { className?: string }) {
  return (
    <div className={className || "absolute blur-[0.75px] left-[206.52px] overflow-clip size-[12.494px] top-[-4.08px]"} data-name="russia">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.4938 12.4938">
        <path d={svgPaths.p1c062b00} fill="var(--fill-0, #F0F0F0)" id="Vector" />
      </svg>
      <div className="absolute inset-[32.61%_0_28.26%_0]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.4938 4.88887">
          <path d={svgPaths.p8c68200} fill="var(--fill-0, #0052B4)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[67.39%_3.11%_0_3.11%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7167 4.07409">
          <path d={svgPaths.p1bfe3200} fill="var(--fill-0, #D80027)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function France({ className }: { className?: string }) {
  return (
    <div className={className || "absolute blur-[0.217px] left-[54px] overflow-clip size-[13px] top-[15px]"} data-name="france">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <path d={svgPaths.pb2ee580} fill="var(--fill-0, #F0F0F0)" id="Vector" />
      </svg>
      <div className="absolute inset-[3.11%_0_3.11%_67.39%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.23914 12.1914">
          <path d={svgPaths.p32b54680} fill="var(--fill-0, #D80027)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[3.11%_67.39%_3.11%_0]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.23914 12.1914">
          <path d={svgPaths.p23f3a400} fill="var(--fill-0, #0052B4)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Indonesia({ className }: { className?: string }) {
  return (
    <div className={className || "absolute left-[420px] overflow-clip size-[9.342px] top-[21px]"} data-name="indonesia">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.34156 9.34156">
        <path d={svgPaths.p3e94e800} fill="var(--fill-0, #F0F0F0)" id="Vector" />
      </svg>
      <div className="absolute bottom-1/2 left-0 right-0 top-0" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.34156 4.67078">
          <path d={svgPaths.p108a5400} fill="var(--fill-0, #A2001D)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute inset-[0_4.96%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.7101 13">
        <g id="Group">
          <path d={svgPaths.p109fc180} fill="var(--fill-0, #338AF3)" id="Vector" />
          <path d={svgPaths.p4e07a00} fill="var(--fill-0, #338AF3)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Argentina({ className }: { className?: string }) {
  return (
    <div className={className || "absolute blur-[0.5px] left-[93px] overflow-clip size-[13px] top-[118px]"} data-name="argentina">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13 13">
        <path d={svgPaths.pb2ee580} fill="var(--fill-0, #F0F0F0)" id="Vector" />
      </svg>
      <Group11 />
      <div className="absolute inset-[35.78%_35.06%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.88553 3.69621">
          <path d={svgPaths.p113c6f00} fill="var(--fill-0, #FFDA44)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute bottom-1/2 left-0 right-1/2 top-0" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.91443 5.91423">
        <g id="Group">
          <path d={svgPaths.p21092080} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          <path d={svgPaths.p2d66f780} fill="var(--fill-0, #F0F0F0)" id="Vector_2" />
          <path d={svgPaths.p3b0cd5c0} fill="var(--fill-0, #F0F0F0)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute bottom-1/2 left-[6.52%] right-1/2 top-[6.52%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.14268 5.14267">
        <g id="Group">
          <path d={svgPaths.p3d727cf0} fill="var(--fill-0, #D80027)" id="Vector" />
          <path d={svgPaths.p9b6b800} fill="var(--fill-0, #D80027)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute inset-[21.74%_8.42%_19.56%_19.01%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.5845 6.94269">
        <g id="Group">
          <path d={svgPaths.p3ca2400} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          <path d={svgPaths.p9ecf080} fill="var(--fill-0, #F0F0F0)" id="Vector_2" />
          <path d={svgPaths.pe53d200} fill="var(--fill-0, #F0F0F0)" id="Vector_3" />
          <path d={svgPaths.p16c3e280} fill="var(--fill-0, #F0F0F0)" id="Vector_4" />
          <path d={svgPaths.p6379480} fill="var(--fill-0, #F0F0F0)" id="Vector_5" />
          <path d={svgPaths.p124a0f00} fill="var(--fill-0, #F0F0F0)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Australia({ className }: { className?: string }) {
  return (
    <div className={className || "absolute blur-[0.285px] left-[394.83px] overflow-clip size-[11.828px] top-[114px]"} data-name="australia">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.8281 11.8281">
        <path d={svgPaths.p2487c100} fill="var(--fill-0, #0052B4)" id="Vector" />
      </svg>
      <Group12 />
      <Group13 />
      <Group14 />
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute inset-[32.61%_41.3%_32.61%_13.93%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.45772 5.79421">
        <g id="Group">
          <path d={svgPaths.p37c46700} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          <path d={svgPaths.p1ea97b80} fill="var(--fill-0, #F0F0F0)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute inset-[0_1.72%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.1268 24.9876">
        <g id="Group">
          <path d={svgPaths.p1af65f78} fill="var(--fill-0, #D80027)" id="Vector" />
          <path d={svgPaths.p26fd4300} fill="var(--fill-0, #D80027)" id="Vector_2" />
          <path d={svgPaths.p37412300} fill="var(--fill-0, #D80027)" id="Vector_3" />
          <path d={svgPaths.p10d35a00} fill="var(--fill-0, #D80027)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Norway({ className }: { className?: string }) {
  return (
    <div className={className || "absolute left-[93.27px] overflow-clip size-[24.988px] top-[-36px]"} data-name="norway">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.9877 24.9877">
        <path d={svgPaths.p140eef00} fill="var(--fill-0, #F0F0F0)" id="Vector" />
      </svg>
      <Group16 />
      <div className="absolute inset-[1.19%_0]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.9877 24.3937">
          <path d={svgPaths.p1427d680} fill="var(--fill-0, #0052B4)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Container100() {
  return (
    <div className="absolute contents left-[54px] top-[-36px]" data-name="Container">
      <Russia />
      <France />
      <Indonesia />
      <Argentina />
      <Australia />
      <div className="absolute left-[54px] overflow-clip size-[12.494px] top-[-23.83px]" data-name="Ireland">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.4938 12.4938">
          <path d={svgPaths.p1c062b00} fill="var(--fill-0, #F0F0F0)" id="Vector" />
        </svg>
        <div className="absolute inset-[3.11%_0_3.11%_67.39%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.07409 11.7167">
            <path d={svgPaths.p342015f0} fill="var(--fill-0, #FF9811)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[3.11%_67.39%_3.11%_0]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.07409 11.7167">
            <path d={svgPaths.p2d246b00} fill="var(--fill-0, #6DA544)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute blur-[0.519px] left-[66px] overflow-clip size-[9px] top-[4.5px]" data-name="Luxembourg">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
          <path d={svgPaths.p3488a200} fill="var(--fill-0, #F0F0F0)" id="Vector" />
        </svg>
        <div className="absolute inset-[0_3.11%_67.39%_3.11%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.44022 2.93479">
            <path d={svgPaths.p2b75de30} fill="var(--fill-0, #D80027)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[67.39%_3.11%_0_3.11%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.44021 2.93479">
            <path d={svgPaths.p2baae300} fill="var(--fill-0, #338AF3)" id="Vector" />
          </svg>
        </div>
      </div>
      <div className="absolute left-[142.97px] overflow-clip size-[16.658px] top-[19.24px]" data-name="Turkey">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6584 16.6584">
          <path d={svgPaths.p6894900} fill="var(--fill-0, #D80027)" id="Vector" />
        </svg>
        <Group15 />
      </div>
      <div className="absolute blur-[0.42px] left-[407.96px] overflow-clip size-[9.334px] top-[7.67px]" data-name="Japan">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33375 9.33375">
          <path d={svgPaths.p2b5be870} fill="var(--fill-0, #F0F0F0)" id="Vector" />
        </svg>
        <div className="absolute inset-[28.26%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.05814 4.05814">
            <path d={svgPaths.p2f5fd6f1} fill="var(--fill-0, #D80027)" id="Vector" />
          </svg>
        </div>
      </div>
      <Norway />
    </div>
  );
}

function Kazakhstan({ className }: { className?: string }) {
  return (
    <div className={className || "-translate-y-1/2 absolute left-[367px] overflow-clip size-[19px] top-[calc(50%-17px)]"} data-name="kazakhstan">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <path d={svgPaths.p2795df00} fill="var(--fill-0, #338AF3)" id="Vector" />
      </svg>
      <div className="absolute inset-[50.54%_21.74%_28.26%_21.74%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.7392 4.02718">
          <path d={svgPaths.p24933ef0} fill="var(--fill-0, #FFDA44)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[41.3%_30.43%_39.13%_30.43%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.43479 3.71739">
          <path d={svgPaths.p2ba8ae40} fill="var(--fill-0, #338AF3)" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[27.09%_35.06%_44.48%_35.06%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.67885 5.4022">
          <path d={svgPaths.p252b2f00} fill="var(--fill-0, #FFDA44)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function EuropeanUnion() {
  return (
    <div className="absolute left-[61px] size-[24.56px] top-[22px]" data-name="european union">
      <div className="absolute inset-[-8.14%_-6.11%_-12.21%_-14.25%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.56 29.56">
          <g id="european union">
            <g filter="url(#filter0_d_1_2741)" id="Vector">
              <path d={svgPaths.p36903c00} fill="var(--fill-0, #0052B4)" />
            </g>
            <g id="Group">
              <path d={svgPaths.pecaee00} fill="var(--fill-0, #FFDA44)" id="Vector_2" />
              <path d={svgPaths.p6310600} fill="var(--fill-0, #FFDA44)" id="Vector_3" />
              <path d={svgPaths.p5545af0} fill="var(--fill-0, #FFDA44)" id="Vector_4" />
              <path d={svgPaths.pf2d080} fill="var(--fill-0, #FFDA44)" id="Vector_5" />
              <path d={svgPaths.pbae6680} fill="var(--fill-0, #FFDA44)" id="Vector_6" />
              <path d={svgPaths.p34a91c40} fill="var(--fill-0, #FFDA44)" id="Vector_7" />
              <path d={svgPaths.p268a2100} fill="var(--fill-0, #FFDA44)" id="Vector_8" />
              <path d={svgPaths.p3fd56800} fill="var(--fill-0, #FFDA44)" id="Vector_9" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="29.56" id="filter0_d_1_2741" width="29.56" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="-1" dy="0.5" />
              <feGaussianBlur stdDeviation="1.25" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.299955 0 0 0 0 0.299955 0 0 0 0 0.299955 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_2741" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_2741" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function NavigationGlobe({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative shrink-0 size-[24px]"} data-name="Navigation / Globe">
      <div className="absolute inset-[12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
            <path d={svgPaths.p3c6e6ec0} id="Vector" stroke="var(--stroke-0, #0F7C41)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Logo9() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white content-stretch flex items-center justify-center left-1/2 rounded-[12px] size-[50px] top-[calc(50%+0.5px)]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px] shadow-[0px_100px_221px_0px_rgba(0,0,0,0.07),0px_41.778px_92.329px_0px_rgba(0,0,0,0.05),0px_22.336px_49.363px_0px_rgba(0,0,0,0.04),0px_12.522px_27.673px_0px_rgba(0,0,0,0.04),0px_6.65px_14.697px_0px_rgba(0,0,0,0.03),0px_2.767px_6.116px_0px_rgba(0,0,0,0.02)]" />
      <NavigationGlobe />
    </div>
  );
}

function Container97() {
  return (
    <div className="h-[137px] overflow-clip relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <Container98 />
      <Container100 />
      <Kazakhstan />
      <EuropeanUnion />
      <Logo9 />
      <div className="absolute left-[346px] overflow-clip size-[9px] top-[69px]" data-name="Icon">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9 9">
          <path d={svgPaths.p3488a200} fill="var(--fill-0, #F0F0F0)" id="Vector" />
        </svg>
        <div className="absolute inset-[0_3.11%_67.39%_3.11%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.44022 2.93479">
            <path d={svgPaths.pb3ea480} fill="var(--fill-0, #D80027)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[67.39%_3.11%_0_3.11%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.44021 2.93479">
            <path d={svgPaths.p27489000} fill="var(--fill-0, black)" id="Vector" />
          </svg>
        </div>
        <div className="absolute inset-[40.22%_32.61%_42.39%_32.61%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.13045 1.56523">
            <path d={svgPaths.p29631500} fill="var(--fill-0, #FF9811)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container96() {
  return (
    <div className="absolute content-stretch flex flex-col h-[137px] items-start left-[82px] top-[112px] w-[504px]" data-name="Container">
      <Container97 />
    </div>
  );
}

function Title2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[30px] items-center justify-center min-h-px min-w-px opacity-50 relative" data-name="Title">
      <p className="flex-[1_0_0] font-['Poppins:Medium',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#393939] text-[12px] text-center tracking-[-0.24px] uppercase whitespace-pre-wrap">Mobile</p>
    </div>
  );
}

function Title3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-[30px] items-center justify-center min-h-px min-w-px relative" data-name="Title">
      <div aria-hidden="true" className="absolute border-[#393939] border-solid border-t inset-0 pointer-events-none" />
      <p className="flex-[1_0_0] font-['Poppins:Medium',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#393939] text-[12px] text-center tracking-[-0.24px] uppercase whitespace-pre-wrap">residential</p>
    </div>
  );
}

function Container101() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-center justify-between left-1/2 top-[250.5px] w-[466px]" data-name="Container">
      <Title2 />
      <Title3 />
    </div>
  );
}

function UseCasesContainer4() {
  return (
    <div className="backdrop-blur-[2px] bg-[#f3f3f3] content-stretch flex flex-col gap-[124px] h-full items-center justify-end overflow-clip px-[32px] py-[40px] relative rounded-[12px] shrink-0 w-[668px]" data-name="Use Cases Container">
      <div className="absolute flex h-[1284.582px] items-center justify-center left-[-338.74px] top-[-379.62px] w-[1333.374px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="-scale-y-100 flex-none rotate-[152.69deg]">
          <ImageContainer4 />
        </div>
      </div>
      <Container95 />
      <Container96 />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-0 left-1/2 top-[calc(50%+8.5px)] w-[466px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 466 1">
            <line id="Line 38" opacity="0.5" stroke="var(--stroke-0, #393939)" x2="466" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Container101 />
    </div>
  );
}

function UseCasesContainer2() {
  return (
    <div className="content-stretch flex gap-[8px] h-[485px] items-start relative shrink-0 w-full" data-name="Use Cases Container">
      <UseCasesContainer3 />
      <UseCasesContainer4 />
    </div>
  );
}

function Container79() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[8px] relative rounded-[12px] shrink-0 w-[1360px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#e2e0eb] border-solid inset-[-2px] pointer-events-none rounded-[14px]" />
      <MainFrame />
      <UseCasesContainer2 />
    </div>
  );
}

function Block3() {
  return (
    <div className="content-stretch flex flex-col gap-[60px] items-center relative shrink-0" data-name="Block 3">
      <TextContainer1 />
      <Container79 />
    </div>
  );
}

function Container102() {
  return <div className="absolute bg-white h-[708px] left-0 top-[0.4px] w-[1332px]" data-name="Container" />;
}

function Container106() {
  return <div className="absolute bg-[#8b5cf6] left-[18.9px] rounded-[31712262px] size-[7.088px] top-[17.25px]" data-name="Container" />;
}

function Text14() {
  return (
    <div className="absolute h-[22.682px] left-[35.44px] top-[9.45px] w-[57.769px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22.682px] left-[28.32px] not-italic text-[#8b5cf6] text-[15.122px] text-center top-[-0.47px]">Pipeline</p>
    </div>
  );
}

function Container105() {
  return (
    <div className="absolute bg-[rgba(139,92,246,0.04)] border-[0.945px] border-[rgba(139,92,246,0.1)] border-solid h-[43.475px] left-[594.65px] rounded-[31712262px] top-0 w-[114.003px]" data-name="Container">
      <Container106 />
      <Text14 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="absolute h-[47.521px] left-0 top-[71.83px] w-[1303.294px]" data-name="Heading 2">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[47.54px] left-[652.05px] not-italic text-[#0f1629] text-[41.339px] text-center top-[-0.71px] tracking-[-1.2402px]">How It Works</p>
    </div>
  );
}

function Paragraph23() {
  return (
    <div className="absolute h-[34.732px] left-[311.41px] top-[142.98px] w-[680.473px]" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[34.732px] left-[339.96px] not-italic text-[#64748b] text-[19.847px] text-center top-[-1.18px]">Four steps from broken project to production-ready software.</p>
    </div>
  );
}

function Container104() {
  return (
    <div className="h-[177.708px] relative shrink-0 w-full" data-name="Container">
      <Container105 />
      <Heading3 />
      <Paragraph23 />
    </div>
  );
}

function Icon28() {
  return (
    <div className="relative shrink-0 size-[23.628px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.6275 23.6275">
        <g id="Icon">
          <path d={svgPaths.p39f9ed00} id="Vector" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
          <path d={svgPaths.pd193680} id="Vector_2" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
          <path d="M11.8137 2.95328V14.767" id="Vector_3" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
        </g>
      </svg>
    </div>
  );
}

function Container111() {
  return (
    <div className="bg-[#eff6ff] relative rounded-[18.902px] shrink-0 size-[51.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon28 />
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[49.618px] relative shrink-0 w-[35.751px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[49.618px] left-0 not-italic text-[33.079px] text-[rgba(0,0,0,0.06)] top-0">01</p>
      </div>
    </div>
  );
}

function Container110() {
  return (
    <div className="absolute content-stretch flex h-[51.981px] items-center justify-between left-[28.35px] top-[28.35px] w-[249.507px]" data-name="Container">
      <Container111 />
      <Text15 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute h-[28.353px] left-[28.35px] top-[103.96px] w-[249.507px]" data-name="Heading 3">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28.353px] left-0 not-italic text-[#0f1629] text-[18.902px] top-[-0.71px]">Upload Project</p>
    </div>
  );
}

function Paragraph24() {
  return (
    <div className="absolute h-[79.964px] left-[28.35px] top-[141.77px] w-[249.507px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[26.671px] left-0 not-italic text-[#64748b] text-[15.689px] top-[0.24px] w-[225.643px] whitespace-pre-wrap">Upload your project archive — ZIP, TAR, or connect your repository directly.</p>
    </div>
  );
}

function Container109() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] border-[0.945px] border-[rgba(0,0,0,0.04)] border-solid h-[378.498px] left-0 rounded-[28.353px] top-0 w-[308.103px]" data-name="Container">
      <Container110 />
      <Heading4 />
      <Paragraph24 />
    </div>
  );
}

function Container112() {
  return <div className="absolute bg-gradient-to-r from-[rgba(0,0,0,0.06)] h-[1.772px] left-[296.29px] to-[rgba(0,0,0,0.03)] top-[47.26px] w-[23.628px]" data-name="Container" />;
}

function Container108() {
  return (
    <div className="absolute h-[378.498px] left-0 top-0 w-[308.103px]" data-name="Container">
      <Container109 />
      <Container112 />
    </div>
  );
}

function Icon29() {
  return (
    <div className="relative shrink-0 size-[23.628px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.6275 23.6275">
        <g id="Icon">
          <path d={svgPaths.p39163a80} id="Vector" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
          <path d={svgPaths.p32cd4880} id="Vector_2" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
          <path d={svgPaths.p2903000} id="Vector_3" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
          <path d={svgPaths.p37602200} id="Vector_4" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
          <path d={svgPaths.p3273cb10} id="Vector_5" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
          <path d={svgPaths.p150618c0} id="Vector_6" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
          <path d={svgPaths.p37e0f780} id="Vector_7" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
          <path d={svgPaths.p2155e80} id="Vector_8" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
          <path d={svgPaths.p25af6d80} id="Vector_9" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
        </g>
      </svg>
    </div>
  );
}

function Container116() {
  return (
    <div className="bg-[#f5f3ff] relative rounded-[18.902px] shrink-0 size-[51.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon29 />
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[49.618px] relative shrink-0 w-[42.677px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[49.618px] left-0 not-italic text-[33.079px] text-[rgba(0,0,0,0.06)] top-0">02</p>
      </div>
    </div>
  );
}

function Container115() {
  return (
    <div className="absolute content-stretch flex h-[51.981px] items-center justify-between left-[28.35px] top-[28.35px] w-[249.507px]" data-name="Container">
      <Container116 />
      <Text16 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="absolute h-[28.353px] left-[28.35px] top-[103.96px] w-[249.507px]" data-name="Heading 3">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28.353px] left-0 not-italic text-[#0f1629] text-[18.902px] top-[-0.71px]">Multi-Layer Analysis</p>
    </div>
  );
}

function Paragraph25() {
  return (
    <div className="absolute h-[106.619px] left-[28.35px] top-[141.77px] w-[249.507px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[26.671px] left-0 not-italic text-[#64748b] text-[15.689px] top-[0.24px] w-[235.094px] whitespace-pre-wrap">Pattern processing, structural analysis, and AI reasoning work together to understand your codebase.</p>
    </div>
  );
}

function Icon30() {
  return (
    <div className="relative shrink-0 size-[14.177px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1765 14.1765">
        <g id="Icon">
          <path d={svgPaths.p2658b580} id="Vector" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.18138" />
          <path d={svgPaths.p3b0ea400} id="Vector_2" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.18138" />
        </g>
      </svg>
    </div>
  );
}

function Text17() {
  return (
    <div className="h-[20.689px] relative shrink-0 w-[124.96px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20.698px] left-0 not-italic text-[#94a3b8] text-[13.798px] top-[-1.42px]">Pattern Processing</p>
      </div>
    </div>
  );
}

function Container118() {
  return (
    <div className="content-stretch flex gap-[9.451px] h-[20.689px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon30 />
      <Text17 />
    </div>
  );
}

function Icon31() {
  return (
    <div className="relative shrink-0 size-[14.177px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1765 14.1765">
        <g id="Icon">
          <path d={svgPaths.p83a7500} id="Vector" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.18138" />
          <path d={svgPaths.p2ca27230} id="Vector_2" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.18138" />
        </g>
      </svg>
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[20.689px] relative shrink-0 w-[124.236px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20.698px] left-0 not-italic text-[#94a3b8] text-[13.798px] top-[-1.42px]">Structural Analysis</p>
      </div>
    </div>
  );
}

function Container119() {
  return (
    <div className="content-stretch flex gap-[9.451px] h-[20.689px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon31 />
      <Text18 />
    </div>
  );
}

function Icon32() {
  return (
    <div className="relative shrink-0 size-[14.177px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1765 14.1765">
        <g id="Icon">
          <path d={svgPaths.p11ca8a80} id="Vector" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.18138" />
          <path d="M11.8138 1.77214V4.13489" id="Vector_2" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.18138" />
          <path d="M12.9951 2.95352H10.6324" id="Vector_3" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.18138" />
          <path d="M2.36277 10.0418V11.2231" id="Vector_4" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.18138" />
          <path d="M2.95345 10.6325H1.77208" id="Vector_5" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.18138" />
        </g>
      </svg>
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[20.689px] relative shrink-0 w-[86.447px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20.698px] left-0 not-italic text-[#94a3b8] text-[13.798px] top-[-1.42px]">AI Reasoning</p>
      </div>
    </div>
  );
}

function Container120() {
  return (
    <div className="content-stretch flex gap-[9.451px] h-[20.689px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon32 />
      <Text19 />
    </div>
  );
}

function Container117() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[9.451px] h-[80.969px] items-start left-[28.35px] top-[267.29px] w-[249.507px]" data-name="Container">
      <Container118 />
      <Container119 />
      <Container120 />
    </div>
  );
}

function Container114() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] border-[0.945px] border-[rgba(0,0,0,0.04)] border-solid h-[378.498px] left-0 rounded-[28.353px] top-0 w-[308.103px]" data-name="Container">
      <Container115 />
      <Heading5 />
      <Paragraph25 />
      <Container117 />
    </div>
  );
}

function Container121() {
  return <div className="absolute bg-gradient-to-r from-[rgba(0,0,0,0.06)] h-[1.772px] left-[296.29px] to-[rgba(0,0,0,0.03)] top-[47.26px] w-[23.628px]" data-name="Container" />;
}

function Container113() {
  return (
    <div className="absolute h-[378.498px] left-[331.73px] top-0 w-[308.103px]" data-name="Container">
      <Container114 />
      <Container121 />
    </div>
  );
}

function Icon33() {
  return (
    <div className="relative shrink-0 size-[23.628px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.6275 23.6275">
        <g id="Icon">
          <path d={svgPaths.p150e7ff2} id="Vector" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
        </g>
      </svg>
    </div>
  );
}

function Container125() {
  return (
    <div className="bg-[#f0fdf4] relative rounded-[18.902px] shrink-0 size-[51.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon33 />
      </div>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[49.618px] relative shrink-0 w-[43.194px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[49.618px] left-0 not-italic text-[33.079px] text-[rgba(0,0,0,0.06)] top-0">03</p>
      </div>
    </div>
  );
}

function Container124() {
  return (
    <div className="absolute content-stretch flex h-[51.981px] items-center justify-between left-[28.35px] top-[28.35px] w-[249.507px]" data-name="Container">
      <Container125 />
      <Text20 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="absolute h-[28.353px] left-[28.35px] top-[103.96px] w-[249.507px]" data-name="Heading 3">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28.353px] left-0 not-italic text-[#0f1629] text-[18.902px] top-[-0.71px]">Automated Repair</p>
    </div>
  );
}

function Paragraph26() {
  return (
    <div className="absolute h-[79.964px] left-[28.35px] top-[141.77px] w-[249.507px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[26.671px] left-0 not-italic text-[#64748b] text-[15.689px] top-[0.24px] w-[249.27px] whitespace-pre-wrap">Fixes are applied automatically — restructuring files, repairing imports, and resolving issues.</p>
    </div>
  );
}

function Container123() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] border-[0.945px] border-[rgba(0,0,0,0.04)] border-solid h-[378.498px] left-0 rounded-[28.353px] top-0 w-[308.103px]" data-name="Container">
      <Container124 />
      <Heading6 />
      <Paragraph26 />
    </div>
  );
}

function Container126() {
  return <div className="absolute bg-gradient-to-r from-[rgba(0,0,0,0.06)] h-[1.772px] left-[296.29px] to-[rgba(0,0,0,0.03)] top-[47.26px] w-[23.628px]" data-name="Container" />;
}

function Container122() {
  return (
    <div className="absolute h-[378.498px] left-[663.46px] top-0 w-[308.103px]" data-name="Container">
      <Container123 />
      <Container126 />
    </div>
  );
}

function Icon34() {
  return (
    <div className="relative shrink-0 size-[23.628px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.6275 23.6275">
        <g id="Icon">
          <path d={svgPaths.pbdcf80} id="Vector" stroke="var(--stroke-0, #F59E0B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
          <path d={svgPaths.p33c45f80} id="Vector_2" stroke="var(--stroke-0, #F59E0B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
          <path d="M11.8137 14.767V2.95328" id="Vector_3" stroke="var(--stroke-0, #F59E0B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.96896" />
        </g>
      </svg>
    </div>
  );
}

function Container129() {
  return (
    <div className="bg-[#fffbeb] relative rounded-[18.902px] shrink-0 size-[51.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon34 />
      </div>
    </div>
  );
}

function Text21() {
  return (
    <div className="h-[49.618px] relative shrink-0 w-[44.567px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[49.618px] left-0 not-italic text-[33.079px] text-[rgba(0,0,0,0.06)] top-0">04</p>
      </div>
    </div>
  );
}

function Container128() {
  return (
    <div className="absolute content-stretch flex h-[51.981px] items-center justify-between left-[28.35px] top-[28.35px] w-[249.507px]" data-name="Container">
      <Container129 />
      <Text21 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="absolute h-[28.353px] left-[28.35px] top-[103.96px] w-[249.507px]" data-name="Heading 3">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28.353px] left-0 not-italic text-[#0f1629] text-[18.902px] top-[-0.71px]">Download Ready</p>
    </div>
  );
}

function Paragraph27() {
  return (
    <div className="absolute h-[79.964px] left-[28.35px] top-[141.77px] w-[249.507px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[26.671px] left-0 not-italic text-[#64748b] text-[15.689px] top-[0.24px] w-[218.555px] whitespace-pre-wrap">Get your production-ready project with a full report of all changes made.</p>
    </div>
  );
}

function Container127() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] border-[0.945px] border-[rgba(0,0,0,0.04)] border-solid h-[378.498px] left-[995.19px] rounded-[28.353px] top-0 w-[308.103px]" data-name="Container">
      <Container128 />
      <Heading7 />
      <Paragraph27 />
    </div>
  );
}

function Container107() {
  return (
    <div className="h-[378.498px] relative shrink-0 w-full" data-name="Container">
      <Container108 />
      <Container113 />
      <Container122 />
      <Container127 />
    </div>
  );
}

function Container103() {
  return (
    <div className="absolute content-stretch flex flex-col h-[614px] items-start left-0 px-[28.353px] top-[128.4px] w-[1360px]" data-name="Container">
      <Container104 />
      <Container107 />
    </div>
  );
}

function Section1() {
  return (
    <div className="h-[708px] overflow-clip relative shrink-0 w-full" data-name="Section">
      <Container102 />
      <Container103 />
    </div>
  );
}

function Container133() {
  return <div className="absolute bg-[#0ea5e9] left-[18.78px] rounded-[31506442px] size-[7.042px] top-[17.14px]" data-name="Container" />;
}

function Text22() {
  return (
    <div className="absolute h-[22.535px] left-[35.21px] top-[9.39px] w-[95.877px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22.535px] left-[49px] not-italic text-[#0ea5e9] text-[15.023px] text-center top-[-0.47px]">Compatibility</p>
    </div>
  );
}

function Container132() {
  return (
    <div className="absolute bg-[rgba(14,165,233,0.04)] border-[0.939px] border-[rgba(14,165,233,0.1)] border-solid h-[43.192px] left-[571.54px] rounded-[31506442px] top-0 w-[151.746px]" data-name="Container">
      <Container133 />
      <Text22 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="absolute h-[47.212px] left-0 top-[71.36px] w-[1294.835px]" data-name="Heading 2">
      <p className="-translate-x-1/2 absolute font-['Inter:Bold',sans-serif] font-bold leading-[47.231px] left-[647.87px] not-italic text-[#0f1629] text-[41.07px] text-center top-[-0.7px] tracking-[-1.2321px]">{`Language & Framework Support`}</p>
    </div>
  );
}

function Paragraph28() {
  return (
    <div className="absolute h-[69.014px] left-[309.39px] top-[142.05px] w-[676.056px]" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Inter:Regular',sans-serif] font-normal leading-[34.507px] left-[338.47px] not-italic text-[#64748b] text-[19.718px] text-center top-[-1.17px] w-[654.929px] whitespace-pre-wrap">Selffix supports the most popular languages and frameworks out of the box.</p>
    </div>
  );
}

function Container131() {
  return (
    <div className="absolute h-[211.062px] left-[28.17px] top-0 w-[1294.835px]" data-name="Container">
      <Container132 />
      <Heading8 />
      <Paragraph28 />
    </div>
  );
}

function Paragraph29() {
  return (
    <div className="h-[21.963px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21.972px] left-[647.33px] not-italic text-[#94a3b8] text-[14.648px] text-center top-[-0.47px] tracking-[1.4648px] uppercase">Languages</p>
    </div>
  );
}

function Container137() {
  return <div className="bg-[#3776ab] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text23() {
  return (
    <div className="flex-[1_0_0] h-[23.944px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Python</p>
      </div>
    </div>
  );
}

function Container136() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[1.22px] px-[19.718px] py-[0.939px] rounded-[18.779px] top-0 w-[116.887px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container137 />
      <Text23 />
    </div>
  );
}

function Container139() {
  return <div className="bg-[#f7df1e] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text24() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[81.279px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">JavaScript</p>
      </div>
    </div>
  );
}

function Container138() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[129.84px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[144.19px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container139 />
      <Text24 />
    </div>
  );
}

function Container141() {
  return <div className="bg-[#3178c6] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text25() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[82.996px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">TypeScript</p>
      </div>
    </div>
  );
}

function Container140() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[285.77px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[145.907px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container141 />
      <Text25 />
    </div>
  );
}

function Container143() {
  return <div className="bg-[#ed8b00] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text26() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[36.136px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Java</p>
      </div>
    </div>
  );
}

function Container142() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[443.41px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[99.046px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container143 />
      <Text26 />
    </div>
  );
}

function Container145() {
  return <div className="bg-[#00599c] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text27() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[33.025px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">C++</p>
      </div>
    </div>
  );
}

function Container144() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[554.2px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[95.936px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container145 />
      <Text27 />
    </div>
  );
}

function Container147() {
  return <div className="bg-[#00add8] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text28() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[21.582px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Go</p>
      </div>
    </div>
  );
}

function Container146() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[661.87px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[84.492px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container147 />
      <Text28 />
    </div>
  );
}

function Container149() {
  return <div className="bg-[#ce422b] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text29() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[33.979px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Rust</p>
      </div>
    </div>
  );
}

function Container148() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[758.1px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[96.89px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container149 />
      <Text29 />
    </div>
  );
}

function Container151() {
  return <div className="bg-[#777bb4] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text30() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[32.38px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">PHP</p>
      </div>
    </div>
  );
}

function Container150() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[866.72px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[95.29px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container151 />
      <Text30 />
    </div>
  );
}

function Container153() {
  return <div className="bg-[#cc342d] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text31() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[38.703px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Ruby</p>
      </div>
    </div>
  );
}

function Container152() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[973.75px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[101.614px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container153 />
      <Text31 />
    </div>
  );
}

function Container155() {
  return <div className="bg-[#4479a1] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text32() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[31.617px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">SQL</p>
      </div>
    </div>
  );
}

function Container154() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[1087.1px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[94.528px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container155 />
      <Text32 />
    </div>
  );
}

function Container157() {
  return <div className="bg-[#4eaa25] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text33() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[37.339px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Shell</p>
      </div>
    </div>
  );
}

function Container156() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[1193.37px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[100.249px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container157 />
      <Text33 />
    </div>
  );
}

function Container135() {
  return (
    <div className="h-[49.296px] relative shrink-0 w-full" data-name="Container">
      <Container136 />
      <Container138 />
      <Container140 />
      <Container142 />
      <Container144 />
      <Container146 />
      <Container148 />
      <Container150 />
      <Container152 />
      <Container154 />
      <Container156 />
    </div>
  );
}

function Container134() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[28.169px] h-[99.428px] items-start left-[28.17px] top-[304.96px] w-[1294.835px]" data-name="Container">
      <Paragraph29 />
      <Container135 />
    </div>
  );
}

function Paragraph30() {
  return (
    <div className="h-[21.963px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21.972px] left-[648.73px] not-italic text-[#94a3b8] text-[14.648px] text-center top-[-0.47px] tracking-[1.4648px] uppercase">Frameworks</p>
    </div>
  );
}

function Container161() {
  return <div className="bg-[#092e20] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text34() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[53.741px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Django</p>
      </div>
    </div>
  );
}

function Container160() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[16.18px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[116.652px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container161 />
      <Text34 />
    </div>
  );
}

function Container163() {
  return <div className="bg-[#333] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text35() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[40.023px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Flask</p>
      </div>
    </div>
  );
}

function Container162() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[144.57px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[102.934px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container163 />
      <Text35 />
    </div>
  );
}

function Container165() {
  return <div className="bg-[#009688] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text36() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[58.069px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">FastAPI</p>
      </div>
    </div>
  );
}

function Container164() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[259.24px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[120.98px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container165 />
      <Text36 />
    </div>
  );
}

function Container167() {
  return <div className="bg-[#61dafb] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text37() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[43.369px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">React</p>
      </div>
    </div>
  );
}

function Container166() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[391.96px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[106.279px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container167 />
      <Text37 />
    </div>
  );
}

function Container169() {
  return <div className="bg-[#dd0031] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text38() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[59.683px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Angular</p>
      </div>
    </div>
  );
}

function Container168() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[509.98px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[122.594px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container169 />
      <Text38 />
    </div>
  );
}

function Container171() {
  return <div className="bg-[#4fc08d] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text39() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[30.296px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Vue</p>
      </div>
    </div>
  );
}

function Container170() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[644.31px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[93.207px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container171 />
      <Text39 />
    </div>
  );
}

function Container173() {
  return <div className="bg-[#333] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text40() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[60.827px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Express</p>
      </div>
    </div>
  );
}

function Container172() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[749.25px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[123.738px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container173 />
      <Text40 />
    </div>
  );
}

function Container175() {
  return <div className="bg-[#6db33f] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text41() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[89.451px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Spring Boot</p>
      </div>
    </div>
  );
}

function Container174() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[884.73px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[152.362px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container175 />
      <Text41 />
    </div>
  );
}

function Container177() {
  return <div className="bg-[#ff2d20] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text42() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[55.282px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">Laravel</p>
      </div>
    </div>
  );
}

function Container176() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[1048.83px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[118.192px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container177 />
      <Text42 />
    </div>
  );
}

function Container179() {
  return <div className="bg-[#512bd4] rounded-[31506442px] shadow-[0px_0px_0px_0px_white,0px_0px_0px_0px_#0f1629] shrink-0 size-[11.737px]" data-name="Container" />;
}

function Text43() {
  return (
    <div className="h-[23.944px] relative shrink-0 w-[36.972px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[23.944px] left-0 not-italic text-[#334155] text-[15.962px] top-[-0.47px]">.NET</p>
      </div>
    </div>
  );
}

function Container178() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.7)] content-stretch flex gap-[11.737px] h-[49.296px] items-center left-[1178.76px] pl-[19.718px] pr-[0.939px] py-[0.939px] rounded-[18.779px] top-0 w-[99.883px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.939px] border-[rgba(0,0,0,0.04)] border-solid inset-0 pointer-events-none rounded-[18.779px]" />
      <Container179 />
      <Text43 />
    </div>
  );
}

function Container159() {
  return (
    <div className="h-[49.296px] relative shrink-0 w-full" data-name="Container">
      <Container160 />
      <Container162 />
      <Container164 />
      <Container166 />
      <Container168 />
      <Container170 />
      <Container172 />
      <Container174 />
      <Container176 />
      <Container178 />
    </div>
  );
}

function Container158() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[28.169px] h-[99.428px] items-start left-[28.17px] top-[470.11px] w-[1294.835px]" data-name="Container">
      <Paragraph30 />
      <Container159 />
    </div>
  );
}

function Container130() {
  return (
    <div className="h-[569.542px] relative shrink-0 w-[1351.173px]" data-name="Container">
      <Container131 />
      <Container134 />
      <Container158 />
    </div>
  );
}

function ImageModernOfficeWorkspace() {
  return (
    <div className="absolute h-[618.65px] left-0 top-0 w-[1360px]" data-name="Image (Modern office workspace)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageModernOfficeWorkspace} />
    </div>
  );
}

function Container181() {
  return <div className="absolute bg-gradient-to-r from-[rgba(15,124,65,0.9)] h-[618.65px] left-0 to-[rgba(15,124,65,0.4)] top-0 via-1/2 via-[rgba(15,124,65,0.7)] w-[1360px]" data-name="Container" />;
}

function Container180() {
  return (
    <div className="absolute h-[618.65px] left-0 top-0 w-[1360px]" data-name="Container">
      <ImageModernOfficeWorkspace />
      <Container181 />
    </div>
  );
}

function Paragraph31() {
  return (
    <div className="absolute h-[30.933px] left-[82.49px] top-[103.11px] w-[659.894px]" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[30.933px] left-0 text-[20.622px] text-[rgba(255,255,255,0.7)] top-[0.26px]">Vision</p>
    </div>
  );
}

function Heading9() {
  return (
    <div className="absolute h-[194.875px] left-[82.49px] top-[149.51px] w-[659.894px]" data-name="Heading 2">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[64.958px] left-0 text-[61.865px] text-white top-[0.52px] tracking-[-1.2889px] w-[572.252px] whitespace-pre-wrap">Through Smart Automation with an AI Employee</p>
    </div>
  );
}

function Paragraph32() {
  return (
    <div className="absolute h-[69.598px] left-[82.49px] top-[370.16px] w-[659.894px]" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[34.799px] left-0 text-[23.199px] text-[rgba(255,255,255,0.85)] top-[0.26px] w-[582.563px] whitespace-pre-wrap">Learn how businesses streamline operations and reduce manual workload using autonomous agents.</p>
    </div>
  );
}

function Paragraph33() {
  return (
    <div className="absolute h-[30.933px] left-[82.49px] top-[460.38px] w-[659.894px]" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[30.933px] left-0 text-[20.622px] text-[rgba(255,255,255,0.65)] top-[0.26px]">Scale output without scaling headcount.</p>
    </div>
  );
}

function Container182() {
  return (
    <div className="absolute h-[594.42px] left-0 top-[12.11px] w-[824.867px]" data-name="Container">
      <Paragraph31 />
      <Heading9 />
      <Paragraph32 />
      <Paragraph33 />
    </div>
  );
}

function Section2() {
  return (
    <div className="h-[618.65px] overflow-clip relative rounded-[30.933px] shrink-0 w-[1360px]" data-name="Section">
      <Container180 />
      <Container182 />
    </div>
  );
}

function SignInTextContainer() {
  return (
    <div className="bg-[rgba(52,162,100,0.1)] content-stretch flex h-[44px] items-center justify-center px-[12px] py-[8px] relative rounded-[12px] shrink-0" data-name="Sign In Text Container">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#0f7c41] text-[20px] text-right tracking-[-0.2px]">Read all</p>
    </div>
  );
}

function Container184() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px min-w-px py-[20px] relative self-stretch" data-name="Container">
      <p className="font-['Poppins:Medium',sans-serif] leading-[0.9] min-w-full not-italic relative shrink-0 text-[#393939] text-[48px] tracking-[-0.96px] w-[min-content] whitespace-pre-wrap">Real stories, real results</p>
      <SignInTextContainer />
    </div>
  );
}

function ProfileImage() {
  return (
    <div className="bg-white overflow-clip relative rounded-[1000px] shrink-0 size-[51px]" data-name="Profile Image">
      <div className="absolute left-[-17px] size-[104px] top-[-15px]" data-name="unsplash:2EdIX-O2lkI">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgUnsplash2EdIxO2LkI} />
      </div>
    </div>
  );
}

function Container189() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-h-px min-w-px not-italic relative text-[#020003] whitespace-pre-wrap" data-name="Container">
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[20px] tracking-[-0.4px] w-[319px]">{` — Oliver Davies `}</p>
      <p className="font-['Poppins:Regular',sans-serif] opacity-50 relative shrink-0 text-[16px] tracking-[-0.32px] w-[319px]">Influencer Search and Outreach</p>
    </div>
  );
}

function Container188() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <ProfileImage />
      <Container189 />
    </div>
  );
}

function MoreButton() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[2px] relative shrink-0" data-name="More Button">
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#0f7c41] text-[16px] tracking-[-0.64px]">More</p>
    </div>
  );
}

function ArrowCaretDownMd({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative shrink-0 size-[24px]"} data-name="Arrow / Caret_Down_MD">
      <div className="absolute inset-[41.67%_33.33%]" data-name="Vector">
        <div className="absolute inset-[-26.52%_-13.26%_-18.75%_-13.26%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.1213 5.81066">
            <path d={svgPaths.p1a20fde0} id="Vector" stroke="var(--stroke-0, #0F7C41)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container190() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] py-[4px] relative rounded-[8px] shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#0f7c41] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <MoreButton />
      <ArrowCaretDownMd />
    </div>
  );
}

function ReviewText() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Review Text">
      <p className="font-['Times_New_Roman:Regular',sans-serif] h-[108px] leading-[1.6] not-italic opacity-80 overflow-hidden relative shrink-0 text-[#393939] text-[16px] text-ellipsis tracking-[-0.32px] w-full whitespace-pre-wrap">This product is a real gem for account warm-ups. The problem with CAPTHAs and instant bans is solved by integrating one of the main advantages of this tool: human-like behavior. It’s like having a real assistant that scrolls, clicks, and sends messages without any assistance from my side. The process that earlier took weeks or even months now takes only a few minutes to write the task and create a schedule. It’s a huge time-saver!</p>
      <Container190 />
    </div>
  );
}

function Container187() {
  return (
    <div className="bg-[#edfbf2] flex-[1_0_0] min-h-px min-w-px relative rounded-[16px]" data-name="Container">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[20px] relative w-full">
        <Container188 />
        <ReviewText />
      </div>
    </div>
  );
}

function ProfileImage1() {
  return (
    <div className="bg-white overflow-clip relative rounded-[1000px] shrink-0 size-[51px]" data-name="Profile Image">
      <div className="absolute left-[-17px] size-[104px] top-[-15px]" data-name="unsplash:2EdIX-O2lkI">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgUnsplash2EdIxO2LkI1} />
      </div>
    </div>
  );
}

function Container193() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-h-px min-w-px not-italic relative text-[#020003] whitespace-pre-wrap" data-name="Container">
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[20px] tracking-[-0.4px] w-[319px]">{` — Samantha Blackwood`}</p>
      <p className="font-['Poppins:Regular',sans-serif] opacity-50 relative shrink-0 text-[16px] tracking-[-0.32px] w-[319px]">Social Media Monitoring</p>
    </div>
  );
}

function Container192() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <ProfileImage1 />
      <Container193 />
    </div>
  );
}

function MoreButton1() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[2px] relative shrink-0" data-name="More Button">
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#0f7c41] text-[16px] tracking-[-0.64px]">More</p>
    </div>
  );
}

function Container194() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] py-[4px] relative rounded-[8px] shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#0f7c41] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <MoreButton1 />
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Arrow Icon">
        <div className="absolute inset-[41.67%_33.33%]" data-name="Vector">
          <div className="absolute inset-[-26.52%_-13.26%_-18.75%_-13.26%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.1213 5.81066">
              <path d={svgPaths.p1a20fde0} id="Vector" stroke="var(--stroke-0, #0F7C41)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewText1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Review Text">
      <p className="font-['Times_New_Roman:Regular',sans-serif] h-[108px] leading-[1.6] not-italic opacity-80 overflow-hidden relative shrink-0 text-[#393939] text-[16px] text-ellipsis tracking-[-0.32px] w-full whitespace-pre-wrap">Writing outreach messages and follow-ups was my nightmare — it took a lot of time and energy. Now it’s not a problem: the tool finds suitable blogs and crafts outreach messages. No need to download additional extensions or apps — the platform connects with Gmail and Outlook perfectly. My database is constantly updated with new contacts, and negotiations are carried out easily and without my participation.</p>
      <Container194 />
    </div>
  );
}

function Container191() {
  return (
    <div className="bg-[#edfbf2] flex-[1_0_0] min-h-px min-w-px relative rounded-[16px]" data-name="Container">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[20px] relative w-full">
        <Container192 />
        <ReviewText1 />
      </div>
    </div>
  );
}

function Container186() {
  return (
    <div className="content-start flex flex-wrap gap-[23px_24px] items-start relative shrink-0 w-[963px]" data-name="Container">
      <Container187 />
      <Container191 />
    </div>
  );
}

function ProfileImage2() {
  return (
    <div className="bg-white overflow-clip relative rounded-[1000px] shrink-0 size-[51px]" data-name="Profile Image">
      <div className="absolute left-[-17px] size-[104px] top-[-15px]" data-name="unsplash:2EdIX-O2lkI">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgUnsplash2EdIxO2LkI2} />
      </div>
    </div>
  );
}

function Container198() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-h-px min-w-px not-italic relative text-[#020003] whitespace-pre-wrap" data-name="Container">
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[20px] tracking-[-0.4px] w-[319px]">{` — Vikram Sharma`}</p>
      <p className="font-['Poppins:Regular',sans-serif] opacity-50 relative shrink-0 text-[16px] tracking-[-0.32px] w-[319px]">Seo Linkbuilding</p>
    </div>
  );
}

function Container197() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <ProfileImage2 />
      <Container198 />
    </div>
  );
}

function MoreButton2() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[2px] relative shrink-0" data-name="More Button">
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#0f7c41] text-[16px] tracking-[-0.64px]">More</p>
    </div>
  );
}

function Container199() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] py-[4px] relative rounded-[8px] shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#0f7c41] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <MoreButton2 />
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Arrow Icon">
        <div className="absolute inset-[41.67%_33.33%]" data-name="Vector">
          <div className="absolute inset-[-26.52%_-13.26%_-18.75%_-13.26%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.1213 5.81066">
              <path d={svgPaths.p1a20fde0} id="Vector" stroke="var(--stroke-0, #0F7C41)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewText2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Review Text">
      <p className="font-['Times_New_Roman:Regular',sans-serif] h-[108px] leading-[1.6] not-italic opacity-80 overflow-hidden relative shrink-0 text-[#393939] text-[16px] text-ellipsis tracking-[-0.32px] w-full whitespace-pre-wrap">It’s really vital to know what clients think of you and your brand. And this tool gives you such a possibility. It scans Reddit, X, and YouTube, gathers mentions, and analyzes the content and sentiment — all automatically. The only thing to do is download the results and adjust your marketing strategy</p>
      <Container199 />
    </div>
  );
}

function Container196() {
  return (
    <div className="bg-[#edfbf2] flex-[1_0_0] min-h-px min-w-px relative rounded-[16px]" data-name="Container">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[20px] relative w-full">
        <Container197 />
        <ReviewText2 />
      </div>
    </div>
  );
}

function ProfileImage3() {
  return (
    <div className="overflow-clip relative rounded-[1000px] shrink-0 size-[51px]" data-name="Profile Image">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[1000px]">
        <div className="absolute bg-white inset-0 rounded-[1000px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[1000px] size-full" src={imgProfileImage} />
      </div>
      <div className="absolute left-[-17px] size-[104px] top-[-15px]" data-name="unsplash:2EdIX-O2lkI">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgProfileImage} />
      </div>
    </div>
  );
}

function Container202() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-h-px min-w-px not-italic relative text-[#020003] whitespace-pre-wrap" data-name="Container">
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[20px] tracking-[-0.4px] w-[319px]">{` — Ava Johnson`}</p>
      <p className="font-['Poppins:Regular',sans-serif] opacity-50 relative shrink-0 text-[16px] tracking-[-0.32px] w-[319px]">Influencer Search and Outreach</p>
    </div>
  );
}

function Container201() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Container">
      <ProfileImage3 />
      <Container202 />
    </div>
  );
}

function MoreButton3() {
  return (
    <div className="content-stretch flex items-center justify-center pb-[2px] relative shrink-0" data-name="More Button">
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#0f7c41] text-[16px] tracking-[-0.64px]">More</p>
    </div>
  );
}

function Container203() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] items-center pl-[12px] pr-[8px] py-[4px] relative rounded-[8px] shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#0f7c41] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <MoreButton3 />
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Arrow Icon">
        <div className="absolute inset-[41.67%_33.33%]" data-name="Vector">
          <div className="absolute inset-[-26.52%_-13.26%_-18.75%_-13.26%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.1213 5.81066">
              <path d={svgPaths.p1a20fde0} id="Vector" stroke="var(--stroke-0, #0F7C41)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewText3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Review Text">
      <p className="font-['Times_New_Roman:Regular',sans-serif] h-[108px] leading-[1.6] not-italic opacity-80 overflow-hidden relative shrink-0 text-[#393939] text-[16px] text-ellipsis tracking-[-0.32px] w-full whitespace-pre-wrap">{`It's unexpected to admit, but the product works like a full-fledged team of link builders. The tedious and time-consuming process is gone: you create a task, and the workflow goes on its own. The right websites are found, the database is filled with contacts, and outreach is sent. I like the outreach feature with smart login management — you log into Gmail or Outlook once and forget about entering your credentials over and over again. Now we have time to focus on strategy and additional areas of development`}</p>
      <Container203 />
    </div>
  );
}

function Container200() {
  return (
    <div className="bg-[#edfbf2] flex-[1_0_0] min-h-px min-w-px relative rounded-[16px]" data-name="Container">
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[20px] relative w-full">
        <Container201 />
        <ReviewText3 />
      </div>
    </div>
  );
}

function Container195() {
  return (
    <div className="content-start flex flex-wrap gap-[23px_24px] items-start relative shrink-0 w-[963px]" data-name="Container">
      <Container196 />
      <Container200 />
    </div>
  );
}

function Container185() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start justify-center relative shrink-0" data-name="Container">
      <Container186 />
      <Container195 />
    </div>
  );
}

function Container183() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#e2e0eb] border-solid inset-[-2px] pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex items-start justify-between px-[32px] py-[52px] relative w-full">
        <Container184 />
        <Container185 />
      </div>
    </div>
  );
}

function Block4() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Block 5">
      <Container183 />
    </div>
  );
}

function BodyInner() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-center relative shrink-0" data-name="Body Inner">
      <Block2 />
      <Section />
      <Container64 />
      <Block3 />
      <Section1 />
      <Container130 />
      <Section2 />
      <Block4 />
    </div>
  );
}

function Logo10() {
  return (
    <div className="content-stretch flex gap-[4px] items-center leading-[1.02] not-italic relative shrink-0 text-[24px] tracking-[-0.48px] w-[146px]" data-name="Logo">
      <p className="font-['Poppins:Bold',sans-serif] relative shrink-0 text-[#0f7c41]">ai</p>
      <p className="font-['Poppins:Medium',sans-serif] relative shrink-0 text-[#393939]">agent</p>
    </div>
  );
}

function LogoDivider() {
  return (
    <div className="content-stretch flex gap-[20px] items-center relative shrink-0 w-full" data-name="Logo divider">
      <Logo10 />
      <div className="content-stretch flex flex-[1_0_0] flex-col h-px items-center justify-center min-h-px min-w-px relative" data-name="Divider">
        <div className="h-0 relative shrink-0 w-full" data-name="Line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1034 1">
              <line id="Line" stroke="var(--stroke-0, #ECEEF4)" x2="1034" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function FooterMenuGroupTitle() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Footer menu group title">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.2] not-italic relative shrink-0 text-[#343844] text-[16px]">Resources</p>
    </div>
  );
}

function TextWrapper() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">Docs</p>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <TextWrapper />
    </div>
  );
}

function ButtonTextLink() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content1 />
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="List">
      <ButtonTextLink />
    </div>
  );
}

function TextWrapper1() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">Terms of Use</p>
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <TextWrapper1 />
    </div>
  );
}

function ButtonTextLink1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content2 />
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="List">
      <ButtonTextLink1 />
    </div>
  );
}

function TextWrapper2() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">Privacy Policy</p>
    </div>
  );
}

function Content3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <TextWrapper2 />
    </div>
  );
}

function ButtonTextLink2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content3 />
    </div>
  );
}

function List2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="List">
      <ButtonTextLink2 />
    </div>
  );
}

function TextWrapper3() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">Blog</p>
    </div>
  );
}

function Content4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <TextWrapper3 />
    </div>
  );
}

function ButtonTextLink3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content4 />
    </div>
  );
}

function List3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="List">
      <ButtonTextLink3 />
    </div>
  );
}

function ResourcesLinks() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-name="Resources Links">
      <List />
      <List1 />
      <List2 />
      <List3 />
    </div>
  );
}

function Wrapper1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start justify-center min-h-px min-w-[160px] relative" data-name="Wrapper">
      <FooterMenuGroupTitle />
      <ResourcesLinks />
    </div>
  );
}

function FooterMenuGroupTitle1() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Footer menu group title">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.2] not-italic relative shrink-0 text-[#343844] text-[16px]">Explore</p>
    </div>
  );
}

function TextWrapper4() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">Pricing</p>
    </div>
  );
}

function Content5() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <TextWrapper4 />
    </div>
  );
}

function ButtonTextLink4() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content5 />
    </div>
  );
}

function TextWrapper5() {
  return <div className="h-[20px] shrink-0 w-[67px]" data-name="Text wrapper" />;
}

function Content6() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <TextWrapper5 />
    </div>
  );
}

function ButtonTextLink5() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content6 />
    </div>
  );
}

function TextWrapper6() {
  return <div className="h-[20px] shrink-0 w-[61px]" data-name="Text wrapper" />;
}

function Content7() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <TextWrapper6 />
    </div>
  );
}

function ButtonTextLink6() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content7 />
    </div>
  );
}

function List4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0" data-name="List">
      <ButtonTextLink4 />
      <ButtonTextLink5 />
      <ButtonTextLink6 />
    </div>
  );
}

function Wrapper2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start justify-center min-h-px min-w-[160px] relative" data-name="Wrapper">
      <FooterMenuGroupTitle1 />
      <List4 />
    </div>
  );
}

function FooterMenuGroupTitle2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Footer menu group title">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.2] not-italic relative shrink-0 text-[#343844] text-[16px]">Use Cases</p>
    </div>
  );
}

function TextWrapper7() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">SEO Linkbuilding</p>
    </div>
  );
}

function Content8() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <TextWrapper7 />
    </div>
  );
}

function ButtonTextLink7() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content8 />
    </div>
  );
}

function TextWrapper8() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">Influencer Search and Outreach</p>
    </div>
  );
}

function Content9() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <TextWrapper8 />
    </div>
  );
}

function ButtonTextLink8() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content9 />
    </div>
  );
}

function TextWrapper9() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">LLM Search Optimization</p>
    </div>
  );
}

function Content10() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <TextWrapper9 />
    </div>
  );
}

function ButtonTextLink9() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content10 />
    </div>
  );
}

function TextWrapper10() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">Account Warm-Up</p>
    </div>
  );
}

function Content11() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <TextWrapper10 />
    </div>
  );
}

function ButtonTextLink10() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content11 />
    </div>
  );
}

function TextWrapper11() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">Social Media Monitoring</p>
    </div>
  );
}

function Content12() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <TextWrapper11 />
    </div>
  );
}

function ButtonTextLink11() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content12 />
    </div>
  );
}

function UseCasesLinks() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-name="Use Cases Links">
      <ButtonTextLink7 />
      <ButtonTextLink8 />
      <ButtonTextLink9 />
      <ButtonTextLink10 />
      <ButtonTextLink11 />
    </div>
  );
}

function Wrapper3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start justify-center min-h-px min-w-[160px] relative" data-name="Wrapper">
      <FooterMenuGroupTitle2 />
      <UseCasesLinks />
    </div>
  );
}

function FooterMenuGroupTitle3() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Footer menu group title">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.2] not-italic relative shrink-0 text-[#343844] text-[16px]">Social Media</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">
          <g id="Vector">
            <path d={svgPaths.p31efe700} fill="var(--fill-0, black)" />
            <path d={svgPaths.p31efe700} fill="var(--fill-1, #343844)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function TextWrapper12() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">Discord</p>
    </div>
  );
}

function Content13() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <Frame3 />
      <TextWrapper12 />
    </div>
  );
}

function ButtonTextLink12() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content13 />
    </div>
  );
}

function List5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[20px] items-start justify-center relative shrink-0" data-name="List">
      <ButtonTextLink12 />
    </div>
  );
}

function TextWrapper13() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">YouTube</p>
    </div>
  );
}

function Content14() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Social">
        <div className="absolute inset-[14.77%_-0.1%_14.77%_0.1%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 16.9091">
            <path clipRule="evenodd" d={svgPaths.p16dfd100} fill="var(--fill-0, #343844)" fillRule="evenodd" id="Vector" />
          </svg>
        </div>
      </div>
      <TextWrapper13 />
    </div>
  );
}

function ButtonTextLink13() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content14 />
    </div>
  );
}

function List6() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[20px] items-start justify-center relative shrink-0" data-name="List">
      <ButtonTextLink13 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">
          <path d={svgPaths.p87c3b80} fill="var(--fill-0, #343844)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapper14() {
  return (
    <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">X</p>
    </div>
  );
}

function Content15() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <Frame4 />
      <TextWrapper14 />
    </div>
  );
}

function ButtonTextLink14() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content15 />
    </div>
  );
}

function List7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[20px] items-start justify-center relative shrink-0" data-name="List">
      <ButtonTextLink14 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Frame">
          <path d={svgPaths.p19358b20} fill="var(--fill-0, #343844)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TextWrapper15() {
  return (
    <div className="content-stretch flex items-start overflow-clip pt-[3.5px] relative shrink-0" data-name="Text wrapper">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.22] not-italic relative shrink-0 text-[#4b5162] text-[14px] text-center">LinkedIn</p>
    </div>
  );
}

function Content16() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Content">
      <Frame5 />
      <TextWrapper15 />
    </div>
  );
}

function ButtonTextLink15() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="Button text link">
      <Content16 />
    </div>
  );
}

function List8() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[20px] items-start justify-center relative shrink-0" data-name="List">
      <ButtonTextLink15 />
    </div>
  );
}

function SocialMediaLinks() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0" data-name="Social Media Links">
      <List5 />
      <List6 />
      <List7 />
      <List8 />
    </div>
  );
}

function Wrapper4() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start justify-center relative shrink-0 w-[110px]" data-name="Wrapper">
      <FooterMenuGroupTitle3 />
      <SocialMediaLinks />
    </div>
  );
}

function Wrapper() {
  return (
    <div className="content-start flex flex-wrap gap-[32px] items-start relative shrink-0 w-full" data-name="Wrapper">
      <Wrapper1 />
      <Wrapper2 />
      <Wrapper3 />
      <Wrapper4 />
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col gap-[60px] items-start pb-[112px] relative shrink-0 w-full" data-name="Content">
      <LogoDivider />
      <Wrapper />
    </div>
  );
}

function DividerInline() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-px items-center justify-center relative shrink-0 w-full" data-name="Divider/Inline">
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1200 1">
            <line id="Line" stroke="var(--stroke-0, #D2D5E2)" x2="1200" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <div className="absolute h-0 left-[447px] top-px w-[310px]" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 310 1">
            <line id="Line" stroke="var(--stroke-0, #0F7C41)" x2="310" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="h-[593px] relative shrink-0 w-full" data-name="Footer">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-center justify-center pt-[66px] px-[120px] relative size-full">
          <Content />
          <DividerInline />
        </div>
      </div>
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col gap-[100px] items-center relative shrink-0 w-[1440px]" data-name="Body">
      <BodyInner />
      <Footer />
    </div>
  );
}

export default function MainPage() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-center relative size-full" data-name="Main page">
      <Header />
      <Hero />
      <Body />
    </div>
  );
}