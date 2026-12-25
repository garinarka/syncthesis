import React from 'react';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  title?: string;
}

function SvgBase({
  size = 16,
  title,
  children,
  className,
  ...rest
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      className={className}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export function BrandLogoMark({ size = 24, title, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      className={className}
    >
      {title ? <title>{title}</title> : null}
      <rect x="2.5" y="3.5" width="13" height="17" rx="2.5" fill="#2447D8" fillOpacity="0.12" stroke="#18181B" strokeWidth="1.8" />
      <path d="M6 8.5H12M6 12H10.5" stroke="#18181B" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="11.5" y="10.5" width="14" height="11" rx="2.5" fill="#FFFFFF" stroke="#2447D8" strokeWidth="1.9" />
      <path d="M15 14.5H22M15 17.8H19.2" stroke="#2447D8" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="22" cy="17.8" r="1.1" fill="#2447D8" />
    </svg>
  );
}

export function IconExport(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="4" y="14.5" width="16" height="5.5" rx="2" fill="currentColor" fillOpacity="0.12" stroke="none" />
      <path d="M12 4V14.5M12 14.5L8.2 10.7M12 14.5L15.8 10.7" />
      <path d="M4.5 15.5V18C4.5 19.1 5.4 20 6.5 20H17.5C18.6 20 19.5 19.1 19.5 18V15.5" />
    </SvgBase>
  );
}

export function IconNewDoc(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M6 3.5H14.5L18.5 7.5V19C18.5 19.8 17.8 20.5 17 20.5H7C6.2 20.5 5.5 19.8 5.5 19V5C5.5 4.2 6.2 3.5 7 3.5Z" fill="currentColor" fillOpacity="0.1" />
      <path d="M14 3.5V8H18.5" />
      <path d="M12 11.5V16.5M9.5 14H14.5" />
    </SvgBase>
  );
}

export function IconSync(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M19 8.5A7.2 7.2 0 0 0 6.8 6.4L5 8.2" />
      <path d="M5 4.8V8.2H8.4" />
      <path d="M5 15.5A7.2 7.2 0 0 0 17.2 17.6L19 15.8" />
      <path d="M19 19.2V15.8H15.6" />
    </SvgBase>
  );
}

export function IconPanel(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="14.5" y="4.5" width="5.5" height="15" rx="1.2" fill="currentColor" fillOpacity="0.14" stroke="none" />
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="M14.5 4.5V19.5" />
    </SvgBase>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M12 5.5V18.5M5.5 12H18.5" />
    </SvgBase>
  );
}

export function IconTrash(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M6.5 7.5H17.5L16.7 19C16.6 19.8 15.9 20.5 15.1 20.5H8.9C8.1 20.5 7.4 19.8 7.3 19L6.5 7.5Z" fill="currentColor" fillOpacity="0.1" />
      <path d="M4.5 7.5H19.5" />
      <path d="M9.5 7.5V5.2C9.5 4.5 10 4 10.7 4H13.3C14 4 14.5 4.5 14.5 5.2V7.5" />
      <path d="M10.2 11.5V16.5M13.8 11.5V16.5" />
    </SvgBase>
  );
}

export function IconUndo(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M8.5 7.5L4.5 11L8.5 14.5" />
      <path d="M5 11H14C17 11 19.2 13 19.2 15.6C19.2 17.8 17.5 19.2 15.2 19.2H12.5" />
    </SvgBase>
  );
}

export function IconClose(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" />
    </SvgBase>
  );
}

export function IconChevronLeft(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M14.5 6L8.5 12L14.5 18" />
    </SvgBase>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M9.5 6L15.5 12L9.5 18" />
    </SvgBase>
  );
}

export function IconCode(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M8.5 8L4.5 12L8.5 16" />
      <path d="M15.5 8L19.5 12L15.5 16" />
      <path d="M13.5 6L10.5 18" />
    </SvgBase>
  );
}

export function IconAlert(props: IconProps) {
  return (
    <SvgBase {...props}>
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.12" />
      <path d="M12 8.2V12.6" />
      <circle cx="12" cy="15.8" r="0.8" fill="currentColor" stroke="none" />
    </SvgBase>
  );
}

export function IconPolish(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M5 19L15.5 8.5" />
      <path d="M13 6.5L17.5 11" />
      <path d="M6.5 7.5H10M8.25 5.75V9.25" />
    </SvgBase>
  );
}

export function IconExpand(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M14.5 5H19V9.5M19 5L13.8 10.2" />
      <path d="M9.5 19H5V14.5M5 19L10.2 13.8" />
    </SvgBase>
  );
}

export function IconSlide(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="3.5" y="5" width="17" height="12" rx="2" fill="currentColor" fillOpacity="0.12" />
      <path d="M7.5 9.5H16.5M7.5 13H12.5" />
      <path d="M12 17V20M9 20H15" />
    </SvgBase>
  );
}

export function IconWord(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="5" y="3.5" width="14" height="17" rx="2" fill="currentColor" fillOpacity="0.1" />
      <path d="M8.5 8.5H15.5M8.5 12H15.5M8.5 15.5H12.5" />
    </SvgBase>
  );
}

export function IconPrint(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="7" y="13" width="10" height="7" rx="1.2" fill="currentColor" fillOpacity="0.12" />
      <path d="M7 9V4.5H17V9" />
      <path d="M7 16H5C4.2 16 3.5 15.3 3.5 14.5V10.5C3.5 9.7 4.2 9 5 9H19C19.8 9 20.5 9.7 20.5 10.5V14.5C20.5 15.3 19.8 16 19 16H17" />
    </SvgBase>
  );
}

export function IconLatex(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" fill="currentColor" fillOpacity="0.1" />
      <path d="M8.2 9H15.8M12 9V16" />
      <path d="M9.5 16H14.5" />
    </SvgBase>
  );
}

export function IconMarkdown(props: IconProps) {
  return (
    <SvgBase {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="currentColor" fillOpacity="0.1" />
      <path d="M6.8 14.8V9.2L9.4 12.2L12 9.2V14.8" />
      <path d="M16 9.5V14.5M14.2 12.8L16 14.6L17.8 12.8" />
    </SvgBase>
  );
}

export function IconScript(props: IconProps) {
  return (
    <SvgBase {...props}>
      <path d="M5.5 6.5C5.5 5.4 6.4 4.5 7.5 4.5H17.5C18.6 4.5 19.5 5.4 19.5 6.5V14.5C19.5 15.6 18.6 16.5 17.5 16.5H10.5L6.5 19.5V16.5H7.5C6.4 16.5 5.5 15.6 5.5 14.5V6.5Z" fill="currentColor" fillOpacity="0.1" />
      <path d="M9 9.5H16M9 12.8H13.5" />
    </SvgBase>
  );
}
