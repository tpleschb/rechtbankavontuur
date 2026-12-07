const exampleCase = {
  title:'De geleende toegangspas',
  offense:'Onbevoegd gebruik van een toegangspas',
  suspect:'Jules Martens',
  intro:'Tijdens een open dag is een afgesloten archiefruimte geopend met de pas van een vrijwilliger. Jules zegt dat een medewerker toestemming gaf.',
  allegation:'De toegangspas van een ander gebruiken om zonder toestemming de archiefruimte te betreden.',
  act:'Heeft Jules de pas gebruikt om het archief binnen te gaan?',
  intent:'Wist Jules dat er geen toestemming was?',
  exhibitLabel:'Toegangslogboek',
  photo:'Om 14.12 uur registreerde de lezer bij het archief de pas van vrijwilliger Dani. Het logboek vermeldt geen naam van de gebruiker.',
  prosecution:'Jules werd bij het archief gezien. Het logboek bevestigt dat de pas van Dani rond dat tijdstip is gebruikt.',
  defense:'Jules kreeg de pas van Dani om dozen weg te zetten. Bij de open dag was onduidelijk welke ruimtes vrijwilligers mochten betreden.',
  prosecutionClosing:'Weeg het tijdstip in het logboek samen met de verklaring van de medewerker. Daarmee kun je beoordelen wie bij de deur stond.',
  defenseClosing:'Een pas gebruiken en weten dat toegang verboden is, zijn aparte vragen. Kijk wie toestemming gaf en wat Jules daarbij te horen kreeg.',
  supports:false,
  analysis:'Het logboek en de waarneming ondersteunen dat Jules de pas gebruikte. Dani kan niet bevestigen dat Jules wist dat de toestemming alleen voor de voorraadkamer gold. Daardoor blijft de wetenschap van het toegangsverbod onzeker.',
  witnesses:[
    {name:'Dani Vos', role:'Vrijwilliger en eigenaar van de pas', questions:[
      {question:'Waarom gaf u uw pas aan Jules?', answer:'Ik vroeg Jules om dozen weg te zetten. Mijn pas opende ook de voorraadkamer.', followUp:{question:'Was u erbij toen Jules de pas gebruikte?', answer:'Nee. Ik was toen bij de ingang en kon de archiefdeur niet zien.'}},
      {question:'Hebt u uitgelegd waar Jules mocht komen?', answer:'Ik wees in de richting van de voorraadkamer. Ik weet niet of Jules hoorde dat ik alleen die kamer bedoelde.'}
    ]},
    {name:'Nina Smet', role:'Medewerker bij het archief', questions:[
      {question:'Wat zag u bij de deur?', answer:'Ik zag Jules een pas tegen de lezer houden. Daarna ging de deur open.'},
      {question:'Was de toegangsregel zichtbaar?', answer:'Het bordje was die ochtend weggehaald tijdens de verbouwing. Voor medewerkers gold de afspraak nog steeds.'}
    ]}
  ]
};
const caseFields = [
  ['title','Titel'], ['offense','Soort zaak'], ['suspect','Naam van de verdachte'],
  ['intro','Wat is er gebeurd?',true], ['allegation','Beschuldiging',true],
  ['act','Bewijsvraag over de handeling'], ['intent','Tweede bewijsvraag'],
  ['exhibitLabel','Naam van het bewijsstuk'], ['photo','Inhoud van het bewijsstuk',true],
  ['prosecution','Verklaring van de procureur',true], ['defense','Verklaring van de advocate',true],
  ['prosecutionClosing','Slotpleidooi van de procureur',true], ['defenseClosing','Slotpleidooi van de advocate',true],
  ['analysis','Uitleg bij de beoordeling van het vonnis',true]
];
function escapeText(value) {
  return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
}
function readCase(raw) {
  function textField(value, label) {
    if (typeof value !== 'string' || !value.trim() || value.length > 2400) {
      throw new Error('Vul ‘'+label+'’ in met maximaal 2400 tekens.');
    }
    return value.trim();
  }
  if (!raw || typeof raw!=='object' || Array.isArray(raw)) throw new Error('Het dossier moet één JSON-object zijn.');
  const result = Object.fromEntries(caseFields.map(([key,label])=>[key,textField(raw[key],label)]));
  if (typeof raw.supports!=='boolean') throw new Error('Geef aan of het volledige dossier een schuldigverklaring kan dragen.');
  result.supports = raw.supports;
  if (!Array.isArray(raw.witnesses) || raw.witnesses.length<1 || raw.witnesses.length>8) {
    throw new Error('Voeg één tot acht getuigen toe.');
  }
  result.witnesses = raw.witnesses.map((w,i)=>{
    const name = textField(w?.name,'naam van getuige '+(i+1));
    if (!Array.isArray(w.questions) || w.questions.length<1 || w.questions.length>8) {
      throw new Error('Geef elke getuige één tot acht vragen met antwoorden.');
    }
    return {
      name, role:textField(w.role,'rol van '+name), id:'custom'+i,
      questions:[
        ...w.questions.map(q=>[textField(q?.question,'vraag aan '+name),textField(q?.answer,'antwoord van '+name)]),
        ...w.questions.flatMap((q,i)=>q.followUp==null?[]:[[
          textField(q.followUp.question,'vervolgvraag aan '+name),
          textField(q.followUp.answer,'antwoord op de vervolgvraag van '+name),i
        ]])
      ]
    };
  });
  return {...result, custom:true, parties:[{statement:result.prosecution},{statement:result.defense}]};
}
function initCaseEditor(startCase) {
  const panel = document.querySelector('#custom-editor');
  const form = panel.querySelector('form');
  const people = panel.querySelector('#witness-fields');
  const fields = panel.querySelector('#case-fields');
  const message = panel.querySelector('#editor-status');
  const importBox = panel.querySelector('#case-json');
  const idea = panel.querySelector('#case-idea');
  const prompt = panel.querySelector('#case-prompt');
  const field = (name,label,long=false)=>'<label>'+label+(long?'<textarea name="'+name+'" required maxlength="2400"></textarea>':'<input type="text" name="'+name+'" required maxlength="2400">')+'</label>';
  fields.innerHTML = caseFields.map(([key,label,long])=>field(key,label,long)).join('');
  function addQuestion(witness, values={}) {
    const target = witness.querySelector('.question-fields');
    if (target.children.length>=8) { message.textContent='Een getuige kan maximaal acht vragen krijgen.'; return; }
    const row = document.createElement('div');
    row.className='question-row';
    row.innerHTML=field('question','Vraag')+field('answer','Antwoord',true)+
      '<details><summary>Vervolgvraag toevoegen</summary><label>Vervolgvraag<input type="text" name="follow-question" maxlength="2400"></label><label>Antwoord<textarea name="follow-answer" maxlength="2400"></textarea></label></details><button type="button" class="secondary" data-editor="remove-question">Verwijder vraag</button>';
    target.append(row);
    row.querySelector('[name="question"]').value=values.question??'';
    row.querySelector('[name="answer"]').value=values.answer??'';
    row.querySelector('[name="follow-question"]').value=values.followUp?.question??'';
    row.querySelector('[name="follow-answer"]').value=values.followUp?.answer??'';
    row.querySelector('details').open=Boolean(values.followUp);
  }
  function addWitness(values={questions:[{}]}) {
    if (people.children.length>=8) { message.textContent='Het dossier kan maximaal acht getuigen bevatten.'; return; }
    const witness = document.createElement('fieldset');
    witness.className='card witness-editor';
    witness.innerHTML='<legend>Getuige</legend>'+field('name','Naam')+field('role','Rol')+
      '<div class="question-fields"></div><div class="actions"><button type="button" class="secondary" data-editor="add-question">Voeg vraag toe</button><button type="button" class="secondary" data-editor="remove-witness">Verwijder getuige</button></div>';
    people.append(witness);
    witness.querySelector('[name="name"]').value=values.name??'';
    witness.querySelector('[name="role"]').value=values.role??'';
    values.questions.forEach(q=>addQuestion(witness,q));
  }
  function fill(raw) {
    readCase(raw);
    for(const [key] of caseFields) form.elements[key].value=raw[key];
    form.elements.supports.value=String(raw.supports);
    people.replaceChildren();
    raw.witnesses.forEach(addWitness);
  }
  function collect() {
    const data=new FormData(form);
    const raw=Object.fromEntries(caseFields.map(([key])=>[key,data.get(key)]));
    raw.supports=data.get('supports')==='true';
    raw.witnesses=Array.from(people.children,w=>{
      const value=(el,key)=>el.querySelector('[name="'+key+'"]').value;
      return {name:value(w,'name'),role:value(w,'role'),questions:Array.from(w.querySelectorAll('.question-row'),q=>{
        const question=value(q,'question');
        const answer=value(q,'answer');
        const followQuestion=value(q,'follow-question').trim();
        const followAnswer=value(q,'follow-answer').trim();
        return followQuestion || followAnswer
          ? {question,answer,followUp:{question:followQuestion,answer:followAnswer}}
          : {question,answer};
      })};
    });
    return raw;
  }
  function save(raw) {
    try { localStorage.setItem('rechtbank-eigen-dossier',JSON.stringify(raw)); }
    catch { return false; }
    return true;
  }
  try {
    const saved=localStorage.getItem('rechtbank-eigen-dossier');
    if(saved) fill(JSON.parse(saved));
  } catch { /* An unavailable or outdated draft does not block the editor. */ }
  if(!people.children.length) addWitness();
  panel.addEventListener('click',async event=>{
    const action=event.target.closest('button')?.dataset.editor;
    if(!action) return;
    message.textContent='';
    const witness=event.target.closest('.witness-editor');
    try {
      if(action==='add-witness') addWitness();
      if(action==='add-question') addQuestion(witness);
      if(action==='remove-question') event.target.closest('.question-row').remove();
      if(action==='remove-witness') witness.remove();
      if(action==='example') { fill(exampleCase); message.textContent='Het voorbeelddossier staat in de velden.'; }
      if(action==='prompt') {
        prompt.value='Bedenk een volledig nieuwe, fictieve, Nederlandstalige strafzaak voor een toegankelijk rechtbankspel. Vertrek van dit idee: '+(idea.value.trim()||'verzin zelf een originele situatie en beschuldiging')+'. Schrijf neutrale, duidelijke vragen met concrete antwoorden, geef beide partijen geloofwaardige standpunten en leg uit welke twijfel overblijft. Gebruik één tot acht getuigen en per getuige één tot acht vragen. Voeg waar zinvol per vraag een vervolg toe als optioneel followUp-object met question en answer. De speler hoort alleen de verklaringen die zij zelf opvraagt. Geef uitsluitend een geldig JSON-object. Gebruik exact deze velden en structuren, maar verzin alle inhoud opnieuw:\n'+JSON.stringify(exampleCase,null,2);
        prompt.hidden=false;
        prompt.focus(); prompt.select();
        try { await navigator.clipboard.writeText(prompt.value); message.textContent='De opdracht is gekopieerd. Open ChatGPT en plak de opdracht daar.'; }
        catch { message.textContent='Kopieer de geselecteerde opdracht en plak die in ChatGPT.'; }
      }
      if(action==='import') {
        const raw=JSON.parse(importBox.value.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''));
        fill(raw);
        message.textContent='Dossier ingeladen. Controleer de velden en start de zaak.';
      }
      if(action==='export') {
        const raw=collect();
        readCase(raw);
        importBox.value=JSON.stringify(raw,null,2);
        panel.querySelector('#json-tools').open=true;
        importBox.focus(); importBox.select();
        message.textContent='Kopieer het dossier om het te bewaren of te delen.';
      }
    } catch (error) {
      message.textContent=error instanceof SyntaxError?'Dit is geen geldig JSON-dossier. Plak het volledige antwoord, inclusief de accolades.':error.message;
    }
  });
  form.addEventListener('submit',event=>{
    event.preventDefault();
    try {
      const raw=collect();
      const dossier=readCase(raw);
      panel.hidden=true;
      startCase(dossier);
      if(!save(raw)) {
        panel.hidden=false;
        message.textContent='De zaak is speelbaar. Deze browser kan het dossier niet bewaren.';
      }
    } catch (error) { message.textContent=error.message; }
  });
}
