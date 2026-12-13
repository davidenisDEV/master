"use client"
import {useEffect} from 'react'
import Image from 'next/image'
import {useTheme} from 'next-themes'
import {ArrowDown,ArrowUpRight,Plus,Sun,Moon,Download} from 'lucide-react'
import {useLanguage} from '@/components/contexts/LanguageContext'
import {ContactForm} from '@/components/sections/ContactForm'
import {FAQ} from '@/components/sections/FAQ'
import {siteConfig as site} from '@/config/site-config'
import {projects} from '@/config/projects'
import {supabase} from '@/lib/supabase'
import './portfolio.css'

export default function Home(){
 const {language,toggleLanguage}=useLanguage()
 const {theme,setTheme}=useTheme()
 const i=language==='PT'?0:1
 const tr=(pt:string,en:string)=>i?en:pt
 useEffect(()=>{document.documentElement.lang=i?'en':'pt-BR'},[i])
 return <main className="folio">
 <header className="wrap bar">
 <a href="#hero" className="brand">d<span>/</span>d</a>
 <nav><a href="#portfolio">{tr('Projetos','Work')}</a><a href="#services">{tr('Sobre','About')}</a><a href="#contact">{tr('Contato','Contact')}</a></nav>
 <div className="flex items-center gap-4"><button onClick={toggleLanguage} aria-label={tr('Mudar para inglês','Switch to Portuguese')}>{tr('EN','PT')}</button>
 <button aria-label={tr('Alternar tema','Toggle theme')} onClick={()=>setTheme(theme==='dark'?'light':'dark')}><Sun size={19} className="hidden dark:block"/><Moon size={19} className="dark:hidden"/></button>
 <a className="cv" download href={tr('/Curriculo.pdf','/CurriculoEN.pdf')}><Download size={15}/> CV</a></div></header>
 <section id="hero" className="wrap intro">
 <div><div className="eyebrow"><b/> Fortaleza, CE · {tr('Brasil','Brazil')}</div>
 <h1>David Denis<span>.</span></h1>
 <h2>{tr('Desenvolvedor Full Stack','Full Stack Developer')}<br/>{tr('& especialista em automação','& automation specialist')}</h2>
 <p>{tr('Desenvolvo APIs, integro sistemas e automatizo tarefas manuais. Meu trabalho começa na rotina de quem usa o software, da distribuição de demandas à organização de dados.','I build APIs, connect systems and automate manual tasks. I start with the day-to-day work of the people using the software, from assigning tasks to organizing data.')}</p>
 <div className="actions"><a className="cta" href="#portfolio">{tr('Ver projetos','Explore work')} <ArrowDown size={18}/></a><a href="#contact">{tr('Vamos conversar','Get in touch')} <ArrowUpRight size={17}/></a></div></div>
 <div className="portrait"><Image priority src="/denis3d.png" alt="" width={440} height={550}/></div>
 </section>
 <section className="wrap work" id="portfolio">
 <small>01 / {tr('Portfólio','Portfolio')}</small><h2>{tr('Projetos selecionados','Selected work')}</h2>
 {projects.map((p,index)=><details key={p.title[0]}>
 <summary><div className="symbol"><p.icon size={25}/></div><div><h3>{p.title[i]}</h3><p>{p.intro[i]}</p></div><code>{p.tech}</code><Plus className="plus"/></summary>
 <div className="more"><p>{p.detail[i]}</p>
 {p.url&&<Image src="/celedonio/celedonio.png" alt="Celedonio Advocacia" width={800} height={400}/>}
 <div className="actions">{p.repo&&<a href={site.social.github+'/'+p.repo}>GitHub ↗</a>}{p.url&&<a href={p.url}>{tr('Visitar site','Visit site')} ↗</a>}{!p.repo&&<a href={'mailto:'+site.business.email+'?subject='+encodeURIComponent(p.title[i])}>{tr('Conversar sobre o projeto','Discuss this project')} ↗</a>}</div></div>
 </details>)}</section>
 <section id="services" className="wrap about"><div><small>02 / {tr('Sobre mim','About me')}</small><h2>{tr('Como trabalho','How I work')}</h2></div>
 <div><p>{tr('No atendimento a estabelecimentos, vi equipes repetirem os mesmos passos para distribuir tarefas e cadastrar produtos. Foi daí que surgiu o Ghost. Hoje desenvolvo serviços de backend, extensões e integrações de dados.','While supporting businesses, I saw teams repeat the same steps to assign tasks and enter products. That is where Ghost began. Today I build backend services, extensions and data integrations.')}</p>
 <p>{tr('Uso Python, TypeScript e SQL. Meus estudos em engenharia de dados, inteligência artificial e segurança da informação orientam como avalio a qualidade dos dados, os limites da automação e as permissões de acesso.','I work with Python, TypeScript and SQL. My studies in data engineering, AI and information security shape how I assess data quality, automation limits and access permissions.')}</p>
 <div className="actions"><a href={site.social.github}>GitHub ↗</a><a href={site.social.linkedin}>LinkedIn ↗</a></div></div></section>
 <section id="contact" className="wrap contact"><small>03 / {tr('Contato','Contact')}</small><h2>{tr('Projetos e oportunidades','Projects and opportunities')}</h2>
 <div className="actions"><a href={'mailto:'+site.business.email}>{site.business.email} ↗</a><a href={site.business.bookingLink}>WhatsApp ↗</a>{supabase&&<a href="#brief">{tr('Pedir orçamento','Request a quote')} ↓</a>}</div></section>
 {supabase&&<ContactForm/>}<FAQ/>
 <footer className="wrap bar">© David Denis <a href="#hero">{tr('Voltar ao topo','Back to top')} ↑</a></footer>
 </main>
}
