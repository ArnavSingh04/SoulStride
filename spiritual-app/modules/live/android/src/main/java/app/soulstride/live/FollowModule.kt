package app.soulstride.live

import android.os.SystemClock
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.io.File
import java.util.concurrent.ArrayBlockingQueue
import java.util.concurrent.Executors
import java.util.concurrent.TimeUnit
import java.util.concurrent.atomic.AtomicInteger
import java.util.concurrent.atomic.AtomicBoolean
import kotlin.concurrent.thread

class FollowModule : Module() {
  private val worker = Executors.newSingleThreadExecutor()
  private val generation = AtomicInteger(0)
  private val lock = Any()
  private var audio: Input? = null
  @Volatile private var visible = true
  private fun modelDir() = File(checkNotNull(appContext.reactContext).noBackupFilesDir, "ss-ctc-5fd2e89")

  override fun definition() = ModuleDefinition {
    Name("SoulFollow")
    Events("update")
    Function("available") { ModelFiles.present(modelDir()) }
    Function("lab") { Input.simulated }
    Function("stop") { stop() }
    Function("removeModel") {
      stop()
      val dir = modelDir()
      worker.execute {
        listOf("model.int8.onnx", "edge-vocab.json").forEach { File(dir, it).delete() }
      }
    }
    Function("download") { begin(true) }
    Function("listen") { begin(false) }
    OnActivityEntersForeground { visible = true }
    OnActivityEntersBackground { visible = false; stop() }
    OnActivityDestroys { visible = false; stop() }
    OnDestroy { visible = false; stop(); worker.shutdownNow() }
  }

  private fun stop() {
    synchronized(lock) {
      generation.incrementAndGet()
      audio?.close()
      audio = null
    }
  }

  private fun begin(download: Boolean): Int {
    stop()
    val session = generation.get()
    val ctx = checkNotNull(appContext.reactContext)
    val dir = modelDir()
    fun active() = visible && session == generation.get() && !worker.isShutdown
    fun emit(status: String, value: Int = 0, cue: String = "", millis: Int = 0) {
      if (active()) sendEvent("update", mapOf("session" to session, "status" to status,
        "value" to value, "cue" to cue, "millis" to millis))
    }
    worker.execute {
      try {
        if (!active()) return@execute
        emit(if (download) "downloading" else "preparing")
        ModelFiles.prepare(dir, download, ::active) { emit("downloading", it) }
        if (!active()) return@execute
        if (download) { emit("ready"); return@execute }
        Recognizer(dir).use { recognizer ->
          val source = Input(ctx)
          synchronized(lock) {
            if (!active()) return@execute
            audio = source
            source.begin()
          }
          val started = SystemClock.elapsedRealtime()
          emit("listening")
          val pending = ArrayBlockingQueue<Pair<Int, ShortArray>>(1)
          // Only the latest complete window survives a slow decode. Capture
          // never waits on inference, JavaScript, a socket or the filesystem.
          val inputFailed = AtomicBoolean(false)
          val capture = thread(name = "SoulStride input") {
            val ring = ShortArray(64000)
            val block = ShortArray(1600)
            var cursor = 0
            var total = 0
            var next = ring.size
            try {
              while (active() && SystemClock.elapsedRealtime() - started < 3600000L) {
                val count = source.read(block)
                if (count <= 0) { inputFailed.set(true); break }
                for (i in 0 until count) {
                  ring[cursor] = block[i]
                  cursor = (cursor + 1) % ring.size
                }
                total += count
                if (total >= next) {
                  val frame = ShortArray(ring.size)
                  ring.copyInto(frame, 0, cursor, ring.size)
                  ring.copyInto(frame, ring.size - cursor, 0, cursor)
                  if (!active()) { frame.fill(0); break }
                  pending.poll()?.second?.fill(0)
                  pending.offer(Pair(total / 16, frame))
                  next += 16000
                }
              }
            } catch (_: Exception) {
              inputFailed.set(true)
            } finally {
              ring.fill(0)
              block.fill(0)
              source.close()
            }
          }
          while (active() && (capture.isAlive || pending.isNotEmpty())) {
            val (time, frame) = pending.poll(250, TimeUnit.MILLISECONDS) ?: continue
            val start = SystemClock.elapsedRealtime()
            val cue = try { recognizer.cue(frame) } finally { frame.fill(0) }
            emit("cue", time, cue, (SystemClock.elapsedRealtime() - start).toInt())
          }
          pending.poll()?.second?.fill(0)
          emit(if (!inputFailed.get() && SystemClock.elapsedRealtime() - started >= 3599000L) "ended" else "interrupted")
        }
      } catch (_: Exception) {
        emit(if (download) "downloadFailed" else "interrupted")
      } catch (_: LinkageError) {
        emit("unsupported")
      } catch (_: OutOfMemoryError) {
        emit("unsupported")
      } finally {
        synchronized(lock) { if (session == generation.get()) stop() }
      }
    }
    return session
  }
}
