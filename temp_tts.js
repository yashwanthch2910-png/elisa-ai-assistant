// ===================================================
// 🆕 GOOGLE TTS IMPLEMENTATION
// ===================================================
async function generateGoogleTTS(text, language = "english", emotion = "neutral", speaking_rate = 0.88) {
  try {
    // Language mapping for Google TTS
    const langMap = {
      english: "en",
      hindi: "hi",
      tamil: "ta",
      kannada: "kn",
      telugu: "te",
      malayalam: "ml"
    };

    const lang = langMap[language] || "en";

    console.log(`🎙️ [GOOGLE TTS] Generating audio for: "${text.slice(0, 50)}..." (lang: ${lang})`);

    // Google Translate TTS endpoint (free, no API key required)
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${lang}&q=${encodeURIComponent(text)}&client=tw-ob`;

    const response = await fetch(ttsUrl, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
      }
    });

    if (!response.ok) {
      throw new Error(`Google TTS failed: ${response.status} ${response.statusText}`);
    }

    const audioBuffer = await response.arrayBuffer();

    console.log(`✅ [GOOGLE TTS] Generated ${audioBuffer.byteLength} bytes`);

    return audioBuffer;

  } catch (error) {
    console.error("❌ [GOOGLE TTS] Error:", error.message);
    throw new Error(`TTS generation failed: ${error.message}`);
  }
}

// ===================================================
// 🆕 ENHANCED TTS WITH EMOTION MODULATION (UPDATED)
// ===================================================
async function generateVoiceElevenLabs(text, language = "english", emotion = "neutral", memoryTone = "neutral") {
  // ElevenLabs TTS disabled - now uses Google TTS internally

  console.log(`🎙️ [TTS] Language=${language}, Emotion=${emotion}, MemoryTone=${memoryTone} (Google TTS)`);

  // Get base emotion settings (kept for compatibility, but Google TTS doesn't support modulation)
  let voiceSettings = { ...EMOTION_TTS_MODULATION[emotion] || EMOTION_TTS_MODULATION.neutral };

  // Apply memory-based tone adjustments (logic kept, but not applied to Google TTS)
  if (memoryTone === 'comforting') {
    voiceSettings.speaking_rate = Math.max(0.65, voiceSettings.speaking_rate - 0.10);
    voiceSettings.stability = Math.min(0.75, voiceSettings.stability + 0.15);
    voiceSettings.style = Math.max(0.15, voiceSettings.style - 0.10);
    console.log("💙 [TTS] Comforting tone settings applied (logic preserved)");
  } else if (memoryTone === 'cheerful') {
    voiceSettings.speaking_rate = Math.min(0.95, voiceSettings.speaking_rate + 0.05);
    voiceSettings.style = Math.min(0.70, voiceSettings.style + 0.10);
    console.log("✨ [TTS] Cheerful tone settings applied (logic preserved)");
  }

  // Ensure speaking_rate stays within bounds (preserved for future compatibility)
  voiceSettings.speaking_rate = Math.max(0.65, Math.min(0.95, voiceSettings.speaking_rate));

  console.log(`🔧 [TTS] Settings preserved: rate=${voiceSettings.speaking_rate.toFixed(2)}, stability=${voiceSettings.stability.toFixed(2)}, style=${voiceSettings.style.toFixed(2)}`);

  // Call Google TTS (emotion and rate modulation not supported by Google TTS)
  return await generateGoogleTTS(text, language, emotion, voiceSettings.speaking_rate);
}
