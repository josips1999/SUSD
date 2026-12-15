import unittest
from raspored import izracunaj_tablicu, generiraj_raspored

class TestRaspored(unittest.TestCase):
    def test_generiraj_raspored(self):
        timovi = ['A', 'B', 'C', 'D']
        raspored = generiraj_raspored(timovi)
        self.assertEqual(len(raspored), 3)  # Očekujemo 3 kola za 4 tima

        sve_utakmice = []
        for kolo in raspored:
            for utakmica in kolo:
                # par poredamo abecedno, pa ('D', 'B') postane ('B', 'D')
                sve_utakmice.append(tuple(sorted(utakmica)))

        self.assertEqual(len(sve_utakmice), 6)  # Očekujemo 6 utakmica za 4 tima
        self.assertIn(('A', 'B'), sve_utakmice)
        self.assertIn(('A', 'C'), sve_utakmice)
        self.assertIn(('A', 'D'), sve_utakmice)
        self.assertIn(('B', 'C'), sve_utakmice)
        self.assertIn(('B', 'D'), sve_utakmice)
        self.assertIn(('C', 'D'), sve_utakmice)


    def test_izracunaj_tablicu(self):
        utakmice = [('A','B',2,1),('C','D',0 ,3),('A','C',1,1),('B','D',2,2)]
        tablica = izracunaj_tablicu(utakmice)
        self.assertEqual(tablica[0][0], 'D')  # Tim D bi trebao biti prvi
        self.assertEqual(tablica[0][1], 4)    # Tim D ima 4 boda
        self.assertEqual(tablica[0][2], 3)    # Gol razlika tima D je +3