import { ReactNode, ComponentPropsWithoutRef } from 'react'

interface CardProps extends ComponentPropsWithoutRef<'div'> {
  hover?: boolean
}

interface CardHeaderProps {
  children: ReactNode
  className?: string
}

interface CardBodyProps {
  children: ReactNode
  className?: string
}

interface CardFooterProps {
  children: ReactNode
  className?: string
}

export const Card = ({ children, className = '', hover = false, ...rest }: CardProps) => {
  const baseClasses = 'bg-white rounded-lg shadow-md overflow-hidden'
  const hoverClasses = hover ? 'hover:shadow-lg transition-shadow duration-200' : ''
  const classes = `${baseClasses} ${hoverClasses} ${className}`

  return (
    <div {...rest} className={classes}>
      {children}
    </div>
  )
}

export const CardHeader = ({ children, className = '' }: CardHeaderProps) => {
  return (
    <div className={`px-6 py-4 border-b border-gray-200 ${className}`}>
      {children}
    </div>
  )
}

export const CardBody = ({ children, className = '' }: CardBodyProps) => {
  return (
    <div className={`px-6 py-4 ${className}`}>
      {children}
    </div>
  )
}

export const CardFooter = ({ children, className = '' }: CardFooterProps) => {
  return (
    <div className={`px-6 py-4 bg-gray-50 border-t border-gray-200 ${className}`}>
      {children}
    </div>
  )
}