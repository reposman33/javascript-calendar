const form = document.querySelector('#afspraak-form');
const titelInput = document.querySelector('#titel');
const datumInput = document.querySelector('#datum');
const uurInput = document.querySelector('#tijdUur');
const minuutInput = document.querySelector('#tijdMinuut');
const omschrijvingInput = document.querySelector('#omschrijving');
const belangrijkInput = document.querySelector('#belangrijk');
const kalenderButton = form.querySelector('#kalender-button');

const urlParams = new URLSearchParams(window.location.search);

const afspraken = JSON.parse(localStorage.getItem('afspraken') || '[]');
const nu = new Date();
const nieuweAfspraak = {
	id: '',
	titel: '',
	datum: urlParams.get('datum'),
	uur: nu.getHours(),
	minuut: nu.getMinutes(),
	omschrijving: '',
	belangrijk: false,
};

form.addEventListener('submit', (event) => {
	event.preventDefault();

	const formData = new FormData(form);

	nieuweAfspraak.titel = formData.get('titel');
	nieuweAfspraak.datum = formData.get('datum');
	nieuweAfspraak.uur = uurInput.value.padStart(2, '0');
	nieuweAfspraak.minuut = minuutInput.value.padStart(2, '0');
	nieuweAfspraak.omschrijving = formData.get('omschrijving');
	nieuweAfspraak.belangrijk = formData.get('belangrijk') === 'on';

	if (nieuweAfspraak.id) {
		// bestaande afspraak wijzigen
		const i = afspraken.findIndex(
			(afspraak) => afspraak.id === nieuweAfspraak.id,
		);
		Object.assign(afspraken[i], nieuweAfspraak);
	} else {
		// nieuwe afspraak toevoegen
		nieuweAfspraak.id = new Date().getTime();
		afspraken.push(nieuweAfspraak);
	}
	// afspraken opslaan
	localStorage.setItem('afspraken', JSON.stringify(afspraken));

	form.reset();

	// terug naar kalender
	navigateTo('/index.html');
});

document.addEventListener('DOMContentLoaded', () => {
	const id = urlParams.get('id');
	if (id) {
		// bestaande afspraak ophalen
		const bestaandeAfspraak = afspraken.find((afspraak) => afspraak.id == id);
		Object.keys(nieuweAfspraak).forEach(
			(key) => (nieuweAfspraak[key] = bestaandeAfspraak[key]),
		);
	}

	// toon bestaande afspraak details
	titelInput.value = nieuweAfspraak.titel;
	datumInput.value = nieuweAfspraak.datum;
	uurInput.value = nieuweAfspraak.uur.toString().padStart(2, '0');
	minuutInput.value = nieuweAfspraak.minuut.toString().padStart(2, '0');
	omschrijvingInput.value = nieuweAfspraak.omschrijving;
	belangrijkInput.checked = nieuweAfspraak.belangrijk;
});

kalenderButton.addEventListener('click', () => {
	navigateTo('/index.html');
});

const navigateTo = (url) => {
	location.href = url;
};
