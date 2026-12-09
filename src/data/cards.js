const cards = [
    { color: 'red', count: 1, gif: '/aslcandyland/signs/red.gif' },
    { color: 'orange', count: 1, gif: '/aslcandyland/signs/orange.gif' },
    { color: 'yellow', count: 1, gif: '/aslcandyland/signs/yellow.gif' },
    { color: 'green', count: 1, gif: '/aslcandyland/signs/green.gif' },
    { color: 'blue', count: 1, gif: '/aslcandyland/signs/blue.gif' },
    { color: 'purple', count: 1, gif: '/aslcandyland/signs/purple.gif' },
    { color: 'red', count: 2, gif: '/aslcandyland/signs/red.gif' },
    { color: 'orange', count: 2, gif: '/aslcandyland/signs/orange.gif' },
    { color: 'yellow', count: 2, gif: '/aslcandyland/signs/yellow.gif' },
    { color: 'green', count: 2, gif: '/aslcandyland/signs/green.gif' },
    { color: 'blue', count: 2, gif: '/aslcandyland/signs/blue.gif' },
    { color: 'purple', count: 2, gif: '/aslcandyland/signs/purple.gif' },
    { special: 'candy', gif: '/aslcandyland/signs/candy.gif' },
    { special: 'ice-cream', gif: '/aslcandyland/signs/ice-cream.gif' },
    { special: 'cake', gif: '/aslcandyland/signs/cake.gif' },
    { special: 'cookie', gif: '/aslcandyland/signs/cookie.gif' }
];

const deck = cards.flatMap(card => {
  let copies;

  if (card.count === 1) {
    copies = 6;
  } else if (card.count === 2) {
    copies = 3;
  } else {
    copies = 1;
  }

  return Array.from({ length: copies }, () => ({ ...card }));
});

function shuffleDeck(deck) {
  for (let i = deck.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[randomIndex]] = [deck[randomIndex], deck[i]];
  }
}

shuffleDeck(deck);


export default deck;