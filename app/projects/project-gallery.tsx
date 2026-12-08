"use client";

import {useEffect,useState} from "react";
import {ChevronLeft,ChevronRight,X,Maximize2} from "lucide-react";

type GalleryImage={src:string;alt:string;caption:string};

export default function ProjectGallery({images}:{images:GalleryImage[]}){
  const [active,setActive]=useState<number|null>(null);
  const close=()=>setActive(null);
  const previous=()=>setActive(current=>current===null?null:(current-1+images.length)%images.length);
  const next=()=>setActive(current=>current===null?null:(current+1)%images.length);

  useEffect(()=>{
    if(active===null)return;
    const onKeyDown=(event:KeyboardEvent)=>{
      if(event.key==="Escape")close();
      if(event.key==="ArrowLeft")previous();
      if(event.key==="ArrowRight")next();
    };
    document.addEventListener("keydown",onKeyDown);
    document.body.style.overflow="hidden";
    return ()=>{
      document.removeEventListener("keydown",onKeyDown);
      document.body.style.overflow="";
    };
  },[active]);

  return <>
    <div className="project-image-gallery">
      {images.map((image,index)=><figure className="project-image" key={image.src}>
        <button className="project-image-open" type="button" onClick={()=>setActive(index)} aria-label={`View ${image.caption} full screen`}>
          <img src={image.src} alt={image.alt} loading="lazy"/>
          <span className="project-image-expand"><Maximize2 size={15}/> View full screen</span>
        </button>
        <figcaption>{image.caption}</figcaption>
      </figure>)}
    </div>
    {active!==null&&<div className="project-lightbox" role="dialog" aria-modal="true" aria-label="Full-screen project image viewer" onClick={close}>
      <button className="project-lightbox-close" type="button" onClick={close} aria-label="Close full-screen image"><X size={24}/></button>
      {images.length>1&&<button className="project-lightbox-nav project-lightbox-prev" type="button" onClick={event=>{event.stopPropagation();previous()}} aria-label="Previous image"><ChevronLeft size={30}/></button>}
      <figure className="project-lightbox-figure" onClick={event=>event.stopPropagation()}>
        <img src={images[active].src} alt={images[active].alt}/>
        <figcaption>{images[active].caption} <span>{active+1} / {images.length}</span></figcaption>
      </figure>
      {images.length>1&&<button className="project-lightbox-nav project-lightbox-next" type="button" onClick={event=>{event.stopPropagation();next()}} aria-label="Next image"><ChevronRight size={30}/></button>}
    </div>}
  </>;
}
