import './style.css'
import {RootProvider} from 'fumadocs-ui/provider/next'
import {DocsLayout} from 'fumadocs-ui/layouts/docs'
import {source} from '../source'
import {SiteScript} from '../plandalf'
export default function Layout({children}){
return <html lang="en" suppressHydrationWarning><body className="flex flex-col min-h-screen"><RootProvider search={{enabled:false}}><DocsLayout nav={{title:"Aperture School"}} tree={source.getPageTree()}>{children}</DocsLayout><SiteScript/></RootProvider></body></html>
}
