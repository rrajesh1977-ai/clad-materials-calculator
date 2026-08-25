import type { ReactNode } from 'react';
export function Info({title,children}:{title:string;children:ReactNode}){return <details className="info"><summary aria-label={`Explain ${title}`}>ⓘ <span>{title}</span></summary><div>{children}</div></details>}
