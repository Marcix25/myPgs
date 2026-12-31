declare global {
  type PgsSelectorValue = string | string[];

  interface PgsQueryableApi {
    querySelector(value: PgsSelectorValue): Element | null;
    querySelectorAll(value: PgsSelectorValue): NodeListOf<Element>;
  }

  interface PgsStateApi {
    /** One state per argument, each a single word: an array or a space throws a TypeError. */
    add(...values: string[]): PgsStateApi;
    remove(...values: string[]): PgsStateApi;
    toggle(value: string, force?: boolean): boolean;
    contains(value: string): boolean;
    querySelector(value: PgsSelectorValue): Element | null;
    querySelectorAll(value: PgsSelectorValue): NodeListOf<Element>;
    closest(value: PgsSelectorValue): Element | null;
    /** The raw pgs-state attribute; assigning null removes it. */
    value: string | null;
  }

  /** The options of one component: the flags inside its bracket in the pgs attribute. Never touches pgs-data. */
  interface PgsOptionApi {
    /** Adds the options to the component's bracket; throws a TypeError when the element has no such component. */
    add(...options: string[]): PgsOptionApi;
    /** Removes the options; the component stays, bare when its last option goes. */
    remove(...options: string[]): PgsOptionApi;
    toggle(option: string, force?: boolean): boolean;
    contains(option: string): boolean;
    /** The options written in the bracket now, as a new array. */
    list(): string[];
  }

  interface PgsDataApi {
    /** Reads the payload of a key[payload] entry in pgs-data, preserving nested brackets and JSON strings. */
    getValueBrackets(key: string): string | undefined;
    /** Sets or replaces a key[payload] entry in pgs-data. Never touches the pgs attribute. */
    setValueBrackets(key: string, value?: string): PgsDataApi;
    /** The raw pgs-data attribute; assigning null removes it. */
    value: string | null;
  }

  interface PgsElementApi extends PgsQueryableApi {
    (): PgsElementApi;
    closest(value: PgsSelectorValue): Element | null;
    /** Components only, one name per argument, each a single word: an array, a space or a bracket throws a TypeError. */
    add(...components: string[]): PgsElementApi;
    remove(...components: string[]): PgsElementApi;
    toggle(component: string, force?: boolean): boolean;
    /** True for the component bare or with its bracket. */
    contains(component: string): boolean;
    /** The raw pgs attribute; assigning null removes it. */
    value: string | null;
    state: PgsStateApi;
    /** The options of the named component: option("button").add("btnMini"). */
    option(component: string): PgsOptionApi;
    data: PgsDataApi;
  }

  interface PgsDocumentApi extends PgsQueryableApi {
    (): PgsDocumentApi;
  }

  type PgsApi = PgsElementApi | PgsDocumentApi;

  //= MODULES
  /** What every component instance has: the element it belongs to, plus the two lifecycle calls. */
  interface PgsInstance<Self> {
    element: Element;
    /** Stops the behavior: removes its listeners and observers, drops the instance. Generated markup stays. */
    destroy(): void;
    /** destroy() then a fresh init of this element only; returns the new instance. */
    refresh(): Self | undefined;
  }

  interface PgsModule<Instance> {
    init(root?: Document | Element): void;
    api(selector: Element): Instance | undefined;
  }

  /** Every pgs:* event bubbles, and its detail carries the element it was dispatched on. */
  interface PgsEventDetail {
    element: Element;
  }

  //== accordion
  interface PgsAccordionInstance extends PgsInstance<PgsAccordionInstance> {
    button: Element;
    content: Element;
    open(): void;
    close(): void;
    toggle(): void;
    isOpen(): boolean;
  }

  //== alert and toast
  interface PgsAlertButton {
    id?: string;
    title?: string;
    /** Relative, http(s):, mailto: or tel:; any other scheme is ignored with a warning. */
    link?: string | null;
    close?: boolean;
    optionButton?: string | string[] | null;
  }

  interface PgsAlertOptions {
    title?: string;
    description?: string;
    closeTitle?: string;
    dismissible?: boolean;
    timeout?: number;
    buttons?: PgsAlertButton[];
    /** Trusted markup for the icon slot, written into the card as given and not sanitized. Leave it out for the glyph of the type. */
    icon?: string;
    /** Trusted markup for the dismiss button, written into it as given and not sanitized; any icon set. Leave it out for a cross (icon-close). Only read when the card is dismissible. */
    dismissIcon?: string;
    /** The id the pgs:alert:* events report; generated when omitted. */
    id?: string;
    /** Where pgs.alert.* puts the card: a Document or Element root, and the container inside it. */
    root?: Document | Element;
    container?: string | Element;
    [option: string]: unknown;
  }

  type PgsAlertInput = string | PgsAlertOptions;

  interface PgsAlertModule {
    error(options?: PgsAlertInput): HTMLElement;
    success(options?: PgsAlertInput): HTMLElement;
    info(options?: PgsAlertInput): HTMLElement;
    warning(options?: PgsAlertInput): HTMLElement;
    neutral(options?: PgsAlertInput): HTMLElement;
  }

  interface PgsToastOptions extends PgsAlertOptions {
    position?: string | string[];
  }

  type PgsToastInput = string | PgsToastOptions;

  interface PgsToastModule {
    init(root?: Document | Element): void;
    trigger(root?: Document | Element): void;
    error(options?: PgsToastInput): void;
    success(options?: PgsToastInput): void;
    info(options?: PgsToastInput): void;
    warning(options?: PgsToastInput): void;
    neutral(options?: PgsToastInput): void;
    deleteAll(): void;
  }

  interface PgsAlertCloseDetail extends PgsEventDetail {
    /** The id of the card; null for a hand-written alert closed by its alert-dismiss when it has no id attribute. */
    id: string | null;
    type: string;
    title?: string;
    description?: string;
  }

  interface PgsAlertButtonClickDetail extends PgsAlertCloseDetail {
    buttonId?: string;
    link?: string | null;
  }

  //== dropdown
  interface PgsDropdownInstance extends PgsInstance<PgsDropdownInstance> {
    trigger: Element;
    content: Element;
    open(): void;
    close(): void;
    toggle(): void;
    reposition(): void;
    isOpen(): boolean;
  }

  //== formValidate
  /** The messages a form shows; each one can also be set in the form's pgs-data. */
  interface PgsFormValidateMessages {
    formFieldErrorTitle?: string;
    formFieldError?: string;
    formFieldsError?: string;
    formSuccessTitle?: string;
    formSuccess?: string;
  }

  interface PgsFormValidateOptions {
    showSuccessOnValidate?: boolean;
    /** A selector, or an element, where the alerts go; it can sit outside the form. Without it and without a pgs="alertContainer" in the form, a toast is shown instead. */
    alertContainer?: string | Element;
    message?: PgsFormValidateMessages;
  }

  interface PgsTemporaryFieldError {
    set(field: Element, options?: string | { title?: string; message?: string }): PgsTemporaryFieldError;
    remove(field: Element): PgsTemporaryFieldError;
    clear(): PgsTemporaryFieldError;
  }

  interface PgsFormValidateInstance {
    container: Element;
    showSuccessOnValidate: boolean;
    alertContainer?: string | Element;
    temporaryFieldError: PgsTemporaryFieldError;
    validate(): boolean;
    success(description?: string, title?: string): void;
    validator(callback: (event: Event) => void, eventName?: string): PgsFormValidateInstance;
    addNewRule(rule: (...args: any[]) => unknown): PgsFormValidateInstance;
    /** Removes the listeners the instance added to the form. */
    destroy(): void;
  }

  /** A form has one validator: building a second on the same form destroys the first. */
  interface PgsFormValidateConstructor {
    new (form: Element, options?: PgsFormValidateOptions): PgsFormValidateInstance;
  }

  //== modal
  interface PgsModalInstance extends PgsInstance<PgsModalInstance> {
    button?: Element | null;
    dialog: HTMLDialogElement;
    closeButton?: Element | null;
    open(): void;
    close(): void;
    toggle(): void;
    isOpen(): boolean;
  }

  interface PgsModalEventDetail extends PgsEventDetail {
    modal: Element;
    dialog: HTMLDialogElement;
  }

  //== pageNav
  interface PgsPageNavInstance extends PgsInstance<PgsPageNavInstance> {
    /** The pageNav-panels wrapper; null with pageNavLinksOnly. */
    panels: Element | null;
    /** Sets the hash and selects the panel; throws for a name no panel has. With pageNavLinksOnly it only sets the hash, whatever the name. */
    select(name: string): void;
    /** Index of the current panel; -1 with pageNavLinksOnly. */
    getCurrent(): number;
    /** The current panel; null with pageNavLinksOnly. */
    getCurrentPanel(): Element | null;
    /** Reads the links again and marks the current ones, with no event and no scroll: for links added without a change of the hash. */
    update(): void;
  }

  interface PgsPageNavChangeDetail extends PgsEventDetail {
    /** The panel on screen; null with pageNavLinksOnly. */
    panel: Element | null;
    items: Element[];
    /** True when the URL names no panel, or is the one of pageNavHome: the list is the first screen (pageNavDrillDown). */
    home: boolean;
    /** The name the hash was matched to; null on the list and, with pageNavLinksOnly, when no link has it. */
    name: string | null;
    /** What follows the name in the hash, one decoded item per segment (pageNavNested, pageNavLinksOnly). */
    rest: string[];
  }

  //== listbox
  /** What pgs.listbox.attach() takes: the behavior every list of options opened by a field shares. */
  interface PgsListboxSettings {
    /** Takes the states open and openUp; a pointer down outside it closes the list. Default: the parent of the box. */
    owner?: Element;
    /** The controls the keys work on: aria-activedescendant on all, aria-expanded on those with role combobox. */
    controls?: Element | Element[];
    /** The element that opens: the box. Default: the listbox that holds the list. */
    floating?: Element;
    /** The options the keys and the pointer reach; default: not hidden and not aria-disabled. */
    isNavigable?(option: Element): boolean;
    /** An option became active, before the list scrolls to it. */
    onActive?(option: Element): void;
    /** An option was chosen, with a click or Enter. */
    onChoose?(option: Element, event?: Event): void;
    onOpen?(): void;
    /** The list closed, for any reason. */
    onClose?(): void;
    /** The reader closed it: Escape, a pointer down outside the owner, the focus leaving it. */
    onDismiss?(reason: "escape" | "outside" | "focusout"): void;
  }

  interface PgsListboxController extends PgsInstance<PgsListboxController> {
    owner: Element;
    floating: Element;
    /** Opens the list and places it; on an open list only places it again. */
    open(): void;
    close(): void;
    toggle(): void;
    isOpen(): boolean;
    /** Places the open list: below the owner, or above it (openUp) when there is no room below. */
    position(): void;
    /** Every listbox-list-option of the list. */
    options(): Element[];
    isNavigable(option: Element | null): boolean;
    /** The option the keys are on, or null. */
    active(): Element | null;
    /** Makes an option (or the one at that index) active and scrolls the list to it; null clears it. */
    setActive(option: Element | number | null): Element | null;
    /** Moves the active option by step (1, -1, a page), stopping at the ends. */
    move(step: number): Element | null;
    first(): Element | null;
    last(): Element | null;
    choose(option: Element | number, event?: Event): void;
    /** The keys of an open list (arrows, Page Up/Down, Home/End outside a text field, Enter, Escape); true when handled. */
    handleKey(event: KeyboardEvent): boolean;
  }

  interface PgsListboxModule {
    /** Attaches the behavior to a list (attaching again replaces the controller before). */
    attach(list: Element, settings?: PgsListboxSettings): PgsListboxController;
    api(list: Element): PgsListboxController | undefined;
  }

  //== search
  type PgsSearchSuggestionInput = string | number | {
    label?: string;
    value?: string | number;
    disabled?: boolean;
    /** Markup of the item's own icon, inserted as HTML in place of searchIconSuggestion: never put remote text in it. */
    icon?: string;
    /** The group of the item: the items that follow each other with the same group get one heading over them. */
    group?: string;
    data?: unknown;
  };

  interface PgsSearchSuggestion {
    label: string;
    value: string;
    disabled: boolean;
    /** The item's own icon markup, an empty string when it has none. */
    icon: string;
    /** The group of the item, an empty string when it has none. */
    group: string;
    data: unknown;
  }

  interface PgsSearchSourceContext {
    query: string;
    signal: AbortSignal;
    limit: number;
    element: Element;
    input: HTMLInputElement;
  }

  interface PgsSearchSelectDetail extends PgsEventDetail {
    item: PgsSearchSuggestion;
    index: number;
    value: string;
    input: HTMLInputElement;
  }

  interface PgsSearchErrorDetail extends PgsEventDetail {
    /** What the source threw or rejected with. */
    error: unknown;
    query: string;
  }

  interface PgsSearchOptions {
    minLength: number;
    debounce: number;
    limit: number;
    submitOnSelect: boolean;
    searchOnFocus: boolean;
    source: PgsSearchSuggestionInput[] | ((context: PgsSearchSourceContext) => PgsSearchSuggestionInput[] | Promise<PgsSearchSuggestionInput[]>) | null;
    onSelect: ((detail: PgsSearchSelectDetail) => void) | null;
  }

  interface PgsSearchInstance extends PgsInstance<PgsSearchInstance> {
    input: HTMLInputElement;
    /** The list of the suggestions the JavaScript builds in the box (_search-suggestions-list), the listbox-list. */
    list: HTMLUListElement;
    /** The search-suggestions box, the listbox: what opens. */
    panel: Element;
    /** The listbox controller of the suggestions. */
    listbox: PgsListboxController;
    configure(options: Partial<PgsSearchOptions>): PgsSearchInstance;
    setSource(source: PgsSearchOptions["source"]): PgsSearchInstance;
    /** Runs a query (the input's own value when none is given) and renders the suggestions. */
    search(query?: string): Promise<PgsSearchSuggestion[]>;
    open(): void;
    close(): void;
    clear(): void;
    cancel(): void;
    select(index?: number, submit?: boolean): PgsSearchSuggestion | null;
    items(): PgsSearchSuggestion[];
    isOpen(): boolean;
    isLoading(): boolean;
    setActiveIndex(index: number): void;
  }

  type PgsSearchModule = PgsModule<PgsSearchInstance>;

  //== slides
  interface PgsSlidesInstance extends PgsInstance<PgsSlidesInstance> {
    container: Element;
    prev(): void;
    next(): void;
    /** Throws for an index that is not an integer inside the slides. */
    goTo(index: number): void;
    getCurrentIndexes(): number[];
    getCurrentElements(): Element[];
    getTotal(): number;
    isAtStart(): boolean;
    isAtEnd(): boolean;
  }

  //== stepTabs
  interface PgsStepTabsInstance extends PgsInstance<PgsStepTabsInstance> {
    container: Element;
    restart(): void;
    /** Throws for an index that is not an integer inside the steps. */
    goTo(index: number, scroll?: boolean): void;
    next(): void;
    prev(): void;
    toggleLock(step: number, lock?: boolean): void;
    getCurrent(): number;
    getState(): { current: number; total: number };
  }

  interface PgsStepTabsChangeDetail extends PgsEventDetail {
    current: number;
    total: number;
  }

  //== range
  interface PgsRangeInstance extends PgsInstance<PgsRangeInstance> {
    /** Reads the value again, for a slider whose value a script wrote (no event is raised for that). */
    update(): void;
  }

  //== selectBox
  interface PgsSelectBoxInstance extends PgsInstance<PgsSelectBoxInstance> {
    /** The <select> the box stands in for: it keeps the value the form reads. */
    select: HTMLSelectElement;
    button: HTMLButtonElement;
    /** The list of the options, the listbox-list. */
    list: HTMLUListElement;
    /** The box after the button that holds the list (_selectBox-panel), the listbox: what opens. */
    panel: HTMLDivElement;
    /** The search field of a selectBoxSearch, null without the option. */
    search: HTMLInputElement | null;
    /** The listbox controller of the list. */
    listbox: PgsListboxController;
    open(): void;
    close(): void;
    toggle(): void;
    isOpen(): boolean;
    /** Reads the options and the value again, for changes a script made without raising change. */
    update(): void;
  }

  interface PgsSelectBoxChangeDetail extends PgsEventDetail {
    select: HTMLSelectElement;
    /** The option just chosen, or turned on or off on a multiple select. */
    option: HTMLOptionElement;
    /** Whether that option is chosen now: always true on a single select. */
    selected: boolean;
    /** The value of the select (the first chosen one on a multiple select). */
    value: string;
    /** Every chosen value, one on a single select. */
    values: string[];
  }

  //== position
  /** An element with position['posStickyTwoWay']: sticky under the visible header, both ways when taller than the screen. */
  interface PgsPositionInstance extends PgsInstance<PgsPositionInstance> {
    /** Places the element again now, as a scroll would (after changing its content without a resize, for example). */
    update(): void;
  }

  //== summary
  interface PgsSummaryMessageOptions {
    showLess?: string;
    showMore?: string;
  }

  interface PgsSummaryOptions {
    message?: PgsSummaryMessageOptions;
  }

  interface PgsSummaryInstance extends PgsInstance<PgsSummaryInstance> {
    content: Element;
    button: Element;
    open(): void;
    close(): void;
    toggle(): void;
    isOpen(): boolean;
  }

  interface PgsSummaryModule {
    init(root?: Document | Element, options?: PgsSummaryOptions): void;
    api(selector: Element): PgsSummaryInstance | undefined;
  }

  //== tabs
  interface PgsTabsInstance extends PgsInstance<PgsTabsInstance> {
    list: Element;
    panels: Element;
    /** Throws for an index that is not an integer inside the tabs. */
    goTo(index: number): void;
    getCurrent(): number;
  }

  interface PgsTabsChangeDetail extends PgsEventDetail {
    current: number;
    tab: Element;
    panel: Element;
  }

  //== header and navSmart
  /** The instance of a header or a navSmart bar: only the lifecycle, the measuring is automatic. */
  interface PgsHeaderInstance extends PgsInstance<PgsHeaderInstance> {}

  interface PgsNavSmartInstance extends PgsInstance<PgsNavSmartInstance> {}

  //== the rest
  interface PgsSvgChangeColorDetail extends PgsEventDetail {
    isDarkMode: boolean;
  }

  interface PgsSvgModule {
    init(root?: Document | Element): void;
    eventChangeColor: string;
    applyColorsSVG(isDarkMode?: boolean): void;
    applyColorsLottie(isDarkMode?: boolean): void;
  }

  interface PgsInitOnlyModule {
    init(root?: Document | Element): void;
  }

  interface PgsHelper {
    /** Initializes every registered module inside root (the root itself included); returns root. */
    init(root?: Document | Element): Document | Element;
    formValidate: PgsFormValidateConstructor;
    /** The elements under root, plus root itself, that carry one of the tokens; scope names the call in the error thrown for an invalid root (default "helper.roots"). */
    roots(root: Document | Element, token: string | string[], scope?: string): Element[];
    directChildren(parent: Element, token: string | string[]): Element[];
    directChild(parent: Element, token: string | string[]): Element | null;
    /** "prefix-1", "prefix-2"... one counter per prefix. */
    uniqueId(prefix: string): string;
    /** Dispatches a bubbling event whose detail always carries `element`. */
    dispatch(target: Element | Document, name: string, detail?: Record<string, unknown>, options?: { cancelable?: boolean }): CustomEvent;
    rafThrottle<Args extends unknown[]>(callback: (...args: Args) => void): ((...args: Args) => void) & { cancel(): void };
    /** Calls back once per frame when nodes arrive later; disconnect() also drops a call still pending. null when there is no document. */
    watchDocument(callback: () => void, options?: MutationObserverInit): MutationObserver | null;
    onDocumentReady(callback: () => void): void;
    escapeHtml(value: unknown): string;
    formatText(value: unknown): string;
    /** Lower case, without accents and the spaces at the ends: the form two texts are compared in, so "citta" finds "Città". */
    normalizeText(value: unknown): string;
    warn(scope: string, message: string, ...details: unknown[]): void;
    invalid(scope: string, message: string): TypeError;
  }

  interface PgsFunction {
    (root: Document): PgsDocumentApi;
    (root: Element): PgsElementApi;
    (root: Document | Element): PgsApi;
    registerModules(modules: Record<string, any>): PgsFunction;
    // always there: _pgs.js fills helper. The others, the features included, are missing when a project
    // turns them off in mypgs.config.json
    helper: PgsHelper;
    darkmode?: PgsInitOnlyModule;
    svg?: PgsSvgModule;
    accordion?: PgsModule<PgsAccordionInstance>;
    alert?: PgsAlertModule;
    dropdown?: PgsModule<PgsDropdownInstance>;
    modal?: PgsModule<PgsModalInstance>;
    pageNav?: PgsModule<PgsPageNavInstance>;
    header?: PgsModule<PgsHeaderInstance>;
    navSmart?: PgsModule<PgsNavSmartInstance>;
    toast?: PgsToastModule;
    listbox?: PgsListboxModule;
    search?: PgsSearchModule;
    slides?: PgsModule<PgsSlidesInstance>;
    stepTabs?: PgsModule<PgsStepTabsInstance>;
    range?: PgsModule<PgsRangeInstance>;
    selectBox?: PgsModule<PgsSelectBoxInstance>;
    summary?: PgsSummaryModule;
    tabs?: PgsModule<PgsTabsInstance>;
    position?: PgsModule<PgsPositionInstance>;
    [moduleName: string]: any;
  }

  //== events
  /** Every pgs:* event by name, so addEventListener("pgs:tabs:change", ...) types its event and detail. */
  interface PgsEventMap {
    "pgs:alert:close": CustomEvent<PgsAlertCloseDetail>;
    "pgs:alert:buttonClick": CustomEvent<PgsAlertButtonClickDetail>;
    "pgs:modal:open": CustomEvent<PgsModalEventDetail>;
    "pgs:modal:close": CustomEvent<PgsModalEventDetail>;
    "pgs:pageNav:change": CustomEvent<PgsPageNavChangeDetail>;
    "pgs:listbox:open": CustomEvent<PgsEventDetail & { owner: Element }>;
    "pgs:listbox:close": CustomEvent<PgsEventDetail & { owner: Element }>;
    "pgs:search:select": CustomEvent<PgsSearchSelectDetail>;
    "pgs:search:error": CustomEvent<PgsSearchErrorDetail>;
    "pgs:selectBox:change": CustomEvent<PgsSelectBoxChangeDetail>;
    "pgs:stepTabs:change": CustomEvent<PgsStepTabsChangeDetail>;
    "pgs:svg:changeColor": CustomEvent<PgsSvgChangeColorDetail>;
    "pgs:tabs:change": CustomEvent<PgsTabsChangeDetail>;
  }

  // the events bubble, so a listener on any element, the document or the window gets them typed
  interface ElementEventMap extends PgsEventMap {}
  interface DocumentEventMap extends PgsEventMap {}
  interface WindowEventMap extends PgsEventMap {}

  namespace React {
    interface HTMLAttributes<T> {
      /** Use pgsHtml in JSX/TSX. The Vite plugin converts it to pgs. */
      pgs?: never;
      pgsHtml?: string;
    }
  }

  var pgs: PgsFunction;
}

export const pgs: PgsFunction;
