import {ImageResponse} from "next/og";

export const runtime = "edge";
export const alt = "Babalola Emmanuel — Computer Engineer & Software Builder";
export const size = {width:1200,height:630};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"76px",background:"#f5f5f0",color:"#20231f",fontFamily:"Arial, sans-serif"}}>
      <div style={{display:"flex",alignItems:"center",fontSize:34,fontWeight:700,letterSpacing:"-2px"}}>BE<span style={{color:"#4d8060"}}>.</span></div>
      <div style={{display:"flex",flexDirection:"column",gap:22}}>
        <div style={{fontSize:25,color:"#687168",letterSpacing:"5px",textTransform:"uppercase"}}>Computer Engineer · Software Builder</div>
        <div style={{fontSize:88,fontWeight:700,letterSpacing:"-5px",lineHeight:1.04}}>Babalola Emmanuel</div>
        <div style={{fontSize:30,color:"#687168"}}>Building across hardware, software and practical technology.</div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:22,color:"#687168"}}><span>Personal website</span><span>babalola-emmanuel-sheddykid.vercel.app</span></div>
    </div>,
    {...size}
  );
}
