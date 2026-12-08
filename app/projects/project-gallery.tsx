"use client";

import {useEffect,useState} from "react";
import {createPortal} from "react-dom";
import Image from "next/image";
import {ChevronLeft,ChevronRight,X,Maximize2} from "lucide-react";

type GalleryImage={src:string;alt:string;caption:string};

export default function ProjectGallery({images}:{images:GalleryImage[]}){
  const [active,setActive]=useState<number|null>(null);
  const [mounted,setMounted]=useState(false);

  useEffect(()=>setMounted(true),[]);

  useEffect(()=>{
    if(active===null)return;
    const previousOverflow=document.body.style.overflow;
    const onKeyDown=(event:KeyboardEvent)=>{
      if(event.key==="Escape")setActive(null);
      if(event.key==="ArrowLeft")setActive(current=>current===null?null:(current-1+images.length)%images.length);
      if(event.key==="ArrowRight")setActive(current=>current===null?null:(current+1)%images.length);
    };
    document.addEventListener("keydown",onKeyDown);
    document.body.style.overflow="hidden";
    return ()=>{
      document.removeEventListener("keydown",onKeyDown);
      document.body.style.overflow=previousOverflow;
    };
  },[active,images.length]);

  const previous=()=>setActive(current=>current===null?null:(current-1+images.length)%images.length);
  const next=()=>setActive(current=>current===null?null:(current+1)%images.length);

  return <>
    <div className="project-image-gallery">
      {images.map((image,index)=><figure className="project-image" key={image.src}>
        <button className="project-image-open" type="button" onClick={()=>setActive(index)} aria-label={`View ${image.caption} full screen`}>
          <span className="project-image-media"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 85vw, (min-width: 1000px) 420px, 380px" /></span>
          <span className="project-image-expand"><Maximize2 size={15}/> View full screen</span>
        </button>
        <figcaption>{image.caption}</figcaption>
      </figure>)}
    </div>
    {mounted&&active!==null&&createPortal(
      <div className="project-lightbox" role="dialog" aria-modal="true" aria-label="Full-screen project image viewer" onClick={()=>setActive(null)}>
        <button className="project-lightbox-close" type="button" onClick={()=>setActive(null)} aria-label="Close full-screen image"><X size={24}/></button>
        {images.length>1&&<button className="project-lightbox-nav project-lightbox-prev" type="button" onClick={event=>{event.stopPropagation();previous()}} aria-label="Previous image"><ChevronLeft size={30}/></button>}
        <figure className="project-lightbox-figure" onClick={event=>event.stopPropagation()}>
          <Image className="project-lightbox-image" src={images[active].src} alt={images[active].alt} width={1600} height={1000} sizes="(max-width: 900px) 100vw, 90vw" priority/>
          <figcaption>{images[active].caption} <span>{active+1} / {images.length}</span></figcaption>
        </figure>
        {images.length>1&&<button className="project-lightbox-nav project-lightbox-next" type="button" onClick={event=>{event.stopPropagation();next()}} aria-label="Next image"><ChevronRight size={30}/></button>}
      </div>,
      document.body
    )}
  </>;
}
