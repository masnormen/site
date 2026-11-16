import type React from 'react';

import innerText from 'react-innertext';

import { ImageZoom } from '@/components/ui/image-zoom';
import { normalizeTitle } from '@/utils/posts';

const Heading = ({ level, ...props }: React.PropsWithChildren<{ level: number }>) => {
  const Tag = `h${level}` as unknown as React.FC<React.JSX.IntrinsicElements['h1']>;
  return <Tag id={normalizeTitle(innerText(props.children ?? ''))} {...props} />;
};

export const MDXSubstitution: Record<string, React.FC> = {
  h1: (props) => <Heading level={1} {...props} />,
  h2: (props) => <Heading level={2} {...props} />,
  h3: (props) => <Heading level={3} {...props} />,
  h4: (props) => <Heading level={4} {...props} />,
  h5: (props) => <Heading level={5} {...props} />,
  h6: (props) => <Heading level={6} {...props} />,
  figure: (props: React.ComponentProps<'figure'>) =>
    props.className === 'mermaid-diagram' ? (
      <ImageZoom
        className="w-full"
        backdropClassName="markdown-body"
        a11yNameButtonZoom="Expand diagram"
        a11yNameButtonUnzoom="Close diagram"
        zoomMargin={24}
      >
        <figure {...props} />
      </ImageZoom>
    ) : (
      <figure {...props} />
    ),
};
