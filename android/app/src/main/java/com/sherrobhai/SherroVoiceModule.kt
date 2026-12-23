package com.sherrobhai

import android.media.MediaPlayer
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

/** Plays the dialogue clips bundled in res/raw, one at a time. */
class SherroVoiceModule(context: ReactApplicationContext) :
    ReactContextBaseJavaModule(context) {

  private var player: MediaPlayer? = null
  private var pending: Promise? = null

  override fun getName() = "SherroVoice"

  /** Resolves when the clip ends or is cut off. */
  @ReactMethod
  @Synchronized
  fun play(name: String, promise: Promise) {
    release()
    val context = reactApplicationContext
    val id = context.resources.getIdentifier(name, "raw", context.packageName)
    val next = if (id == 0) null else MediaPlayer.create(context, id)
    if (next == null) {
      promise.reject("play", "No sound file called $name")
      return
    }
    player = next
    pending = promise
    next.setOnCompletionListener { stop() }
    next.start()
  }

  @ReactMethod
  @Synchronized
  fun stop() {
    release()
  }

  private fun release() {
    player?.release()
    player = null
    pending?.resolve(null)
    pending = null
  }

  override fun invalidate() {
    stop()
    super.invalidate()
  }
}
