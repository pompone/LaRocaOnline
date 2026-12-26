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

  function createComposer(onChange) {
    const section = document.getElementById("messageAudioSection");
    const start = document.getElementById("messageAudioRecord");
    const cancel = document.getElementById("messageAudioCancel");
    const status = document.getElementById("messageAudioStatus");
    const timer = document.getElementById("messageAudioTimer");
    const preview = document.getElementById("messageAudioPreview");
    const hint = document.getElementById("messageAudioHint");
    let state = "idle", stream = null, recorder = null, tick = null, deadline = null;
    let generation = 0, prepared = null, started = 0, sending = false;
    let enabled = false, pending = true, maxBytes = 700*1024, maxSeconds = 60;
    const canRecord = Boolean(navigator.mediaDevices?.getUserMedia && chooseFormat());
    const busy = () => ["requesting","recording","stopping","processing"].includes(state);
    const clock = sec => Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");

    function refresh() {
      section.hidden = !(enabled && canRecord);
      start.disabled = sending || !enabled || ["requesting","stopping","processing"].includes(state);
      start.textContent = state === "recording" ? "⏹ Detener grabación" : state === "ready" ? "🎙 Volver a grabar" : "🎙 Grabar audio";
      cancel.hidden = state === "idle";
      cancel.disabled = sending;
      preview.hidden = state !== "ready";
      timer.hidden = state !== "recording";
      hint.textContent = "Hasta "+maxSeconds+" segundos. "+(pending ? "Se revisará antes de publicarlo." : "Se publicará automáticamente.")+" Evitá compartir datos privados.";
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
      status.textContent = message;
      refresh();
    }
    function stopRecording() {
      if (state !== "recording" || !recorder) return;
      state = "stopping";
      status.textContent = "Preparando audio…";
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
      status.textContent = "Esperando permiso del micrófono…";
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
            preview.src = prepared.preview;
            state = "ready";
            status.textContent = "Audio listo. Podés escucharlo antes de enviar.";
            refresh();
          } catch (error) {
            if (current === generation) clear(error.message || "No se pudo preparar el audio.");
          }
        };
        activeRecorder.start(1000);
        state = "recording";
        started = performance.now();
        timer.textContent = "0:00 / "+clock(maxSeconds);
        status.textContent = "Grabando…";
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
        button.type="button";button.className="message-audio-load";button.textContent="▶ Escuchar audio";
        const audio=document.createElement("audio");
        audio.controls=true;audio.preload="none";audio.hidden=true;
        audio.setAttribute("aria-label","Audio del mensaje");
        const status=document.createElement("small");
        status.setAttribute("role","status");status.setAttribute("aria-live","polite");
        const item={element,audio,loading:false,url:null,disposed:false};
        bindVoicePlayback(audio,()=>{
          if(item.disposed) stopVoice(audio);
        });
        audio.addEventListener("error",()=>{
          if(!item.disposed&&item.url){
            status.textContent="No se pudo reproducir este formato en tu navegador.";
          }
        });
        button.addEventListener("click",async()=>{
          if(item.loading||item.disposed)return;
          item.loading=true;button.disabled=true;status.textContent="Cargando audio…";
          try{
            const data=await requestAudio(id);
            if(item.disposed)return;
            item.url=URL.createObjectURL(audioBlob(data));
            audio.src=item.url;audio.hidden=false;button.hidden=true;status.textContent="";
            // Safari puede exigir otro gesto después de una descarga asíncrona.
            try{await audio.play();}
            catch(_){
              endVoice(audio);
              if(!item.disposed)status.textContent="Audio listo. Tocá reproducir.";
            }
          }catch(_){
            if(!item.disposed)status.textContent="No pudimos cargar el audio. Intentá nuevamente.";
          }finally{item.loading=false;button.disabled=false;}
        });
        element.append(button,audio,status);items.set(id,item);
        return element;
      }
    };
  }
  window.LaRocaMessageAudio={createComposer,createPlayers};
})();
