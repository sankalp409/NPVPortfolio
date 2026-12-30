import { useEffect, useRef, useState } from 'react'
import { Pause, Play, SkipForward } from 'lucide-react'

interface Track {
  title: string
  bpm: number
  melody: (number | null)[]
  bass: number[]
  voice: OscillatorType
}

const tracks: Track[] = [
  {
    title: 'Circuit Bloom',
    bpm: 96,
    melody: [69, null, 72, 76, 79, null, 76, 72, 74, null, 72, 69, 67, null, 69, 72],
    bass: [45, 41, 43, 40],
    voice: 'triangle',
  },
  {
    title: 'Night Current',
    bpm: 88,
    melody: [64, null, 67, 71, null, 74, 71, 67, 62, null, 66, 69, 74, null, 69, 66],
    bass: [40, 43, 38, 45],
    voice: 'sine',
  },
]

function playTone(context: AudioContext, output: GainNode, frequency: number, at: number, duration: number, voice: OscillatorType, volume: number) {
  const oscillator = context.createOscillator()
  const envelope = context.createGain()
  oscillator.type = voice
  oscillator.frequency.setValueAtTime(frequency, at)
  envelope.gain.setValueAtTime(0.0001, at)
  envelope.gain.linearRampToValueAtTime(volume, at + 0.02)
  envelope.gain.exponentialRampToValueAtTime(0.0001, at + duration)
  oscillator.connect(envelope)
  envelope.connect(output)
  oscillator.start(at)
  oscillator.stop(at + duration + 0.03)
}

function noteFrequency(note: number) {
  return 440 * 2 ** ((note - 69) / 12)
}

export function ListenPlayer() {
  const [isOpen, setIsOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [trackIndex, setTrackIndex] = useState(0)
  const [levels, setLevels] = useState<number[]>(Array(16).fill(0.12))
  const [error, setError] = useState('')
  const contextRef = useRef<AudioContext | null>(null)
  const outputRef = useRef<GainNode | null>(null)
  const analyserRef = useRef<AnalyserNode | null>(null)
  const timerRef = useRef<number | null>(null)
  const stepRef = useRef(0)
  const nextAtRef = useRef(0)
  const currentTrackRef = useRef(0)

  const startPlayback = async (selectedTrack: number, restart: boolean) => {
    try {
      let context = contextRef.current
      if (!context) {
        if (!window.AudioContext) {
          setError('Audio playback is not supported in this browser.')
          return
        }
        context = new AudioContext()
        const output = context.createGain()
        const analyser = context.createAnalyser()
        output.gain.value = 0.2
        analyser.fftSize = 256
        output.connect(analyser)
        analyser.connect(context.destination)
        contextRef.current = context
        outputRef.current = output
        analyserRef.current = analyser
      }

      if (context.state !== 'running') await context.resume()
      currentTrackRef.current = selectedTrack
      setTrackIndex(selectedTrack)
      setError('')
      if (restart) {
        stepRef.current = 0
        nextAtRef.current = context.currentTime + 0.05
      }
      if (timerRef.current !== null) window.clearInterval(timerRef.current)

      const schedule = () => {
        const activeContext = contextRef.current
        const output = outputRef.current
        if (!activeContext || !output || activeContext.state !== 'running') return

        const track = tracks[currentTrackRef.current]
        while (nextAtRef.current < activeContext.currentTime + 0.12) {
          const step = stepRef.current % track.melody.length
          const at = nextAtRef.current
          const melodyNote = track.melody[step]
          if (melodyNote !== null) {
            playTone(activeContext, output, noteFrequency(melodyNote), at, 0.22, track.voice, 0.16)
          }
          if (step % 4 === 0) {
            const bassNote = track.bass[Math.floor(step / 4) % track.bass.length]
            playTone(activeContext, output, noteFrequency(bassNote), at, 0.36, 'sine', 0.13)
          }
          nextAtRef.current += 60 / track.bpm / 2
          stepRef.current += 1
        }
      }

      schedule()
      timerRef.current = window.setInterval(schedule, 25)
      setIsPlaying(true)
    } catch {
      setError('Audio could not be started. Please try again.')
      setIsPlaying(false)
    }
  }

  const togglePlayback = async () => {
    const context = contextRef.current
    if (isPlaying && context) {
      if (timerRef.current !== null) window.clearInterval(timerRef.current)
      timerRef.current = null
      await context.suspend()
      setIsPlaying(false)
      return
    }
    await startPlayback(trackIndex, !context)
  }

  const playNextTrack = () => {
    const nextTrack = (trackIndex + 1) % tracks.length
    currentTrackRef.current = nextTrack
    setTrackIndex(nextTrack)
    stepRef.current = 0
    if (contextRef.current) nextAtRef.current = contextRef.current.currentTime + 0.05
    if (isPlaying) void startPlayback(nextTrack, true)
  }

  useEffect(() => {
    if (!isPlaying || !analyserRef.current) {
      setLevels(Array(16).fill(0.12))
      return
    }
    const analyser = analyserRef.current
    const waveform = new Uint8Array(analyser.fftSize)
    let frame = 0
    let animationFrame = 0
    const updateLevels = () => {
      analyser.getByteTimeDomainData(waveform)
      if (frame % 3 === 0) {
        setLevels(Array.from({ length: 16 }, (_, index) => {
          const start = Math.floor(index * waveform.length / 16)
          const end = Math.floor((index + 1) * waveform.length / 16)
          let peak = 0
          for (let sample = start; sample < end; sample += 1) {
            peak = Math.max(peak, Math.abs(waveform[sample] - 128))
          }
          return Math.min(1, Math.max(0.12, peak / 8))
        }))
      }
      frame += 1
      animationFrame = window.requestAnimationFrame(updateLevels)
    }
    animationFrame = window.requestAnimationFrame(updateLevels)
    return () => window.cancelAnimationFrame(animationFrame)
  }, [isPlaying])

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current)
    void contextRef.current?.close()
  }, [])

  return (
    <div className="listen-player">
      <button
        className="listen-button"
        type="button"
        aria-expanded={isOpen}
        onClick={() => {
          if (window.matchMedia('(max-width: 680px)').matches) {
            setIsOpen(false)
            if (!isPlaying) void startPlayback(trackIndex, !contextRef.current)
            return
          }
          const opening = !isOpen
          setIsOpen(opening)
          if (opening && !isPlaying) void startPlayback(trackIndex, !contextRef.current)
        }}
      >
        Listen to me
      </button>
      <button
        className="listen-mobile-control"
        type="button"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title={isPlaying ? 'Pause music' : 'Play music'}
        onClick={() => void togglePlayback()}
      >
        {isPlaying ? <Pause size={15} /> : <Play size={15} />}
      </button>
      {isOpen && (
        <div className="listen-panel" aria-label="Music player">
          <div className="listen-player-controls">
            <div className="listen-wave" role="img" aria-label={isPlaying ? 'Sound waves synced to the music' : 'Music paused'}>
              {levels.map((level, index) => <span key={index} style={{ height: `${Math.round(level * 100)}%` }} />)}
            </div>
            <button type="button" className="listen-control" onClick={playNextTrack} aria-label="Play next song" title="Next song">
              <SkipForward size={15} />
            </button>
            <button type="button" className="listen-control" onClick={() => void togglePlayback()} aria-label={isPlaying ? 'Pause music' : 'Play music'} title={isPlaying ? 'Pause' : 'Play'}>
              {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            </button>
          </div>
          {error && <span className="listen-error" role="status">{error}</span>}
        </div>
      )}
    </div>
  )
}
