// Temporary augmentation to satisfy className prop inference issues for motion components
import 'framer-motion'
import { HTMLAttributes } from 'react'
declare module 'framer-motion' {
  interface HTMLMotionProps<T> extends HTMLAttributes<T> {}
}