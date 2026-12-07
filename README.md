# Färdighetsguiden (arbetsnamn)

En gratis och interaktiv katalog över omvårdnadstekniska och medicintekniska färdigheter för undersköterskeelever och deras lärare.

Varje färdighet har:
- en beskrivning och punkter att tänka på
- en kort patientberättelse med reflektionsfrågor
- en länk till Vårdhandboken för aktuella rutiner (vi länkar, vi kopierar inte text därifrån)
- vanliga misstag, ord att kunna (tryck på understrukna ord) och en kunskapskoll
- en uppläsningsknapp (webbläsarens talsyntes, svensk röst om den finns)
- en utskrivbar checklista för handledare (`#checklista/<id>`), byggd på Vårdhandbokens tillvägagångssätt men skriven med egna ord
- ibland en interaktiv övning, till exempel blodtrycksmätare (visa, öva, mät själv med pump och skruv), manschettplacering, pulsräkning, kapillärt blodsocker och venprov med rörordning

> **Allt innehåll är utkast** och ska granskas av lärare innan det används i undervisningen.

## Köra lokalt
Öppna `index.html` i en webbläsare. Inget behöver installeras.

## Innehåll
Färdigheterna ligger i listan `SKILLS` i `index.html`. Tanken är att flytta dem till egna datafiler och senare ge lärare ett sätt att redigera utan att röra koden.

## Bilder
Bilderna i `img/` är skapade med Gemini och utklippta för appen. Armbilden i venprovet används som bakgrund.

## Utan nät
`sw.js` sparar sidan och bilderna i webbläsaren efter första besöket. Byt `VERSION` i `sw.js` när du lägger till nya filer.

## Lättläst
Texterna i `SKILLS` skrivs på lättläst svenska. `[[ord]]` blir ett förklarat ord (förklaringen står i `GLOSS`) och `**text**` blir fetstil. Använd fetstil bara för det allra viktigaste.
