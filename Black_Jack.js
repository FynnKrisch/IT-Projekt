// 0. Alle Variabeln hinzufügen 

money = 1000;
bet = 0;
p_img = 1;
p_img_length = 0;
d_img = 1;
kartenStapel = [];
d_img_1_back = {};
p_img_wert = 0;
d_img_wert = 0;
p_asse_count = 0;
d_asse_count = 0;




// 1. Einsatz hinzufügen Funktion
function addChip(chipValue) {
    //1.1. Überprüfen, ob genug Geld vorhanden ist
    if (money - chipValue < 0) {
        alert("Du hast nicht genug Geld!");
        return;
    }

    //1.2. Animation des Chips von Geld zu Einsatz
    const colors = {1: "white", 5: "red", 10: "blue", 25: "green", 100: "black"};
    const color = colors[chipValue];
    
    //1.3. Finde den Chip oben (Quelle) und den Chip unten (Ziel)
    const sourceIdx = [1, 5, 10, 25, 100].indexOf(chipValue);
    const source = document.querySelector('.div_chips_money').children[sourceIdx];
    const target = document.querySelector('.div_chips_bet').children[sourceIdx];
    
    //1.4. Aufrufen der Animationsfunktion
    animateChip(source, target, color, chipValue);

    //1.5. Geld und Einsatz aktualisieren
    money -= chipValue;
    bet += chipValue;
    Chip_Check();
    
}


// 2. Einsatz entfernen Funktion

    //2.1. Überprüfen, ob genug Einsatz vorhanden ist
    function removeChip(chipValue) {
            if (bet - chipValue < 0) {
        alert("Du hast nicht genug Einsatz!");
        return;
    }

    //2.2. Animation des Chips von Einsatz zu Geld
    const colors = {1: "white", 5: "red", 10: "blue", 25: "green", 100: "black"};
    const color = colors[chipValue];
    
    //2.3. Finde den Chip oben (Quelle) und den Chip unten (Ziel)
    const sourceIdx = [1, 5, 10, 25, 100].indexOf(chipValue);
    const source = document.querySelector('.div_chips_bet').children[sourceIdx];
    const target = document.querySelector('.div_chips_money').children[sourceIdx];
    
    //2.4. Aufrufen der Animationsfunktion
    animateChip(source, target, color, chipValue);

    //2.5. Geld und Einsatz aktualisieren
    money += chipValue;
    bet -= chipValue;
    Chip_Check();
 
    
}

// 3. Alles setzen oder alles entfernen Funktion
function chip_all() {

    //3.1. Überprüfen, ob Geld oder Einsatz vorhanden ist
    if (money == 0 && bet == 0) {
        return;
    }
    //3.2. Animation der Chips von Geld zu Einsatz
    if (money >= 1) {
        //3.2.1. Überprüfen, welche Chips animiert werden müssen
        if (money >= 100) {chipValues = [1, 5, 10, 25, 100];}
        else if (money >= 25) {chipValues = [1, 5, 10, 25];}
        else if (money >= 10) {chipValues = [1, 5, 10];}
        else if (money >= 5) {chipValues = [1, 5];}
        else if (money >= 1) {chipValues = [1];}

        //3.2.2. Animation vorbereiten und aufrufen
        const colors = {1: "white", 5: "red", 10: "blue", 25: "green", 100: "black"};
        chipValues.forEach((chipValue, index) => {

        const color = colors[chipValue];
        const source = document.querySelector('.div_chips_money').children[index];
        const target = document.querySelector('.div_chips_bet').children[index];
        
        //3.2.3. Aufrufen der Animationsfunktion
        animateChip(source, target, color, chipValue);
    });
        //3.2.4. Geld und Einsatz aktualisieren
        bet += money;
        money = 0;
        Chip_Check();
    }



    //3.3. Animation der Chips von Einsatz zu Geld
    else if (money == 0) {
        //3.3.1. Überprüfen, welche Chips animiert werden müssen
        if (bet >= 100) {chipValues = [1, 5, 10, 25, 100];}
        else if (bet >= 25) {chipValues = [1, 5, 10, 25];}
        else if (bet >= 10) {chipValues = [1, 5, 10];}
        else if (bet >= 5) {chipValues = [1, 5];}
        else if (bet >= 1) {chipValues = [1];}
        
        //3.3.2. Animation vorbereiten und aufrufen
        const colors = {1: "white", 5: "red", 10: "blue", 25: "green", 100: "black"};
        chipValues.forEach((chipValue, index) => {
            
        const color = colors[chipValue];
        const source = document.querySelector('.div_chips_bet').children[index];
        const target = document.querySelector('.div_chips_money').children[index];

        //3.3.3. Aufrufen der Animationsfunktion
        animateChip(source, target, color, chipValue); 
    });
    money += bet;
    bet = 0;
    Chip_Check();
}
}
        
// 4. Chip Check

function Chip_Check() {

    document.querySelector('.div_money').innerHTML = "Guthaben: " + money + " JETONS";
    document.querySelector('.div_bet').innerHTML = "Gesetztes Geld: " + bet + " JETONS";

     if (money < 1) {
        document.querySelector('.div_chips_money').children[0].onclick = null;
        document.querySelector('.div_chips_money').children[0].id = "chip_empty";
    }
    if (money < 5) {
        document.querySelector('.div_chips_money').children[1].onclick = null;
        document.querySelector('.div_chips_money').children[1].id = "chip_empty";
    }
    if (money < 10) {
        document.querySelector('.div_chips_money').children[2].onclick = null;
        document.querySelector('.div_chips_money').children[2].id = "chip_empty";
    }
    if (money < 25) {
        document.querySelector('.div_chips_money').children[3].onclick = null;
        document.querySelector('.div_chips_money').children[3].id = "chip_empty";
    }
    if (money < 100) {
        document.querySelector('.div_chips_money').children[4].onclick = null;
        document.querySelector('.div_chips_money').children[4].id = "chip_empty";
    }
    if (bet > 0) {
        document.querySelector('.div_chips_bet').children[0].onclick = function() {removeChip(1);};
        document.querySelector('.div_chips_bet').children[0].id = "chip_full";
    }
    if (bet >= 5) {
        document.querySelector('.div_chips_bet').children[1].onclick = function() {removeChip(5);};
        document.querySelector('.div_chips_bet').children[1].id = "chip_full";
    }
    if (bet >= 10) {
        document.querySelector('.div_chips_bet').children[2].onclick = function() {removeChip(10);};
        document.querySelector('.div_chips_bet').children[2].id = "chip_full";
    }
    if (bet >= 25) {
        document.querySelector('.div_chips_bet').children[3].onclick = function() {removeChip(25);};
        document.querySelector('.div_chips_bet').children[3].id = "chip_full";
    }
    if (bet >= 100) {
        document.querySelector('.div_chips_bet').children[4].onclick = function() {removeChip(100);};
        document.querySelector('.div_chips_bet').children[4].id = "chip_full";
    }
    if (bet < 1) {
        document.querySelector('.div_chips_bet').children[0].onclick = null;
        document.querySelector('.div_chips_bet').children[0].id = "chip_empty";
    }
    if (bet < 5) {
        document.querySelector('.div_chips_bet').children[1].onclick = null;
        document.querySelector('.div_chips_bet').children[1].id = "chip_empty";
    }
    if (bet < 10) {
        document.querySelector('.div_chips_bet').children[2].onclick = null;
        document.querySelector('.div_chips_bet').children[2].id = "chip_empty";
    }
    if (bet < 25) {
        document.querySelector('.div_chips_bet').children[3].onclick = null;
        document.querySelector('.div_chips_bet').children[3].id = "chip_empty";
    }
    if (bet < 100) {
        document.querySelector('.div_chips_bet').children[4].onclick = null;
        document.querySelector('.div_chips_bet').children[4].id = "chip_empty";
    }
    if (money > 0) {
        document.querySelector('.div_chips_money').children[0].onclick = function() {addChip(1);};
        document.querySelector('.div_chips_money').children[0].id = "chip_full";
    }
    if (money >= 5) {
        document.querySelector('.div_chips_money').children[1].onclick = function() {addChip(5);};
        document.querySelector('.div_chips_money').children[1].id = "chip_full";
    }
    if (money >= 10) {
        document.querySelector('.div_chips_money').children[2].onclick = function() {addChip(10);};
        document.querySelector('.div_chips_money').children[2].id = "chip_full";
    }
    if (money >= 25) {
        document.querySelector('.div_chips_money').children[3].onclick = function() {addChip(25);};
        document.querySelector('.div_chips_money').children[3].id = "chip_full";
    }
    if (money >= 100) {
        document.querySelector('.div_chips_money').children[4].onclick = function() {addChip(100);};
        document.querySelector('.div_chips_money').children[4].id = "chip_full";
    }
    if (money == 0) {
        document.querySelector('.div_money').innerHTML = "Du hast kein Geld mehr!";
    }
    if (bet == 0) {
        document.querySelector('.div_bet').innerHTML = "Du hast keinen Einsatz!";
        document.querySelector('#bt_start_game').style.cursor = "not-allowed";
    }
    if (bet > 0) {
        document.querySelector('#bt_start_game').style.cursor = "pointer";
    }
    if (money == 0 && bet > 1) {
        document.querySelector('#bt_all').innerHTML = "Reset";
    }
    if (money > 1) {
        document.querySelector('#bt_all').innerHTML = "All in";
    }
    if (money == 0 && bet == 0) {
        document.querySelector('#bt_all').innerHTML = "  ";
    }
}


// 5. Spiel Start Funktion
function Spielstart() {
    
    // 5.1. Überprüfung ob ein Einsatz getätigt wurde
    if (bet == 0) {
        document.querySelector('.div_no_bet').style.visibility = "visible";
        setTimeout(() => {
            document.querySelector('.div_no_bet').style.visibility = "hidden";
        }, 2000);
        return;
    }




    // 5.2. Erstellen des Kartendecks
        // 5.2.1. Erstllen der Karteneigenschaften
    const zahlen = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "ace", "jack", "king", "queen"];
    const formen = ["clubs", "diamonds", "hearts", "spades"];

        // 5.2.2. Erstellen von 5 Decks in einem Array
    for (let i = 0; i < 5; i++) {
        for (let z = 0; z < zahlen.length; z++) {
            for (let f = 0; f < formen.length; f++) {

                kartenStapel.push({
                    bildName: zahlen[z] + "_of_" + formen[f],       //Name der Array Position
                    wert: zahlen[z],                                //Wert der Array Position
                    symbol: formen[f]                               //Symbol der Array Position
                });

            }
        }
    }

    // 5.3. Spiel Vorbereitung
        // 5.3.1. Knöpfe/Fenster verstecken und aufdecken
    document.querySelector('#div_einsatz_fenster').style.visibility = "hidden";
    document.querySelector('.s_img_line').style.visibility = "visible";
    document.querySelector('#bt_stay').style.visibility = "visible";
    document.getElementById('div_spieler_punkte').style.visibility = "visible";
    document.getElementById('div_dealer_punkte').style.visibility = "visible";
    setTimeout(() => document.querySelector('.s_img_line').onclick = Spielerkartegeben, 2000);
    setTimeout(() => document.querySelector('#bt_stay').onclick = Dealerzug, 2000);



        // 5.3.2. Spieler und Dealer ersten Karten geben
    setTimeout(() => Spielerkartegeben(), 500);
    setTimeout(() => Dealerkartegeben(), 1000);
    setTimeout(() => Spielerkartegeben(), 1500);
    setTimeout(() => Dealerkartegeben(), 2000);



}



// 6. Karte für Spieler hinzufügen
function Spielerkartegeben() {
    // 6.1. Überprüfen, ob noch Karten vorhanden sind
    if (kartenStapel.length === 0) {
        alert("!Fehler! der Stapel der Karte ist leer");
        return;
    }

    // 6.2. Zufällige Karte ausgeben und im Array löschen
    let stapel_pos = Math.floor(Math.random() * kartenStapel.length);
    let gezogeneKarte = kartenStapel[stapel_pos];
    kartenStapel.splice(stapel_pos, 1)
    p_img_length++;


    // 6.3. Spieler Karten div finden und neues div erstellen
    const p_img_line = document.querySelector('.p_img_line');

    // 6.4. Bildinhalt des divs vorbereiten
    const p_img_new = document.createElement('img');
    p_img_new.src = "Bilder/Kartendeck Bilder/" + gezogeneKarte.bildName + ".png";
    p_img_new.id = "p_img_" + p_img;
    p_img_new.classList.add('p_img');





    
    // 6.5. Wert der Karte im Spieler Bild Wert Array speichern
    if (gezogeneKarte.wert === "2" || gezogeneKarte.wert === "3" || gezogeneKarte.wert === "4" || gezogeneKarte.wert === "5" || gezogeneKarte.wert === "6" || gezogeneKarte.wert === "7" || gezogeneKarte.wert === "8" || gezogeneKarte.wert === "9" || gezogeneKarte.wert === "10") {
        gezogeneKarte.wert = parseInt(gezogeneKarte.wert);
    }
    if (gezogeneKarte.wert === "jack" || gezogeneKarte.wert === "queen" || gezogeneKarte.wert === "king") {
        gezogeneKarte.wert = 10;
    }
    if (gezogeneKarte.wert === "ace") {
        gezogeneKarte.wert = 11;
        p_asse_count++;
    }
    p_img_wert += gezogeneKarte.wert;
    while (p_img_wert > 21 && p_asse_count > 0) {
        p_img_wert -= 10;
        p_asse_count--;
    }
    document.querySelector('#spieler_punkte').innerText = p_img_wert;

    // 6.6. Bildinhalt in div eifügen und div in Spieler Karten div eingliedern
    p_img_line.appendChild(p_img_new);
    p_img++;
    if (p_img_wert >= 21) {
        document.getElementsByClassName('s_img_line')[0].style.visibility = "hidden";
        document.querySelector('#bt_stay').style.visibility = "hidden";
        setTimeout(() => Dealerkartezeigen(), 1000);
    }


}






// 7. Dealer Zug Funktion
function Dealerzug() {
    // 7.1. Hit und Stay Knöpfe entfernen

    document.getElementsByClassName('s_img_line')[0].style.visibility = "hidden";
    document.querySelector('#bt_stay').style.visibility = "hidden";
    Dealerkartezeigen();

}




// 8. Karte für Dealer hinzufügen
function Dealerkartegeben() {
    gezogeneKarte = Radom_Karte();


    // 8.1. Dealer Karten div finden und neues div erstellen
    const d_img_line = document.querySelector('.d_img_line');

    //8.2. Wert der Karte im Dealer Bild Wert Array speichern

    if (gezogeneKarte.wert === "2" || gezogeneKarte.wert === "3" || gezogeneKarte.wert === "4" || gezogeneKarte.wert === "5" || gezogeneKarte.wert === "6" || gezogeneKarte.wert === "7" || gezogeneKarte.wert === "8" || gezogeneKarte.wert === "9" || gezogeneKarte.wert === "10") {
        gezogeneKarte.wert = parseInt(gezogeneKarte.wert);
    }
    if (gezogeneKarte.wert === "jack" || gezogeneKarte.wert === "queen" || gezogeneKarte.wert === "king") {
        gezogeneKarte.wert = 10;
    }
    if (gezogeneKarte.wert === "ace") {
        gezogeneKarte.wert = 11;
        d_asse_count++;
    }

    d_img_wert += gezogeneKarte.wert;

    while (d_img_wert > 21 && d_asse_count > 0) {
        d_img_wert -= 10;
        d_asse_count--;
    }

    if (d_img === 1) {
        document.querySelector('#dealer_punkte').innerText = "?";
    }
    if (d_img === 2) {
        document.querySelector('#dealer_punkte').innerText = "? + " + gezogeneKarte.wert;
    }
    if (d_img > 2) {
        document.querySelector('#dealer_punkte').innerText = d_img_wert;
    }

    // 8.3. Bildinhalt des divs vorbereiten
    const d_img_new = document.createElement('img');
    if (d_img === 1) {
        d_img_new.src = "Bilder/Kartendeck Bilder/back@1x.png";
        d_img_1_back.bildName = gezogeneKarte.bildName;
    } else {
        d_img_new.src = "Bilder/Kartendeck Bilder/" + gezogeneKarte.bildName + ".png";
    }
    d_img_new.id = "d_img_" + d_img;
    d_img_new.classList.add('d_img');

    // 8.4. Bildinhalt in div eifügen und div in Spieler Karten div eingliedern
    d_img_line.appendChild(d_img_new);
    if (d_img > 2) {
        if (d_img_wert <= 16) {
            setTimeout(() => Dealerkartegeben(), 1000);
            d_img++;
        }
        if (d_img_wert > 16) {
            setTimeout(() => Gewinnerermitteln(), 1000);
        }
    }
    d_img++;
}


// 9. Karte zufällig ziehen Funktion
function Radom_Karte() {
    // 9.1. Überprüfen, ob noch Karten vorhanden sind
    if (kartenStapel.length === 0) {
        alert("!Fehler! der Stapel der Karte ist leer");
        return;
    }

    // 9.2. Zufällige Karte ausgeben und im Array löschen
    let stapel_pos = Math.floor(Math.random() * kartenStapel.length);
    let gezogeneKarte = kartenStapel[stapel_pos];
    kartenStapel.splice(stapel_pos, 1);
    return gezogeneKarte;
}


// 10. Dealer Karte zeigen Funktion
function Dealerkartezeigen() {
    document.querySelector('#dealer_punkte').innerText = d_img_wert;
    document.querySelector("#d_img_1").style.transform = "rotateY(90deg)";
    setTimeout(() => document.querySelector("#d_img_1").src = "Bilder/Kartendeck Bilder/" + d_img_1_back.bildName + ".png" , 600);
    setTimeout(() => document.querySelector("#d_img_1").style.transition = "none" , 600);
    setTimeout(() => document.querySelector("#d_img_1").style.transform = "rotateY(-90deg)" , 600);
    setTimeout(() => document.querySelector("#d_img_1").style.transition = "0.6s ease-out" , 600);
    setTimeout(() => document.querySelector("#d_img_1").style.transform = "rotateY(0deg)", 600);

    

    
    if (d_img_wert <= 16) {
        setTimeout(() => Dealerkartegeben(), 2000);
    }
    if (d_img_wert > 16) {
        setTimeout(() => Gewinnerermitteln(), 2000);
    }

}




// 11. Gewinner ermitteln Funktion
function Gewinnerermitteln() {
    //11.1. Überprüfen, ob Spieler oder Dealer gewonnen hat
    let gewinn_angabe = document.querySelector('#div_gewinnangabe');
    if (p_img_wert > 21) {
        gewinn_angabe.innerText = "Dealer gewinnt! Du hast " + bet + " JETONS verloren!";
        gewinn_angabe.style.backgroundColor = "rgba(226, 11, 11, 0.5)";
    } else if (d_img_wert > 21) {
        gewinn_angabe.innerText = "Spieler gewinnt! Du hast " + bet * 2 + " JETONS gewonnen!";
        gewinn_angabe.style.backgroundColor = "rgba(11, 226, 57, 0.5)";
        money += bet * 2;
    } else if (p_img_wert > d_img_wert) {
        gewinn_angabe.innerText = "Spieler gewinnt! Du hast " + bet * 2 + " JETONS gewonnen!";
        gewinn_angabe.style.backgroundColor = "rgba(11, 226, 57, 0.5)";
        money += bet * 2;
    } else if (d_img_wert > p_img_wert) {
        gewinn_angabe.innerText = "Dealer gewinnt! Du hast " + bet + " JETONS verloren!";
        gewinn_angabe.style.backgroundColor = "rgba(226, 11, 11, 0.5)";
    } else if (d_img_wert === p_img_wert) {
        gewinn_angabe.innerText = "Unentschieden! Du bekommst deinen Einsatz von " + bet + " JETONS zurück!";
        gewinn_angabe.style.backgroundColor = "rgba(11, 201, 226, 0.5)";
        money += bet;
    }
    if (p_img_wert == 21 && (d_img_wert != 21) && (p_img_length == 2)) {
        gewinn_angabe.innerText = "Blackjack! Du hast " + bet * 2.5 + " JETONS gewonnen!";
        gewinn_angabe.style.backgroundColor = "rgba(11, 226, 57, 0.5)";
        money += bet * 0.5;
    }
    // 11.2. Gewinnerangabe anzeigen und Spiel Neustarten Knopf vorbereiten
    gewinn_angabe.style.visibility = "visible";
    document.getElementById('bt_start_game').innerText = "Spiel Neustarten";
    document.getElementById('bt_start_game').onclick = Spielneustarten;
    document.getElementById('bt_start_game').style.cursor = "not-allowed";
    bet=0;
    Chip_Check();


    setTimeout(() => {
        gewinn_angabe.style.visibility = "hidden";
        document.querySelector('#div_einsatz_fenster').style.visibility = "visible";
    }, 5000);


}




// 12. Spiel Neustarten Funktion
function Spielneustarten() {
    if (bet == 0) {
        document.querySelector('.div_no_bet').style.visibility = "visible";
        setTimeout(() => {
            document.querySelector('.div_no_bet').style.visibility = "hidden";
        }, 2000);
        return;
    }
    document.getElementById('div_gewinnangabe').style.visibility = "hidden";
    document.querySelector('.p_img_line').innerHTML = "";
    document.querySelector('.d_img_line').innerHTML = "";
    document.getElementById('spieler_punkte').innerText = "0";
    document.getElementById('dealer_punkte').innerText = "0";
    document.getElementsByClassName('s_img_line')[0].onclick = null;
    document.querySelector('#bt_stay').onclick = null;
    gezogeneKarte_1 = {};
    kartenStapel = [];
    p_asse_count = 0;
    d_asse_count = 0;
    p_img_wert = 0;
    d_img_wert = 0;
    p_img = 1;
    d_img = 1;
    

    Spielstart();

}

// 13. Chip Animation Funktion
function animateChip(sourceElement, targetElement, colorClass, value) {
    // 13.1. Positionen der Elemente finden
    const sourceRect = sourceElement.getBoundingClientRect();
    const targetRect = targetElement.getBoundingClientRect();

    // 13.2. Einen neuen "fliegenden" Chip erstellen
    const flyingChip = document.createElement('div');
    flyingChip.className = `pokerchip ${colorClass} flying-chip`;
    
    // 13.3. Startposition setzen
    flyingChip.style.left = sourceRect.left + "px";
    flyingChip.style.top = sourceRect.top + "px";
    flyingChip.style.margin = "0"; // Wichtig, damit die Position exakt stimmt

    document.body.appendChild(flyingChip);

    // 13.4. Kurze Verzögerung, damit der Browser die Startposition registriert
    requestAnimationFrame(() => {
        flyingChip.style.left = targetRect.left + "px";
        flyingChip.style.top = targetRect.top + "px";
        flyingChip.classList.add('chip-moving');
    });

    // 13.5. Chip nach der Animation entfernen
    setTimeout(() => {
        flyingChip.remove();
    }, 600);
}

