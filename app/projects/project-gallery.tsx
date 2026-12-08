"use client";

import {useEffect,useRef,useState} from "react";
import {createPortal} from "react-dom";
import Image from "next/image";
import {ChevronLeft,ChevronRight,X,Maximize2} from "lucide-react";

type GalleryImage={src:string;alt:string;caption:string};

export default function ProjectGallery({images}:{images:GalleryImage[]}){
  const [active,setActive]=useState<number|null>(null);
  const [mounted,setMounted]=useState(false);
  const dialogRef=useRef<HTMLDivElement|null>(null);
  const closeButtonRef=useRef<HTMLButtonElement|null>(null);
  const triggerRef=useRef<HTMLButtonElement|null>(null);
  const isOpen=active!==null;

  useEffect(()=>setMounted(true),[]);

  useEffect(()=>{
    if(!isOpen)return;
    const previousOverflow=document.body.style.overflow;
    document.body.style.overflow="hidden";
    closeButtonRef.current?.focus();
    return ()=>{
      document.body.style.overflow=previousOverflow;
      triggerRef.current?.focus();
    };
  },[isOpen]);

  const previous=()=>setActive(current=>current===null?null:(current-1+images.length)%images.length);
  const next=()=>setActive(current=>current===null?null:(current+1)%images.length);

  const handleDialogKeyDown=(event:React.KeyboardEvent<HTMLDivElement>)=>{
    if(event.key==="Escape"){
      event.preventDefault();
      event.stopPropagation();
      setActive(null);
      return;
    }
    if(event.key==="ArrowLeft"){
      event.preventDefault();
      previous();
      return;
    }
    if(event.key==="ArrowRight"){
      event.preventDefault();
      next();
      return;
    }
    if(event.key!=="Tab")return;

    const focusable=dialogRef.current?.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if(!focusable?.length){
      event.preventDefault();
      dialogRef.current?.focus();
      return;
    }
    const first=focusable[0];
    const last=focusable[focusable.length-1];
    const focusIsOutside=!dialogRef.current?.contains(document.activeElement);
    if(event.shiftKey&&(document.activeElement===first||focusIsOutside)){
      event.preventDefault();
      last.focus();
    }else if(!event.shiftKey&&(document.activeElement===last||focusIsOutside)){
      event.preventDefault();
      first.focus();
    }
  };

  return <>
    <div className="project-image-gallery">
      {images.map((image,index)=><figure className="project-image" key={image.src}>
        <button className="project-image-open" type="button" onClick={event=>{triggerRef.current=event.currentTarget;setActive(index)}} aria-label={`View ${image.caption} full screen`}>
          <span className="project-image-media"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 85vw, (min-width: 1000px) 420px, 380px" /></span>
          <span className="project-image-expand"><Maximize2 size={15}/> View full screen</span>
        </button>
        <figcaption>{image.caption}</figcaption>
      </figure>)}
    </div>
    {mounted&&active!==null&&createPortal(
      <div ref={dialogRef} className="project-lightbox" role="dialog" aria-modal="true" aria-label={`Full-screen image viewer: ${images[active].caption}`} tabIndex={-1} onClick={()=>setActive(null)} onKeyDown={handleDialogKeyDown}>
        <button ref={closeButtonRef} className="project-lightbox-close" type="button" onClick={()=>setActive(null)} aria-label="Close full-screen image"><X size={24}/></button>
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
