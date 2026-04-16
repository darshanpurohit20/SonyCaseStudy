import svgPaths from "./svg-570ltaja68";
import imgImage from "./d1d7b32d6c122fafcbfb6986b085f7bc051f59f3.png";
import imgCinematicTheaterScreen from "./738948da196f96ab349173d169cc39c3655425a1.png";
import imgGradient from "./3e0d21858837bdd4baf2370778008b711f532e54.png";
import { imgContainer, imgContainer1 } from "./svg-ydw0i";

function Image() {
  return (
    <div className="absolute h-[1699px] left-0 opacity-40 top-0 w-[1454px]" data-name="image">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgImage} />
      </div>
    </div>
  );
}

function TacticalMetadataTicker() {
  return (
    <div className="absolute bg-[rgba(28,27,27,0.5)] left-0 right-0 top-0" data-name="Tactical Metadata Ticker">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[5px] pt-[4px] px-[32px] relative rounded-[inherit] size-full">
        <div className="flex flex-col font-['Liberation_Mono:Regular',sans-serif] justify-center leading-[0] not-italic opacity-50 relative shrink-0 text-[#d32f2f] text-[10px] tracking-[-0.5px] uppercase whitespace-nowrap">
          <p className="leading-[15px]">{`PKT_RECV: 192.168.1.104 // AUTH_FAILURE // SYS_LOCKDOWN_INITIATED // ENCRYPTION_KEY_EXPIRED // TOTAL_EXFIL: 100TB // PKT_RECV: 192.168.1.104 // AUTH_FAILURE // SYS_LOCKDOWN_INITIATED`}</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.05)] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function CinematicTheaterScreen() {
  return (
    <div className="h-[617.88px] mix-blend-luminosity opacity-30 relative shrink-0 w-full" data-name="Cinematic theater screen">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[178.03%] left-0 max-w-none top-[-39.01%] w-full" src={imgCinematicTheaterScreen} />
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Liberation_Mono:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(255,255,255,0.4)] text-right uppercase whitespace-nowrap">
        <p className="leading-[15px]">IMPACT ANALYSIS</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#ffb3ac] text-[24px] text-right tracking-[-1.2px] whitespace-nowrap">
        <p className="leading-[32px]">CAT_09_EXTREME</p>
      </div>
    </div>
  );
}

function AsymmetricDataPoints() {
  return (
    <div className="absolute blur-[0px] right-[49px] top-[49px] w-[192.2px]" data-name="Asymmetric Data Points">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Container />
        <Container1 />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shadow-[0px_4px_3px_0px_rgba(0,0,0,0.1),0px_10px_8px_0px_rgba(0,0,0,0.04)] shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[128px] text-white tracking-[-6.4px] uppercase whitespace-nowrap">
        <p>
          <span className="leading-[128px]">{`A FINAL `}</span>
          <span className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[128px] text-[#d32f2f]">MESSAGE</span>
        </p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Space_Grotesk:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[18px] text-white tracking-[3.6px] uppercase whitespace-nowrap">
        <p className="leading-[28px]">END OF TRANSMISSION</p>
      </div>
    </div>
  );
}

function Blur() {
  return (
    <div className="blur-[0px] content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-name="Blur">
      <div className="bg-[#d32f2f] h-[2px] shrink-0 w-[48px]" data-name="Horizontal Divider" />
      <Container2 />
    </div>
  );
}

function ContentOverlay() {
  return (
    <div className="absolute bottom-[49px] left-[49px] right-[49px]" data-name="Content Overlay">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative size-full">
        <Heading />
        <Blur />
      </div>
    </div>
  );
}

function MainVisualContainer() {
  return (
    <div className="bg-[rgba(0,0,0,0.8)] blur-[0px] max-w-[1152px] relative shrink-0 w-full" data-name="Main Visual Container">
      <div className="content-stretch flex flex-col items-start justify-center max-w-[inherit] overflow-clip p-px relative rounded-[inherit] size-full">
        <CinematicTheaterScreen />
        <div className="absolute bg-gradient-to-t from-[#050505] inset-px to-[#050505] via-1/2 via-[rgba(5,5,5,0)]" data-name="Gradient" />
        <div className="absolute bg-[rgba(211,47,47,0.05)] inset-px mix-blend-overlay" data-name="Overlay" />
        <AsymmetricDataPoints />
        <ContentOverlay />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" />
    </div>
  );
}

function HeroSection() {
  return (
    <div className="relative shrink-0 w-full" data-name="Hero Section">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center p-[48px] relative size-full">
          <TacticalMetadataTicker />
          <MainVisualContainer />
        </div>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Paragraph">
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#ffb3ac] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">{`ANALYSIS // 01`}</p>
      </div>
      <div className="h-[22px] relative shrink-0 w-[15px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 22">
          <path d={svgPaths.p3b5dd100} fill="var(--fill-0, white)" fillOpacity="0.2" id="Icon" />
        </svg>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[48px] relative size-full">
        <Paragraph />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[30px] text-white tracking-[-0.75px] uppercase w-full">
        <p className="leading-[36px]">THE CENSORSHIP MECHANISM</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[512px] relative shrink-0 w-[512px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#e4beba] text-[18px] whitespace-nowrap">
        <p className="leading-[29.25px] mb-0">{`Sony wasn't just a hack. It was a message about`}</p>
        <p className="mb-0">
          <span className="font-['Inter:Bold',sans-serif] font-bold leading-[29.25px] not-italic text-white">censorship and power</span>
          <span className="leading-[29.25px]">. By targeting creative expression,</span>
        </p>
        <p className="leading-[29.25px] mb-0">the threat actors demonstrated how digital warfare can</p>
        <p className="leading-[29.25px]">silence cultural narratives.</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <Heading1 />
        <Container4 />
      </div>
    </div>
  );
}

function KeyInsight() {
  return (
    <div className="blur-[0px] col-[1/span_7] justify-self-stretch relative row-1 self-start shrink-0" data-name="Key Insight 01">
      <div aria-hidden="true" className="absolute backdrop-blur-[6px] bg-[rgba(42,42,42,0.4)] inset-0 pointer-events-none" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start justify-between p-[33px] relative size-full">
        <Margin />
        <Container3 />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#ffb3ac] text-[10px] tracking-[1px] uppercase w-full">
          <p className="leading-[15px]">{`INTELLIGENCE // 02`}</p>
        </div>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[24px] text-white tracking-[-0.6px] uppercase w-full">
          <p className="leading-[32px]">BLURRED BOUNDARIES</p>
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#e4beba] text-[16px] w-full">
          <p className="mb-0">
            <span className="leading-[26px]">{`The incident highlighted the `}</span>
            <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[26px] not-italic text-white">blurring lines</span>
          </p>
          <p className="leading-[26px] mb-0">between corporate security and national</p>
          <p className="leading-[26px] mb-0">security. A private entity became the battlefield</p>
          <p className="leading-[26px]">for a sovereign conflict.</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(14,14,14,0.8)] relative self-stretch shrink-0" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start px-[13px] py-[5px] relative size-full">
        <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[10px] text-[rgba(255,255,255,0.4)] uppercase whitespace-nowrap">
          <p className="leading-[15px]">NATIONAL</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[rgba(14,14,14,0.8)] relative self-stretch shrink-0" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start px-[13px] py-[5px] relative size-full">
        <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[10px] text-[rgba(255,255,255,0.4)] uppercase whitespace-nowrap">
          <p className="leading-[15px]">CORPORATE</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder2() {
  return (
    <div className="bg-[rgba(14,14,14,0.8)] relative self-stretch shrink-0" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start px-[13px] py-[5px] relative size-full">
        <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[10px] text-[rgba(255,255,255,0.4)] uppercase whitespace-nowrap">
          <p className="leading-[15px]">SOVEREIGN</p>
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[41px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start pt-[16px] relative size-full">
        <OverlayBorder />
        <OverlayBorder1 />
        <OverlayBorder2 />
      </div>
    </div>
  );
}

function KeyInsight1() {
  return (
    <div className="blur-[0px] col-[8/span_5] justify-self-stretch relative row-1 self-start shrink-0" data-name="Key Insight 02">
      <div aria-hidden="true" className="absolute backdrop-blur-[6px] bg-[rgba(32,31,31,0.4)] inset-0 pointer-events-none" />
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.05)] border-b border-l-4 border-r border-solid border-t inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[34px] pl-[36px] pr-[33px] pt-[33px] relative size-full">
        <Container5 />
        <Heading2 />
        <Container6 />
        <Container7 />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0 size-[72px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 72 72">
        <g id="Container" opacity="0.2">
          <path d={svgPaths.p333b5a00} fill="var(--fill-0, #E5E2E1)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[48px] relative shrink-0" data-name="Margin">
      <Container8 />
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex flex-col h-[72px] items-center left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[310.81px_72px] top-0 w-[310.81px]" style={{ maskImage: `url('${imgContainer}')` }} data-name="Container">
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#0ff] text-[72px] text-center tracking-[-1.8px] uppercase whitespace-nowrap">
        <p className="leading-[72px]">MESSAGE</p>
      </div>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute h-[72px] left-0 top-0 w-[310.81px]" data-name="Mask Group">
      <Container10 />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute content-stretch flex flex-col h-[72px] items-center left-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[310.81px_72px] top-0 w-[310.81px]" style={{ maskImage: `url('${imgContainer1}')` }} data-name="Container">
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[72px] text-[red] text-center tracking-[-1.8px] uppercase whitespace-nowrap">
        <p className="leading-[72px]">MESSAGE</p>
      </div>
    </div>
  );
}

function MaskGroup1() {
  return (
    <div className="absolute h-[72px] left-0 top-0 w-[310.81px]" data-name="Mask Group">
      <Container11 />
    </div>
  );
}

function Container9() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-start justify-center left-[calc(50%+83.72px)] top-[72px]" data-name="Container">
      <MaskGroup />
      <MaskGroup1 />
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#d32f2f] text-[72px] text-center tracking-[-1.8px] uppercase whitespace-nowrap">
        <p className="leading-[72px]">MESSAGE</p>
      </div>
    </div>
  );
}

function Blockquote() {
  return (
    <div className="blur-[0px] h-[144px] max-w-[1024px] relative shrink-0 w-[1024px]" data-name="Blockquote">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] left-1/2 text-[72px] text-center text-white top-[36px] tracking-[-1.8px] uppercase whitespace-nowrap">
        <p className="leading-[72px]">“THIS WASN’T JUST A HACK. IT</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] left-[calc(50%-182.86px)] text-[72px] text-center text-white top-[108px] tracking-[-1.8px] uppercase whitespace-nowrap">
        <p className="leading-[72px]">{`WAS A `}</p>
      </div>
      <Container9 />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] left-[calc(50%+266.58px)] text-[72px] text-center text-white top-[108px] tracking-[-1.8px] uppercase whitespace-nowrap">
        <p className="leading-[72px]">.”</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col h-[65px] items-start max-w-[672px] pt-[64px] relative shrink-0 w-[672px]" data-name="Margin">
      <div className="bg-gradient-to-r blur-[0px] from-[rgba(211,47,47,0)] h-px max-w-[672px] shadow-[0px_0px_15px_0px_rgba(211,47,47,0.4)] shrink-0 to-[rgba(211,47,47,0)] via-1/2 via-[rgba(211,47,47,0.6)] w-full" data-name="Horizontal Divider" />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Container">
      <div className="bg-[#d32f2f] rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <div className="flex flex-col font-['Liberation_Mono:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d32f2f] text-[14px] text-center tracking-[4.2px] whitespace-nowrap">
        <p className="leading-[20px]">CONNECTION LOST</p>
      </div>
    </div>
  );
}

function ConnectionLostIndicator() {
  return (
    <div className="blur-[0px] content-stretch flex flex-col gap-[8px] items-center relative shrink-0" data-name="Connection Lost Indicator">
      <Container12 />
      <div className="flex flex-col font-['Liberation_Mono:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(255,255,255,0.2)] text-center whitespace-nowrap">
        <p className="leading-[15px]">{`REMOTE_HOST_DISCONNECTED // SIG_KILL_SENT`}</p>
      </div>
    </div>
  );
}

function ConnectionLostIndicatorMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[32px] relative shrink-0" data-name="Connection Lost Indicator:margin">
      <ConnectionLostIndicator />
    </div>
  );
}

function FinalStatement() {
  return (
    <div className="col-[1/span_12] content-stretch flex flex-col items-center justify-self-stretch py-[96px] relative row-2 self-start shrink-0" data-name="Final Statement">
      <Margin1 />
      <Blockquote />
      <Margin2 />
      <ConnectionLostIndicatorMargin />
    </div>
  );
}

function SectionBentoGridNarrativeAnalysis() {
  return (
    <div className="max-w-[1280px] relative shrink-0 w-full" data-name="Section - Bento Grid: Narrative Analysis">
      <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[__315px_620px] max-w-[inherit] pb-[96px] px-[48px] relative size-full">
        <KeyInsight />
        <KeyInsight1 />
        <FinalStatement />
      </div>
    </div>
  );
}

function MainContentCanvas() {
  return (
    <div className="content-stretch flex flex-col items-start min-h-[1699px] pb-[96px] pt-[80px] relative shrink-0 w-full" data-name="Main Content Canvas">
      <HeroSection />
      <SectionBentoGridNarrativeAnalysis />
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p1f291c80} fill="var(--fill-0, #D32F2F)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#353534] content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-name="Background">
      <Container15 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-white uppercase whitespace-nowrap">
        <p className="leading-[28px]">OPERATIONS</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#d32f2f] text-[10px] tracking-[1px] whitespace-nowrap">
        <p className="leading-[15px]">LIVE_TRACING_ON</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[106.52px]" data-name="Container">
      <Container17 />
      <Container18 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Container">
      <Background />
      <Container16 />
    </div>
  );
}

function Container19() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p5b1a300} fill="var(--fill-0, white)" fillOpacity="0.4" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Space_Grotesk:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.4)] whitespace-nowrap">
        <p className="leading-[16px]">THREAT_ACTOR</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[12px] relative size-full">
          <Container19 />
          <Container20 />
        </div>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[20px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
        <g id="Container">
          <path d={svgPaths.p209f8a00} fill="var(--fill-0, white)" fillOpacity="0.4" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Space_Grotesk:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.4)] whitespace-nowrap">
        <p className="leading-[16px]">PHISHING</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[12px] relative size-full">
          <Container21 />
          <Container22 />
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[16.006px] relative shrink-0 w-[24px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 16.0065">
        <g id="Container">
          <path d={svgPaths.p829e280} fill="var(--fill-0, white)" fillOpacity="0.4" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Space_Grotesk:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.4)] whitespace-nowrap">
        <p className="leading-[16px]">NETWORK</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[12px] relative size-full">
          <Container23 />
          <Container24 />
        </div>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[19px] relative shrink-0 w-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 19">
        <g id="Container">
          <path d={svgPaths.p3bd58300} fill="var(--fill-0, white)" fillOpacity="0.4" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Space_Grotesk:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.4)] whitespace-nowrap">
        <p className="leading-[16px]">SERVER</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[12px] relative size-full">
          <Container25 />
          <Container26 />
        </div>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.pf778600} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[12px] text-white whitespace-nowrap">
        <p className="leading-[16px]">GLOBAL</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="bg-[#d32f2f] relative shadow-[0px_0px_20px_0px_rgba(211,47,47,0.3)] shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[12px] relative size-full">
          <Container27 />
          <Container28 />
        </div>
      </div>
    </div>
  );
}

function Nav() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Nav">
      <Link />
      <Link1 />
      <Link2 />
      <Link3 />
      <Link4 />
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[32px] items-start pb-[32px] pt-[96px] px-[24px] relative size-full">
        <Container14 />
        <Nav />
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#d32f2f] content-stretch flex items-center justify-center px-px py-[13px] relative shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#fff2f0] text-[12px] text-center tracking-[1.2px] uppercase whitespace-nowrap">
        <p className="leading-[16px]">DOWNLOAD EVIDENCE</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start p-[24px] relative size-full">
        <Button />
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="flex-[1_0_0] min-h-[90px] min-w-px relative w-full" data-name="Margin">
      <div className="flex flex-col justify-end min-h-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-end min-h-[inherit] pt-[1150px] relative size-full">
          <Container29 />
        </div>
      </div>
    </div>
  );
}

function AsideSideNavBar() {
  return (
    <div className="absolute bg-[#050505] content-stretch flex flex-col h-[1699px] items-start justify-between left-0 pr-px top-0 w-[256px]" data-name="Aside - SideNavBar">
      <div aria-hidden="true" className="absolute border-[rgba(211,47,47,0.15)] border-r border-solid inset-0 pointer-events-none" />
      <Container13 />
      <Margin3 />
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#d32f2f] text-[20px] tracking-[-0.4px] uppercase whitespace-nowrap">
          <p className="leading-[28px]">SONY_HACK.INTEL</p>
        </div>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Link">
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] tracking-[-0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">INTEL</p>
      </div>
    </div>
  );
}

function LinkMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[32px] relative shrink-0" data-name="Link:margin">
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] tracking-[-0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">BREACH</p>
      </div>
    </div>
  );
}

function LinkMargin1() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[32px] relative shrink-0" data-name="Link:margin">
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] tracking-[-0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">EXFIL</p>
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[6px] relative shrink-0" data-name="Link">
      <div aria-hidden="true" className="absolute border-[#d32f2f] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#d32f2f] text-[14px] tracking-[-0.7px] uppercase whitespace-nowrap">
        <p className="leading-[20px]">IMPACT</p>
      </div>
    </div>
  );
}

function LinkMargin2() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[32px] relative shrink-0" data-name="Link:margin">
      <Link6 />
    </div>
  );
}

function Nav1() {
  return (
    <div className="relative shrink-0" data-name="Nav">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center relative size-full">
        <Link5 />
        <LinkMargin />
        <LinkMargin1 />
        <LinkMargin2 />
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <div className="bg-[#d32f2f] shrink-0 size-[6px]" data-name="Background" />
        <div className="flex flex-col font-['Space_Grotesk:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#d32f2f] text-[12px] tracking-[-0.6px] uppercase whitespace-nowrap">
          <p className="leading-[16px]">{`SCENE 01 // THE BREACH`}</p>
        </div>
      </div>
    </div>
  );
}

function HeaderTopAppBar() {
  return (
    <div className="absolute backdrop-blur-[2px] bg-[rgba(5,5,5,0.9)] content-stretch flex items-center justify-between left-0 pb-[17px] pt-[16px] px-[24px] top-0 w-[1454px]" data-name="Header - TopAppBar">
      <div aria-hidden="true" className="absolute border-[rgba(211,47,47,0.2)] border-b border-solid inset-0 pointer-events-none" />
      <Container30 />
      <Nav1 />
      <Container31 />
    </div>
  );
}

function Container32() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(255,255,255,0.3)] tracking-[1px] uppercase whitespace-nowrap">
          <p className="leading-[15px]">{`CONFIDENTIAL // CLASSIFIED INTEL`}</p>
        </div>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(255,255,255,0.3)] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">TIMELINE</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-[rgba(255,255,255,0.3)] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">SOURCES</p>
      </div>
    </div>
  );
}

function Link9() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#d32f2f] text-[10px] tracking-[1px] uppercase whitespace-nowrap">
        <p className="leading-[15px]">RECOVERY</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[15px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[32px] items-start relative size-full">
        <Link7 />
        <Link8 />
        <Link9 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <div className="bg-[#ffb3ac] shrink-0 size-[4px]" data-name="Background" />
        <div className="flex flex-col font-['Liberation_Mono:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ffb3ac] text-[10px] whitespace-nowrap">
          <p className="leading-[15px]">SYSTEM_STABLE_V1.02</p>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute backdrop-blur-[6px] bg-[rgba(5,5,5,0.95)] bottom-[255.88px] content-stretch flex items-center justify-between left-0 pb-[12px] pl-[32px] pr-[32.02px] pt-[13px] w-[1454px]" data-name="Footer">
      <div aria-hidden="true" className="absolute border-[rgba(211,47,47,0.15)] border-solid border-t inset-0 pointer-events-none" />
      <Container32 />
      <Container33 />
      <Container34 />
    </div>
  );
}

function Svg() {
  return (
    <div className="relative shrink-0 size-[1454px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1454 1454">
        <g clipPath="url(#clip0_1_233)" id="SVG">
          <path d={svgPaths.p1e55ff40} fill="var(--fill-0, black)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_233">
            <rect fill="white" height="1454" width="1454" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Image1() {
  return (
    <div className="absolute content-stretch flex flex-col h-[1699px] items-start left-0 opacity-4 overflow-clip top-0 w-[1454px]" data-name="Image">
      <Svg />
    </div>
  );
}

export default function Slide9ConclusionUltraCinematicAnimated() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[256px] relative size-full" style={{ backgroundImage: "linear-gradient(90deg, rgb(5, 5, 5) 0%, rgb(5, 5, 5) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="Slide 9: Conclusion (Ultra Cinematic & Animated)">
      <Image />
      <MainContentCanvas />
      <AsideSideNavBar />
      <HeaderTopAppBar />
      <Footer />
      <div className="absolute bg-[rgba(211,47,47,0.1)] h-[2px] left-0 top-0 w-[1454px]" data-name="Horizontal Divider" />
      <div className="absolute h-[1699px] left-0 top-0 w-[1454px]" data-name="Gradient">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGradient} />
      </div>
      <Image1 />
    </div>
  );
}