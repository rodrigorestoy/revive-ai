import { NextRequest, NextResponse } from 'next/server'
import Replicate from 'replicate'

export const maxDuration = 60

export async function POST(req: NextRequest) {
  const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN || '' })

  try {
    const { imageUrl } = await req.json()

    if (!imageUrl || typeof imageUrl !== 'string' || !imageUrl.startsWith('http')) {
      return NextResponse.json({ error: 'URL da imagem inválida.' }, { status: 400 })
    }

    const startTime = Date.now()
    console.log('[process] Input:', imageUrl)

    // ─── Colorização com DeOldify ──────────────────────────────────────────
    // Modelo mais barato do Replicate (~$0.003/imagem)
    // render_factor 45 = cores mais vibrantes e saturadas
    console.log('[process] Colorizing with DeOldify...')
    const colorOut = await replicate.run(
      'arielreplicate/deoldify_image:0da600fab0c45a66211339f1c16b71345d22f26ef5fea3dca1bb90bb5711e950',
      { input: { image: imageUrl, render_factor: 45 } }
    )
    const colorizedUrl = String(colorOut)
    console.log('[process] Colorized:', colorizedUrl)

    // ─── Enhancement via Cloudinary Fetch (GRÁTIS) ────────────────────────
    // Cloudinary pode transformar qualquer URL remota sem custo extra
    // e_improve   → ajuste automático de brilho/contraste/cor
    // e_sharpen   → nitidez (fotos antigas ficam com aspecto de foto moderna)
    // e_vibrance  → cores mais vivas e naturais
    // e_saturation → satura levemente as cores
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dkefyxa6g'
    const fx = 'e_improve:outdoor:70,e_sharpen:200,e_vibrance:60,e_saturation:20'
    const restoredUrl = `https://res.cloudinary.com/${cloudName}/image/fetch/${fx}/${encodeURIComponent(colorizedUrl)}`

    const processingTime = Math.round((Date.now() - startTime) / 1000)
    console.log('[process] Done in', processingTime, 's →', restoredUrl)

    return NextResponse.json({ restoredUrl, originalUrl: imageUrl, processingTime })
  } catch (error) {
    const err = error as Error
    console.error('[process] Error:', err.message)
    const is402 = err.message?.includes('402') || err.message?.includes('Insufficient credit')
    return NextResponse.json(
      {
        error: is402
          ? 'Crédito insuficiente no Replicate. Acesse replicate.com/account/billing.'
          : err.message || 'Erro ao processar a foto.',
      },
      { status: 500 }
    )
  }
}
