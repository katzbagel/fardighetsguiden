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

I beskrivningen (`desc`) blir en tom rad (`\n\n`) ett nytt stycke, och rader som börjar med `- ` blir en punktlista. Skriv korta stycken med en sak i varje. Använd en lista när något har flera delar.

Riktlinjer för texten:
- korta meningar, en sak i taget
- vanliga ord, och fackord förklarade i `GLOSS`
- "du" till eleven, och verb först i instruktioner ("Tryck på …", "Välj …")
- ingen text med bara versaler

## Design
Färgerna ligger som variabler i början av `<style>` (`--ink`, `--green`, `--t1` … `--t4` för teman). Mörkt läge byter värdena i `@media screen and (prefers-color-scheme:dark)`. Utskrift är alltid ljus, och varje checklista ska rymmas på en A4.

Brödtexten är 17 px med radavstånd 1,6 och högst cirka 70 tecken per rad. Allt som går att trycka på är minst 44 px högt. Testa i mobilbredd (390 px) och datorbredd (1280 px), i ljust och mörkt läge.
