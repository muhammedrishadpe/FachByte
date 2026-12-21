// Zeigt HTML aus den eigenen Lerninhalten an (z. B. <b>, Tabellen).
// Sicher, weil der Inhalt fest in der App steht und nie aus Eingaben stammt (siehe content.test.ts).
import type { ElementType } from 'react';

interface Props {
  html: string;
  as?: ElementType;
  className?: string;
}

export function Html({ html, as: Tag = 'span', className }: Props) {
  return <Tag className={className} data-html="" dangerouslySetInnerHTML={{ __html: html }} />;
}
