package app.soulstride.live

import java.io.File
import java.net.URL
import java.security.MessageDigest
import javax.net.ssl.HttpsURLConnection

internal object ModelFiles {
  private const val base = "https://huggingface.co/karansea/indicconformer-stt-pa-ctc-shabad-preview/resolve/5fd2e89e3a43d31f47b0fb55fdce5ed50a91283f/"
  private val assets = listOf(
    Triple("edge-vocab.json", 2658L, "1e50a56595c6b2471b02152419d86f1e6275cfbe8ec4241cc6856730a6d00ea9"),
    Triple("model.int8.onnx", 184311219L, "5f9e41d867dee2883796e290eef85abc11cbd32fe0f10c1f763a638d824634f9")
  )
  fun present(dir: File) = assets.all { File(dir, it.first).length() == it.second }

  private fun valid(file: File, size: Long, hash: String, active: () -> Boolean): Boolean {
    if (!file.isFile || file.length() != size) return false
    val digest = MessageDigest.getInstance("SHA-256")
    val bytes = ByteArray(131072)
    file.inputStream().use {
      while (active()) {
        val n = it.read(bytes)
        if (n < 0) return digest.digest().joinToString("") { byte -> "%02x".format(byte) } == hash
        digest.update(bytes, 0, n)
      }
    }
    return false
  }

  fun prepare(dir: File, download: Boolean, active: () -> Boolean, notify: (Int) -> Unit) {
    dir.mkdirs()
    for ((name, size, hash) in assets) {
      val file = File(dir, name)
      if (valid(file, size, hash, active)) continue
      if (!active()) return
      file.delete()
      check(download && dir.usableSpace > size + 33554432L)
      val temporary = File(dir, name + ".part")
      try {
        var url = URL(base + name)
        for (redirect in 0..4) {
          check(active() && url.protocol == "https" && url.userInfo == null &&
            (url.port == -1 || url.port == 443) && (url.host == "huggingface.co" ||
            url.host.endsWith(".hf.co") || url.host.endsWith(".huggingface.co")))
          val connection = url.openConnection() as HttpsURLConnection
          try {
            connection.connectTimeout = 12000
            connection.readTimeout = 15000
            connection.instanceFollowRedirects = false
            connection.useCaches = false
            connection.setRequestProperty("Accept-Encoding", "identity")
            val status = connection.responseCode
            if (status in setOf(301, 302, 303, 307, 308)) {
              url = URL(url, connection.getHeaderField("Location"))
              continue
            }
            check(status == 200 && connection.contentLengthLong.let { it == -1L || it == size })
            connection.inputStream.use { input ->
              temporary.outputStream().use { output ->
                val bytes = ByteArray(131072)
                var count = 0L
                var percent = -1
                while (active()) {
                  val n = input.read(bytes)
                  if (n == -1) break
                  count += n
                  check(count <= size)
                  output.write(bytes, 0, n)
                  val progress = (count * 100 / size).toInt()
                  if (size > 3000 && percent != progress) { notify(progress); percent = progress }
                }
                check(count == size && active())
                output.fd.sync()
              }
            }
            break
          } finally { connection.disconnect() }
        }
        check(valid(temporary, size, hash, active) && active() && temporary.renameTo(file))
      } finally { temporary.delete() }
    }
  }
}
