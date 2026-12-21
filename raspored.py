

def generiraj_raspored(timovi) :
    if len(timovi) % 2 == 1:
        timovi = timovi + [None]  # Dodajemo "None" kao dummy tim ako je broj timova neparan

    broj_timova = len(timovi)
    broj_rundi = broj_timova - 1

    broj_utakmica_po_rundi = broj_timova // 2
    raspored = []
    for kolo in range(broj_rundi):
        utakmice = []
        for i in range(broj_utakmica_po_rundi):
            tim1= timovi[i]
            tim2= timovi[broj_timova-1-i]
            if tim1 is not None and tim2 is not None:
                utakmice.append((tim1, tim2))
        raspored.append(utakmice)
        ostali_timovi = timovi[1:]
        ostali_timovi = ostali_timovi[-1:] + ostali_timovi[:-1]  # Rotiramo timove
        timovi = [timovi[0]] + ostali_timovi  # Prvi tim ostaje na mjestu, ostali se rotiraju
        

    return raspored     
            


        
def kljuc_sortiranja(red):

    return (-red[1], -red[2], red[0])  # Sortiramo po bodovima, gol razlici i imenu tima) 

def izracunaj_tablicu(utakmice):
    bodovi = {}
    gol_razlika = {}
    odigrane_utakmice = {}

    for tim1,tim2,golovi1,golovi2 in utakmice:
        if tim1 not in bodovi:
            bodovi[tim1] = 0
            gol_razlika[tim1] = 0
            odigrane_utakmice[tim1] = 0
        if tim2 not in bodovi:
            bodovi[tim2] = 0
            gol_razlika[tim2] = 0
            odigrane_utakmice[tim2] = 0
        if golovi1 > golovi2:
            bodovi[tim1] += 3
        elif golovi1 < golovi2:
            bodovi[tim2] += 3
        elif golovi1 == golovi2:
            bodovi[tim1] += 1
            bodovi[tim2] += 1    
        gol_razlika[tim1] += golovi1 - golovi2
        gol_razlika[tim2] += golovi2 - golovi1 
        odigrane_utakmice[tim1] += 1
        odigrane_utakmice[tim2] += 1
    tablica = []
    for tim in bodovi:
        tablica.append((tim, bodovi[tim], gol_razlika[tim],odigrane_utakmice[tim]))
    tablica.sort(key=kljuc_sortiranja)

                
    return tablica




if __name__ == "__main__":
    print( generiraj_raspored(['A','B','C','D']) ) # Ispis rasporeda
    print ( izracunaj_tablicu([('A','B',2,1),('C','D',0 ,3),('A','C',1,1),('B','D',2,2)]) )








    
