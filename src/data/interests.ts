import type { InterestCategory } from './types'

export const interests: {
  title: InterestCategory
  description: string
  topics: string[]
}[] = [
  {
    title: 'Embedded/IoT',
    description:
      'Embedded hardware, firmware, microcontrollers, connected devices, sensors, communication protocols, and intelligent systems.',
    topics: ['Microcontrollers', 'Firmware', 'Sensors', 'Connected devices'],
  },
  {
    title: 'Audio',
    description:
      'Audio electronics, signal conditioning, analog circuits, sound-related engineering, and cochlear-device research.',
    topics: ['Analog circuits', 'Signal conditioning', 'Cochlear-device research'],
  },
  {
    title: 'Miscellaneous',
    description:
      'Robotics, electronics experimentation, prototyping, VLSI, research, and other engineering interests.',
    topics: ['Robotics', 'VLSI', 'Prototyping', 'Research'],
  },
]
