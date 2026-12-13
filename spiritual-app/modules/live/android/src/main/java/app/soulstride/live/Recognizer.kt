package app.soulstride.live

import ai.onnxruntime.OnnxTensor
import ai.onnxruntime.OrtEnvironment
import ai.onnxruntime.OrtSession
import org.json.JSONArray
import java.io.File
import java.nio.FloatBuffer
import java.nio.LongBuffer

// The recognizer does not generate display text. Its ephemeral acoustic cue
// is input to the same deterministic occurrence matcher used in the lab.
internal class Recognizer(dir: File) : AutoCloseable {
  private val vocab = JSONArray(File(dir, "edge-vocab.json").readText())
  private val env = OrtEnvironment.getEnvironment().also { it.setTelemetry(false) }
  private val session = OrtSession.SessionOptions().use {
    it.setIntraOpNumThreads(2)
    it.setInterOpNumThreads(1)
    it.setOptimizationLevel(OrtSession.SessionOptions.OptLevel.BASIC_OPT)
    env.createSession(File(dir, "model.int8.onnx").absolutePath, it)
  }
  fun cue(window: ShortArray): String {
    val floats = FloatArray(window.size)
    var energy = 0.0
    for (i in window.indices) {
      val value = window[i] / 32768f
      floats[i] = value
      if (i >= window.size - 16000) energy += value * value
    }
    if (energy < 0.035) return ""
    val size = window.size.toLong()
    OnnxTensor.createTensor(env, FloatBuffer.wrap(floats), longArrayOf(1, size)).use { audio ->
      OnnxTensor.createTensor(env, LongBuffer.wrap(longArrayOf(size)), longArrayOf(1)).use { length ->
        session.run(mapOf("audio" to audio, "audio_len" to length)).use { results ->
          val scores = (results.get("log_probs").get() as OnnxTensor).floatBuffer
          val frames = (results.get("out_len").get() as OnnxTensor).longBuffer[0].toInt()
          check(frames in 1..(scores.remaining() / 257))
          val text = StringBuilder()
          var prior = -1
          for (i in 0 until frames) {
            var best = Float.NEGATIVE_INFINITY
            var index = 256
            for (j in 0..256) {
              val score = scores.get()
              if (score > best) { best = score; index = j }
            }
            if (index != 256 && index != prior && index != 0) text.append(vocab.getString(index))
            prior = index
          }
          return text.toString().replace('▁', ' ').trim()
        }
      }
    }
  }
  override fun close() = session.close()
}
