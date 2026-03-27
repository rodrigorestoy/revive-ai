'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useDropzone } from 'react-dropzone'
import { Home, History, Settings, User, UploadCloud, X } from 'lucide-react'

const MAX_SIZE = 10 * 1024 * 1024

export default function UploadPage() {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const uploadFile = async (file: File) => {
    setError(null)

    // Client-side validation
    if (file.size > MAX_SIZE) {
      setError('Arquivo muito grande. Máximo 10MB.')
      return
    }
    if (!file.type.startsWith('image/')) {
      setError('Apenas fotos JPG, PNG ou HEIC são aceitas.')
      return
    }

    // Show local preview immediately
    const objectUrl = URL.createObjectURL(file)
    setPreview(objectUrl)
    setUploading(true)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Erro no upload.')
      }

      setUploadedUrl(data.originalUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro no upload. Tente novamente.')
      setPreview(null)
    } finally {
      setUploading(false)
    }
  }

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) uploadFile(acceptedFiles[0])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.heic', '.webp'] },
    maxFiles: 1,
    disabled: uploading,
  })

  const handleRestore = () => {
    if (uploadedUrl) {
      router.push(`/process?imageUrl=${encodeURIComponent(uploadedUrl)}`)
    }
  }

  const handleReset = () => {
    setPreview(null)
    setUploadedUrl(null)
    setError(null)
  }

  const useSample = () => {
    router.push('/result?sample=true')
  }

  return (
    <main className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#0F0A04' }}>
      <div className="w-full max-w-sm mx-auto min-h-screen flex flex-col" style={{ backgroundColor: '#0F0A04' }}>
        {/* Header */}
        <div className="p-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}>
            REVIVE AI
          </h1>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#2D1F0E', border: '1px solid rgba(201,169,110,0.2)' }}
          >
            <User size={18} color="#C9A96E" />
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col p-6 pt-4">

          {/* Error message */}
          {error && (
            <div
              className="flex items-center gap-3 px-4 py-3 rounded-[10px] mb-4"
              style={{ backgroundColor: 'rgba(201,169,110,0.1)', border: '1px solid rgba(201,169,110,0.3)' }}
            >
              <span className="text-[13px] flex-1" style={{ color: '#E8D5B0' }}>{error}</span>
              <button onClick={() => setError(null)}><X size={14} color="#C9A96E" /></button>
            </div>
          )}

          {/* Preview state: photo selected/uploading/uploaded */}
          {preview ? (
            <div className="flex flex-col gap-4">
              <div className="relative rounded-[16px] overflow-hidden" style={{ border: '1.5px solid rgba(201,169,110,0.4)' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="Sua foto" className="w-full object-cover" style={{ maxHeight: '360px' }} />
                <button
                  onClick={handleReset}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(15,10,4,0.8)', border: '1px solid rgba(201,169,110,0.3)' }}
                >
                  <X size={14} color="#C9A96E" />
                </button>
                {uploadedUrl && (
                  <div
                    className="absolute bottom-3 left-3 px-2 py-1 rounded-full text-[9px] uppercase tracking-widest"
                    style={{ fontFamily: 'DM Mono, monospace', backgroundColor: 'rgba(15,10,4,0.85)', color: '#C9A96E' }}
                  >
                    ✓ Foto enviada
                  </div>
                )}
              </div>

              {uploadedUrl ? (
                <button
                  onClick={handleRestore}
                  className="w-full h-14 rounded-[10px] font-medium text-[15px] transition-transform active:scale-[0.98]"
                  style={{ backgroundColor: '#C9A96E', color: '#1A1208', fontFamily: 'DM Sans, sans-serif', fontWeight: 500, boxShadow: '0 0 20px rgba(201,169,110,0.15)' }}
                >
                  Restaurar esta foto →
                </button>
              ) : (
                <div className="flex flex-col items-center gap-3 py-4">
                  <div className="w-32 h-0.5 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                    <div className="h-full w-8 animate-loading rounded-full" style={{ backgroundColor: '#C9A96E' }} />
                  </div>
                  <span className="text-[11px] uppercase tracking-widest" style={{ fontFamily: 'DM Mono, monospace', color: 'rgba(201,169,110,0.5)' }}>
                    Enviando...
                  </span>
                </div>
              )}

              <button
                onClick={handleReset}
                className="text-center text-[11px] uppercase tracking-widest"
                style={{ fontFamily: 'DM Mono, monospace', color: 'rgba(201,169,110,0.4)' }}
              >
                Escolher outra foto
              </button>
            </div>
          ) : (
            /* Upload Zone */
            <>
              <div
                {...getRootProps()}
                className="flex flex-col items-center justify-center p-8 text-center cursor-pointer transition-all"
                style={{
                  height: '360px',
                  border: `1.5px dashed rgba(201,169,110,${isDragActive ? '0.6' : '0.3'})`,
                  borderRadius: '16px',
                  backgroundColor: isDragActive ? 'rgba(201,169,110,0.05)' : '#1A1208',
                }}
              >
                <input {...getInputProps()} />
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ backgroundColor: 'rgba(201,169,110,0.1)' }}
                >
                  <UploadCloud size={28} color="#C9A96E" />
                </div>
                <h2 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Cormorant Garamond, serif', color: '#FAF5EC' }}>
                  {uploading ? 'Enviando...' : 'Upload da sua foto'}
                </h2>
                <p className="text-xs font-light leading-relaxed mb-8 px-6" style={{ color: 'rgba(232,213,176,0.4)' }}>
                  {isDragActive ? 'Solte aqui!' : 'JPG, PNG ou HEIC · Qualquer época, qualquer condição'}
                </p>
                {uploading ? (
                  <div className="w-32 h-0.5 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                    <div className="h-full w-8 animate-loading rounded-full" style={{ backgroundColor: '#C9A96E' }} />
                  </div>
                ) : (
                  <button
                    className="px-6 h-10 rounded-[8px] text-xs font-medium uppercase tracking-widest"
                    style={{ backgroundColor: '#C9A96E', color: '#1A1208' }}
                  >
                    Escolher da galeria
                  </button>
                )}
              </div>

              {!uploading && (
                <div className="mt-8 text-center">
                  <button
                    onClick={useSample}
                    className="underline underline-offset-4 uppercase"
                    style={{ color: '#C9A96E', fontFamily: 'DM Mono, monospace', fontSize: '10px', letterSpacing: '0.15em', textDecorationColor: '#C9A96E' }}
                  >
                    Testar com foto de exemplo
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Bottom Nav */}
        <div
          className="h-24 flex items-center px-12 justify-between"
          style={{ backgroundColor: '#1A1208', borderTop: '1px solid rgba(201,169,110,0.1)' }}
        >
          <div className="flex flex-col items-center gap-1">
            <Home size={22} color="#C9A96E" />
            <span style={{ color: '#C9A96E', fontFamily: 'DM Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Home</span>
          </div>
          <div className="flex flex-col items-center gap-1 opacity-40">
            <History size={22} color="rgba(232,213,176,0.4)" />
            <span style={{ color: 'rgba(232,213,176,0.4)', fontFamily: 'DM Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Histórico</span>
          </div>
          <div className="flex flex-col items-center gap-1 opacity-40">
            <Settings size={22} color="rgba(232,213,176,0.4)" />
            <span style={{ color: 'rgba(232,213,176,0.4)', fontFamily: 'DM Mono, monospace', fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Config</span>
          </div>
        </div>
      </div>
    </main>
  )
}
