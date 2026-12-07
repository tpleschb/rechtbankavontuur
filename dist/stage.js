function createCourtStage() {
  const stage = document.querySelector('#hearing-stage');
  const subtitle = document.querySelector('#stage-subtitle');
  const speaker = document.querySelector('#stage-speaker');
  const sound = document.querySelector('#stage-sound');
  const replay = document.querySelector('#stage-replay');
  const back = document.querySelector('#stage-return');
  const voiceStatus = document.querySelector('#stage-voice-status');
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  let muted = false;
  let current = null;
  let cancelPlayback = null;
  let timer = 0;

  function stop() {
    clearTimeout(timer);
    stage.removeAttribute('data-speaking');
    const cancel = cancelPlayback;
    cancelPlayback = null;
    cancel?.();
  }

  function play() {
    if (!current || current.silent) return;
    stop();
    const line = current;
    stage.dataset.speaking = line.seat;
    const duration = Math.max(1300, Math.min(30000, line.text.trim().split(/\s+/).length * 375));
    timer = setTimeout(()=>stage.removeAttribute('data-speaking'),duration);
    voiceStatus.textContent = '';
    if (muted) return;

    function attach(cancel) {
      cancelPlayback = cancel;
      return () => {
        if (cancelPlayback !== cancel) return false;
        clearTimeout(timer);
        stage.removeAttribute('data-speaking');
        cancelPlayback = null;
        return true;
      };
    }

    function speakWithBrowser() {
      if (!synth || !window.SpeechSynthesisUtterance) {
        voiceStatus.textContent = 'Stem niet beschikbaar in deze browser.';
        return;
      }
      const voices = synth.getVoices();
      const dutch = voices.filter(voice => /^nl(?:[-_]|$)/i.test(voice.lang));
      if (voices.length && !dutch.length) {
        voiceStatus.textContent = 'Geen Nederlandse stem beschikbaar in deze browser.';
        return;
      }
      const utterance = new SpeechSynthesisUtterance(line.text);
      const voice = dutch.find(item=>/^nl[-_]be$/i.test(item.lang)) ?? dutch[0];
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang ?? 'nl-BE';
      utterance.rate = line.seat==='judge' ? .92 : .98;
      utterance.pitch = {judge:1,om:.9,def:1.04,witness:1}[line.seat] ?? 1;
      const finish = attach(()=>synth.cancel());
      utterance.onstart = () => { if (current===line) clearTimeout(timer); };
      utterance.onend = finish;
      utterance.onerror = () => {
        if (finish()) voiceStatus.textContent = 'De browser kon deze zin niet voorlezen.';
      };
      synth.speak(utterance);
    }

    if (line.audio) {
      const audio = new Audio(line.audio);
      const finish = attach(()=>audio.pause());
      audio.onplaying = () => { if (current===line) clearTimeout(timer); };
      audio.onended = finish;
      audio.play().catch(()=>{
        if (!finish()) return;
        stage.dataset.speaking = line.seat;
        timer = setTimeout(()=>stage.removeAttribute('data-speaking'),duration);
        speakWithBrowser();
      });
    } else speakWithBrowser();
  }

  sound.addEventListener('click',()=>{
    muted = !muted;
    sound.setAttribute('aria-pressed',String(muted));
    sound.textContent = muted ? 'Geluid uit' : 'Geluid aan';
    if (muted) {
      stop();
      voiceStatus.textContent = '';
    } else play();
  });
  replay.addEventListener('click',play);
  back.addEventListener('click',()=>{
    const target = document.querySelector(current?.returnTo ?? '#heading');
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:'center'});
  });
  return {
    witness(file, name) {
      const actor = stage.querySelector('[data-seat="witness"]');
      actor.hidden = !file;
      if (file && actor.dataset.portrait !== file) {
        actor.dataset.portrait = file;
        for (const img of actor.querySelectorAll('img')) img.src = 'art/seated-'+file+'.webp';
      }
      actor.querySelector('.actor-label').textContent = name ?? '';
    },
    clear(civil=false) {
      stop();
      current = null;
      speaker.textContent = '';
      subtitle.textContent = civil?'De vrederechter en de advocaten van beide partijen hebben plaatsgenomen.':'De rechter, het parket en de verdediging hebben plaatsgenomen.';
      replay.disabled = true;
      back.hidden = true;
      voiceStatus.textContent = '';
    },
    say(line) {
      current = line;
      speaker.textContent = line.name;
      subtitle.textContent = line.text;
      replay.disabled = Boolean(line.silent);
      back.hidden = false;
      stop();
      play();
      document.querySelector('#stage-dialogue').focus({preventScroll:true});
      stage.scrollIntoView({block:'start'});
    }
  };
}
