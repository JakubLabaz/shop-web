# Shop

Sklep internetowy, w którym klient zbiera produkty w koszyku i płaci za nie kartą.

## Language

### Koszyk

**Cart**:
Zbiór produktów wybranych przez klienta do kupna, z ceną każdej pozycji.
_Avoid_: Basket

**Cart total**:
Kwota do zapłaty za **Cart**: suma cen jego pozycji, wyrażona w pełnych centach.
_Avoid_: Sum, subtotal

### Płatność kartą

**Card**:
Karta płatnicza, którą klient płaci za **Cart**; identyfikuje ją **Card number**, a ważność określa **Expiry date**.
_Avoid_: Credit card

**Card number**:
Numer identyfikujący **Card**; nie jest u nas zapisywany ani logowany, trafia wyłącznie do dostawcy płatności.
_Avoid_: PAN

**Expiry date**:
Miesiąc i rok (MM/YY), do końca których **Card** jest ważna; miesiąc bieżący jest jeszcze ważny. Data z przeszłości oznacza kartę wygasłą ("Card expired"), a data, która nie istnieje (np. 13/26), jest nieprawidłowa ("Invalid expiry date").
_Avoid_: Valid thru, expiration

**Payment**:
Pojedyncza próba obciążenia **Card** kwotą **Cart total** przez dostawcę płatności.
_Avoid_: Transaction, charge
