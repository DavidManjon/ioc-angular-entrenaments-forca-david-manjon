# Navegació i arquitectura de l'aplicació

## Organització de carpetes

El projecte utilitza una arquitectura basada en components standalone d'Angular. Es distribueixen:

src/
── app/
    ── adapters/
        ── exercici.adapter.ts
    ── components/
        ── categoria-badge/
        ── exercici-card/
        ── exercici-filters/
        ── exercici-list/
    ── core/
        ── config/
            ── api.config.ts
        ── auth.guard.ts
        ── auth.service.ts
    ── models/
        ── exercici-api.model.ts
        ── exercici.model.ts
    ── pages/
        ── detall-exercici/
        ── estadistiques/
            ── estadistiques.component.ts
            ── estadistiques.routes.ts
        ── exercicis/
        ── login/
        ── zona-privada/
    ── services/
        ── exercicis.service.ts
    ── app.component.ts
    ── app.config.ts
    ── app.routes.ts


## Responsabilitats

- components: components reutilitzables per mostrar targetes, llistats, filtres i categories.
- pages: pàgines que representen les diferents seccions de l'aplicació.
- services: serveis responsables de la comunicació amb l'API i la gestió de dades.
- models: definició de les estructures de dades de l'aplicació.
- adapters: transformació de les dades rebudes de l'API al model intern.
- core: configuració general, autenticació i protecció de rutes.

## Navegació i càrrega diferida

Les rutes principals es defineixen a src/app/app.routes.ts

La secció d'estadístiques es carrega de manera diferida mitjançant loadChildren, que importa el fitxer de rutes propi de la secció:

src/app/pages/estadistiques/estadistiques.routes.ts

Aquesta separació permet mantenir les rutes de cada secció organitzades independentment.

## Estratègia de preloading

La configuració del router es troba a src/app/app.config.ts.

S'utilitza withPreloading per indicar a Angular que precàrregui les rutes compatibles amb aquesta estratègia després de la navegació inicial.

## Protecció de rutes

El servei AuthService gestiona l'estat d'autenticació simulada mitjançant un signal i conserva la sessió amb localStorage.

El guard funcional authGuar protegeix la ruta /zona-privada i utilitza el paràmetre returnUrl per recuperar la destinació sol·licitada després de l'inici de sessió.

## Gestió de paràmetres

La ruta /exercicis/:id permet consultar el detall d'un exercici mitjançant el seu identificador.

Els queryParams permeten controlar les pestanyes del detall i conservar els criteris de cerca i filtratge a la URL.