package app.soulstride.bars

import androidx.core.view.WindowCompat
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

// Android picks light or dark system bar icons from the system night mode
// once, when the window is created. When a reader chooses Dark in the app
// with a light phone (or the reverse), match the navigation bar and status
// bar to the app so a bright bar never sits under night reading.
class BarsModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("SoulStrideBars")
    Function("setDark") { dark: Boolean ->
      val activity = appContext.currentActivity ?: return@Function false
      activity.runOnUiThread {
        val window = activity.window
        val bars = WindowCompat.getInsetsController(window, window.decorView)
        bars.isAppearanceLightNavigationBars = !dark
        bars.isAppearanceLightStatusBars = !dark
      }
      true
    }
  }
}
