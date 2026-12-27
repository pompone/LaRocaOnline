/* Si una caché antigua aún no tiene el diccionario, mantener la radio en español. */
window.LRI18n ||= {
  t(key, values = {}) { return String(key ?? "").replace(/\{(\w+)\}/g, (m,k) => {
    if (!Object.prototype.hasOwnProperty.call(values || {}, k)) return m;
    const v = values[k]; return String(typeof v === "function" ? v() : v ?? "");
  }); },
  text(node,key,values) { node.textContent = this.t(key,values); },
  attr(node,name,key,values) { node.setAttribute(name,this.t(key,values)); },
  rawText(node,value) { node.textContent = value; },
  clearText() {}, scanStatic() {}, locale:()=>"es-AR",
  languages:{es:{name:"Español",flag:"🇦🇷",locale:"es-AR"}}, language:"es", setLanguage:()=>false
};
/* Grabaciones de oyentes de La Roca Online. Sin almacenar voz en el navegador. */
(() => {
  "use strict";
  const allowed = new Set(["audio/webm", "audio/mp4", "audio/ogg"]);
  const formats = ["audio/webm;codecs=opus", "audio/mp4;codecs=mp4a.40.2",
    "audio/mp4", "audio/ogg;codecs=opus", "audio/webm"];
  const mimeBase = value => String(value || "").split(";")[0].trim().toLowerCase();
  const chooseFormat = () => {
    if (!window.MediaRecorder || typeof MediaRecorder.isTypeSupported !== "function") return "";
    return formats.find(type => MediaRecorder.isTypeSupported(type)) || "";
  };
  // Mantener la radio reproduciendo: atenuar al escuchar voz y silenciar
  // mientras se graba para evitar que el micrófono capture la transmisión.
  const activeVoices = new Set();
  let recordingVoice = false;
  let lastMix = "none";

  function syncVoiceMix() {
    const mode = recordingVoice ? "recording" : activeVoices.size ? "playing" : "none";
    if (mode === lastMix) return;
    lastMix = mode;
    window.laRocaSetMessageAudioMode?.(mode);
  }

  function setRecordingVoice(active) {
    recordingVoice = Boolean(active);
    syncVoiceMix();
  }

  function endVoice(media) {
    activeVoices.delete(media);
    syncVoiceMix();
  }

  function bindVoicePlayback(media, onStart) {
    const started = () => {
      if (media.paused || media.ended) return;
      // Registrar la voz nueva antes de pausar las anteriores para que
      // el volumen no salte al cambiar de mensaje.
      activeVoices.add(media);
      syncVoiceMix();
      for (const other of [...activeVoices]) {
        if (other === media) continue;
        other.pause();
        endVoice(other);
      }
      if (onStart) onStart();
    };
    media.addEventListener("play", started);
    media.addEventListener("playing", started);
    media.addEventListener("pause", () => {
      if (media.paused || media.ended) endVoice(media);
    });
    for (const event of ["ended", "error", "abort", "emptied"]) {
      media.addEventListener(event, () => endVoice(media));
    }
  }

  function stopVoice(media) {
    media.pause();
    endVoice(media);
  }
  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    const b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    const h = [...b].map(x => x.toString(16).padStart(2, "0")).join("");
    return h.slice(0,8)+"-"+h.slice(8,12)+"-"+h.slice(12,16)+"-"+h.slice(16,20)+"-"+h.slice(20);
  }
  function toBase64(bytes) {
    let binary = "";
    for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i+8192));
    return btoa(binary);
  }
  function audioBlob(data, maxBytes=700*1024) {
    if (!data || !allowed.has(data.mime) || typeof data.base64 !== "string" ||
        data.base64.length > 4*Math.ceil(maxBytes/3) ||
        !/^[A-Za-z0-9+/]+={0,2}$/.test(data.base64)) throw new Error("Audio no válido.");
    const binary = atob(data.base64);
    if (!binary.length || binary.length > maxBytes) throw new Error("Audio no válido.");
    const bytes = Uint8Array.from(binary, c=>c.charCodeAt(0));
    return new Blob([bytes], {type:data.mime});
  }

  // El elemento audio sigue gestionando la reproducción; los controles
  // visibles son propios y comparten los eventos que atenúan la radio.
  function createVoiceControls(media) {
    const make = (tag, cls, label) => {
      const node = document.createElement(tag);
      node.className = cls;
      if (label) LRI18n.attr(node, "aria-label", label);
      return node;
    };
    const root = make("div", "voice-controls", "Reproductor de audio");
    root.setAttribute("role", "group");
    const play = make("button", "voice-play", "Reproducir audio");
    play.type = "button";
    const symbol = make("span", "voice-play-symbol");
    symbol.setAttribute("aria-hidden", "true");
    play.append(symbol);

    const center = make("div", "voice-center");
    const timeline = make("div", "voice-timeline");
    const wave = make("div", "voice-wave");
    wave.setAttribute("aria-hidden", "true");
    const bars = [];
    for (let i = 0; i < 36; i++) {
      const bar = make("span", "voice-bar");
      bars.push(bar);
      wave.append(bar);
    }
    const seek = make("input", "voice-seek", "Posición del audio");
    seek.type = "range";
    seek.min = "0"; seek.max = "1000"; seek.step = "1"; seek.value = "0";
    timeline.append(wave, seek);
    const below = make("div", "voice-meta");
    const time = make("span", "voice-time");
    const rate = make("button", "voice-rate", "Cambiar velocidad de reproducción");
    rate.type = "button";
    const speeds = [1, 1.5, 2];
    let nextSpeed = 0;
    rate.textContent = "1×";
    below.append(time, rate);
    center.append(timeline, below);
    const mic = make("span", "voice-mic");
    mic.setAttribute("aria-hidden", "true");
    root.append(play, center, mic);
    media.controls = false;
    media.hidden = true;
    let generation = 0, decodedDuration = 0, available = false, disabled = false, failed = false;
    let waiting = false;
    const duration = () => Number.isFinite(media.duration) && media.duration > 0
      ? media.duration : decodedDuration;
    const formatTime = value => {
      const sec = Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));
      return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0");
    };

    function render() {
      const total = duration(), elapsed = Math.max(0, media.currentTime || 0);
      const progress = total ? Math.min(1, elapsed / total) : 0;
      const playing = !media.paused && !media.ended && !failed;
      play.classList.toggle("is-playing", playing);
      play.classList.toggle("is-waiting", waiting && available && !failed);
      LRI18n.attr(play, "aria-label", playing ? "Pausar audio" : "Reproducir audio");
      LRI18n.attr(play, "title", playing ? "Pausar" : "Reproducir");
      play.disabled = !available || disabled || failed;
      seek.disabled = !available || disabled || failed || !total || media.readyState < 1;
      seek.value = String(Math.round(progress * 1000));
      LRI18n.attr(seek, "aria-valuetext", total ? "{elapsed} de {total}" : "{elapsed} de duración desconocida", {elapsed:formatTime(elapsed), total:formatTime(total)});
      for (let i = 0; i < bars.length; i++) bars[i].classList.toggle("is-played", (i + 0.5) / bars.length <= progress);
      time.textContent = formatTime(elapsed) + " / " + (total ? formatTime(total) : "--:--");
      rate.disabled = !available || disabled || failed;
      rate.textContent = media.playbackRate + "×";
      LRI18n.attr(rate, "aria-label", "Velocidad {rate}×. Cambiar velocidad", {rate: media.playbackRate});
    }

    async function playAudio() {
      if (!available || disabled || failed) return;
      try {
        if (media.ended && duration()) media.currentTime = 0;
        await media.play();
      } catch (_) {
        if (media.paused || media.ended) endVoice(media);
      }
      render();
    }
    play.addEventListener("click", () => {
      if (media.paused || media.ended) void playAudio();
      else stopVoice(media);
    });
    seek.addEventListener("input", () => {
      const total = duration();
      if (seek.disabled || !total) return;
      try {
        const target = total * Number(seek.value) / 1000;
        // Algunos WebM grabados no informan su duración en los metadatos.
        // Usamos la duración decodificada para ofrecer la búsqueda cuando es posible.
        media.currentTime = target;
      } catch (_) {}
      render();
    });
    rate.addEventListener("click", () => {
      const index = (nextSpeed + 1) % speeds.length;
      try {
        media.playbackRate = speeds[index];
        nextSpeed = index;
      } catch (_) {}
      render();
    });
    for (const event of ["loadedmetadata", "durationchange", "timeupdate", "play", "pause", "ended", "seeked", "ratechange", "emptied"]) {
      media.addEventListener(event, () => {
        if (["pause", "ended", "emptied"].includes(event)) waiting = false;
        if (event === "ended" && !duration() && Number.isFinite(media.currentTime)) decodedDuration = media.currentTime;
        render();
      });
    }
    media.addEventListener("waiting", () => { waiting = !media.paused; render(); });
    media.addEventListener("playing", () => { waiting = false; render(); });
    media.addEventListener("error", () => { if (available) failed = true; waiting = false; render(); });

    async function decodeWave(blob, token) {
      const Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!Offline) return;
      try {
        // Decodificar la voz ya descargada, sin reproducirla ni hacer otra petición.
        const context = new Offline(1, 1, 16000);
        const buffer = await context.decodeAudioData(await blob.arrayBuffer());
        if (token !== generation) return;
        if (Number.isFinite(buffer.duration) && buffer.duration > 0) decodedDuration = buffer.duration;
        const samples = buffer.getChannelData(0);
        const levels = bars.map((_, i) => {
          const start = Math.floor(i * samples.length / bars.length);
          const end = Math.floor((i + 1) * samples.length / bars.length);
          const step = Math.max(1, Math.floor((end - start) / 500));
          let sum = 0, count = 0;
          for (let j = start; j < end; j += step) { sum += samples[j] * samples[j]; count++; }
          return Math.sqrt(sum / Math.max(1, count));
        });
        const peak = Math.max(0.001, ...levels);
        bars.forEach((bar, i) => bar.style.height = (10 + 90 * Math.sqrt(levels[i] / peak)) + "%");
        render();
      } catch (_) {
        // Si el navegador no puede decodificar la forma de onda, la línea
        // de progreso y la reproducción HTML5 siguen siendo utilizables.
      }
    }
    function reset() {
      generation++;
      available = false; failed = false; waiting = false; decodedDuration = 0; nextSpeed = 0;
      try { media.playbackRate = 1; } catch (_) {}
      bars.forEach(bar => { bar.style.height = ""; });
      render();
    }
    function setBlob(blob, url) {
      reset();
      available = true;
      media.preload = "metadata";
      media.src = url;
      render();
      void decodeWave(blob, generation);
    }

    reset();
    return {
      element: root, setBlob, reset, playAudio,
      setDisabled(value) { disabled = Boolean(value); render(); }
    };
  }

  function createComposer(onChange) {
    const section = document.getElementById("messageAudioSection");
    const start = document.getElementById("messageAudioRecord");
    const cancel = document.getElementById("messageAudioCancel");
    const status = document.getElementById("messageAudioStatus");
    const timer = document.getElementById("messageAudioTimer");
    const preview = document.getElementById("messageAudioPreview");
    const hint = document.getElementById("messageAudioHint");
    const previewControls = createVoiceControls(preview);
    preview.after(previewControls.element);
    let state = "idle", stream = null, recorder = null, tick = null, deadline = null;
    let generation = 0, prepared = null, started = 0, sending = false;
    let enabled = false, pending = true, maxBytes = 700*1024, maxSeconds = 60;
    const canRecord = Boolean(navigator.mediaDevices?.getUserMedia && chooseFormat());
    const busy = () => ["requesting","recording","stopping","processing"].includes(state);
    const clock = sec => Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");

    function refresh() {
      section.hidden = !(enabled && canRecord);
      start.disabled = sending || !enabled || ["requesting","stopping","processing"].includes(state);
      LRI18n.text(start, state === "recording" ? "⏹ Detener grabación" : state === "ready" ? "🎙 Volver a grabar" : "🎙 Grabar audio");
      cancel.hidden = state === "idle";
      cancel.disabled = sending;
      previewControls.element.hidden = state !== "ready";
      previewControls.setDisabled(sending);
      timer.hidden = state !== "recording";
      LRI18n.text(hint, pending ? "Hasta {n} segundos. Se revisará antes de publicarlo. Evitá compartir datos privados." : "Hasta {n} segundos. Se publicará automáticamente. Evitá compartir datos privados.", {n:maxSeconds});
      onChange();
    }
    function stopTracks() {
      clearInterval(tick); clearTimeout(deadline); tick = deadline = null;
      for (const track of stream?.getTracks() || []) track.stop();
      stream = null;
      setRecordingVoice(false);
    }
    function releasePreview() {
      stopVoice(preview);
      previewControls.reset();
      if (prepared) URL.revokeObjectURL(prepared.preview);
      prepared = null;
      preview.removeAttribute("src");
      preview.load();
    }
    function clear(message="") {
      generation++;
      if (recorder && recorder.state !== "inactive") {
        try { recorder.stop(); } catch (_) {}
      }
      recorder = null;
      stopTracks();
      releasePreview();
      state = "idle";
      LRI18n.text(status, message);
      refresh();
    }
    function stopRecording() {
      if (state !== "recording" || !recorder) return;
      state = "stopping";
      LRI18n.text(status, "Preparando audio…");
      refresh();
      clearInterval(tick); clearTimeout(deadline);
      try {
        if (recorder.state !== "inactive") recorder.stop();
        else clear("No se pudo terminar la grabación.");
      } catch (_) { clear("No se pudo terminar la grabación."); }
      stopTracks();
    }
    async function startRecording() {
      if (sending || !enabled || !canRecord) return;
      clear();
      const current = ++generation;
      state = "requesting";
      LRI18n.text(status, "Esperando permiso del micrófono…");
      refresh();
      try {
        const mic = await navigator.mediaDevices.getUserMedia({
          audio: {channelCount:1, echoCancellation:true, noiseSuppression:true},
          video:false
        });
        if (current !== generation) { mic.getTracks().forEach(t => t.stop()); return; }
        stream = mic;
        setRecordingVoice(true);
        const format = chooseFormat();
        try { recorder = new MediaRecorder(stream,{mimeType:format,audioBitsPerSecond:32000}); }
        catch (_) { recorder = new MediaRecorder(stream,{mimeType:format}); }
        const activeRecorder = recorder;
        const chunks = [];
        let byteCount = 0;
        activeRecorder.ondataavailable = event => {
          if (current !== generation || !event.data?.size) return;
          chunks.push(event.data); byteCount += event.data.size;
          if (byteCount > maxBytes) clear("El audio es demasiado grande. Grabá uno más corto.");
        };
        activeRecorder.onerror = () => {
          if (current === generation) clear("El micrófono interrumpió la grabación.");
        };
        activeRecorder.onstop = async () => {
          if (current !== generation) return;
          stopTracks(); recorder = null;
          state = "processing"; refresh();
          try {
            const mime = mimeBase(activeRecorder.mimeType || chunks[0]?.type || format);
            const blob = new Blob(chunks, {type:mime});
            if (!allowed.has(mime) || !blob.size || blob.size > maxBytes) {
              throw new Error("El audio está vacío, supera el límite o tiene un formato no compatible.");
            }
            const base64 = toBase64(new Uint8Array(await blob.arrayBuffer()));
            if (current !== generation) return;
            prepared = {mime,base64,solicitudId:uuid(),preview:URL.createObjectURL(blob)};
            previewControls.setBlob(blob, prepared.preview);
            state = "ready";
            LRI18n.text(status, "Audio listo. Podés escucharlo antes de enviar.");
            refresh();
          } catch (error) {
            if (current === generation) clear(error.message || "No se pudo preparar el audio.");
          }
        };
        activeRecorder.start(1000);
        state = "recording";
        started = performance.now();
        timer.textContent = "0:00 / "+clock(maxSeconds);
        LRI18n.text(status, "Grabando…");
        refresh();
        tick = setInterval(() => {
          const seconds = Math.min(maxSeconds, Math.floor((performance.now()-started)/1000));
          timer.textContent = clock(seconds)+" / "+clock(maxSeconds);
          if (seconds >= maxSeconds) stopRecording();
        },200);
        deadline = setTimeout(stopRecording,maxSeconds*1000);
      } catch (error) {
        if (current === generation) clear(error.name === "NotAllowedError" ?
          "Permití el uso del micrófono para grabar." : "No se pudo acceder al micrófono.");
      }
    }
    start.addEventListener("click", () => {
      if (state === "recording") stopRecording();
      else if (!busy()) void startRecording();
    });
    cancel.addEventListener("click", () => clear("Audio descartado."));
    bindVoicePlayback(preview);
    preview.addEventListener("error", () => {
      if (state === "ready" && prepared) LRI18n.text(status, "No se pudo reproducir la vista previa.");
    });
    return {
      get prepared(){return prepared;},
      get busy(){return busy();},
      get pending(){return pending;},
      setCapability(data){
        enabled=data.audiosHabilitados===true;
        pending=data.audiosRequierenAprobacion!==false;
        const n=Number(data.audioMaxBytes), s=Number(data.audioMaxSegundos);
        if(Number.isInteger(n)&&n>0&&n<=700*1024)maxBytes=n;
        if(Number.isInteger(s)&&s>0&&s<=60)maxSeconds=s;
        if(!enabled && state!=="idle") clear("Los audios ya no están habilitados.");
        refresh();
      },
      setSending(value){sending=value; if(value)stopVoice(preview); refresh();},
      clear,
      leave(){if(busy()) clear("Grabación cancelada."); else stopVoice(preview);}
    };
  }

  function createPlayers(requestAudio) {
    const items = new Map();
    function dispose(item) {
      item.disposed=true;
      stopVoice(item.audio);
      item.controls.reset();
      item.audio.removeAttribute("src");
      item.audio.load();
      if(item.url)URL.revokeObjectURL(item.url);
      item.url=null;
    }
    return {
      get active(){return [...items.values()].some(x=>x.loading||!x.audio.paused);},
      prune(ids){
        for(const [id,item] of items) if(!ids.has(id)){dispose(item);items.delete(id);}
      },
      clear(){
        for(const item of items.values())dispose(item);
        items.clear();
      },
      element(id){
        if(items.has(id))return items.get(id).element;
        const element=document.createElement("div");
        element.className="message-audio-player";
        const button=document.createElement("button");
        button.type="button";button.className="message-audio-load";LRI18n.text(button, "🔊 Escuchar audio");
        const audio=document.createElement("audio");
        audio.preload="none";audio.hidden=true;
        LRI18n.attr(audio, "aria-label", "Audio del mensaje");
        const status=document.createElement("small");
        status.setAttribute("role","status");status.setAttribute("aria-live","polite");
        const controls=createVoiceControls(audio);
        controls.element.hidden=true;
        const item={element,audio,controls,loading:false,url:null,disposed:false};
        bindVoicePlayback(audio,()=>{
          if(item.disposed) stopVoice(audio);
        });
        audio.addEventListener("error",()=>{
          if(!item.disposed&&item.url){
            LRI18n.text(status, "No se pudo reproducir este formato en tu navegador.");
          }
        });
        button.addEventListener("click",async()=>{
          if(item.loading||item.disposed)return;
          item.loading=true;button.disabled=true;LRI18n.text(status, "Cargando audio…");
          try{
            const data=await requestAudio(id);
            if(item.disposed)return;
            const blob=audioBlob(data);
            item.url=URL.createObjectURL(blob);
            controls.setBlob(blob,item.url);
            controls.element.hidden=false;button.hidden=true;LRI18n.text(status, "");
            // Safari puede exigir otro gesto después de la descarga asíncrona.
            await controls.playAudio();
            if(!item.disposed && audio.paused && !audio.error)
              LRI18n.text(status, "Audio listo. Tocá reproducir.");
          }catch(_){
            if(!item.disposed)LRI18n.text(status, "No pudimos cargar el audio. Intentá nuevamente.");
          }finally{item.loading=false;button.disabled=false;}
        });
        audio.addEventListener("playing",()=>{LRI18n.text(status, "");});
        element.append(button,audio,controls.element,status);items.set(id,item);
        return element;
      }
    };
  }
  window.LaRocaMessageAudio={createComposer,createPlayers};
})();
