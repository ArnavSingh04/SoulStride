package app.soulstride.live

import android.content.Context
import java.io.InputStream
import java.nio.ByteBuffer
import java.nio.ByteOrder

// Lab APK only. Emulates the same 100 ms blocks as AudioRecord without opening
// a microphone. An attributed, hashed CC BY-SA evaluation clip stays outside Git.
internal class Input(private val context: Context) : AutoCloseable {
  companion object { const val simulated = true }
  private var stream: InputStream? = null
  fun begin() { stream = context.assets.open("evaluation.pcm") }
  fun read(out: ShortArray): Int {
    val buffer = ByteArray(out.size * 2)
    val n = stream?.read(buffer) ?: return -1
    if (n <= 0) return -1
    ByteBuffer.wrap(buffer).order(ByteOrder.LITTLE_ENDIAN).asShortBuffer().get(out, 0, n / 2)
    Thread.sleep(n / 32L)
    return n / 2
  }
  override fun close() { stream?.close(); stream = null }
}
