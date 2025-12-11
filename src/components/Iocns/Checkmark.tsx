import React from 'react'

interface IconProps extends React.SVGProps<SVGSVGElement> {}

export default function Checkmark(props: IconProps) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M14.25 5.39062L7.03125 12.6094L3.75 9.32812" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
