package app.soulstride.live

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.util.TimeZone

// Independent of the microphone module. Android refreshes its default zone
// while the process is running. Read it anew after travel and on resume.
class CalendarModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("SoulCalendar")
    Function("offsetMinutes") { epochMs: Double ->
      TimeZone.getDefault().getOffset(epochMs.toLong()) / 60000
    }
  }
}
