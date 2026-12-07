const civilCase = {
  civil:true,
  title:'De fiets bij de sportclub',
  offense:'Schadevergoeding',
  suspect:'Bram Verhaegen',
  claimant:'Lotte Maes',
  allegation:'Lotte vraagt dat Bram € 180 betaalt voor het herstel van haar achterwiel.',
  intro:'Na de training vindt Lotte haar fiets op de grond bij de sportclub. Haar buur Bram heeft er net een materiaalwagen verplaatst. Bram zegt dat het achterwiel misschien al beschadigd was.',
  act:'Heeft Bram onvoorzichtig met de materiaalwagen gereden en daardoor het achterwiel beschadigd?',
  intent:'Is € 180 voor het herstel van die schade voldoende bewezen?',
  exhibitLabel:'Factuur van de fietsenmaker',
  photo:'De betaalde factuur vermeldt € 180 voor een nieuw achterwiel inclusief montage. Het voorwiel staat niet op de factuur. De factuur vermeldt niet hoe het achterwiel beschadigd raakte.',
  supports:true,
  analysis:'De waarneming van de botsing helpt om Brams handeling aan de val te koppelen. De trainer beschrijft de toestand van het achterwiel vlak voordien. De fietsenmaker en de factuur helpen om de herstelkosten te beoordelen. Geen van die bronnen beantwoordt op zichzelf alle vragen.',
  parties:[
    {id:'om', name:'Yara De Smet', role:'Advocaat van Lotte · eisende partij', seat:'Advocaat van Lotte', action:'Hoor de advocaat van Lotte',
      statement:'Lotte vraagt vergoeding van haar herstelkosten. Bram duwde een materiaalwagen langs het fietsenrek. Een getuige zag de fiets omvallen. Lotte heeft de rekening van de fietsenmaker betaald.'},
    {id:'def', name:'Mila Van den Broeck', role:'Advocaat van Bram · verwerende partij', seat:'Advocaat van Bram', action:'Hoor de advocaat van Bram',
      statement:'Bram erkent dat hij de wagen verplaatste. Hij hoorde de fiets vallen, maar zag niet wat de wagen raakte. Lotte klaagde eerder over een wiel. De factuur alleen bewijst niet dat Bram deze schade veroorzaakte.'}
  ],
  closing:[
    'Lotte vraagt alleen de herstelkosten van het achterwiel. Weeg de waarneming van de botsing, de toestand van de fiets voordien en de factuur samen.',
    'Vraag je af welk wiel eerder problemen gaf. Kijk of de verklaringen en de factuur samen aantonen dat juist deze schade door de val is ontstaan.'
  ],
  witnesses:[
    {id:'adele', name:'Adèle Van Acker', role:'Vrijwilliger bij de sportclub', questions:[
      ['Wat zag u vlak bij het fietsenrek?', 'Bram duwde de wagen door de smalle doorgang. De metalen hoek van de wagen raakte Lottes fiets. De fiets viel op zijn rechterkant.'],
      ['Kon u de schade meteen zien?', 'Ik zag dat de fiets viel. Van waar ik stond, kon ik het achterwiel niet goed zien.'],
      ['Had Bram ruimte om langs de fiets te rijden?', 'Aan de andere kant van de sporthal was de doorgang breder. Hier was er amper ruimte tussen de wagen en het rek.',0]
    ]},
    {id:'raf', name:'Raf Willems', role:'Trainer bij de sportclub', questions:[
      ['Wat weet u over het wiel vóór de training?', 'Lotte vroeg me bij aankomst naar een tik in haar fiets. Ik heb beide wielen los van de grond gedraaid. Het achterwiel draaide recht.'],
      ['Welk wiel maakte dan geluid?', 'Het voorwiel. Daar tikte het spatbord tegen de band. Ik heb het spatbord rechtgezet.',0]
    ]},
    {id:'els', name:'Els De Vos', role:'Fietsenmaker', questions:[
      ['Wat hebt u vastgesteld bij de herstelling?', 'De velg van het achterwiel was zo ver verbogen dat ik hem niet veilig kon rechten. Ik heb het achterwiel vervangen.'],
      ['Hoe is het bedrag van € 180 opgebouwd?', 'Het vervangwiel kostte 140 euro. De montage kostte 40 euro. Ik heb geen werk aan het voorwiel aangerekend.',0],
      ['Kunt u zeggen wie het wiel beschadigde?', 'Nee. Ik kan de schade en mijn herstelling uitleggen. Ik was niet bij de sportclub.']
    ]}
  ]
};
