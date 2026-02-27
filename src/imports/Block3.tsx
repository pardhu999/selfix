import svgPaths from "./svg-lrie85ggsv";
import {
  imgTexture,
  imgBackgroundImage,
  img202512031400381,
  img202512031358421,
  imgFaviconReplaceMe,
  imgImage,
} from "../assets/placeholders";
import { imgTitle, imgTitle1, imgGroup } from "./svg-qpg3p";

function Frame() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[687px]">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#393939] text-[24px] text-center tracking-[-0.48px] w-full whitespace-pre-wrap">Your multifunctional tool</p>
    </div>
  );
}

function TextContainer() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" data-name="Text container">
      <Frame />
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.02] not-italic relative shrink-0 text-[#393939] text-[56px] tracking-[-1.12px]">No AI magic. Just high-performance tech.</p>
    </div>
  );
}

function Giant() {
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

function GrainDarkTexture() {
  return (
    <div className="absolute h-[1059.958px] left-[-141.57px] mix-blend-soft-light opacity-80 overflow-clip rounded-[38.474px] top-[-94.33px] w-[1184.999px]" data-name="Grain-Dark-Texture">
      <div className="absolute inset-[-0.91%_0_-0.55%_0]" data-name="Background Image">
        <img alt="" className="absolute inset-0 max-w-none mix-blend-color-burn object-cover opacity-80 pointer-events-none size-full" src={imgBackgroundImage} />
      </div>
    </div>
  );
}

function ImageContainer() {
  return (
    <div className="h-[914.792px] relative rounded-[33.387px] w-[1028.307px]" data-name="Image Container">
      <div className="absolute flex h-[1461.169px] items-center justify-center left-[-247.43px] top-[-475.32px] w-[1478.277px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[39.03deg]">
          <Giant />
        </div>
      </div>
      <GrainDarkTexture />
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

function IconContainer() {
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
      <IconContainer />
    </div>
  );
}

function IconContainer1() {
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
      <IconContainer1 />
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

function IconContainer2() {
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
      <IconContainer2 />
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

function IconContainer3() {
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
      <IconContainer3 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-[10.912px]">Start on schedule</p>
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

function StartOnScheduleContainer() {
  return (
    <div className="bg-white content-stretch flex items-center justify-between pl-[6.547px] pr-[9.82px] py-[6.547px] relative rounded-[10.912px] shrink-0 w-[154.945px]" data-name="Start on Schedule Container">
      <div aria-hidden="true" className="absolute border-[0.546px] border-[rgba(0,0,0,0.08)] border-solid inset-0 pointer-events-none rounded-[10.912px] shadow-[0px_1.091px_0.546px_0px_rgba(0,0,0,0),0px_0.546px_0.546px_0px_rgba(0,0,0,0.01),0px_0.546px_0.546px_0px_rgba(0,0,0,0.03),0px_0px_0.546px_0px_rgba(0,0,0,0.04)]" />
      <StartOnScheduleWrapper />
      <IconContainer4 />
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

function IconContainer5() {
  return (
    <div className="content-stretch flex gap-[5.456px] items-center relative shrink-0" data-name="Icon Container">
      <IconWrapper />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-[10.912px]">AI Agent</p>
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

function AiAgentContainer() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="AI Agent Container">
      <IconContainer5 />
      <IconContainer6 />
    </div>
  );
}

function IconContainer7() {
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
      <IconContainer7 />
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

function IconContainer8() {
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
      <IconContainer8 />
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

function IconContainer9() {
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
      <IconContainer9 />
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

function IconContainer10() {
  return (
    <div className="bg-[#f2fffb] content-stretch flex items-center justify-center relative rounded-[4.365px] shrink-0 size-[17.459px]" data-name="Icon Container">
      <IconWrapper2 />
    </div>
  );
}

function AiAgentContainer1() {
  return (
    <div className="content-stretch flex gap-[5.456px] items-center relative shrink-0" data-name="AI Agent Container">
      <IconContainer10 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#393939] text-[7.638px] tracking-[-0.0458px] whitespace-nowrap">
        <p className="leading-[10.912px]">AI Agent</p>
      </div>
    </div>
  );
}

function IconContainer11() {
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
      <IconContainer11 />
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

function IconContainer12() {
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
      <IconContainer12 />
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

function Container1() {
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
          <ImageContainer />
        </div>
      </div>
      <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[33.6px] relative shrink-0 text-[#393939] text-[28px] text-center tracking-[-0.5px] w-[604px] whitespace-pre-wrap">Visual Workflow Builder</p>
      <Container1 />
    </div>
  );
}

function Giant1() {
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

function GrainDarkTexture1() {
  return (
    <div className="absolute h-[1059.958px] left-[-176.43px] mix-blend-soft-light opacity-80 overflow-clip rounded-[38.474px] top-[-161.87px] w-[1184.999px]" data-name="Grain-Dark-Texture">
      <div className="absolute inset-[-0.91%_0_-0.55%_0]" data-name="Background Image">
        <img alt="" className="absolute inset-0 max-w-none mix-blend-color-burn object-cover opacity-80 pointer-events-none size-full" src={imgBackgroundImage} />
      </div>
    </div>
  );
}

function ImageContainer1() {
  return (
    <div className="h-[914.792px] relative rounded-[33.387px] w-[1028.307px]" data-name="Image Container">
      <div className="absolute flex h-[1362.085px] items-center justify-center left-[-242.76px] top-[-357.66px] w-[1378.033px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[39.03deg]">
          <Giant1 />
        </div>
      </div>
      <GrainDarkTexture1 />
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

function Group1() {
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
      <Group1 />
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

function Container4() {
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
      <Container4 />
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

function Group2() {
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
      <Group2 />
    </div>
  );
}

function Container5() {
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
      <Container5 />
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

function Container6() {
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
      <Container6 />
    </div>
  );
}

function Container7() {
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
      <Container7 />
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
          <g filter="url(#filter0_d_2_1365)" id="pointing">
            <path d={svgPaths.p27d3cb00} fill="var(--fill-0, white)" id="Shape" />
            <path clipRule="evenodd" d={svgPaths.p27d3cb00} fillRule="evenodd" id="Shape_2" stroke="var(--stroke-0, #393939)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.44383" />
            <path d={svgPaths.p75cfc00} fill="var(--fill-0, #393939)" id="Shape_3" />
            <path d={svgPaths.p17368e80} fill="var(--fill-0, #393939)" id="Shape_4" />
            <path d={svgPaths.p2a061d00} fill="var(--fill-0, #393939)" id="Shape_5" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="10.5684" id="filter0_d_2_1365" width="9.90991" x="-1.49012e-08" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.591773" />
              <feGaussianBlur stdDeviation="0.236709" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_2_1365" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_2_1365" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Container3() {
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

function Container2() {
  return (
    <div className="absolute inset-[21.12px_-15.23px_-0.22px_-13.66px] overflow-auto" data-name="Container">
      <Container3 />
    </div>
  );
}

function Group() {
  return (
    <div className="-translate-x-1/2 absolute bg-white bottom-[107px] left-[calc(50%-134.38px)] rounded-[8px] top-[73px] w-[131px]" data-name="Group">
      <ImgX />
      <div className="absolute inset-[7px_-10.98px_158.88px_70.33px]" data-name="Rectangle" />
      <Container2 />
    </div>
  );
}

function Group3() {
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
      <Group3 />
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
      <Group />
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

function Group5() {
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
      <Group5 />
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

function Container10() {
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
      <Container10 />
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

function Group6() {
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
      <Group6 />
    </div>
  );
}

function Container11() {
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
      <Container11 />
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

function Container12() {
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
      <Container12 />
    </div>
  );
}

function Container13() {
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
      <Container13 />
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

function Container9() {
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

function Container8() {
  return (
    <div className="absolute inset-[21.12px_-15.23px_-0.22px_-13.66px] overflow-auto" data-name="Container">
      <Container9 />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute bg-white bottom-[106.77px] right-[80.53px] rounded-[8px] top-[72.77px] w-[131px]" data-name="Group">
      <ImgX1 />
      <div className="absolute inset-[7px_-10.98px_158.88px_70.33px]" data-name="Rectangle" />
      <Container8 />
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
          <g filter="url(#filter0_d_2_1365)" id="pointing">
            <path d={svgPaths.p27d3cb00} fill="var(--fill-0, white)" id="Shape" />
            <path clipRule="evenodd" d={svgPaths.p27d3cb00} fillRule="evenodd" id="Shape_2" stroke="var(--stroke-0, #393939)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.44383" />
            <path d={svgPaths.p75cfc00} fill="var(--fill-0, #393939)" id="Shape_3" />
            <path d={svgPaths.p17368e80} fill="var(--fill-0, #393939)" id="Shape_4" />
            <path d={svgPaths.p2a061d00} fill="var(--fill-0, #393939)" id="Shape_5" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="10.5684" id="filter0_d_2_1365" width="9.90991" x="-1.49012e-08" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.591773" />
              <feGaussianBlur stdDeviation="0.236709" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.5 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_2_1365" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_2_1365" mode="normal" result="shape" />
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
      <Group4 />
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
          <ImageContainer1 />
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

function Giant2() {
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

function GrainDarkTexture2() {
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
      <div className="absolute flex h-[1466.238px] items-center justify-center left-[-333.04px] top-[-455.46px] w-[1483.406px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[39.03deg]">
          <Giant2 />
        </div>
      </div>
      <GrainDarkTexture2 />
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

function Icon() {
  return (
    <div className="absolute contents inset-[30.55%_45.19%_55.46%_45.36%]" data-name="Icon">
      <LayerX />
    </div>
  );
}

function Logo() {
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

function Group9() {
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

function Group8() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%_72.08%_62.07%]" data-name="Group">
      <Group9 />
    </div>
  );
}

function MaskGroup3() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Mask group">
      <Group8 />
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

function Group7() {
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
      <Group7 />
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

function Hero() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Hero">
      <Personal />
    </div>
  );
}

function ConsumerAppsSheetsLargeVdR() {
  return (
    <div className="absolute contents inset-[1.43%_1.7%]" data-name="Consumer-Apps-Sheets-Large-VD-R8-">
      <Hero />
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

function Logo1() {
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

function Logo2() {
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

function Icon1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon">
      <IconVectorGroup />
    </div>
  );
}

function Logo3() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[185px_0_0_34px] items-center justify-center rounded-[12px]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <Icon1 />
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

function Icon2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon">
      <IconVectorGroup1 />
    </div>
  );
}

function Logo4() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[36px_0_0_34px] items-center justify-center rounded-[12px]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <Icon2 />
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

function Logo5() {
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

function Icon3() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon">
      <G />
    </div>
  );
}

function Logo6() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[185px_0_0_194px] items-center justify-center rounded-[12px]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <Icon3 />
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

function Icon4() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon">
      <G1 />
    </div>
  );
}

function Logo7() {
  return (
    <div className="absolute bg-white content-stretch flex inset-[36px_0_0_194px] items-center justify-center rounded-[12px]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <Icon4 />
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute contents inset-[9.9%_29.79%_35.46%_29.79%]" data-name="Container">
      <Logo />
      <Logo1 />
      <Logo2 />
      <Logo3 />
      <Logo4 />
      <Logo5 />
      <Logo6 />
      <Logo7 />
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute contents inset-[9.9%_29.79%_35.46%_29.79%]" data-name="Container">
      <Icon />
      <Container15 />
    </div>
  );
}

function UseCasesContainer3() {
  return (
    <div className="backdrop-blur-[2px] bg-[#f3f3f3] content-stretch flex flex-col gap-[104px] h-[485px] items-center justify-end overflow-clip px-[32px] py-[40px] relative rounded-[12px] shrink-0 w-[668px]" data-name="Use Cases Container">
      <div className="absolute flex h-[1284.582px] items-center justify-center left-[-338.74px] top-[-379.62px] w-[1333.374px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "43" } as React.CSSProperties}>
        <div className="flex-none rotate-[27.31deg]">
          <ImageContainer2 />
        </div>
      </div>
      <Title1 />
      <Container14 />
    </div>
  );
}

function Giant3() {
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

function GrainDarkTexture3() {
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
      <div className="absolute flex h-[1496.875px] items-center justify-center left-[-334.49px] top-[-418.61px] w-[1514.402px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="flex-none rotate-[39.03deg]">
          <Giant3 />
        </div>
      </div>
      <GrainDarkTexture3 />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center not-italic relative shrink-0 text-[#393939] text-center whitespace-pre-wrap" data-name="Container">
      <p className="font-['Poppins:Medium',sans-serif] leading-[1.5] relative shrink-0 text-[24px] tracking-[-0.48px] w-[604px]">Built-in Proxy Support</p>
      <p className="font-['Times_New_Roman:Regular',sans-serif] leading-[1.4] opacity-80 relative shrink-0 text-[16px] tracking-[-0.32px] w-[468px]">Private proxies protect you from detection and keep your automation safe and reliable.</p>
    </div>
  );
}

function Container20() {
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

function Container19() {
  return (
    <div className="absolute contents left-[-1px] top-[-179px]" data-name="Container">
      <Container20 />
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

function Group10() {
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
      <Group10 />
      <div className="absolute inset-[35.78%_35.06%]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.88553 3.69621">
          <path d={svgPaths.p113c6f00} fill="var(--fill-0, #FFDA44)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Group11() {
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

function Group12() {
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

function Group13() {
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
      <Group11 />
      <Group12 />
      <Group13 />
    </div>
  );
}

function Group14() {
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

function Group15() {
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
      <Group15 />
      <div className="absolute inset-[1.19%_0]" data-name="Vector">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.9877 24.3937">
          <path d={svgPaths.p1427d680} fill="var(--fill-0, #0052B4)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Container21() {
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
        <Group14 />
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

function Logo8() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-white content-stretch flex items-center justify-center left-1/2 rounded-[12px] size-[50px] top-[calc(50%+0.5px)]" data-name="Logo">
      <div aria-hidden="true" className="absolute border-[#e0ebe8] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px] shadow-[0px_100px_221px_0px_rgba(0,0,0,0.07),0px_41.778px_92.329px_0px_rgba(0,0,0,0.05),0px_22.336px_49.363px_0px_rgba(0,0,0,0.04),0px_12.522px_27.673px_0px_rgba(0,0,0,0.04),0px_6.65px_14.697px_0px_rgba(0,0,0,0.03),0px_2.767px_6.116px_0px_rgba(0,0,0,0.02)]" />
      <NavigationGlobe />
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[137px] overflow-clip relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <Container19 />
      <Container21 />
      <Kazakhstan />
      <EuropeanUnion />
      <Logo8 />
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

function Container17() {
  return (
    <div className="absolute content-stretch flex flex-col h-[137px] items-start left-[82px] top-[112px] w-[504px]" data-name="Container">
      <Container18 />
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

function Container22() {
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
          <ImageContainer3 />
        </div>
      </div>
      <Container16 />
      <Container17 />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-0 left-1/2 top-[calc(50%+8.5px)] w-[466px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 466 1">
            <line id="Line 38" opacity="0.5" stroke="var(--stroke-0, #393939)" x2="466" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Container22 />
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

function Container() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[8px] relative rounded-[12px] shrink-0 w-[1360px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-2 border-[#e2e0eb] border-solid inset-[-2px] pointer-events-none rounded-[14px]" />
      <MainFrame />
      <UseCasesContainer2 />
    </div>
  );
}

export default function Block() {
  return (
    <div className="content-stretch flex flex-col gap-[60px] items-center relative size-full" data-name="Block 3">
      <TextContainer />
      <Container />
    </div>
  );
}