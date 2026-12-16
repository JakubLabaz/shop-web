# Cart total jest zaokrąglany raz, na końcu, do pełnych centów

**Cart total** liczymy jako sumę cen pozycji, a dopiero tę sumę zaokrąglamy raz do pełnych centów, zgodnie z regułą half-up (decyzja z SHOP-4). Ceny pojedynczych pozycji nie są zaokrąglane, żeby błąd zaokrąglenia się nie kumulował.

## Considered Options

- **Zaokrąglanie każdej pozycji osobno, potem suma.** Odrzucone: daje inne kwoty niż suma zaokrąglona raz (np. trzy pozycje po 0,005) i kumuluje błąd z każdej pozycji.
- **Ceny jako liczby całkowite w centach.** Kierunek docelowy, nie jest częścią SHOP-9 ani SHOP-4: zmienia interfejs `cartTotal`, więc wymaga osobnego zadania.

## Consequences

Half-up to intencja, nie gwarancja. Ceny są dziś liczbami zmiennoprzecinkowymi w jednostce głównej, więc w skrajnych przypadkach wynik może się różnić od half-up: `1.005 * 100` daje `100.49999999999999`, więc `cartTotal([1.005])` zwraca 1.00, a nie 1.01. Przejście na liczby całkowite w centach usunie ten problem u źródła.
