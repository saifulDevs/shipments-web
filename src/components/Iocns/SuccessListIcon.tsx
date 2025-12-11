import React from 'react'

interface IconProps extends React.SVGProps<SVGSVGElement> {}

export default function SuccessListIcon(props: IconProps) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M4.16895 12.057L5.9299 13.6742L9.28927 8.99158" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12.178 9.4818H14.7602M11.9062 9.4818H14.4884M3.24023 5.38873H14.7599M10.1117 13.7129H14.76" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
