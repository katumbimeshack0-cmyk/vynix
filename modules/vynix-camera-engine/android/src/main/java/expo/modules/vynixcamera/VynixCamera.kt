package expo.modules.vynixcamera

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class VynixCamera : Module() {
  override fun definition() = ModuleDefinition {
    Name("VynixCamera")

    Function("getEngineStatus") {
      mapOf(
        "available" to true,
        "engine" to "VYNIX CameraX",
        "cameraXVersion" to "1.6.2"
      )
    }
  }
}
