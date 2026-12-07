const briefs = [
  {id:'fiets', title:'De verdwenen fiets', place:'het schoolplein', owner:'een leerling', object:'fiets', article:'de fiets', offense:'Diefstal', allegation:'De fiets zonder toestemming meenemen met de bedoeling hem te houden.', act:'Wie nam de fiets mee?', intent:'Wilde die persoon de fiets houden?', prop:'een herkenbare sticker'},
  {id:'bord', title:'Het vernielde uithangbord', place:'de winkelstraat', owner:'een winkelier', object:'uithangbord', article:'het uithangbord', offense:'Opzettelijke beschadiging', allegation:'Het uithangbord van een winkel met opzet beschadigen.', act:'Wie beschadigde het bord?', intent:'Was de beschadiging opzettelijk?', prop:'een opvallende barst'},
  {id:'gitaar', title:'De gitaar van het buurthuis', place:'het buurthuis', owner:'de beheerder', object:'gitaar', article:'de gitaar', offense:'Diefstal', allegation:'De gitaar zonder toestemming meenemen met de bedoeling haar te houden.', act:'Wie nam de gitaar mee?', intent:'Wilde die persoon de gitaar houden?', prop:'een rood lint aan de koffer'}
];
const names = [
  ['Robin Maes','Amira Vos','Jo De Wilde','Inez Smet'],
  ['Luca Janssens','Nora Peeters','Bo Vermeulen','Milan De Vos'],
  ['Alex Jacobs','Aya Willems','Lou Martens','Sara De Backer']
];
function buildCase(brief, variant, cast, time) {
  const [suspect, owner, witness, keeper] = cast;
  const theft = brief.offense==='Diefstal';
  const event = theft ? brief.article+' meenam' : brief.article+' beschadigde';
  const supports = variant==='strong';
  const accident = variant==='intent';
  const timeText = 'om '+time;
  const statements = {
    identity: supports || accident
      ? 'Ik stond op een paar meter afstand in goed licht. Ik herkende '+suspect+' aan het gezicht en zag hoe die '+event+'.'
      : 'Ik zag een persoon met dezelfde jas als '+suspect+', maar ik zag het gezicht niet. Vanaf mijn plek kon ik de handeling niet zien.',
    intent: supports
      ? theft ? 'Ik hoorde die persoon tegen iemand zeggen: “Ik neem het mee, ik wil het houden.”' : 'Ik zag twee gerichte duwen. Na de eerste duw zette die persoon opnieuw aan.'
      : accident
        ? theft ? 'Ik hoorde: “Ik zet het binnen, anders wordt het nat.” Waar het daarna is gebleven, weet ik niet.' : 'Ik zag die persoon struikelen over een losse tegel en tijdens de val tegen het bord botsen.'
        : 'Ik hoorde geen gesprek en zag niet of het met opzet gebeurde.',
    record: supports || accident
      ? 'De opname van '+time+' toont een herkenbaar gezicht en dezelfde handeling. '+(accident ? 'De opname bevat geen geluid en toont niet wat er onmiddellijk voordien gebeurde.' : 'De opname begint pas kort voor de handeling en heeft geen geluid.')
      : 'De opname van '+time+' toont twee mensen met een vergelijkbare jas. De plek waar het gebeurde valt buiten beeld.'
  };
  return {
    ...brief, suspect, supports, theme:brief.id, variant,
    intro:'Bij '+brief.place+' meldt '+brief.owner+' '+(theft?'dat '+brief.article+' verdwenen is.':'schade aan '+brief.article+'.')+' '+suspect+' wordt verdacht. De melding kwam kort na '+time+' binnen.',
    photo:'Een dossierfoto toont '+brief.article+' met '+brief.prop+'. De foto is genomen '+(theft?'vóór de verdwijning.':'na de beschadiging.')+' Ze helpt het voorwerp te identificeren.',
    parties:[
      {statement:'De melding kwam kort na '+time+'. '+owner+' zegt dat '+suspect+' in de buurt was. Onderzoek of de getuigen en de opname de beschuldiging staven.'},
      {statement: accident ? suspect+' erkent de handeling, maar betwist de bedoeling. Onderzoek de omstandigheden vóór en tijdens de gebeurtenis.' : suspect+' betwist de beschuldiging. Onderzoek of de waarneming betrouwbaar is en of de bedoeling uit het bewijs volgt.'}
    ],
    witnesses:[
      {id:'noor', name:owner, role:'Melder en verantwoordelijke voor het voorwerp', questions:[
        ['Wat hebt u zelf vastgesteld?', 'Ik merkte de '+(theft?'verdwijning':'schade')+' '+timeText+' en herkende het voorwerp aan '+brief.prop+'.'],
        ['Hebt u de handeling gezien?', 'Nee. Ik zag '+suspect+' eerder in de buurt, maar was er tijdens de gebeurtenis niet bij.'],
        ['Toen u de '+(theft?'verdwijning':'schade')+' merkte, wist u toen ook wanneer het was gebeurd?', 'Nee. Ik weet wanneer ik het merkte. Hoe lang het daarvoor al gebeurd was, kan ik niet zeggen.',0]
      ]},
      {id:'sam', name:witness, role:'Getuige ter plaatse', questions:[
        ['Wat kon u zien en wie herkende u?', statements.identity],
        ['Waaruit leidt u de bedoeling af?', statements.intent],
        ['Had u de persoon de hele tijd in beeld?', supports || accident
          ? 'Ik zag de handeling van dichtbij. Wat die persoon daarvoor deed, heb ik niet gezien.'
          : 'Nee. Een geparkeerde bestelwagen ontnam me het zicht zodra die persoon de hoek omging.',0]
      ]},
      {id:'ines', name:keeper, role:'Beheerder van de camera', questions:[
        ['Wat is er op de beelden te zien?', statements.record],
        ['Hoe weet u of het tijdstip klopt?', 'Ik vergeleek het tijdstip op de camera met een testopname die ik dezelfde middag maakte. De klok liep hoogstens een minuut achter.'],
        ['Wat kan de opname niet bevestigen?', supports || accident
          ? 'Je ziet de handeling, maar zonder geluid kun je niet horen wat voordien gezegd is.'
          : 'De opname toont alleen wie voorbijliep. Je ziet niet wie bij het voorwerp kwam.',0]
      ]}
    ],
    analysis: supports
      ? 'De ooggetuige en de opname kunnen samen aantonen wie de handeling uitvoerde. Voor de bedoeling is de tweede verklaring van de ooggetuige belangrijk. Leg uit waarom je die verklaring betrouwbaar vindt.'
      : accident
        ? 'De herkenning en de opname kunnen de handeling aantonen. De verklaring over de omstandigheden geeft een concrete reden om aan de vereiste bedoeling te twijfelen.'
        : 'De melding en het beeldmateriaal plaatsen mensen in de buurt. De herkenning blijft onzeker en het dossier bevat geen directe waarneming van de bedoeling.'
  };
}
