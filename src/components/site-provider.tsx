'use client';
import { createContext, useContext, useEffect, useState } from 'react';
type SiteContextType={lang:'en'|'ar'; setLang:(lang:'en'|'ar')=>void};
const SiteContext=createContext<SiteContextType>({lang:'en',setLang:()=>{}});
export function SiteProvider({children,initialLang='en'}:{children:React.ReactNode;initialLang?:'en'|'ar'}){const [lang,setLangState]=useState<'en'|'ar'>(initialLang); useEffect(()=>{const saved=localStorage.getItem('platinum-language') as 'en'|'ar'|null;if(saved){setLangState(saved);document.cookie=`platinum-language=${saved}; path=/; max-age=31536000; samesite=lax`}},[]);const setLang=(v:'en'|'ar')=>{setLangState(v);localStorage.setItem('platinum-language',v);document.cookie=`platinum-language=${v}; path=/; max-age=31536000; samesite=lax`}; useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr'},[lang]);return <SiteContext.Provider value={{lang,setLang}}>{children}</SiteContext.Provider>}
export const useSite=()=>useContext(SiteContext);
