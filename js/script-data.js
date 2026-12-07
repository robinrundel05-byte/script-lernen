/* SKRIPT-DATEN. Offizieller Lerntext aus den zwei Skript-Bildern (Einstieg und Angebot/Abschluss), wörtlich.
   Aufbau: phases[] mit lines[]. Jede Zeile:
     id, text (Wortlaut, so sprechen), cue (Stichwort des Kunden, optional), label (z. B. Variante 1, optional),
     einwand (Nummer des Einwands, optional), vor / nach (Regieanweisungen, optional), icon (kleines Symbol, optional).
   Regieanweisungen stehen NICHT im Wortlaut, sie werden separat dargestellt.
   {Leitung des Kunden von Anbieter für XY Preis} ist ein Platzhalter: dort setzt du die echten Daten des Kunden ein.
   Die Tipps pro Zeile stehen in coach-data.js (gleiche id). */
window.SKRIPT = {
  meta: {
    titel: "Vodafone Haustür Skript",
    stand: "Offizieller Wortlaut aus den Skript-Bildern (Einstieg und Angebot/Abschluss) und der Einwandbehandlung (KAIROS, 16 Einwände).",
    platzhalterHinweis: "{Leitung des Kunden von Anbieter für XY Preis} ist ein Platzhalter. Dort setzt du die echten Daten des Kunden ein, also seine Leitung, seinen Anbieter und seinen Preis. Die Zahlen 100er, Telekom, 55,90 € und 300er für 49,99 € im Bild sind Beispiele.",
    hinweisZahlen: "In den Live-Videos nennt der Trainer als Beispiel 100er für 54,99 auf 1000er für 49,99. Das sind nur Beispiele. Nimm immer die echten Daten vom Kunden."
  },
  phases: [
    {
      id: "einstieg", titel: "Einstieg", kurz: "Tür, Hallo, Umstellung",
      ziel: "In wenigen Sekunden klar machen, wer du bist und worum es geht, selbstverständlich und ohne Druck.",
      lines: [
        { id: "e1", text: "Halloooo, einmal von Vodafone. Sie wissen ja um was es geht, ne?!" },
        { id: "e2", text: "Es ging bei Ihnen nochmal darum, wie bei allen anderen Nachbarn in der Postleitzahl, dass wir aktuell mit anbieten umzustellen aufs Kabel- Glasfasernetz.", nach: "Pause" },
        { id: "e3", text: "Da bleibt alles gleich, ABER ab dem nächsten, spätestens was haben wir denn danach?! Oktober, können wir Sie dadurch 20% günstiger abrechnen." }
      ]
    },
    {
      id: "abrechnung", titel: "Abrechnung raussuchen", kurz: "Rechnung holen lassen",
      ziel: "Den Kunden dazu bringen, die letzte Internetabrechnung zu holen. Du führst, der Kunde sagt Ja.",
      lines: [
        { id: "a1", text: "Einmal im Monat bekommen Sie ja die Internetabrechnung zugeschickt, per Email?!", nach: "Ja nicken" },
        { id: "a2", text: "Die müssten Sie einmal kurz raussuchen, dann zeige ich Ihnen, was das für Sie bedeutet. Schauen Sie in Ruhe nach, ich warte kurz hier.", nach: "Weggucken und warten" }
      ]
    },
    {
      id: "angebot", titel: "Angebot", kurz: "Vergleich und Glasfaser",
      ziel: "Gemeinsam auf die Rechnung schauen, den Preisvorteil zeigen und den Wechsel auf Kabelglasfaser leicht erklären.",
      lines: [
        { id: "g1", text: "Super, da haben Sie ja gleich was gefunden, da können sich Ihre Nachbarn auf jeden Fall eine Scheibe von abschneiden!", icon: "😊" },
        { id: "g2", text: "Dann schauen wir einmal gemeinsam drüber…", icon: "👀" },
        { id: "g3", text: "Sie haben ja jetzt aktuell {Leitung des Kunden von Anbieter für XY Preis} die 100er Leitung von Telekom für 55,90€, ja?! und das erhöhen wir jetzt auf eine 300er Leitung für nur noch 49,99€." },
        { id: "g4", text: "Einen Unterschied zu vorher gibt es, wissen Sie welchen?!", nach: "Kunde an Schulter fassen", icon: "📶" },
        { id: "g5", text: "Na, Sie haben nur noch Kabelglasfaser im Haus. Das kann Ihnen aber völlig egal sein, Ihr Licht wird nicht grün und der Fernseher wird nicht schwarz-weiß.", icon: "💡 📺" },
        { id: "g6", text: "Nur Ihr ökologischer Fußabdruck wird gesenkt", nach: "Bein anheben und senken, dabei aufs Bein gucken mit Kunden", icon: "🌳 🦶" }
      ]
    },
    {
      id: "abschluss", titel: "Abschluss", kurz: "Aufnehmen und rein",
      ziel: "Selbstverständlich zur Aufnahme überleiten und die Wahl so stellen, dass beide Antworten zum Abschluss führen.",
      lines: [
        { id: "s1", text: "Ich muss das ganze nur einmal aufnehmen, wollen wir das kurz hier machen oder haben Sie ein Stück Tisch frei?!", nach: "Dabei auf Boden zeigen und danach mit ausgestreckter Hand an Ihm vorbei ins Haus/ Wohnung", icon: "👉" }
      ]
    },
    {
      id: "einwand", titel: "Einwandbehandlung", kurz: "16 Einwände", gruppe: "einwand",
      ziel: "Die 16 häufigsten Einwände an der Tür und die offiziellen Antworten, Wort für Wort.",
      lines: [
        { id: "ew01", einwand: 1, cue: "Kein Interesse.", text: "Natürlich haben Sie kein Interesse, hätten Sie Interesse gehabt, dann wären Sie selber schon gewechselt. Dann müsste ich überhaupt nicht hier sein und hätte gar keinen Job. Deshalb auf jeden Fall erstmal vielen Dank dafür. Aber was Sie jetzt einmal ganz kurz heraussuchen müssten wäre die letzte Internetabrechnung, die brauche ich einmal ganz kurz bitte." },

        { id: "ew02", einwand: 2, cue: "Boah, da hab ich jetzt echt keinen Bock darauf!", text: "Herr Müller, denken Sie ich habe Bock, ich muss hier den ganzen Tag die Treppen hoch und runter tigern und meinen Job machen, natürlich ist es auch mal anstrengend, aber ich war letzte Woche schon mal da gewesen, da waren Sie leider nicht zu Hause, jetzt bin ich extra ein zweites Mal gekommen und jetzt haben Sie keinen Bock, oder was? Ein drittes Mal komme ich garantiert nicht nochmal, deswegen schauen Sie jetzt mal bitte kurz nach der letzten Internetabrechnung, dauert 2 Minuten, ich bin kurz beim Nachbarn, die suchen gerade auch schon und dann treffen wir uns gleich wieder hier, ich klopfe dann nochmal, bis gleich!" },

        { id: "ew03", einwand: 3, cue: "Ich habe keine Zeit!", text: "Herr Müller, ich war letzte Woche Mittwoch schon einmal da gewesen, da waren Sie leider nicht zu Hause, deswegen bin ich jetzt extra vom Chef noch ein zweites Mal herausgeschickt worden. Ein drittes Mal würde ich ungern wiederkommen. Deswegen machen wir jetzt einfach folgendes, ich bin kurz beim Nachbarn und dann komme ich in 5 Minuten nochmal wieder, Sie haben die Internetabrechnung in der Hand und ich zeige Ihnen, was das dann für Sie bedeutet." },

        { id: "ew04a", einwand: 4, label: "Behandlungsmöglichkeit 1", cue: "Ich will aber gar nicht wechseln!", text: "Darum geht es doch gerade aber gar nicht. Es geht darum, dass wir gerade mit anbieten umzustellen aufs Kabelglasfasernetz. Also eine gute Nachricht, alles bleibt gleich … usw." },
        { id: "ew04b", einwand: 4, label: "Behandlungsmöglichkeit 2", cue: "Ich will aber gar nicht wechseln!", text: "Ja natürlich wollen Sie nicht wechseln, deswegen bin ich ja überhaupt auch da, wenn Sie von selbst wechseln wollen würden, hätten Sie das ja schon längst gemacht, sonst hätte ich ja überhaupt keinen Job. Deswegen machen wir jetzt folgendes, schauen Sie mal bitte nach der letzten Abrechnung, die brauchen wir jetzt einmal, dann zeige ich Ihnen was es für Sie bedeutet und dann stellen wir eines von zwei Dingen fest. Entweder stellen wir fest, dass Sie schon einen fantastischen Tarif haben oder aber wir stellen fest, dass Sie gleich einen besseren haben. Deswegen, schauen Sie mal nach der letzten Abrechnung und dann werden Sie sich auf jeden Fall freuen." },

        { id: "ew05", einwand: 5, cue: "Ich brauche kein schnelles Internet", text: "Darum geht es doch gar nicht, Frau Müller. Es geht einfach nur darum, dass wir Sie ab dem nächsten spätestens übernächsten Monat einen Ticken günstiger abrechnen wollen. Und dafür müssten Sie jetzt einmal ganz kurz die letzte Internetabrechnung heraussuchen. Schauen Sie mal bitte ganz kurz nach, das werden Sie sich freuen." },

        { id: "ew06", einwand: 6, cue: "Internet Anbieter XY habe ich doch gar nicht", text: "Natürlich haben Sie das gerade noch nicht, weil wenn Sie das schon hätten, dann müsste ich ja gar nicht heute hier sein und hätte gar keinen Job. Also meinen Job haben Sie auf jeden Fall erhalten, vielen Dank dafür. Aber schauen Sie mal bitte ganz kurz nach der letzten Internet- und Telekommunikations-Abrechnung, dann zeige ich Ihnen einmal, was das für Sie bedeutet, das werden Sie sich wirklich freuen." },

        { id: "ew07", einwand: 7, cue: "Ich habe kein Internet", text: "Ah, super dann ist das ja noch besser, dann ist heute Ihr Glückstag. Gut, dass ich heute da bin, da müssen wir einmal nur ganz kurz einen Blick auf die Kabelanschlussdose werfen, ob das bei Ihnen alles technisch möglich ist. Soll ich die Schuhe ausziehen oder anlassen?" },

        { id: "ew08a", einwand: 8, label: "Variante 1", cue: "Ich bin seit 20 Jahren bei Anbieter XY", text: "Ja natürlich sind Sie seit 20 Jahren bei der Firma und genau deswegen sind wir ja gerade da. Deswegen müssten Sie bitte einmal ganz kurz die letzte Internetabrechnung holen, da werden Sie sich richtig freuen." },
        { id: "ew08b", einwand: 8, label: "Variante 2", cue: "Ich bin seit 20 Jahren bei Anbieter XY", text: "Ja natürlich sind Sie ja gerade da, weil die Telekom hat keinen extra Außendienst, und schickt niemanden zu Ihnen nachhause der Sie vor Ort berät. Das machen nur wir und dementsprechend sind wir gerade da, um Sie günstiger abzurechnen und die Internetleistung zu verbessern. Schauen Sie mal bitte ganz kurz nach der letzten Telekommunikationsabrechnung, da werden Sie sich auf jeden Fall richtig freuen." },

        { id: "ew09a", einwand: 9, label: "Erst nachfragen", cue: "Ich habe schlechte Erfahrungen mit Anbieter XY", text: "Oh Mensch, was ist denn passiert?" },
        { id: "ew09b", einwand: 9, label: "Dann sagst du", cue: "Ich habe schlechte Erfahrungen mit Anbieter XY", text: "Super dass Sie das sagen, genau das habe ich damals als ich angefangen habe bei der Firma auch erkannt und deswegen ist ein ganz frischer neuer Schwung hereingekommen aus neuen Leuten tatsächlich. Die sorgen dafür, dass der Service wirklich steigt und deswegen gibts mittlerweile ja auch einen Außendienst wie mich, der jetzt gerade hier bei Ihnen tatsächlich vor Ort ist. Wissen Sie aber auch, warum meine Firma das den Kunden nur ungern sagt, dass es auch die Möglichkeit gibt uns herauszuschicken? Na, weil es natürlich extrem teuer ist uns zu bezahlen. Und die Firma will das nicht um Lasten auf die Kunden in Form von erhöhten Abschlägen und erhöhten Preisen, sondern dass immer aus dem eigenen Kontingent bezahlen. Aber, weil wir mehr Fokus auf Service mittlerweile legen gibts tatsächlich uns, die extra zu Ihnen herausgeschickt werden, weswegen Sie jetzt den nettesten Berater aus dem ganzen Bodenseekreis an Ihrer Seite haben und dementsprechend bin ich da 100 % für Sie da, also das sollte kein Problem sein. Schauen Sie mal bitte ganz kurz nach der letzten Internetabrechnung, da werden Sie sich freuen und Sie machen mal eine richtig gute Erfahrung." },

        { id: "ew10a", einwand: 10, label: "Erst nachfragen", cue: "Ich war schon bei euch, das war die Hölle!", text: "Wie lange ist denn das her mittlerweile?" },
        { id: "ew10b", einwand: 10, label: "Dann sagst du", cue: "Ich war schon bei euch, das war die Hölle!", text: "Ja dann ist das ja komplett klar, da waren die ganzen Leitungen ja auch noch komplett verrostet und veraltet und dementsprechend wurden die mittlerweile modernisiert. Deswegen bin ich ja auch nochmal gerade da, weil wir mittlerweile eine der besten Leistungen haben, die Sie sich vorstellen können. Damals war das alles noch ein bisschen veraltet, heute wurde es neu gemacht, deswegen werden wir gerade jetzt extra herausgeschickt. Das ist so ein bisschen wie bei Audi. In den 70er 80er Jahren war das eins der unbeliebtesten Autos überhaupt, heutzutage ist es einer der beliebtesten Autos, weil Sie absolut für Fortschritt und Technik stehen und den Rückstand aufgeholt haben, den Sie wett zu machen hatten. Deswegen machen wir Folgendes, Sie sind sowieso der Chef, Nein sagen können Sie immer noch. Wenn Sie einmal ganz kurz Ihre letzte Internetabrechnung herausholen, dann zeige ich Ihnen, was das einmal für Sie bedeutet. Und ich garantiere Ihnen, Sie werden sich ärgern, dass Sie nicht schon letztes Jahr wieder zu uns gekommen sind. Schauen Sie mal ganz kurz bitte nach." },

        { id: "ew11a", einwand: 11, label: "Erst nachfragen", cue: "Ich ziehe hier eh bald aus", text: "Ach, was, Sie hauen hier ab? Ist doch eine schöne Gegend, wohin gehts denn?" },
        { id: "ew11b", einwand: 11, label: "Alternative zum Nachfragen", cue: "Ich ziehe hier eh bald aus", text: "Mensch, das ist hier doch eine schöne Gegend, die haben Sie sich doch gut ausgesucht." },
        { id: "ew11c", einwand: 11, label: "Dann sagst du", cue: "Ich ziehe hier eh bald aus", text: "Aber gut, wenn Ihnen das hier nicht so gefällt. Sie müssen sich ja sowieso für die neue Wohnung um einen neuen Anschluss kümmern. Und dementsprechend machen Sie sich da mal gar keinen Kopf. Wir nehmen das hier jetzt einmal mit auf, dadurch werden Sie einen Ticken günstiger abgerechnet und haben jetzt schon schnelleres Internet. Und wenn Sie dann umziehen, können Sie sowieso den Vertrag ganz normal einfach mitnehmen. Und rein angenommen es gibt dort keinen Kabel-Glasfaser-Ausbau, da ist das technisch nicht umzusetzen, dann haben Sie sowieso ein Sonderkündigungsrecht und dann geht es gar nicht erst los." },

        { id: "ew12", einwand: 12, cue: "Du bist doch ein Betrüger", text: "Frau Müller, Sie glauben doch nicht im Ernst, dass ich mir in meiner Freizeit diese rote Jacke anziehe, an fremden Haustüren klingel und darauf hoffe, dass irgendjemand mir eine Internetabrechnung bringt. Was habe ich denn davon? Ich glaube, ich habe Besseres zu tun in meiner Freizeit. Deswegen können Sie gerne sich ein Foto machen zur Sicherheit von meinem Dienstausweis. Sie können auch von meinem Personalausweis ein Foto machen oder direkt bei der Firma anrufen und sich bestätigen lassen das ich wirklich vom Außendienst da bin, oder wir machen einfach ein Selfie zusammen, dann haben Sie mich auf Kamera. Ja, das ist wirklich alles ok. Ich finde es auch super, dass Sie so vorsichtig sind, denn es gibt ja wirklich die ein oder andere schlimme Person oder wirklich viele Betrüger heutzutage, da muss man ja echt aufpassen. Aber hier können Sie sich sicher sein, dass wirklich alles im rechten Lot ist. Das einzige, was ich jetzt einmal brauche, ist die letzte Internetabrechnung, die müssten Sie bitte einmal ganz kurz heraussuchen." },

        { id: "ew13a", einwand: 13, label: "Variante 1", cue: "Das kommt mir aber seltsam vor", text: "Was kommt Ihnen denn daran seltsam vor? Seit über 10 Jahren haben wir hier mittlerweile einen Außendienst. Das müssten Sie eigentlich in- und auswendig kennen. Entweder waren Sie in den letzten 10 Jahren wo wir hier waren nicht zu Hause oder Sie haben das irgendwie einfach tatsächlich verpasst oder wir sind an Ihnen vorbeigerannt. Aber es ist wirklich absolut alles OK. Von daher können Sie sich sicher sein, dass alles passt. Schauen Sie mal bitte ganz kurz nach der letzten Internetabrechnung, da werden Sie sich freuen." },
        { id: "ew13b", einwand: 13, label: "Variante 2", cue: "Das kommt mir aber seltsam vor", text: "Wissen Sie, warum Ihnen das seltsam vorkommt? Nein? Weil unsere Firma das nicht wirklich an die große Glocke hängt, dass wir einen Außendienst haben. Wollen Sie auch wissen, warum das so ist? Ja! Wollen Sie die ehrliche Antwort, oder die, die gut klingt? Weil wir natürlich sehr viel Geld kosten und dementsprechend die Firma ungern uns immer wieder zu den Kunden schicken möchte. Weil dementsprechend natürlich auch eine horrende Kostenrechnung für die entsteht, obwohl der Service für Sie am Ende dabei besser ist. Und dementsprechend haben wir uns aber, entschlossen mehr Fokus auf Kundenqualität zu legen, weswegen wir erneut und häufiger herausgeschickt werden, sodass Sie die bestmögliche Serviceleistung haben, die Sie sich vorstellen können. Frau Müller, ich finde es gut, dass Sie so vorsichtig sind. Man muss ja heutzutage tatsächlich aufpassen. Aber ich trage ja hier meine Jacke nicht zum Spaß und klingel in meiner Freizeit an irgendwelchen Haustüren, um Sie dann nach der Internetabrechnung zu fragen. Ich will auch gar nicht bei Ihnen rein. Sie ganz kurz in Ruhe gucken. Machen Sie das bitte einmal. Sie können ruhig die Tür nochmal zu machen und einen Schrank davorstellen. Ich will nicht rein bei Ihnen. Und ich warte hier einmal kurz so lange. Bis gleich." },

        { id: "ew14", einwand: 14, cue: "Die Leistung kommt eh nicht an", text: "Von welcher Leistung sprechen Sie denn? Was brauchen Sie denn? Ja gut bei 1 Gbit würde ich auch nicht meine Hand ins Feuer für legen, dass das auch immer hier ankommt. Aber wenn wir mal ganz ehrlich sind, es braucht kein Mensch heutzutage 1 Gbit um ein funktionierendes Internet zu haben. Was würde Ihnen denn reichen? Wahrscheinlich eine 100.000er-Leitung. So und genau deswegen bin ich ja gerade da. Wir wollen Sie einfach günstiger abrechnen und im gleichen Zug umstellen auf das Kabel-Glasfaser-Netz. Was garantiert, dass die Leistung tatsächlich bei Ihnen ankommt. Deswegen schauen Sie mal bitte ganz kurz nach der letzten Telekommunikationsabrechnung. Da werden Sie sich freuen und dann zeige ich Ihnen einmal, was da passiert. Schauen Sie mal ganz kurz nach, bitte." },

        { id: "ew15a", einwand: 15, label: "Teil 1", cue: "Ich brauche keinen Receiver", text: "Wissen Sie was Frau Müller, der Receiver wird immer mit dazu geliefert. Weil wenn Sie sich mal kurz zurückerinnern, vor ein paar Jahren war es ja so gewesen, dass von analog auf digital umgestellt wurde. Erinnern Sie sich?" },
        { id: "ew15b", einwand: 15, label: "Teil 2", text: "So und deswegen liefern wir immer einen Receiver mit dazu, dass das Signal auch umgewandelt werden kann. Falls es mal Probleme gibt, dass Sie ein digitales Produkt da haben und dementsprechend immer entspannt Fernsehen schauen können." },

        { id: "ew16", einwand: 16, cue: "Ich rufe die Polizei", text: "Frau Müller, das können Sie gerne machen, das wird aber zu rein gar nichts führen. Das liegt ja auch nur daran, dass Sie mir unterstellen, dass ich nicht von der Firma tatsächlich bin, sondern Sie glauben, dass ich irgendein Betrüger bin oder was auch immer. Schauen Sie mal, hier haben Sie direkt meinen Ausweis, davon können Sie sich gerne ein Foto machen. Sie können auch gerne von meinem Personalausweis ein Foto machen. Wir können auch direkt bei der Firma zusammen anrufen, dann können Sie sich bestätigen lassen, dass ich vom offiziellen Außendienst da bin, oder wir machen ein Selfie zusammen und dann haben Sie mich auf Kamera. Am Ende des Tages bin ich aber gerade wirklich nur da, weil wir gerade anbieten umzustellen aufs Kabelglasfasernetz. Dementsprechend brauche ich da einmal ganz kurz von Ihnen die letzte Telekommunikationsabrechnung. Schauen Sie mal bitte einmal ganz kurz nach." }
      ]
    }
  ],
  /* Erklärende Hinweise aus der Einwandbehandlung (offizielle Unterlage), je Einwand. */
  einwandTipps: {
    1: ["Am besten ist es, wenn du diese Aussage einfach überhörst und weiter pitchst.", "Hier dennoch ein paar Sätze, mit denen du auf diesen Einwand antworten kannst."],
    2: ["Sag ihm, du hast auch keinen Bock. Wenn du einen Kunden drehen möchtest, der keinen Bock hat, dann musst du ihm, genauso wie beim Thema Zeit, einen Vorwurf machen und ihm das Gefühl geben, dass es offiziell ist.", "Wenn der Kunde sagt, er hat keinen Bock, kann man ruhig das mit den 2 Minuten einbeziehen, dann geht es für den Kunden ein bisschen schneller und gleichzeitig mit dem Vorwurf spiegelst du ihm, dass du ebenfalls keinen Bock hast."],
    3: ["Einer der häufigsten Einwände von Kunden an der Tür.", "Was musst du verstehen? Es ist eine LÜGE. Er hat einfach nur keinen Bock.", "Eigentlich musst du diesen Einwand nicht behandeln. Du musst dem Kunden einen Vorwurf machen.", "Bevor du dich mit „es dauert doch auch nur 2 Minuten“ rechtfertigst, nimmst du die „Bossposition“ ein und sagst ihm stattdessen folgendes:", "Relativ simpel. Nicht auf das Thema Zeit eingehen, sondern einen Vorwurf machen, dass du schon mal dagewesen bist, dadurch hat der Kunde ein kleines schlechtes Gewissen und dadurch macht er eher das, was du sagst, denn: Sein Kein-Bock-Denken ist sofort raus."],
    4: ["Bester Tipp dazu: Einfach überhören. Einfach weitermachen.", "Zu Möglichkeit 1: Und einfach weitermachen.", "Zu Möglichkeit 2: Und/Oder einfach überhören. Wenn der Kunde immer noch zweifelt und diese Zweifel äußert, fülle einfach weiter den Vertrag aus und gehe ganz normal weiter vor, die Kunden sind IMMER glücklich am Ende."]
  },
  /* Live Vorbild: so klingt es, wenn der Trainer es spricht (aus den beiden Videos). Nicht zum Auswendiglernen des Wortlauts, sondern als Klangbeispiel. */
  live: [
    {
      id: "v2", titel: "Video 2: Einstieg, allein an der Tür",
      beispiel: "Beispielzahlen im Video: ab Oktober, 20 Prozent günstiger.",
      schritte: [
        { r: "reg", t: "Pause, Tür geht auf." },
        { r: "sag", t: "Hallo." },
        { r: "sag", t: "Einmal die Vodafone. Sie wissen ja, worum es geht, ne? Nicht? Okay. Es ging nur nochmal bei Ihnen darum, wie bei allen anderen Nachbarn der Postleitzahl, dass wir aktuell mit anbieten, umzustellen aufs Kabel-Glasfasernetz. Da bleibt alles gleich. Aber ab dem nächsten Monat, spätestens, was haben wir danach, äh, Oktober, können wir Sie dadurch 20 Prozent günstiger abrechnen. Einmal im Monat bekommen Sie immer die Internetabrechnung zugeschickt, ne?" },
        { r: "reg", t: "Pause." },
        { r: "kun", t: "Ja." },
        { r: "reg", t: "Pause." },
        { r: "sag", t: "Per E-Mail, ne?" },
        { r: "reg", t: "Pause." },
        { r: "sag", t: "Genau. Die bitte nur einmal kurz raussuchen. Ich warte kurz hier, ja? Bis gleich." }
      ],
      auftritt: [
        "Direkt, selbstverständlich und energisch. Eher zügig, damit du die Führung behältst.",
        "Pause nach dem Hallo. Dann erst weiter.",
        "Stark betont: Kabel-Glasfasernetz und 20 Prozent günstiger.",
        "Der Trainer tut so, als würde er den Monat kurz überlegen (Oktober). Das klingt spontan und nicht auswendig gelernt.",
        "Er beantwortet Ja und Genau selbst und nickt dabei, damit der Kunde mitnickt.",
        "Tablet in der linken Hand, ruhiger Blickkontakt.",
        "Kleine abwinkende Handbewegung bei Nicht? Okay.",
        "Breite Geste nach vorne und oben bei allen anderen Nachbarn.",
        "Flache ruhige Hand nach unten bei Da bleibt alles gleich.",
        "Bei der Frage zur Abrechnung zeigt er zum Kunden und nickt.",
        "Am Ende geht er einen kleinen Schritt zurück und schaut aufs Tablet. Er geht davon aus, dass der Kunde die Rechnung holt."
      ]
    },
    {
      id: "v1", titel: "Video 1: Angebot und Abschluss, Kunde im Gespräch",
      beispiel: "Beispielzahlen im Video: 100er für 54,99 auf 1000er für 49,99. Im Skript-Bild: {Leitung des Kunden von Anbieter für XY Preis} die 100er Leitung von Telekom für 55,90€ auf eine 300er Leitung für nur noch 49,99€.",
      schritte: [
        { r: "sag", t: "Perfekt, da haben Sie gleich ins Schwarze getroffen, ne? Wunderbar. Da können sich die Nachbarn auf jeden Fall 'ne Scheibe von abschneiden. Schauen wir mal gemeinsam drüber. Also, Sie haben ja aktuell die 100er Leitung für 54,99. Das Ganze erhöhen wir jetzt auf 'ne 1000er Leitung, und dafür zahlen Sie noch 49,99. Es gibt bloß einen Unterschied zu vorher. Wissen Sie, welchen?" },
        { r: "kun", t: "Kunde schüttelt den Kopf." },
        { r: "sag", t: "Dass Sie nun ein reines Glasfasernetz haben. Kann Ihnen aber völlig egal sein, Licht wird nicht grün, fängt auch nicht komisch an zu riechen. Bloß der ökologische Fußabdruck, der wird einmal gesenkt. Ich muss das Ganze nur einmal kurz aufnehmen. Wollen wir das Ganze kurz hier machen, oder haben Sie 'n Stuhl, Tisch frei?" },
        { r: "kun", t: "Stuhl, Tisch frei." },
        { r: "sag", t: "Super, dann gehen wir kurz rein." }
      ],
      auftritt: [
        "Sicher, glatt und freundlich. Mittleres bis zügiges Tempo, es fließt wie eine eingeübte Routine.",
        "Betont werden die Zahlen: 100er, 1000er, 49,99.",
        "Bewusste Pause nach Wissen Sie, welchen?",
        "Mappe in der linken Hand. Blickkontakt und ein warmes Lächeln.",
        "Bei Schauen wir mal gemeinsam drüber schaut er in die Mappe.",
        "Spielerisch abwinkende Hand beim Witz Licht wird nicht grün.",
        "Am Ende Handbewegung hin und her für die Wahl hier oder drinnen, dabei leicht nach vorne lehnen."
      ]
    }
  ]
};
