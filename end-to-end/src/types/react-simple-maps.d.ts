// 扩展react-simple-maps类型定义
declare module 'react-simple-maps' {
  import { CSSProperties, ComponentType } from 'react'
  
  export interface MarkerProps {
    coordinates: [number, number]
    style?: CSSProperties
    onClick?: () => void
    onMouseEnter?: (event: any) => void
    onMouseLeave?: (event: any) => void
    children?: React.ReactNode
  }
  
  export interface GeographyProps {
    geography: any
    fill?: string
    stroke?: string
    strokeWidth?: number
    style?: {
      default?: CSSProperties
      hover?: CSSProperties
      pressed?: CSSProperties
    }
    onClick?: () => void
    onMouseEnter?: (event: any) => void
    onMouseLeave?: (event: any) => void
  }
  
  export interface GeographiesProps {
    geography?: string
    children: (props: { geographies: any[] }) => React.ReactNode
  }
  
  export interface ComposableMapProps {
    projection?: string
    projectionConfig?: any
    width?: number
    height?: number
    className?: string
    style?: CSSProperties
    children?: React.ReactNode
  }
  
  export interface ZoomableGroupProps {
    zoom?: number
    center?: [number, number]
    onMoveEnd?: (position: any) => void
    translateExtent?: number[][]
    children?: React.ReactNode
  }
  
  export interface LineProps {
    from: [number, number]
    to: [number, number]
    stroke?: string
    strokeWidth?: number
    strokeDasharray?: string
    strokeLinecap?: string
    opacity?: number
    onMouseEnter?: () => void
    onMouseLeave?: () => void
    onClick?: () => void
    style?: CSSProperties
  }
  
  export const ComposableMap: ComponentType<ComposableMapProps>
  export const Geographies: ComponentType<GeographiesProps>
  export const Geography: ComponentType<GeographyProps>
  export const Marker: ComponentType<MarkerProps>
  export const ZoomableGroup: ComponentType<ZoomableGroupProps>
  export const Line: ComponentType<LineProps>
}