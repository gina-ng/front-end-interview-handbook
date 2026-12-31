import MDXComponents from '@theme-original/MDXComponents';

const ThemeLink = MDXComponents.a;

function MDXLink(props) {
  // Docusaurus adds noreferrer to every link to another site, which hides that
  // the visit came from us. Only affiliate links keep it.
  const showsReferrer =
    /^https?:\/\//.test(props.href) && !/[?&]aff(track)?=/.test(props.href);
  return showsReferrer ? (
    <ThemeLink {...props} rel="noopener" />
  ) : (
    <ThemeLink {...props} />
  );
}

export default {
  ...MDXComponents,
  a: MDXLink,
  Link: MDXLink,
};
