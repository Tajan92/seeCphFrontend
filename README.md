# seeCph – Frontend

seeCph er en event side, hvor man kan finde events der foregår i København og omegn. Det er bliver hentet events fra diverse api'er og det er muligt for organizationer registrere sig og oprette events manuelt, det kræver dog en godkendelse af admin.
Man kan finde frem til events gennem søgning i enten fritekst og / eller ved valg af diverse filtre. Som bruger er det muligt at oprette sig og makere events man finder interressant.
Der er ingen salg gennem websiden, det er udelukkende henvisninger til siden eventet udbydes fra.

Live: [cph.theisrud.dk](https://cph.theisrud.dk)

## Hvad kan siden bruges til?

**For alle besøgende**
- Se udvalgte highlights på forsiden og søge hurtigt efter *hvad*, *hvornår* og *hvor*
- Finde events med fritekstsøgning og filtre for kategori, underkategori, dato og område
- *Last Call*: se hvad der sker i dag, i morgen, i weekenden eller de næste 7 dage
- Vende et eventkort for at læse beskrivelsen og gå videre til billetsiden

**For brugere (attendees)**
- Oprette en profil og logge ind
- Stjernemarkere events og se dem samlet på sin egen side
- **Mulighed for at slette egen konto er under udvikling.**

**For arrangører (organizers)**
- Oprette, redigere og slette egne events
- Oprette annoncer, så et event bliver fremhævet på forsiden
- En arrangørprofil skal godkendes af en admin, før den kan bruges
- **Mulighed for at slette egen konto er under udvikling.**

**For administratorer**
- Godkende eller afvise nye arrangører
- Administrere events, annoncer, arrangører og brugere

## Teknologi

- React 19 med React Compiler, bygget med Vite
- React Router til navigation
- CSS Modules til styling
- Data hentes fra seeCph REST API'et (Java/Javalin), og login sker med JWT
- Adressesøgning via DAWA (Danmarks Adressers Web API)
