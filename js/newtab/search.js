import { EventType } from '../types.js';

const SearchProviders = {
	google: {
		name: 'Google',
		url: 'https://www.google.com/search?q={q}',
	},
	yandex: {
		name: 'Яндекс',
		url: 'https://yandex.ru/search/?text={q}',
	},
	duckduckgo: {
		name: 'DuckDuckGo',
		url: 'https://duckduckgo.com/?q={q}',
	},
	bing: {
		name: 'Bing',
		url: 'https://www.bing.com/search?q={q}',
	},
	youtube: {
		name: 'YouTube',
		url: 'https://www.youtube.com/results?search_query={q}',
	},
	reddit: {
		name: 'Reddit',
		url: 'https://www.reddit.com/search/?q={q}',
	},
};

const Search = function (fvdSpeedDial) {
	this.fvdSpeedDial = fvdSpeedDial;
	fvdSpeedDial.addEventListener(EventType.LOAD, () => {
		this.init();
	});
};

Search.prototype = {
	_defaultProvider: 'google',
	_searchProviders: SearchProviders,
	_menuOpened: false,

	init: function () {
		this.ui = {
			container: document.getElementById('searchFormContainer'),
			logo: document.getElementById('searchLogo'),
			menu: document.getElementById('searchMenu'),
			list: document.getElementById('searchList'),
		};

		if (!this.ui.logo || !this.ui.menu || !this.ui.list) {
			return;
		}

		this.fill();
		this.bindEvents();
	},

	bindEvents: function () {
		const { logo, list } = this.ui;

		logo.addEventListener('click', event => {
			event.stopPropagation();
			this.toggleMenu();
		});

		list.addEventListener('click', event => {
			const item = event.target.closest('li');

			if (!item) {
				return;
			}

			this.setProvider(item.getAttribute('provider'));
			this.closeMenu();
		});

		document.addEventListener('click', () => {
			this.closeMenu();
		});

		document.addEventListener('keydown', event => {
			if (event.key === 'Escape') {
				this.closeMenu();
			}
		});
	},

	fill: function () {
		const { list, logo } = this.ui;
		const provider = this.getProvider();

		list.innerHTML = '';

		for (const key in this._searchProviders) {
			const item = document.createElement('li');

			item.setAttribute('provider', key);
			item.classList.add('provider-' + key);
			item.textContent = this._searchProviders[key].name;

			if (key === provider) {
				item.classList.add('active');
			}

			list.appendChild(item);
		}

		logo.setAttribute('provider', provider);
	},

	toggleMenu: function () {
		if (this._menuOpened) {
			this.closeMenu();
		} else {
			this.openMenu();
		}
	},

	openMenu: function () {
		this.fill();
		this.ui.menu.style.display = 'block';
		this._menuOpened = true;
	},

	closeMenu: function () {
		if (!this._menuOpened || !this.ui.menu) {
			return;
		}

		this.ui.menu.style.display = 'none';
		this._menuOpened = false;
	},

	setProvider: function (provider) {
		const { Prefs } = this.fvdSpeedDial;

		if (this._searchProviders[provider]) {
			Prefs.set('sd.search_provider', provider);
		}

		return this.getProvider();
	},

	getProvider: function () {
		const { Prefs } = this.fvdSpeedDial;
		let provider = Prefs.get('sd.search_provider');

		if (!provider || !this._searchProviders[provider]) {
			provider = this._defaultProvider;
		}

		return provider;
	},

	doSearch: async function (query) {
		let url;

		if (!query) {
			const q = document.getElementById('q');

			if (q.hasAttribute('clickUrl')) {
				query = {
					click_url: q.getAttribute('clickUrl'),
				};
			} else {
				query = q.value;
			}
		}

		if (typeof query === 'object' && query.click_url) {
			url = query.click_url;
		} else {
			if (String(query).trim().length === 0) {
				return false;
			}

			url = String(this._searchProviders[this.getProvider()].url).replace(
				'{q}',
				encodeURIComponent(query)
			);
		}

		document.location = url;
	},

	getLocationSync: function () {
		const {
			fvdSpeedDial: { Prefs },
		} = this;
		let location = Prefs.get('serviceLocation');

		if (!location) {
			location = chrome.i18n.getUILanguage();
		}

		location = String(location || '').toLowerCase();
		return location;
	},

	getLocationByBrowser: function () {
		const {
			fvdSpeedDial: { Prefs },
		} = this;
		const locales = Prefs.get('definedLocationsList');
		const localesTimeout = parseInt(Prefs.get('definedLocationsListTimeout')) || 0;

		if (localesTimeout > Date.now()) {
			if (typeof locales === 'string') {
				this._locale.locales = locales.split(',');
			} else if (typeof locales === 'object') {
				this._locale.locales = Object.assign([], locales);
			}
		} else {
			chrome.i18n.getAcceptLanguages(locations => {
				const locales = [];

				for (const location of locations) {
					locales.push(location.split('-').shift().toLowerCase());
				}
				Prefs.set('definedLocationsList', locales);
				Prefs.set('definedLocationsListTimeout', Date.now() + this._locale.timeout);
				this._locale.locales = locales;
			});
		}
	},

	_locale: {
		locales: [],
		timeout: 7 * 24 * 60 * 60 * 100,
	},
};

export default Search;
