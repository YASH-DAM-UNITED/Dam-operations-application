import './style.css';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'DAM Operations',description:'Frontline operations workspace',manifest:'/manifest.webmanifest'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
