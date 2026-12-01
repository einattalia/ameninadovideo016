'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {motion,useReducedMotion} from 'framer-motion';
import {Menu,Play} from 'lucide-react';
import {usePortfolio} from '@/components/portfolio-context';
import {VideoPlayer,VideoPreview} from '@/components/video-player';

export function Header(){const {settings}=usePortfolio();const instagram=settings.instagram;const [open,setOpen]=useState(false);return <header><Link href="/" className="brand" aria-label="AMDV-016 — A Menina do Vídeo"><img className="brand-logo" src="/images/amdv-016-claro.png" alt="" /><small>A MENINA DO VÍDEO</small></Link><nav aria-label="Navegação principal" className={open?'nav open':'nav'}>{[{label:settings.menuWorks,id:'trabalhos'},{label:settings.menuSocial,id:'gestao-redes'},{label:settings.menuAbout,id:'sobre'},{label:settings.menuContact,id:'contato'}].map(x=><a key={x.id} href={'/#'+x.id} onClick={()=>setOpen(false)}>{x.label}</a>)}</nav><div className="header-social"><a className="instagram-link" href={instagram} target="_blank" rel="noreferrer">{settings.instagramLabel}</a>{settings.whatsapp&&<a className="whatsapp-link" href={"https://wa.me/"+settings.whatsapp} target="_blank" rel="noreferrer">WHATSAPP</a>}</div><button className="menu" aria-label="Abrir navegação" aria-expanded={open} onClick={()=>setOpen(!open)}><Menu/></button></header>}

export function Cursor(){const ref=useRef<HTMLDivElement>(null);useEffect(()=>{const move=(e:MouseEvent)=>{if(!ref.current)return;ref.current.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;const el=(e.target as HTMLElement).closest('[data-cursor]');ref.current.dataset.visible=el?'true':'false';ref.current.innerText=el?.getAttribute('data-cursor')||''};window.addEventListener('mousemove',move,{passive:true});return()=>window.removeEventListener('mousemove',move)},[]);return <div ref={ref} className="cursor" aria-hidden="true"/>}

export function Hero(){const {settings}=usePortfolio();const reduced=useReducedMotion();return <section className="hero"><div className="hero-image"><img src={settings.heroImage||'/images/live.webp'} alt={settings.heroAlt} fetchPriority="high"/></div><div className="hero-top mono"><span>DIREÇÃO CRIATIVA & AUDIOVISUAL</span><span>{settings.location}</span></div><p className="hero-mobile-slogan">Um olhar. Muitas histórias.</p><motion.div className="hero-title" initial={reduced?false:{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:1}}><div className="hero-label mono"><span className="orange">UM OLHAR.<br/>MUITAS HISTÓRIAS.</span><span>EST. 016</span></div><motion.h1 className="hero-logo-heading" aria-label="AMDV-016" initial={reduced?false:{opacity:0,scale:.94,y:20,filter:"blur(8px)"}} animate={{opacity:1,scale:1,y:0,filter:"blur(0px)"}} transition={{duration:1.35,delay:.18,ease:[.22,1,.36,1]}}><img src="/images/amdv-016-claro.png" alt="AMDV-016" fetchPriority="high" /></motion.h1><div className="hero-bottom"><p className="hero-quote" style={{whiteSpace:"nowrap",width:"100%",maxWidth:"100%",fontSize:"clamp(10px,2vw,29px)",letterSpacing:"-0.02em"}}>{settings.heroQuote.replace(/\n/g, " ")}</p></div></motion.div><div className="hero-foot mono"><a href="#trabalhos">EXPLORE AS SESSÕES <span className="scroll-line"/></a><span>A MENINA DO VÍDEO 016</span><span>01 / 03</span></div></section>}

export function Works(){
 const {projects}=usePortfolio();
 return <section id="trabalhos" className="section cinematic-portfolio">
  <div className="section-meta mono"><span><i>02</i> / FILMES EM CENA</span><span>{String(projects.length).padStart(2,'0')} TRABALHOS</span></div>
  <div className="heading-row cinematic-heading"><div><p className="mono orange">SELEÇÃO AMDV-016</p><h2>HISTÓRIAS<br/>EM MOVIMENTO<span className="orange">.</span></h2></div></div>
  {projects.length?<div className="portfolio-folds">
   {projects.map((project,index)=>{
    const videos=[project.video,...project.videos].filter(Boolean);
    const previewVideo=videos.find(video=>project.featuredVideos.includes(video))||videos[0];
    return <Link key={project.id} href={'/projetos/'+project.slug} className="portfolio-fold-card">
     <div className="portfolio-fold-media">{previewVideo?<VideoPreview src={previewVideo} title={'Prévia de '+project.name}/>:<div className="portfolio-fold-empty"><span className="mono">VÍDEO EM CURADORIA</span></div>}<span className="portfolio-fold-index mono">{project.demo?'ESTUDO VISUAL':project.year}</span></div>
     <div className="portfolio-fold-copy"><div><span className="mono orange">{String(videos.length).padStart(2,'0')} {videos.length===1?'VÍDEO':'VÍDEOS'}</span><h3>{project.name}</h3></div><span className="mono">VER TRABALHO</span></div>
    </Link>;
   })}
  </div>:<p className="portfolio-category-empty">Ainda não há trabalhos visíveis.</p>}
 </section>;
}

export function About(){const {settings}=usePortfolio();const lines=settings.aboutTitle.split('\n');return <section id="sobre" className="section about"><div className="section-meta mono"><span><i>04</i> / POR TRÁS DA CÂMERA</span><span>A MENINA DO VÍDEO 016</span></div><div className="about-layout"><div className="about-image"><img loading="lazy" src={settings.aboutImage||settings.heroImage} alt={settings.aboutAlt}/><span className="mono">O OLHAR COMEÇA ANTES DA CÂMERA.</span></div><div className="about-copy"><p className="mono orange">SOBRE / AMDV-016</p><h2>{lines.map((line,i)=><span key={i}>{i===lines.length-1?<em>{line}</em>:line}{i<lines.length-1&&<br/>}</span>)}</h2>{settings.aboutText.split(/\n\s*\n/).map((text,i)=><p className="preline" key={i}>{text}</p>)}<span className="mono">DIREÇÃO · CAPTAÇÃO · EDIÇÃO</span></div></div><blockquote className="preline">{settings.positioning.split(/(REC)/).map((part,i)=>part==='REC'?<span className="orange" key={i}>REC</span>:part)}</blockquote></section>}
export function Instagram(){const {settings}=usePortfolio();return <section className="section social"><div className="section-meta mono"><span><i>05</i> / FORA DO ENQUADRAMENTO</span><a href={settings.instagram} target="_blank" rel="noreferrer">{settings.instagramLabel}</a></div><h2>CONTINUAMOS<br/>POR AQUI<span className="orange">.</span></h2><div className="social-follow"><p className="mono">ACOMPANHE OS CONTEÚDOS NO INSTAGRAM</p><a className="social-follow-link mono" href={settings.instagram} target="_blank" rel="noreferrer">{settings.instagramLabel}</a></div></section>}
function QuoteForm({whatsapp, email}: {whatsapp: string; email: string}) {
  const channel = whatsapp ? 'WhatsApp' : 'e-mail';
  return <form id="orcamento" className="my-10 grid max-w-2xl gap-5 text-left" onSubmit={event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      'Olá! Gostaria de pedir um orçamento.',
      'Nome: ' + data.get('nome'),
      'Serviço: ' + data.get('servico'),
      data.get('local') && 'Cidade e data: ' + data.get('local'),
      'Sobre o projeto: ' + data.get('projeto')
    ].filter(Boolean).join('\n');
    window.location.href = whatsapp
      ? 'https://wa.me/' + whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(message)
      : 'mailto:' + email + '?subject=Pedido%20de%20orçamento&body=' + encodeURIComponent(message);
  }}>
    <h3 className="text-2xl font-bold">Peça seu orçamento</h3>
    <label>Seu nome<input name="nome" autoComplete="name" required maxLength={100} className={quoteField}/></label>
    <label>Que serviço você procura?<select name="servico" required defaultValue="" className={quoteField}>
      <option value="" disabled>Selecione um serviço</option>
      {['Cobertura de evento', 'Vídeo para marca ou empresa', 'Conteúdo para redes sociais', 'Gestão de redes sociais', 'Outro projeto'].map(service => <option key={service}>{service}</option>)}
    </select></label>
    <label>Cidade e data prevista (opcional)<input name="local" maxLength={140} className={quoteField}/></label>
    <label>Conte um pouco sobre o projeto<textarea name="projeto" required maxLength={1200} rows={3} className={quoteField}/></label>
    <small>Você poderá revisar a mensagem no {channel} antes de enviar.</small>
    <button type="submit" className="contact-button justify-self-start">Continuar no {channel}</button>
  </form>;
}
const quoteField = 'mt-1 block w-full rounded border border-current bg-white p-3 text-base text-black';

export function Contact(){const {settings}=usePortfolio();const primary=settings.whatsapp?'https://wa.me/'+settings.whatsapp:settings.email?'mailto:'+settings.email:settings.instagram;const lines=settings.contactTitle.split('\n');return <section id="contato" className="section contact"><div className="section-meta mono"><span><i>06</i> / A PRÓXIMA HISTÓRIA</span><span>COMEÇA COM UMA CONVERSA</span></div><h2>{lines.map((line,i)=><span key={i} className="contact-line">{i===lines.length-1?<em>{line}</em>:line}{i<lines.length-1&&<br/>}</span>)}<span className="orange">*</span></h2><div className="contact-bottom"><p className="preline">{settings.contactText}</p>{settings.whatsapp||settings.email?<a className="contact-button" href="#orcamento">PEDIR ORÇAMENTO</a>:primary&&<a className="contact-button" href={primary} target="_blank" rel="noreferrer">VAMOS CONVERSAR</a>}</div>{(settings.whatsapp||settings.email)&&<QuoteForm whatsapp={settings.whatsapp || ''} email={settings.email || ''} />}<div className="contact-links mono">{settings.instagram&&<a href={settings.instagram} target="_blank" rel="noreferrer">INSTAGRAM</a>}{settings.whatsapp&&<a href={'https://wa.me/'+settings.whatsapp} target="_blank" rel="noreferrer">WHATSAPP</a>}{settings.email&&<a href={'mailto:'+settings.email}>E-MAIL</a>}</div></section>}
export function Footer(){const {settings}=usePortfolio();return <footer><Link href="/" className="brand footer-brand" aria-label="AMDV-016 — A Menina do Vídeo"><img className="brand-logo" src="/images/amdv-016-claro.png" alt="" /><small>A MENINA DO VÍDEO</small></Link><span className="mono">A MENINA DO VÍDEO 016<br/>{settings.location}</span><span className="mono">© 2026 AMDV-016</span><div className="footer-actions"><a href="#top" className="mono">VOLTAR AO TOPO ↑</a><a href="/admin" className="mono">ADMIN</a></div></footer>}
export function ProjectVideo({video,demo=false,autoplay=false}:{video:string;demo?:boolean;autoplay?:boolean}){return video?<VideoPlayer src={video} autoplay={autoplay}/>:<div className="project-pending project-video-placeholder"><div><Play/><p className="mono">{demo?'VÍDEO EM CURADORIA':'VÍDEO AINDA NÃO ADICIONADO'}</p><p>{demo?'O filme deste estudo será incluído aqui.':'Este projeto ainda não tem um vídeo principal.'}</p></div></div>}

