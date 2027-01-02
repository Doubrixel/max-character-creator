# Max Character Creator

## Documentation

- [`docs/technische-dokumentation.md`](docs/technische-dokumentation.md) – Technical
  guide: the `SYSTEM=TEST` test mode (gate, components, validation, persistence,
  checks), the Entweder/Oder choice of culture alternatives in the character
  creation „Kultur" step, the derived value „Geschwindigkeit" (GES = GK + GE) in
  creation, chronicle and library, passive attribute/derived-value bonuses for
  masteries and advantages (config storage, application in creation and chronicle,
  bonus fields labeled with abbreviations only), and the read-only bonus preview
  in the character creation „Attribute" step. It also covers configurable
  multi-selection of advantages/masteries (positive integer limit, Roman numbering,
  summed passive bonuses) in library, chronicle and creation, and the creation
  point-budget behaviour for repeated selections: each selection costs its
  configured price, with remaining budget and selection limit applying together.
  It also covers the 1-point strength budget in creation step „5. Kindheit"
  („Stärken Punkte: 1", at most one strength even if multi-selectable): each
  selection costs its configured price and removing it refunds the point.
  It also covers the character-wide, cross-step cumulative selection limit for
  multi-selectable strengths (INT-000030): the configured limit applies across
  all creation steps, so a strength maxed in one step is no longer offered in
  later steps even with budget left, while each step's point budget still applies.
  It also covers the character-wide lock for non-multi-selectable strengths
  (INT-000031): such a strength is selectable only once per character and is no
  longer offered in later creation steps even with budget left, while toggling
  it off in its origin step frees it again. It also covers the passive-bonus
  editor layout (INT-000032): each abbreviation/text-field pair is a named
  accessibility group with the input directly behind its abbreviation and a
  larger gap between pairs, in both strengths and masteries; labels, values,
  validation and storage are unchanged. It also covers the unified
  10-attribute schema (INT-000087): the abbreviations MUT, KLU, INT, CHA, MYS,
  HIN, FIN, GEW, KON, KRA with the full names (HIN = Hingabe, FIN instead of FF),
  attribute value and modifier shown together everywhere („12 (+1)"), and
  legacy FF data read as FIN with stored values preserved. It also covers the
   talent attribute-pair display (INT-000088): every talent display in the
   library and creation shows the talent's two attribute abbreviations in the
   „GEW · KRA" format without modifiers, the binding attribute mapping of all
   46 non-combat talents is enforced by a seed sync at server start (combat
   skills unchanged), the library editor locks the attribute fields of
   table-bound talents with a visible hint and logs every reset, and the
   documented naming discrepancies (library „Motorik" vs table „Feinmotorik",
   extra entry „Kampfmagie") are kept visible without silent remapping. It
   also covers the unified chronicle character sheet (INT-000089): every
   stored character opens in the same sheet layout modelled on the creation
   point-assignment steps, talents are enumerated from the library and
   therefore also appear with value 0, alt-stock talents without a library
   entry are preserved under „Weitere Talente", and every element with
   maintained text opens the right-hand info/detail panel (sticky column on
   wide viewports, drawer with scrim at ≤ 1279 px, closable via ×, Escape or
   the scrim). The sheet is read-only with the XP panel unchanged, attribute
   order follows the fixed ATTRIBUTE_KEYS order with FF→FIN normalisation,
   and navigation and sheet remain usable at narrow viewport widths
   (≤ 700 px navigation row, tested at 375 × 800). It also covers the reworked
   chronicle sheet layout (INT-000095): the sheet is split into three columns
   (two content columns plus the info/detail panel, drawer with scrim at
   ≤ 1279 px unchanged), identity lines (fate, race incl. size class, culture,
   optional ancestry) are integrated into the name/EXP head field, strengths
   sit in column 2, sticky attribute and derived-value bars span the content
   columns on wide viewports with the derived bar in canonical order (LP, FK,
   SP, VTD, KW, GW, SS, INI, GK, GES via sortiereAbgeleiteteWerte), talents
   are split across the two content columns (skills + further talents left,
   combat skills, magic schools + spells right), and masteries, racial
   advantages/disadvantages and finally resources run full width below — with
   no changes to stored data, values or formulas. It also covers the chronicle
   sheet rework (INT-000096): the right third of the sheet area is permanently
   reserved for the info/detail panel, so opening and closing the panel no
   longer reflows the sheet (the placeholder is always rendered and both
   siblings size themselves via the flex algorithm only), racial
   advantages/disadvantages move into the second column of the head area above
   the strengths, and every sheet element is clickable — elements without a
   maintained rule text open a filled panel with name, type, available data and
   a neutral note (detailOhneRegeltext / KEIN_REGELTEXT_HINWEIS in
   shared/src/chronicleSheet.ts). It also covers the full-width chronicle
    sheet (INT-000101): the 1440 px cap on `.chronicle-layout` is removed, so
    the sheet fills the full width right of the fixed 200 px navigation (minus
    the 24 px page padding) and the info/detail panel occupies the right third
    of the screen (≈ 551 px wide, right edge x ≈ 1896, at 1920×1080; ≈ 764 px,
    x ≈ 2536, at 2560×1440) — with the reserved third empty when closed, no
    reflow when opening or closing the panel, sticky bars spanning content
    columns 1+2 only, and the ≤ 1279 px drawer behaviour unchanged. It also
    covers the one-mastery-per-skill rule in the creation step
    „9. Meisterschaften" (INT-000090): exactly one mastery per qualifying skill
    (talent, combat and magic skills with value ≥ 6), where a new selection
    replaces the previous one instead of being appended, while multi-selectable
    masteries stay selectable for different skills up to their character-wide
    limit, and existing drafts with a surplus are neither cleaned up nor blocked.
    It also covers the step-9 field interaction (INT-000102): the chosen mastery
    stays displayed as the field's value, reopening the dropdown lists all
    currently selectable options including the current choice (marked selected),
    and the separate entry with the remove-cross „×" is gone. It also covers the
    library tab rename „Statblöcke" → „Bestiarium" (INT-000103): a labels-only
    change — the tab id, config keys, stored entries and API routes stay unchanged.
    It also covers the new library tab „Regeln" (INT-000104): a lookup of rule
    texts that takes part in no character calculation, with card panel view,
    detail panel, a search field over title and rule text, and entries
    consisting of exactly a title and an optional multi-line rule text stored
    as config JSON. It also covers the reworked library tab „Items“
    (INT-000105): creating an item starts with a five-category radio panel
    (Nahkampfwaffe, Fernkampfwaffe, Schild, Rüstung, Gegenstand) instead of the
    old type dropdown, then shows exactly the chosen category's listed
    parameters in order (Reichweite after Waffengeschwindigkeit,
    Schadensreduktion between Verteidigung and Behinderung), with a feature
    panel (non-* features toggle, * features are multi-selectable), an
    exclusive availability panel (Dorf/Kleinstadt/Großstadt/Metropole), and
    attribute/mindestattribute panels with modifier text fields and a limit of
    two simultaneous attributes per panel (attributes only for the two weapon
    categories, none for „Gegenstand“); all data is stored in the config JSON,
    an idempotent start migration takes over existing items without a category
    as „Gegenstand“ (Heiltrank, Ration, Seil) without data loss, and backend
    tests cover migration, shared category definitions and CRUD. It also
    covers the item form refinements (INT-000106): the „Attribute“ panel is a
    pure checkbox selection without modifier text fields (only „Mindestattribute“
    keeps a per-attribute text field, the max-two rule stays for both panels),
    „Komplexität“ is a stage panel in the availability-panel style with exactly
    the options Ungelernt/Geselle/Fachmann/Meister as an exclusive radio group
    plus the independent add-on toggle „Anleitung“ (present for all five
    categories, no free text field, no default selection), and the feature
    panel is a compact grid of roughly five features per row whose *-features
    are multi-selectable instances each carrying its own optional text field
    (stored index-aligned alongside the feature counts). It also covers the
    item form refinements (INT-000107): the „Attribute“ panel adopts the exact
    cell grid of „Mindestattribute“ (same cell sizes and arrangement, still a
    pure checkbox selection), *-features are normal checkboxes like all other
    features (no more „+“-buttons, chips or per-instance text fields), and
    checking a *-feature opens an optional free-text stage field behind the
    checkbox in the same grid cell (below the checkbox in its own cell, with the
    space reserved from the start so nothing shifts when it appears — the former
    open QA finding TC-INT107-04 is resolved with INT-000108; unchecking clears
    it; storage format is now a `merkmale` name
    array plus a `merkmalStufen` record, with the legacy instance format read
    defensively). It also covers the item form refinements (INT-000108): both
    attribute panels use a five-column grid (two rows of five checkboxes,
    identical layout in both panels), the feature grid keeps a fixed row
    spacing with the space for the *-feature stage field reserved from the
    start (no shift of any other cell, row or the hint text), and every
    category entry is a real button — including the sole entry of a category
    group, with or without price and availability (the former open QA finding
    TC-INT107-06 is resolved). QA on 2026-12-26 passed all 11 cases
    TC-INT108-01 to TC-INT108-11; PR #63 was merged on 2026-12-26. It also
    covers the item form refinements (INT-000109): the stage field of a
    *-feature now sits directly to the right of the feature name in the same
    grid row (not below it), accepts nothing but a single digit 1–5 (letters,
    „0“, „6“–„9“ and multi-digit numbers are never entered, neither by
    keyboard nor by paste — no error message, the input is simply refused),
    and is converted into a roman numeral (I, II, III, IV, V) when the field
    is left or Enter is pressed; the numeral is appended to the feature name
    and the field then disappears, while unchecking resets name and input.
    The stored `merkmalStufen` record holds the converted roman numeral;
    legacy digit stages (e.g. „2“) are converted to „II“ when opened, values
    outside 1–5 are kept unchanged so no existing data is lost. QA on
    2026-12-26 passed 12 of the 13 cases TC-INT109-01 to TC-INT109-13; the
    case for legacy digit stages (TC-INT109-09) could not be exercised in the
    UI, because the QA data set contained no such entry and it cannot be
    created there (the field accepts only the digits 1–5); PR #65 was merged
    on 2026-12-26. It also covers the mandatory „Waffenart“ panel
    (INT-000110): for the two weapon categories the item form shows a
    radio panel „Waffenart“ directly below the category panel and before the
    „Name *“ field (Nahkampfwaffe: Hiebwaffen, Kettenwaffen, Klingenwaffen,
    Raufen, Stangenwaffen; Fernkampfwaffe: Schusswaffen, Wurfwaffen); it is
    a mandatory field there, while shield, armour and item show no such
    panel at all. The weapon type is a pure addition — it changes neither
    the parameters nor the attribute, mindestattribute and feature
    selection and takes part in no character calculation. It is stored as
    `waffenart` with a stable key per option, shown as an extra line
    („Waffenart: …“) on the list card and as its own line in the detail
    panel, and an invalid selection is reset when the category changes.
    QA on 2026-12-26 passed all 13 cases TC-INT110-01 to TC-INT110-13;
    PR #67 was merged on 2026-12-26. It also covers the optional description
    field of the item form (INT-000111): a multi-line textarea „Beschreibung“
    as the last form field directly before „Abbrechen"/„Erstellen" for all five
    categories (below „Merkmale", below „Komplexität" for „Gegenstand"), sent
    trimmed as `description` with POST and PATCH of `/api/library/items`
    (empty input → null), pre-filled when editing, cleared by „Abbrechen" and
    „+ Neu", and shown only in the detail panel on the right — the list cards
    and group headings stay unchanged. QA on 2026-12-26 passed all 11 cases
    TC-INT111-01 to TC-INT111-11; PR #69 was merged on 2026-12-26. It also
    covers the import of items from a text file (INT-000112): the item tab
    offers a „Datei importieren“ label (file input for .txt/.md) left of
    „Bearbeiten“, each block of the file — a block starts with a line naming
    one of the five categories and ends before the next such line — becomes its
    own library entry. The parser maps the lines to the fields of the block's
    category (weapon type, parameters, complexity, attributes including
    „BEW“→GEW and „STÄ“→KRA, mindestattributes, features with the roman stage
    numeral) and removes superscript digits from the name. Unknown or invalid
    data is not taken over but reported in a message list next to the result
    line „Import: X importiert, Y übersprungen.“; the entry is created
    nevertheless, and a name that already exists in the library is skipped with
    the message „übersprungen: Name existiert bereits“. The result line and the
    message list can be closed again, and a failed save of a single entry is
    reported without aborting the run. The parsing and the
    field mapping are covered by automated tests
    (`backend/src/items/item-import.test.ts`). QA on 2026-12-28 passed all 15
    cases TC-SF33-01 to TC-SF33-15; PR #71 was merged on 2026-12-28. It also
    covers the marking of incomplete items (INT-000113): in the item tab every
    entry with at least one empty field of its category (name, weapon type,
    availability, the category's parameter fields, attributes, mindest
    attributes, features, description) is highlighted on its list card and
    carries the visible note „unvollständig“ plus a checkbox „Nachbearbeitet“.
    The checkbox is an own control next to the card button (a checkbox must
    not be nested in a button), is reachable per tab and does not change the
    selection; the card itself stays a clickable button. Setting the hook
    stores the flag `nachbearbeitet` in the config of the entry: the marking
    and the hook disappear immediately and permanently — the marking does not
    return, not even when a field is emptied later, and it also survives
    saving the entry in the form. The rule per category and the persistence
    across form saves are covered by automated tests
    (`backend/src/items/item-vollstaendigkeit.test.ts`). It also covers the
    Markdown tolerance of the item import (INT-000115): `**` bold markers are
    stripped from every line before block detection and field mapping, so a
    Markdown file with bold header/field lines (e.g. `**Nahkampfwaffe**`,
    `**Name:** …`) and two trailing spaces per line imports like the
    equivalent plain-text file, while single asterisks („Teilbar(*)“) are
    preserved; a lone „–“ or "-" in a literal parameter field (all parameter
    fields except complexity) means "no entry" — the field stays empty
    without a message — and „Komplexität: –“ keeps the existing
    unknown-value message. Covered by six new automated tests in
    `backend/src/items/item-import.test.ts`; QA on 2027-01-01 passed all 6
    cases TC-SF33-115-01 to TC-SF33-115-06; PR #75 was merged on 2027-01-01.
    It also covers the re-checked „Nachbearbeitet" hook (INT-000116): setting
    the hook re-checks the entry against the same completeness rule, based on
    the current server state (a delivered value counts, even an explicit
    null); a still-incomplete entry is rejected — no flag is stored and the
    marking with the note stays, also after reloading — while a complete
    entry gets the permanent flag as before, and an existing marking survives
    saving the entry in the form. Covered by five new automated tests in
    `backend/src/items/item-nachbearbeitet-ablauf.test.ts`; QA on 2027-01-02
    passed all 7 cases TC-INT116-01 to TC-INT116-07; PR #77 was merged on
    2027-01-02. It also covers the reworked resources (INT-000117 / SF-000034):
    the renaming of Geld → Vermögen, Ruf → Ansehen, Organisation → Zuflucht and
    Lehrmeister → Mentor everywhere (ancestry, creation steps 6 and 8, chronicle
    sheet and info texts), including existing characters, whose stored values are
    shown under the new names without loss or duplicates; the new resource
    „Stand“, which is selectable only in the resource point distribution of steps
    6 and 8 (never in the ancestry) and starts at 0; and the eight new library
    entries in the tab „Ressourcen“ with their verbatim rule texts (the existing
    Lebensenergie, Ausdauer and Astralkraft entries stay unchanged), whose text
    the resource info window in the chronicle sheet shows. QA on 2027-01-02
    passed all 13 cases SF34-TC01 to SF34-TC13; PR #79 was merged on
    2027-01-02. It also covers the equipment tab of the chronicle
    (INT-000125 / SF-000035): a tab bar „Charakterbogen | Ausrüstung“ next to
    the sheet heading, with the head area and the attribute/derived-value
    bars visible in both tabs; three thirds in the equipment tab — purse
    (solare/lunare/telare, editable, whole non-negative numbers only) with
    shop access and the resources „Vermögen“/„Artefakt“ (level and rule text,
    no „Zuweisen“ button), the inventory (each item once with its quantity,
    equippable weapons, armours and shields with an equipped toggle that
    changes no values) or the shopping cart while the shop is open (total
    value, per-position quantity and removal), and a description area for the
    selected item; a one-time start purse of 10 lunare for every character;
    buying only items with a uniquely numeric library price, prices always
    shown in lunare, the total deducted from the lunare first and a rejected
    purchase without any deduction when the money is insufficient; selling
    items at full purchase price to the lunare; and the persistence of purse,
    inventory, quantities and equipped markers in the stored character state.
    QA on 2027-01-02 passed all 16 cases TC-AUSR-01 to TC-AUSR-16; PR #81 was
    merged on 2027-01-02. It also covers the sticky description area of the
    equipment tab (INT-000126): on viewports ≥ 1280 px the description card in
    the third third stays visible while scrolling a long shop or inventory
    list — the sticky column sits below the sticky attribute/derived bars with
    an offset measured from the bars' height (CSS variable with a 0 px
    fallback), the card keeps itself fully in view with internal scrolling for
    very long texts and covers no list, cart or button, while below 1280 px
    the thirds stay stacked in normal flow. A purely additive frontend/CSS
    change with no backend, data-model or behaviour change anywhere else.
    QA on 2027-01-02 passed all 9 cases (TC-AUSR-STICKY-SHOP,
    TC-AUSR-STICKY-INVENTAR, TC-AUSR-STICKY-CONTROLS, TC-AUSR-STICKY-SCHMAL
    plus the five regression cases TC-AUSR-REG-FILTER, TC-AUSR-REG-KAUF,
    TC-AUSR-REG-VERKAUF, TC-AUSR-NEG-KAUF-GELD, TC-AUSR-NEG-VERKAUF-ANGELEGT);
    PR #83 was merged on 2027-01-02.
- [`docs/anwenderhandbuch.md`](docs/anwenderhandbuch.md) – User manual (German):
  using the „Zufällig ausfüllen" test-mode button, choosing culture alternatives
  during character creation, reading the derived value „Geschwindigkeit" (GES),
  defining and receiving passive bonuses on masteries and advantages (bonus
  fields show only the established abbreviations), seeing those bonuses
  already while assigning attributes in step „7. Attribute", and configuring
  and repeatedly choosing advantages/masteries up to a limit with Roman numbering
  and summed bonuses; it also explains the per-selection point cost and the shared
  budget/limit when choosing a multi-selectable strength again in the creation
  point steps, including the 1-point budget in „5. Kindheit" that allows only one
  strength („Stärken Punkte:"). It also explains that this selection limit is
  character-wide across creation steps (INT-000030): a strength chosen or maxed
  in one step counts in later ones, is no longer selectable there, and toggling
  a selection frees it again. It also explains that strengths without
  „mehrfach wählbar" are limited to one selection per character and are no
  longer offered in later creation steps (INT-000031). It also explains the
   passive-bonus editor layout (INT-000032): in the library each abbreviation
   has its input field directly behind it, with a larger gap to the next pair,
   when creating or editing strengths and masteries; entering, saving and
   reloading bonuses stay the same. It also explains reading attribute value and
   modifier together („12 (+1)") and the unified attribute abbreviations in
   creation, chronicle and library (INT-000087): exactly ten attributes,
   HIN = Hingabe, FIN instead of FF. It also explains the talent attribute-pair
   display (INT-000088): reading the two attribute abbreviations of a talent
   („GEW · KRA", without modifiers) in the library list and detail header, in
   the creation step tables („5. Kindheit", „6. Ausbildung", „8. Hobbybedarf"),
   on the ancestry/culture choice cards and in the „9. Meisterschaften" step;
   the locked attribute fields in the library editor for table-bound talents
   (hint „Verbindliche Zuordnung laut SF-000027"), the server-start reset of
   manually changed pairs with a server log, and the kept-visible discrepancies
   „Motorik" (FIN · GEW) and „Kampfmagie" (MUT · MYS). It also explains the
   unified chronicle character sheet (INT-000089): opening any stored
   character shows the same sheet layout modelled on the creation steps,
   talents with value 0 appear in the same row format as talents with a
   value, every element with maintained text opens the right-hand
   info/detail panel (closable via ×, Escape or, on narrow windows, the
   dimmed background), the sheet is read-only with the XP area unchanged,
   and navigation and sheet stay usable on narrow windows. It also explains
   the reworked chronicle sheet layout (INT-000095): identity lines (fate,
   race incl. size class, culture, optional ancestry) in the name/EXP head
   field, strengths beside the EXP field, sticky attribute and derived-value
   bars while scrolling on wide windows, talents across two columns with
   masteries, racial advantages/disadvantages and resources as the final
   full-width sections, and an unchanged read-only sheet with the same
   click info/detail panel. It also explains the chronicle sheet rework
   (INT-000096): the right third stays reserved for the info/detail panel, so
   the sheet no longer jumps when a panel is opened or closed; racial
   advantages and disadvantages now appear in the head area above the
   strengths; and every element is clickable — elements without maintained
   text open a filled panel with name, type, available data and a neutral
   note instead of doing nothing. It also covers the suppression of attribute
   pairs for combat skills (INT-000097): the seven combat skills show no
   attribute pair in any view (chronicle sheet, creation steps „5. Kindheit"
   and „8. Hobbybedarf", library list and detail header) — neither
   abbreviations nor a placeholder — while all other talents keep their pairs
   unchanged; the library editor no longer offers „Attribut 1"/„Attribut 2"
   for that category and explains that the assignment follows the specific
   weapon later, and the stored attribute
    values are preserved unchanged. It also explains the
    full-width chronicle sheet (INT-000101): on wide screens the sheet uses
    the full width right of the navigation instead of the previous 1440 px
    cap, the info/detail panel sits in the right third of the screen with only
    the page padding to the screen edge (≈ 550 px wide at 1920×1080, ≈ 770 px
    at 2560×1440), the sheet no longer leaves unused empty space on the right,
    and the drawer behaviour below ≈ 1280 px is unchanged. It also explains
    choosing exactly one mastery per qualifying skill in the creation step
    „9. Meisterschaften" (INT-000090): a new selection in the field
    „Meisterschaft für {Fertigkeit}" replaces the previous one, multi-selectable
    masteries stay available for other skills up to their character-wide limit,
    and existing drafts with several masteries per skill remain openable and
    saveable. It also explains the step-9 field interaction (INT-000102): the
    chosen mastery stays displayed as the field's value, reopening the dropdown
    lists all currently selectable options including the current choice so the
    selection can simply be changed, there is no separate entry with a
    remove-cross „×", and the hint „Keine weitere Meisterschaft verfügbar."
    appears only on an empty field without options. It also explains that the
    library sub-tab is now called „Bestiarium" (formerly „Statblöcke",
    INT-000103): a label-only rename — existing entries and the create, edit
    and delete behaviour are unchanged. It also explains the new library
    sub-tab „Regeln" (INT-000104): looking up rule texts as cards with a detail
    panel, filtering them via the search field (title and rule text), and
    creating, editing and deleting entries with exactly a title (required) and
    an optional multi-line rule text; the tab takes part in no character
    calculation. It also explains the reworked library sub-tab „Items“
    (INT-000105): choosing one of five categories (Nahkampfwaffe,
    Fernkampfwaffe, Schild, Rüstung, Gegenstand) first as a panel, then
    filling exactly that category's parameters, using the availability panel
    (Dorf/Kleinstadt/Großstadt/Metropole), the feature panel with the
    *-multi-selection rule, and the attribute/mindestattribute panels with at
    most two simultaneous attributes each; the category-grouped list with
    detail panel, editing, deleting via the confirmation dialog, and the
    migration of the stock items Heiltrank, Ration and Seil to „Gegenstand“
    are also covered. It also explains the item form refinements (INT-000106):
    the „Attribute“ panel as a pure checkbox selection without text fields
    (max two per panel), the „Komplexität“ stage panel with exactly one stage
    of Ungelernt/Geselle/Fachmann/Meister plus the independent „Anleitung“
    toggle for all five categories, and the compact feature grid with about
    five features per row where *-feature instances each carry an optional
    text field that is saved and fully reloaded when editing. It also explains
    the item form refinements (INT-000107): both attribute panels share the
    same cell layout, *-features are plain checkboxes with an optional stage
    field behind the checkbox in the same grid cell (below the checkbox in its
    own cell, with the space reserved from the start so nothing shifts — the
    former open QA finding TC-INT107-04 is resolved with INT-000108; cleared
    on uncheck), and the detail view
    lists features with their stage (e. g. „Defensiv 2“). It also explains that
    every category entry — including the sole entry of a category group, with
    or without price and availability — is a real button and therefore always
    clickable (INT-000108; the former open QA finding TC-INT107-06 is
    resolved). It also explains the *-feature stage field of INT-000109: the
    field sits directly to the right of the feature name in the same grid row,
    accepts nothing but a single digit 1–5 (letters, „0“, „6“–„9“ and
    multi-digit numbers are never entered, neither by keyboard nor by paste —
    no error message, the input is simply refused), and is converted into a
    roman numeral (I, II, III, IV, V) when the field is left or Enter is
    pressed; the numeral is appended to the feature name and the field then
    disappears, while unchecking resets name and input. It also explains the
    mandatory „Waffenart“ panel (INT-000110): when you pick Nahkampfwaffe or
    Fernkampfwaffe, the form shows a radio panel „Waffenart“ directly below
    the category panel and before the „Name *“ field (Nahkampfwaffe:
    Hiebwaffen, Kettenwaffen, Klingenwaffen, Raufen, Stangenwaffen;
    Fernkampfwaffe: Schusswaffen, Wurfwaffen); a weapon cannot be saved
    without a weapon type, while shield, armour and item show no such panel
    and keep working unchanged. The weapon type is a pure addition — it does
    not restrict the parameters, attributes, mindestattributes or features.
    The list card shows the extra line „Waffenart: …“ and the detail panel
    shows it as its own line; changing the category resets an invalid
    selection. It also explains the optional description field of the item
    form (INT-000111): a multi-line field „Beschreibung“ as the last form
    field directly before „Abbrechen“/„Erstellen“ for all five categories
    (below „Merkmale“, below „Komplexität“ for „Gegenstand“); it is optional,
    may be left empty without a hint or error, is loaded again when editing
    and can be cleared deliberately, and its text appears only in the detail
    area on the right — the list cards and group headings remain unchanged.
    It also explains the item import from a file (INT-000112): in
    Bibliothek → Items the label „Datei importieren“ opens a text file
    (.txt/.md) whose blocks — a block starts with a line naming one of the
    five categories — each become a new library entry. The header line
    determines the category, „Waffenkategorie:“ fills the weapon type, and the
    remaining lines fill exactly the fields of that category; „BEW“/„STÄ“ are
    read as GEW/KRA, „Komplexität: G“ as „Geselle“ and „Merkmale: Scharf 2“ as
    „Scharf II“. Data that is unknown or invalid is not taken over but named
    in the message list below the result line „Import: X importiert, Y
    übersprungen.“ — the entry is created nevertheless. Names that already
    exist in the library are skipped with the message „übersprungen: Name
    existiert bereits“, so no duplicates arise. QA on 2026-12-28 passed all 15
    cases TC-SF33-01 to TC-SF33-15. It also explains the marking of incomplete
    items (INT-000113): which fields of a category count as empty, the
    highlighted list card with the note „unvollständig“, the separate
    checkbox „Nachbearbeitet“ next to the card button and the fact that the
    flag stored with the entry removes the marking permanently. It also
    explains the Markdown tolerance of the item import (INT-000115): bold
    `**` markers in header and field lines are ignored (a bold Markdown file
    imports like plain text; trailing double spaces are harmless), a lone
    „–“ or "-" in a literal field such as „Preis: –“ counts as no entry
    (empty field, no message; „Komplexität: –“ is still reported as unknown),
    single asterisks („Teilbar(*)“) are preserved, and a text line before the
    first category line („Name: Waffenliste“) is reported in the message
    list instead of being imported. QA passed all 6 cases TC-SF33-115-01 to
    TC-SF33-115-06 on 2027-01-01. It also explains the re-checked
    „Nachbearbeitet" hook (INT-000116): clicking the hook re-checks the
    entry's completeness based on the saved server state — a still-incomplete
    entry keeps its marking with a short note that nothing was stored (also
    after reloading), a complete entry removes marking and hook immediately
    and permanently, and an existing marking survives saving the entry in the
    form until the hook is set. QA passed all 7 cases TC-INT116-01 to
    TC-INT116-07 on 2027-01-02. It also explains the reworked resources
    (INT-000117 / SF-000034): the new names Vermögen (formerly Geld), Ansehen
    (formerly Ruf), Zuflucht (formerly Organisation) and Mentor (formerly
    Lehrmeister) in the ancestry options, in the steps „6. Ausbildung" and
    „8. Hobbybedarf" and in the chronicle sheet; the new resource „Stand",
    which can be raised in steps 6 and 8 but is never offered in the ancestry;
    the fact that existing characters keep their values under the new names; and
    the eight new entries in the library tab „Ressourcen", whose rule texts are
    shown in the resource info window of the chronicle sheet. QA passed all 13
    cases SF34-TC01 to SF34-TC13 on 2027-01-02. It also explains the equipment
    tab of the chronicle (INT-000125 / SF-000035): the tab bar „Charakterbogen |
    Ausrüstung" next to the sheet heading, the three thirds of the equipment
    tab (purse with the three coin fields and the start purse of 10 lunare,
    shop with category, weapon-type and name filters, shopping cart with
    total value, inventory with the equipped toggle, description area for the
    selected item), buying and selling items, the visible limits (no
    „Zuweisen" for the resources, equipping changes no values) and what is
    stored with the character. QA passed all 16 cases TC-AUSR-01 to
    TC-AUSR-16 on 2027-01-02. It also explains the sticky description area of
    the equipment tab (INT-000126): on wide windows the description of the
    selected item stays visible while scrolling a long shop or inventory
    list — the card sticks below the attribute/derived bars and covers
    neither list, cart nor buttons, very long texts scroll inside the card,
    and on narrow windows (below 1280 px) the three thirds stack and
    everything stays reachable by normal scrolling. QA passed all 9 cases
    on 2027-01-02.
- [`docs/KULTUREDITOR-REGELN.md`](docs/KULTUREDITOR-REGELN.md) – Technical rules and
  validation of the library culture editor (talent/strength limits, Entweder/Oder
  alternatives, all message texts).
- [`docs/ANWENDER-KULTUREDITOR.md`](docs/ANWENDER-KULTUREDITOR.md) – User manual
  (German): creating cultures with talents, one strength, and equal-value
  Entweder/Oder alternatives.

## Local development

Requires Node.js 24 and npm.

```bash
npm ci --omit=peer
npm run dev
```

Useful checks:

```bash
npm test
npm run typecheck --workspace=backend
npm run build --workspace=frontend
npm audit --omit=dev --omit=peer
```

The test suite creates and removes an isolated temporary SQLite database. The production
runtime uses `tsx` to start the TypeScript backend, so `tsx` is intentionally a production
dependency. Optional peer drivers are omitted; this application uses `@libsql/client`.

## Docker Compose

```bash
docker compose up --build
docker compose down
```

`docker compose down -v` deletes the persistent SQLite volume and should only be used when
you intentionally want to remove all local data.

## Testmodus (`SYSTEM=TEST`)

Der Testmodus ergänzt auf jedem Schritt der Charaktererstellung den Button
„Zufällig ausfüllen". Er setzt ausschließlich die Felder des aktuellen Schritts
mit zufälligen, gültigen Werten (synthetische Daten); Validierung, Datenmodell,
Persistenz und der reguläre „Weiter"-Ablauf bleiben unverändert. Der Button ist
nur sichtbar, wenn die **serverseitig** gestartete Instanz mit `SYSTEM=TEST`
läuft. Es gibt bewusst keinen clientseitigen Schalter.

```bash
SYSTEM=TEST npm start                  # direkter Start des Servers
SYSTEM=TEST docker compose up --build  # Compose reicht SYSTEM in den Container
```

Der Gate lässt sich direkt prüfen:

```bash
curl -s http://localhost:3000/api/config   # {"testMode":true} mit SYSTEM=TEST
                                           # {"testMode":false} ohne die Variable
```

Ohne `SYSTEM=TEST` erscheint kein Button und das Verhalten entspricht exakt dem
Ist-Zustand. Für die native systemd-Installation (Main/QA) wird die Variable beim
Deployment aus der Aufruf-Umgebung in die release-lokale `.release.env`
übernommen, die der Dienst per `EnvironmentFile` liest, z. B.
`SYSTEM=TEST mcc-deploy-commit main`. Da systemd die `EnvironmentFile` nur beim
Prozessstart liest, wird der Dienst beim Re-Deploy desselben Commits neu
gestartet (nicht nur `start`), damit das geänderte Flag auch im laufenden
Prozess wirksam wird; der Health-Check prüft `/api/config` entsprechend. Ein
normaler Timer-Update ohne `SYSTEM` setzt das Flag damit wieder zurück.

## Native Node/systemd deployment

Production deployment targets use Node.js 24 and systemd in unprivileged Debian LXC
containers; Docker-in-LXC is not required. Main/QA follows the latest `main` commit only
after local install, production audit, backend tests/typecheck, frontend build, and the
health endpoint's commit-SHA check pass. Stable has no polling timer: it accepts only the
explicit `promote-commit <full-sha>` command, verifies that SHA is reachable from GitHub
`main`, repeats the checks, backs up SQLite before startup migrations, and rolls back the
release and database on a failed health check.

The systemd units, update/promotion commands, and installation notes are in [`ops/`](ops/README.md).
The CI workflow verifies changes but does not deploy to the former SSH/Docker host.
The `/api/health` response includes `commitSha` and the `X-Commit-SHA` header when
`APP_GIT_SHA` is set by the selected release.
