package app.soulstride.live

import android.os.SystemClock
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.io.File
import java.util.concurrent.ArrayBlockingQueue
import java.util.concurrent.Executors
import java.util.concurrent.ScheduledFuture
import java.util.concurrent.ScheduledThreadPoolExecutor
import java.util.concurrent.TimeUnit
import java.util.concurrent.atomic.AtomicInteger
import kotlin.concurrent.thread

class FollowModule : Module() {
  private data class Frame(val time: Int, val capturedAt: Long, val samples: ShortArray)
  private val worker = Executors.newSingleThreadExecutor()
  private val watchdog = ScheduledThreadPoolExecutor(1).apply { removeOnCancelPolicy = true }
  private var expiry: ScheduledFuture<*>? = null
  private val limitMs = 3600000L
  private val generation = AtomicInteger(0)
  private val lock = Any()
  private var audio: Input? = null
  private var running = false
  @Volatile private var visible = true
  private fun modelDir() = File(checkNotNull(appContext.reactContext).noBackupFilesDir, "ss-ctc-5fd2e89")

  override fun definition() = ModuleDefinition {
    Name("SoulFollow")
    Events("update")
    Function("available") { ModelFiles.present(modelDir()) }
    Function("lab") { Input.simulated }
    Function("elapsed") { SystemClock.elapsedRealtime().toDouble() }
    Function("cancel") { session: Int -> stop(session) }
    Function("stop") { stop(reason = "interrupted") }
    Function("removeModel") {
      stop(reason = "interrupted")
      val dir = modelDir()
      worker.execute {
        listOf("model.int8.onnx", "edge-vocab.json").forEach { File(dir, it).delete() }
      }
    }
    Function("download") { begin(true) }
    Function("listen") { begin(false) }
    OnActivityEntersForeground { visible = true }
    OnActivityEntersBackground { visible = false; stop(reason = "interrupted") }
    OnActivityDestroys { visible = false; stop() }
    OnDestroy { visible = false; stop(); worker.shutdownNow(); watchdog.shutdownNow() }
  }

  private fun stop(expected: Int? = null, reason: String? = null) {
    val stopped = synchronized(lock) {
      // A late completion, unmount or timeout may only end its own session.
      if (expected != null && expected != generation.get()) return
      val previous = generation.getAndIncrement()
      expiry?.cancel(false)
      expiry = null
      audio?.close()
      audio = null
      if (!running) return
      running = false
      previous
    }
    if (reason != null) sendEvent("update", mapOf("session" to stopped, "status" to reason,
      "value" to 0, "cue" to "", "millis" to 0, "capturedAt" to SystemClock.elapsedRealtime().toDouble()))
  }

  private fun begin(download: Boolean): Int {
    stop(reason = "interrupted")
    val ctx = checkNotNull(appContext.reactContext)
    val dir = modelDir()
    val session = synchronized(lock) {
      check(visible && !worker.isShutdown)
      running = true
      generation.get()
    }
    fun active() = visible && session == generation.get() && !worker.isShutdown
    fun emit(status: String, value: Int = 0, cue: String = "", millis: Int = 0,
             capturedAt: Long = SystemClock.elapsedRealtime()) {
      if (active()) sendEvent("update", mapOf("session" to session, "status" to status,
        "value" to value, "cue" to cue, "millis" to millis, "capturedAt" to capturedAt.toDouble()))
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
          val started = synchronized(lock) {
            if (!active()) return@execute
            audio = source
            source.begin()
            // A blocking read, stuck decoder or suspended JS cannot prolong
            // capture beyond the independent native deadline.
            val start = SystemClock.elapsedRealtime()
            expiry = watchdog.schedule(Runnable { stop(session, "ended") }, limitMs, TimeUnit.MILLISECONDS)
            start
          }
          emit("listening", capturedAt = started)
          val pending = ArrayBlockingQueue<Frame>(1)
          // Only the latest complete window survives a slow decode. Capture
          // never waits on inference, JavaScript, a socket or the filesystem.
          val capture = thread(name = "SoulStride input") {
            val ring = ShortArray(64000)
            val block = ShortArray(1600)
            var cursor = 0
            var total = 0
            var next = ring.size
            try {
              while (active() && SystemClock.elapsedRealtime() - started < limitMs) {
                val count = source.read(block)
                if (count <= 0) { stop(session, "interrupted"); break }
                for (i in 0 until count) {
                  ring[cursor] = block[i]
                  cursor = (cursor + 1) % ring.size
                }
                total += count
                if (total >= next) {
                  val capturedAt = SystemClock.elapsedRealtime()
                  val frame = ShortArray(ring.size)
                  ring.copyInto(frame, 0, cursor, ring.size)
                  ring.copyInto(frame, ring.size - cursor, 0, cursor)
                  if (!active()) { frame.fill(0); break }
                  pending.poll()?.samples?.fill(0)
                  pending.offer(Frame(total / 16, capturedAt, frame))
                  next += 16000
                }
              }
            } catch (_: Exception) {
              stop(session, "interrupted")
            } finally {
              ring.fill(0)
              block.fill(0)
              source.close()
            }
          }
          while (active() && (capture.isAlive || pending.isNotEmpty())) {
            val (time, capturedAt, frame) = pending.poll(250, TimeUnit.MILLISECONDS) ?: continue
            val start = SystemClock.elapsedRealtime()
            val cue = try { recognizer.cue(frame) } finally { frame.fill(0) }
            emit("cue", time, cue, (SystemClock.elapsedRealtime() - start).toInt(), capturedAt)
          }
          pending.poll()?.samples?.fill(0)
          emit(if (SystemClock.elapsedRealtime() - started >= limitMs) "ended" else "interrupted")
        }
      } catch (_: Exception) {
        emit(if (download) "downloadFailed" else "interrupted")
      } catch (_: LinkageError) {
        emit("unsupported")
      } catch (_: OutOfMemoryError) {
        emit("unsupported")
      } finally {
        stop(session)
      }
    }
    return session
  }
}
