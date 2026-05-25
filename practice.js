const gyumolcsok = ["Alma","Körte","Szilva","Barack"]
gyumolcsok.forEach(gyumolcs => { console.log(gyumolcs)})
;
const nagyBetuk = gyumolcsok.map(gyumolcs => {
    return gyumolcs.toUpperCase()
})
console.log(nagyBetuk)

const szamok = [1,2,3,4,5]
const duplaSzamok = szamok.map(szam => { return szam*2})
console.log(duplaSzamok)
// MA TANULTAM:
// 1. Tömb — elemek listája
// 2. for ciklus — végigmegy az elemeken
// 3. forEach — modernebb, tisztább
// 4. map — új tömböt ad vissza, átalakítja az elemeket
// 5. return — kiveszi az eredményt a függvényből
// 6. console.log — fejlesztői eszköz, nem a felhasználónak szól