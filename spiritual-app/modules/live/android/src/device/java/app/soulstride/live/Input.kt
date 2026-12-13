package app.soulstride.live

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.media.AudioFormat
import android.media.AudioRecord
import android.media.MediaRecorder

// Android PCM capture only. This source set has no file input or network route.
internal class Input(private val context: Context) : AutoCloseable {
  companion object { const val simulated = false }
  @Volatile private var audio: AudioRecord? = null

  fun begin() {
    check(context.checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED)
    val bytes = AudioRecord.getMinBufferSize(16000, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT)
    check(bytes > 0)
    val record = AudioRecord(MediaRecorder.AudioSource.VOICE_RECOGNITION, 16000,
      AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, maxOf(16000, bytes * 2))
    audio = record
    check(record.state == AudioRecord.STATE_INITIALIZED)
    record.startRecording()
    check(record.recordingState == AudioRecord.RECORDSTATE_RECORDING)
  }

  fun read(out: ShortArray): Int {
    val record = checkNotNull(audio)
    if (record.recordingState != AudioRecord.RECORDSTATE_RECORDING) return -1
    return record.read(out, 0, out.size, AudioRecord.READ_BLOCKING)
  }

  @Synchronized override fun close() {
    val record = audio ?: return
    audio = null
    try { record.stop() } catch (_: IllegalStateException) {} finally { record.release() }
  }
}
