package app.soulstride.live

import android.content.Context
import android.os.SystemClock
import java.io.InputStream
import java.nio.ByteBuffer
import java.nio.ByteOrder

// Lab APK only. Emulates the same 100 ms blocks as AudioRecord without opening
// a microphone. An attributed, hashed CC BY-SA evaluation clip stays outside Git.
internal class Input(private val context: Context) : AutoCloseable {
  companion object { const val simulated = true }
  private var deadline = 0L
  private val endOnce = context.assets.list("")?.contains("pause.once") == true
  @Volatile private var stream: InputStream? = null
  fun begin() {
    stream = context.assets.open("evaluation.pcm")
    deadline = SystemClock.elapsedRealtime()
  }
  private fun nextBlock(bytes: ByteArray): Int = synchronized(this) {
    val s = stream ?: return -1
    val count = s.read(bytes)
    if (count > 0) count else {
      // The continuity test ends with the same negative read that an
      // interrupted AudioRecord can produce. The soak fixture still loops.
      if (endOnce) return -1
      // Repeat the cleared clip to exercise the same one-hour stop as a device.
      s.close()
      val next = context.assets.open("evaluation.pcm")
      stream = next
      next.read(bytes)
    }
  }
  fun read(out: ShortArray): Int {
    val buffer = ByteArray(out.size * 2)
    val n = nextBlock(buffer)
    if (n <= 0) return -1
    ByteBuffer.wrap(buffer).order(ByteOrder.LITTLE_ENDIAN).asShortBuffer().get(out, 0, n / 2)
    deadline += n / 32L
    Thread.sleep(maxOf(0L, deadline - SystemClock.elapsedRealtime()))
    return n / 2
  }
  @Synchronized override fun close() { stream?.close(); stream = null }
}
