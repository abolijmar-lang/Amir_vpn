package expo.modules.amirwireguard

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.net.VpnService
import com.wireguard.android.backend.GoBackend
import com.wireguard.android.backend.Tunnel
import com.wireguard.config.Config
import expo.modules.kotlin.activityresult.AppContextActivityResultContract
import expo.modules.kotlin.activityresult.AppContextActivityResultLauncher
import expo.modules.kotlin.functions.Coroutine
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.io.BufferedReader
import java.io.StringReader

class AmirWireguardModule : Module() {

  private var backend: GoBackend? = null
  private var currentState = "disconnected"

  private val tunnel = object : Tunnel {
    override fun getName() = "AMIR"

    override fun onStateChange(newState: Tunnel.State) {
      currentState = if (newState == Tunnel.State.UP) {
        "connected"
      } else {
        "disconnected"
      }
    }
  }

  private lateinit var vpnPermissionLauncher:
    AppContextActivityResultLauncher<Boolean, Boolean>

  override fun definition() = ModuleDefinition {

    Name("AmirWireguard")

    RegisterActivityContracts {
      vpnPermissionLauncher = registerForActivityResult(
        object : AppContextActivityResultContract<Boolean, Boolean> {
          override fun createIntent(
            context: Context,
            input: Boolean
          ): Intent {
            return VpnService.prepare(context) ?: Intent()
          }

          override fun parseResult(
            input: Boolean,
            resultCode: Int,
            intent: Intent?
          ): Boolean {
            return resultCode == Activity.RESULT_OK
          }
        }
      )
    }

    AsyncFunction("connect") Coroutine { configText: String ->
      val context = appContext.reactContext
        ?: throw Exception("Android context unavailable")

      if (VpnService.prepare(context) != null) {
        val granted = vpnPermissionLauncher.launch(true)
        if (!granted) throw Exception("VPN permission denied")
      }

      val config = Config.parse(
        BufferedReader(StringReader(configText))
      )

      val wireguard = backend ?: GoBackend(context).also {
        backend = it
      }

      wireguard.setState(tunnel, Tunnel.State.UP, config)
      currentState
    }

    AsyncFunction("disconnect") {
      val context = appContext.reactContext
        ?: throw Exception("Android context unavailable")

      val wireguard = backend ?: GoBackend(context).also {
        backend = it
      }

      wireguard.setState(tunnel, Tunnel.State.DOWN, null)
      currentState
    }

    Function("getStatus") {
      currentState
    }
  }
}
