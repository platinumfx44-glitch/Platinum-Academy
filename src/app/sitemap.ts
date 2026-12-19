import type { MetadataRoute } from 'next';
import { educationCategories } from '@/lib/education-categories';
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL;if(!base)return [];return ['', '/academy','/gold','/videos','/signals','/bots','/tools','/blog','/glossary','/telegram','/exness',...educationCategories.map(category=>`/${category.slug}`)].map(route=>({url:`${base}${route}`,lastModified:new Date(),changeFrequency:'weekly',priority:route===''?1:0.7}))}
