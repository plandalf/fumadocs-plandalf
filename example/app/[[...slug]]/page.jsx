import {source} from '../../source'
import {DocsBody,DocsPage,DocsTitle} from 'fumadocs-ui/layouts/docs/page'
import defaults from 'fumadocs-ui/mdx'
import {notFound} from 'next/navigation'
import {BuyButton,InlineCheckout,DeadlineTimer} from '../../plandalf'
export function generateStaticParams(){return source.generateParams()}
export default async function Page({params}){
 const page=source.getPage((await params).slug)
 if(!page)notFound()
 const {body:MDX,toc}=await page.data.load()
 const bind=Component=>props=><Component {...props} sourceFile={page.path}/>
 return <DocsPage toc={toc}><DocsTitle>{page.data.title}</DocsTitle><DocsBody><MDX components={{...defaults,BuyButton:bind(BuyButton),InlineCheckout:bind(InlineCheckout),DeadlineTimer:bind(DeadlineTimer)}}/></DocsBody></DocsPage>
}
